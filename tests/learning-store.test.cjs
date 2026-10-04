const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {webcrypto} = require('node:crypto');
const source = fs.readFileSync(path.join(__dirname, '../dist/learning-store.js'), 'utf8');
const wait = () => new Promise(resolve => setImmediate(resolve));
const deferred = () => { let resolve; const promise = new Promise(done => { resolve = done; }); return {promise, resolve}; };
const id = n => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const row = (n, owner, key, correct, date = '2026-10-01T08:00:00.000Z', kind = 'listening') => ({id:id(n), user_id:owner, item_key:key, kind, correct, occurred_at:date});

function server() {
  const rows = new Map(), reads = [], writes = [];
  let holdReads = false, holdWrites = false, writeError = null, readError = null;
  const client = {from(table) {
    assert.equal(table, 'study_attempts');
    return {
      select() {
        let owner;
        const query = {
          eq(column, value) { assert.equal(column, 'user_id'); owner = value; return query; },
          order() { return query; },
          range(first, last) {
            const task = {owner, first, last, ...deferred()}; reads.push(task);
            task.finish = (data, error = readError) => task.resolve({data:data || [...rows.values()].filter(item => item.user_id === owner).sort((a,b) => a.occurred_at.localeCompare(b.occurred_at) || a.id.localeCompare(b.id)).slice(first,last+1), error});
            if (!holdReads) task.finish();
            return task.promise;
          }
        };
        return query;
      },
      upsert(data, options) {
        assert.deepEqual({...options}, {onConflict:'id', ignoreDuplicates:true});
        const task = {data:JSON.parse(JSON.stringify(data)), ...deferred()}; writes.push(task);
        task.finish = (error = writeError, commit = !error) => {
          if (commit) for (const event of task.data) if (!rows.has(event.id)) rows.set(event.id,event);
          task.resolve({data:null,error});
        };
        if (!holdWrites) task.finish();
        return task.promise;
      }
    };
  }};
  return {client,rows,reads,writes,setHoldReads:value => {holdReads = value;},setHoldWrites:value => {holdWrites = value;},setWriteError:value => {writeError = value;},setReadError:value => {readError = value;}};
}

function setup({saved = new Map(), clock = Date.parse('2026-10-04T09:00:00Z')} = {}) {
  const listeners = new Map(), events = [];
  const window = {
    addEventListener(name, callback) { listeners.set(name, callback); },
    dispatchEvent(event) { events.push(event); listeners.get(event.type)?.(event); }
  };
  class TestDate extends Date { constructor(...args) { super(...(args.length ? args : [clock])); } static now() { return clock; } }
  const navigator = {onLine:true};
  const context = {window, navigator, crypto:webcrypto, Date:TestDate, Uint8Array, console, CustomEvent:class { constructor(type, options) {this.type=type;this.detail=options.detail;} }, localStorage:{getItem:key=>saved.get(key) || null, setItem:(key,value)=>saved.set(key,value)}};
  vm.runInNewContext(source, context);
  return {store:window.NihongoLearning, saved, events, navigator, setClock:value=>{clock=Date.parse(value);}, fire:(name,event)=>listeners.get(name)?.(event)};
}
const card = (itemKey, correct = true, kind = 'listening') => ({itemKey, correct, kind});
const lessons = [{id:'lesson',cards:Array.from({length:45},()=>({jp:'あ'}))}];

test('guest attempts stay local and never migrate into a signed-in account automatically', async () => {
  const app=setup(), cloud=server();
  app.store.record(card('lesson:1',false));
  assert.equal(app.store.getItemStats('lesson:1').unresolved,true);
  await app.store.setIdentity({id:'alice',client:cloud.client});
  assert.equal(app.store.getSnapshot().events.length,0);
  assert.equal(cloud.writes.length,0);
  await app.store.setIdentity(null);
  assert.equal(app.store.getItemStats('lesson:1').incorrect,1);
});

test('account identity changes isolate pending writes and late responses immediately', async () => {
  const app=setup(), cloud=server();
  await app.store.setIdentity({id:'alice',client:cloud.client});
  cloud.setHoldWrites(true);
  const alice=app.store.record(card('lesson:1',false));
  const loadingBob=app.store.setIdentity({id:'bob',client:cloud.client});
  assert.equal(app.store.getSnapshot().userId,'bob');
  assert.equal(app.store.getSnapshot().events.length,0);
  await loadingBob;
  const bob=app.store.record(card('lesson:2'));
  assert.equal(cloud.writes.length,2);
  assert.equal(cloud.writes[0].data[0].user_id,'alice');
  assert.equal(cloud.writes[1].data[0].user_id,'bob');
  cloud.writes[0].finish(); await wait();
  assert.deepEqual(Array.from(app.store.getSnapshot().events,event=>event.id),[bob.id]);
  cloud.writes[1].finish(); await wait();
  assert.equal(app.store.getSnapshot().pendingCount,0);
  const returningAlice=app.store.setIdentity({id:'alice',client:cloud.client});
  cloud.writes[2].finish(); await returningAlice;
  assert.equal(app.store.getSnapshot().events[0].id,alice.id);
});

test('out-of-order refresh responses never replace newer state or submitted attempts', async () => {
  const app=setup(), cloud=server();
  await app.store.setIdentity({id:'alice',client:cloud.client});
  cloud.setHoldReads(true);
  const first=app.store.refresh(); await wait();
  const second=app.store.refresh(); await wait();
  const recent=row(11,'alice','lesson:11',false);
  cloud.reads[2].finish([recent]); await second;
  const submitted=app.store.record(card('lesson:12')); await wait();
  cloud.reads[1].finish([row(10,'alice','lesson:10',true)]); await first;
  const keys=Array.from(app.store.getSnapshot().events,event=>event.itemKey);
  assert.ok(keys.includes('lesson:11'));
  assert.ok(keys.includes(submitted.itemKey));
  assert.ok(!keys.includes('lesson:10'));
});

test('a server-committed attempt with a lost response retries the same UUID only once', async () => {
  const app=setup(), cloud=server();
  await app.store.setIdentity({id:'alice',client:cloud.client});
  cloud.setHoldWrites(true);
  const attempt=app.store.record(card('lesson:4',false));
  cloud.writes[0].finish({message:'Network response lost'},true); await wait();
  assert.equal(app.store.getSnapshot().pendingCount,1);
  cloud.setHoldWrites(false);
  await app.store.refresh();
  assert.equal(cloud.writes[1].data[0].id,attempt.id);
  assert.equal(cloud.rows.size,1);
  assert.equal(app.store.getItemStats('lesson:4').attempts,1);
  assert.equal(app.store.getSnapshot().pendingCount,0);
});

test('multiple mistakes remain separate and a later correct attempt resolves only its own item', () => {
  const app=setup();
  app.store.record(card('lesson:1',false));
  app.store.record(card('lesson:2',false));
  app.store.record(card('grammar:topic:0',false,'grammar'));
  app.store.record(card('lesson:1'));
  assert.equal(app.store.getItemStats('lesson:1').unresolved,false);
  assert.equal(app.store.getItemStats('lesson:2').unresolved,true);
  assert.equal(app.store.getItemStats('grammar:topic:0').unresolved,true);
  assert.equal(app.store.getSnapshot().unresolvedMistakes.length,2);
});

test('review spacing advances 1/3/7/14/30 days, resets after error, and a first success is not mastery', () => {
  const app=setup();
  for (const [index,days] of [1,3,7,14,30,30].entries()) {
    const event=app.store.record(card('lesson:1'));
    const stats=app.store.getItemStats('lesson:1');
    assert.equal((Date.parse(stats.dueAt)-Date.parse(event.occurredAt))/86400000,days);
    assert.equal(stats.mastered,index>=2);
  }
  app.store.record(card('lesson:1',false));
  assert.equal(app.store.getItemStats('lesson:1').streak,0);
  assert.equal(app.store.getItemStats('lesson:1').mastered,false);
  assert.equal(app.store.getItemStats('lesson:1').unresolved,true);
  const event=app.store.record(card('lesson:1'));
  assert.equal(Date.parse(app.store.getItemStats('lesson:1').dueAt)-Date.parse(event.occurredAt),86400000);
});

test('daily plan targets 5 new, 7 due and 3 unresolved mistakes with 15 distinct stable cards', async () => {
  const app=setup(), cloud=server();
  for(let index=0;index<10;index++) cloud.rows.set(id(index+1),row(index+1,'alice',`lesson:${index}`,true));
  for(let index=10;index<15;index++) cloud.rows.set(id(index+1),row(index+1,'alice',`lesson:${index}`,false));
  await app.store.setIdentity({id:'alice',client:cloud.client});
  const plan=app.store.buildDailyPlan(lessons,[]);
  assert.equal(new Set(plan.keys).size,15);
  for(const [category,count] of [['new',5],['review',7],['mistake',3]])assert.equal(plan.items.filter(item=>item.category===category).length,count);
  app.store.record(card(plan.keys[0],false)); await wait();
  assert.deepEqual(Array.from(app.store.buildDailyPlan(lessons,[]).keys),Array.from(plan.keys));
  assert.equal(app.store.buildDailyPlan(lessons,[]).completedCount,1);
  const reloaded=setup({saved:app.saved}); await reloaded.store.setIdentity({id:'alice',client:cloud.client});
  assert.deepEqual(Array.from(reloaded.store.buildDailyPlan(lessons,[]).keys),Array.from(plan.keys));
  assert.equal(app.events.filter(event=>event.type==='learningchange').length>0,true);
});

test('fully reviewed lessons still provide 15 cards and old progress does not imply mastery', () => {
  const app=setup(), keys=Array.from({length:45},(_,index)=>`lesson:${index}`);
  const before=app.events.length;
  const plan=app.store.buildDailyPlan(lessons,keys);
  assert.equal(plan.keys.length,15);
  assert.equal(plan.items.every(item=>item.category==='review'),true);
  assert.equal(app.store.getItemStats('lesson:0').mastered,false);
  assert.equal(app.events.length,before,'rendering the plan does not dispatch recursively');
});

test('daily completion only counts this local day and listening keys, with account-separated plans', async () => {
  const app=setup(), cloud=server();
  app.setClock('2026-10-03T08:00:00Z');
  app.store.record(card('lesson:0'));
  app.setClock('2026-10-04T08:00:00Z');
  const plan=app.store.buildDailyPlan(lessons,[]);
  app.store.record(card(plan.keys[0],false));
  app.store.record(card(plan.keys[1],true,'conversation'));
  assert.equal(app.store.buildDailyPlan(lessons,[]).completedCount,1);
  await app.store.setIdentity({id:'alice',client:cloud.client});
  assert.equal(app.store.buildDailyPlan(lessons,[]).completedCount,0);
  await app.store.setIdentity(null);
  assert.equal(app.store.buildDailyPlan(lessons,[]).completedCount,1);
});

test('missing schema reports device-only saving and retains pending attempts over reload', async () => {
  const app=setup(), cloud=server();
  cloud.setReadError({code:'PGRST205'}); cloud.setWriteError({code:'PGRST205'});
  await app.store.setIdentity({id:'alice',client:cloud.client});
  app.store.record(card('lesson:3')); await wait();
  assert.match(app.store.getSnapshot().error,/setup is not ready/);
  assert.equal(app.store.getSnapshot().pendingCount,1);
  const reloaded=setup({saved:app.saved});
  await reloaded.store.setIdentity({id:'alice',client:cloud.client});
  assert.equal(reloaded.store.getSnapshot().pendingCount,1);
  assert.equal(reloaded.store.getItemStats('lesson:3').attempts,1);
});

test('confirmed history compaction preserves item statistics, while pending attempts are never capped', async () => {
  const saved=new Map(), events=Array.from({length:3010},(_,index)=>({id:id(index+1),itemKey:'lesson:0',kind:'listening',correct:true,occurredAt:new Date(Date.parse('2026-01-01T00:00:00Z')+index*1000).toISOString()}));
  saved.set('nihongo-learning-v1:guest',JSON.stringify({confirmed:events}));
  const app=setup({saved});
  app.store.buildDailyPlan(lessons,[]);
  const cached=JSON.parse(saved.get('nihongo-learning-v1:guest'));
  assert.equal(cached.confirmed.length,3000);
  assert.equal(cached.base['lesson:0'].attempts,10);
  const reloaded=setup({saved});
  assert.equal(reloaded.store.getItemStats('lesson:0').attempts,3010);
  reloaded.setClock('2026-01-01T12:00:00Z');
  assert.equal(reloaded.store.getSnapshot().today.total,3010);
  assert.equal(reloaded.store.getSnapshot().today.correct,3010);
  saved.set('nihongo-learning-v1:alice',JSON.stringify({pending:events}));
  const offline=setup({saved}), cloud=server(); offline.navigator.onLine=false;
  await offline.store.setIdentity({id:'alice',client:cloud.client});
  offline.store.buildDailyPlan(lessons,[]);
  assert.equal(JSON.parse(saved.get('nihongo-learning-v1:alice')).pending.length,3010);
});

test('invalid attempts are rejected before any storage or network side effect', () => {
  const app=setup();
  assert.throws(()=>app.store.record(card('',true)));
  assert.throws(()=>app.store.record(card('lesson:1','yes')));
  assert.throws(()=>app.store.record(card('lesson:1',true,'automatic')));
  assert.equal(app.store.getSnapshot().events.length,0);
  assert.equal(app.saved.size,0);
});

test('a stale guest tab cannot erase another tab’s attempts when it renders or records', () => {
  const saved=new Map(), first=setup({saved}), second=setup({saved});
  first.store.record(card('lesson:1',false));
  second.store.buildDailyPlan(lessons,[]);
  assert.equal(setup({saved}).store.getItemStats('lesson:1').incorrect,1);
  second.store.record(card('lesson:2'));
  first.store.record(card('lesson:3',false));
  const reloaded=setup({saved});
  assert.equal(reloaded.store.getSnapshot().events.length,3);
  assert.equal(reloaded.store.getSnapshot().unresolvedMistakes.length,2);
  second.fire('storage',{key:'nihongo-learning-v1:guest'});
  assert.equal(second.events.at(-1).detail.events.length,3);
});

test('offline account tabs merge pending attempts without copying them to another account', async () => {
  const saved=new Map(), first=setup({saved}), second=setup({saved}), cloud=server();
  first.navigator.onLine=false; second.navigator.onLine=false;
  await first.store.setIdentity({id:'alice',client:cloud.client});
  await second.store.setIdentity({id:'alice',client:cloud.client});
  first.store.record(card('lesson:1',false));
  second.store.buildDailyPlan(lessons,[]);
  second.store.record(card('lesson:2'));
  first.store.record(card('lesson:3'));
  assert.equal(JSON.parse(saved.get('nihongo-learning-v1:alice')).pending.length,3);
  assert.equal(second.store.getSnapshot().pendingCount,3);
  await second.store.setIdentity({id:'bob',client:cloud.client});
  assert.equal(second.store.getSnapshot().events.length,0);
  assert.equal(JSON.parse(saved.get('nihongo-learning-v1:alice')).pending.length,3);
});

test('stale tabs adopt compacted statistics instead of adding the same history twice', () => {
  const saved=new Map(), events=Array.from({length:3010},(_,index)=>({id:id(index+1),itemKey:'lesson:0',kind:'listening',correct:true,occurredAt:new Date(Date.parse('2026-10-01T08:00:00Z')+index).toISOString()}));
  saved.set('nihongo-learning-v1:guest',JSON.stringify({confirmed:events}));
  const first=setup({saved}), second=setup({saved});
  first.store.buildDailyPlan(lessons,[]);
  assert.equal(JSON.parse(saved.get('nihongo-learning-v1:guest')).base['lesson:0'].attempts,10);
  second.store.record(card('lesson:0'));
  first.setClock('2026-10-04T09:00:01Z');
  first.store.record(card('lesson:0',false));
  const reloaded=setup({saved});
  assert.equal(reloaded.store.getItemStats('lesson:0').attempts,3012);
  assert.equal(reloaded.store.getItemStats('lesson:0').incorrect,1);
  assert.equal(reloaded.store.getItemStats('lesson:0').unresolved,true);
});

test('a late flush never reintroduces an attempt another tab has synced and compacted', async () => {
  const saved=new Map(), cloud=server();
  const events=Array.from({length:3010},(_,index)=>({id:id(index+1),itemKey:'lesson:0',kind:'listening',correct:true,occurredAt:new Date(Date.parse('2026-10-01T08:00:00Z')+index).toISOString()}));
  const waiting={id:id(10000),itemKey:'lesson:0',kind:'listening',correct:false,occurredAt:'2026-09-30T08:00:00Z'};
  saved.set('nihongo-learning-v1:alice',JSON.stringify({confirmed:events,pending:[waiting]}));
  for(const event of events) cloud.rows.set(event.id,{id:event.id,user_id:'alice',item_key:event.itemKey,kind:event.kind,correct:event.correct,occurred_at:event.occurredAt});
  cloud.setHoldWrites(true);
  const first=setup({saved}), second=setup({saved});
  const firstLoad=first.store.setIdentity({id:'alice',client:cloud.client});
  const secondLoad=second.store.setIdentity({id:'alice',client:cloud.client});
  assert.equal(cloud.writes.length,2);
  cloud.writes[1].finish(); await secondLoad;
  assert.equal(JSON.parse(saved.get('nihongo-learning-v1:alice')).pending.length,0);
  assert.equal(JSON.parse(saved.get('nihongo-learning-v1:alice')).base['lesson:0'].attempts,11);
  cloud.writes[0].finish(); await firstLoad;
  assert.equal(first.store.getItemStats('lesson:0').attempts,3011);
  assert.equal(first.store.getSnapshot().pendingCount,0);
  assert.equal(first.events.some(event=>(event.detail.stats['lesson:0']?.attempts||0)>3011),false);
  assert.equal(cloud.writes.length,2);
});
