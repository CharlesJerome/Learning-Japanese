'use strict';
(() => {
  const KINDS = new Set(['listening', 'grammar', 'conversation']);
  const INTERVALS = [1, 3, 7, 14, 30];
  const DAY = 86400000, CACHE_LIMIT = 3000, PAGE_SIZE = 500;
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  let identity = null, epoch = 0, refreshRevision = 0, activeFlush = null;
  let confirmed = [], pending = [], base = {}, baseDays = {}, plans = {}, loadState = 'ready', error = '', storageError = false, lastRecordedAt = 0, savedText = null;
  const bucket = id => `nihongo-learning-v1:${id || 'guest'}`;
  const validKey = key => typeof key === 'string' && key.length > 0 && key.length <= 160 && !/[\u0000-\u001f]/.test(key);
  const validDate = value => typeof value === 'string' && Number.isFinite(Date.parse(value));
  const dayKey = value => {
    const date = value instanceof Date ? value : new Date(value === undefined ? Date.now() : value);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };
  const chronological = (a, b) => Date.parse(a.occurredAt) - Date.parse(b.occurredAt) || a.id.localeCompare(b.id);
  function validEvent(row) {
    return row && UUID.test(row.id) && validKey(row.itemKey) && KINDS.has(row.kind) && typeof row.correct === 'boolean' && validDate(row.occurredAt);
  }
  function unique(rows) {
    return [...new Map(rows.filter(validEvent).map(row => [row.id, {id:row.id, itemKey:row.itemKey, kind:row.kind, correct:row.correct, occurredAt:row.occurredAt}])).values()].sort(chronological);
  }
  const allEvents = () => unique([...confirmed, ...pending]);
  function emptyStats(itemKey) {
    return {itemKey, kind:null, attempts:0, correct:0, incorrect:0, streak:0, lastAttemptAt:null, lastCorrectAt:null, lastIncorrectAt:null, dueAt:null, unresolved:false, mastered:false};
  }
  function advance(stats, event) {
    stats.kind = event.kind;
    stats.attempts++;
    stats.lastAttemptAt = event.occurredAt;
    if (event.correct) {
      stats.correct++;
      stats.streak++;
      stats.lastCorrectAt = event.occurredAt;
      stats.unresolved = false;
      stats.dueAt = new Date(Date.parse(event.occurredAt) + INTERVALS[Math.min(stats.streak - 1, INTERVALS.length - 1)] * DAY).toISOString();
    } else {
      stats.incorrect++;
      stats.streak = 0;
      stats.lastIncorrectAt = event.occurredAt;
      stats.unresolved = true;
      stats.dueAt = event.occurredAt;
    }
    stats.mastered = stats.streak >= 3;
    return stats;
  }
  function statistics(rows = allEvents(), initial = base) {
    const result = Object.fromEntries(Object.entries(initial).map(([key, value]) => [key, {...value}]));
    for (const event of rows) result[event.itemKey] = advance(result[event.itemKey] || emptyStats(event.itemKey), event);
    return result;
  }
  function readSaved(id) {
    try { const raw = localStorage.getItem(bucket(id)); return {raw, data:JSON.parse(raw) || {}}; } catch { return null; }
  }
  function adoptSaved(saved) {
    confirmed = unique(Array.isArray(saved.confirmed) ? saved.confirmed : []);
    pending = identity ? unique(Array.isArray(saved.pending) ? saved.pending : []) : [];
    const confirmedIds = new Set(confirmed.map(row => row.id));
    pending = pending.filter(row => !confirmedIds.has(row.id));
    base = Object.fromEntries(Object.entries(saved.base || {}).filter(([key, stats]) => validKey(key) && stats && Number.isSafeInteger(stats.attempts) && stats.attempts >= 0 && validDate(stats.lastAttemptAt)));
    baseDays = Object.fromEntries(Object.entries(saved.baseDays || {}).filter(([date, day]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && day && Number.isSafeInteger(day.total) && Number.isSafeInteger(day.correct) && Array.isArray(day.uniqueKeys) && Array.isArray(day.listeningKeys)));
    plans = saved.plans && typeof saved.plans === 'object' && !Array.isArray(saved.plans) ? saved.plans : {};
  }
  function synchronizeSaved() {
    const saved = readSaved(identity?.id);
    if (!saved || saved.raw === savedText) return false;
    // Every local mutation is persisted synchronously. A changed bucket therefore
    // includes our previous writes plus another tab's newer events/compaction.
    // Adopt one complete baseline; combining compacted counters would count twice.
    adoptSaved(saved.data);
    savedText = saved.raw;
    return true;
  }
  function persist() {
    // Compact confirmed history into per-item statistics. Never discard unsynced attempts.
    const ordered = unique(confirmed), firstPending = [...pending].sort(chronological)[0];
    const beforePending = firstPending ? ordered.filter(event => chronological(event, firstPending) < 0).length : ordered.length;
    const overflow = Math.min(Math.max(0, ordered.length - CACHE_LIMIT), beforePending);
    const compactBase = statistics(ordered.slice(0, overflow), base);
    const compactDays = Object.fromEntries(Object.entries(baseDays).map(([date, day]) => [date, {...day, uniqueKeys:[...day.uniqueKeys], listeningKeys:[...day.listeningKeys]}]));
    for (const event of ordered.slice(0, overflow)) {
      const date = dayKey(event.occurredAt), day = compactDays[date] || {total:0, correct:0, uniqueKeys:[], listeningKeys:[]};
      day.total++;
      day.correct += Number(event.correct);
      if (!day.uniqueKeys.includes(event.itemKey)) day.uniqueKeys.push(event.itemKey);
      if (event.kind === 'listening' && !day.listeningKeys.includes(event.itemKey)) day.listeningKeys.push(event.itemKey);
      compactDays[date] = day;
    }
    const recentDays = Object.fromEntries(Object.entries(compactDays).sort(([a], [b]) => b.localeCompare(a)).slice(0, 31));
    const recentPlans = Object.fromEntries(Object.entries(plans).sort(([a], [b]) => b.localeCompare(a)).slice(0, 7));
    try {
      const encoded = JSON.stringify({version:1, confirmed:ordered.slice(overflow), pending, base:compactBase, baseDays:recentDays, plans:recentPlans});
      localStorage.setItem(bucket(identity?.id), encoded);
      savedText = encoded;
      storageError = false;
    } catch { storageError = true; }
  }
  function hydrate() {
    const saved = readSaved(identity?.id);
    adoptSaved(saved?.data || {});
    savedText = saved?.raw ?? null;
    error = '';
    storageError = false;
  }
  function getSnapshot() {
    synchronizeSaved();
    const events = allEvents(), stats = statistics(events), date = dayKey();
    const todayEvents = events.filter(event => dayKey(event.occurredAt) === date);
    const previousToday = baseDays[date] || {total:0, correct:0, uniqueKeys:[]};
    return {
      signedIn:!!identity, userId:identity?.id || null, loadState, error, storageError,
      pendingCount:pending.length, historyTruncated:Object.keys(base).length > 0,
      events:events.map(event => ({...event, pending:pending.some(row => row.id === event.id)})), stats,
      unresolvedMistakes:Object.values(stats).filter(item => item.unresolved).sort((a, b) => Date.parse(b.lastIncorrectAt) - Date.parse(a.lastIncorrectAt)),
      today:{date, total:previousToday.total + todayEvents.length, correct:previousToday.correct + todayEvents.filter(event => event.correct).length, uniqueKeys:[...new Set([...previousToday.uniqueKeys, ...todayEvents.map(event => event.itemKey)])]}
    };
  }
  function announce() { window.dispatchEvent(new CustomEvent('learningchange', {detail:getSnapshot()})); }
  function failure(problem) {
    if (problem?.code === '42P01' || problem?.code === 'PGRST205') return 'Learning history cloud setup is not ready. Practice is saved on this device.';
    return 'Learning history is saved on this device. Retry sync when connected.';
  }
  async function flush() {
    synchronizeSaved();
    if (!identity || navigator.onLine === false || !pending.length) return;
    if (activeFlush?.epoch === epoch) return activeFlush.promise;
    const mine = epoch, owner = identity.id, client = identity.client;
    const job = {epoch:mine, promise:null};
    activeFlush = job;
    job.promise = (async () => {
      while (mine === epoch && navigator.onLine !== false) {
        synchronizeSaved();
        if (!pending.length) break;
        const batch = pending.slice(0, 200);
        try {
          const result = await client.from('study_attempts').upsert(batch.map(row => ({id:row.id, user_id:owner, item_key:row.itemKey, kind:row.kind, correct:row.correct, occurred_at:row.occurredAt})), {onConflict:'id', ignoreDuplicates:true});
          if (mine !== epoch) return;
          if (result.error) throw result.error;
          synchronizeSaved();
          const savedIds = new Set(batch.map(row => row.id));
          const waitingIds = new Set(pending.map(row => row.id));
          // A second tab may already have confirmed and compacted this batch.
          // Only promote rows still waiting; never reintroduce compacted events.
          confirmed = unique([...confirmed, ...batch.filter(row => waitingIds.has(row.id))]);
          pending = pending.filter(row => !savedIds.has(row.id));
          error = '';
          persist();
          announce();
        } catch (problem) {
          if (mine === epoch) { synchronizeSaved(); error = pending.length ? failure(problem) : ''; persist(); announce(); }
          return;
        }
      }
    })();
    try { await job.promise; } finally { if (activeFlush === job) activeFlush = null; }
  }
  async function refresh() {
    synchronizeSaved();
    if (!identity) { loadState = 'ready'; announce(); return getSnapshot(); }
    const mine = epoch, revision = ++refreshRevision, owner = identity.id, client = identity.client;
    loadState = confirmed.length || Object.keys(base).length ? 'cached' : 'loading';
    announce();
    await flush();
    if (mine !== epoch || revision !== refreshRevision) return getSnapshot();
    if (navigator.onLine === false) { loadState = 'cached'; error = failure(); announce(); return getSnapshot(); }
    try {
      const remote = [];
      for (let offset = 0; ; offset += PAGE_SIZE) {
        const result = await client.from('study_attempts').select('id,user_id,item_key,kind,correct,occurred_at').eq('user_id', owner).order('occurred_at', {ascending:true}).order('id', {ascending:true}).range(offset, offset + PAGE_SIZE - 1);
        if (mine !== epoch || revision !== refreshRevision) return getSnapshot();
        if (result.error) throw result.error;
        const rows = Array.isArray(result.data) ? result.data : [];
        for (const row of rows) if (row.user_id === owner) remote.push({id:row.id, itemKey:row.item_key, kind:row.kind, correct:row.correct, occurredAt:row.occurred_at});
        if (rows.length < PAGE_SIZE) break;
      }
      // Merge attempts submitted while a read was in flight; a stale response cannot erase them.
      synchronizeSaved();
      confirmed = unique([...remote, ...confirmed]);
      base = {};
      baseDays = {};
      const savedIds = new Set(confirmed.map(row => row.id));
      pending = pending.filter(row => !savedIds.has(row.id));
      loadState = 'ready';
      if (!pending.length) error = '';
      persist();
      announce();
    } catch (problem) {
      if (mine === epoch && revision === refreshRevision) { loadState = confirmed.length || Object.keys(base).length ? 'cached' : 'error'; error = failure(problem); announce(); }
    }
    return getSnapshot();
  }
  function setIdentity(next) {
    const normalized = next && typeof next.id === 'string' && next.client ? {id:next.id, client:next.client} : null;
    if (normalized?.id === identity?.id && !!normalized === !!identity) {
      if (normalized) identity.client = normalized.client;
      return Promise.resolve(getSnapshot());
    }
    epoch++;
    refreshRevision++;
    identity = normalized;
    hydrate();
    loadState = identity ? 'loading' : 'ready';
    announce();
    return identity ? refresh() : Promise.resolve(getSnapshot());
  }
  function record({itemKey, kind, correct} = {}) {
    if (!validKey(itemKey) || !KINDS.has(kind) || typeof correct !== 'boolean') throw new TypeError('A valid item key, practice kind, and answer result are required.');
    synchronizeSaved();
    let id;
    if (typeof crypto.randomUUID === 'function') id = crypto.randomUUID();
    else {
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      bytes[6] = bytes[6] & 15 | 64;
      bytes[8] = bytes[8] & 63 | 128;
      const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
      id = `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
    }
    // A remote device's incorrect future clock must not change the time of this attempt.
    lastRecordedAt = Math.max(Date.now(), lastRecordedAt + 1);
    const occurredAt = new Date(lastRecordedAt).toISOString();
    const event = {id, itemKey, kind, correct, occurredAt};
    if (identity) pending.push(event); else confirmed.push(event);
    persist();
    announce();
    void flush();
    return {...event};
  }
  function buildDailyPlan(lessons, completedKeys = [], value) {
    synchronizeSaved();
    const date = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : dayKey(value);
    const now = value === undefined ? Date.now() : new Date(`${date}T23:59:59`).getTime();
    const cards = [];
    for (const lesson of Array.isArray(lessons) ? lessons : []) {
      if (!lesson || typeof lesson.id !== 'string' || !Array.isArray(lesson.cards)) continue;
      lesson.cards.forEach((_, index) => { const key = `${lesson.id}:${index}`; if (validKey(key)) cards.push({key, lessonId:lesson.id, index}); });
    }
    const byKey = new Map(cards.map(item => [item.key, item])), stats = statistics(), existing = new Set(completedKeys);
    const category = item => stats[item.key]?.unresolved ? 'mistake' : !stats[item.key]?.attempts && !existing.has(item.key) ? 'new' : 'review';
    const groups = {
      mistake:cards.filter(item => category(item) === 'mistake').sort((a, b) => Date.parse(stats[a.key].lastIncorrectAt) - Date.parse(stats[b.key].lastIncorrectAt)),
      new:cards.filter(item => category(item) === 'new'),
      review:cards.filter(item => category(item) === 'review' && (!stats[item.key]?.dueAt || Date.parse(stats[item.key].dueAt) <= now)).sort((a,b) => (Date.parse(stats[a.key]?.dueAt) || 0) - (Date.parse(stats[b.key]?.dueAt) || 0))
    };
    const selected = [], seen = new Set();
    const add = (item, kind) => { if (selected.length < 15 && !seen.has(item.key)) { selected.push({...item, category:kind || category(item)}); seen.add(item.key); } };
    if (Array.isArray(plans[date])) {
      for (const saved of plans[date]) if (byKey.has(saved?.key)) add(byKey.get(saved.key), ['new','review','mistake'].includes(saved.category) ? saved.category : undefined);
    }
    if (!selected.length) {
      // Reserve the mistake quota before filling other groups so a review cannot consume it.
      const initial = [...groups.new.slice(0,5), ...groups.review.slice(0,7), ...groups.mistake.slice(0,3)];
      initial.forEach(item => add(item));
    }
    for (const item of [...groups.mistake, ...groups.review, ...groups.new, ...cards]) add(item);
    plans[date] = selected.map(({key,category:kind}) => ({key,category:kind}));
    persist();
    const done = new Set(allEvents().filter(event => event.kind === 'listening' && dayKey(event.occurredAt) === date).map(event => event.itemKey));
    for (const key of baseDays[date]?.listeningKeys || []) done.add(key);
    // Compacted history can still identify a card practised today.
    for (const item of Object.values(base)) if (item.kind === 'listening' && dayKey(item.lastAttemptAt) === date) done.add(item.itemKey);
    const keys = selected.map(item => item.key), completed = keys.filter(key => done.has(key));
    return {date, target:15, keys, items:selected, completedKeys:completed, completedCount:completed.length};
  }
  hydrate();
  window.NihongoLearning = {setIdentity, record, getSnapshot, refresh, getItemStats:itemKey => {synchronizeSaved(); return {...(statistics()[itemKey] || emptyStats(itemKey))};}, buildDailyPlan};
  window.addEventListener('storage', event => {
    if ((event.key === bucket(identity?.id) || event.key === null) && synchronizeSaved()) {
      announce();
      if (identity) void flush();
    }
  });
  window.addEventListener('online', () => { if (identity) void refresh(); });
})();
