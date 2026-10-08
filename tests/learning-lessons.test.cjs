'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../dist/learning-lessons.js'), 'utf8');
const context = { window: {}, document: { readyState: 'loading', addEventListener() {} }, module: { exports: {} } };
vm.runInNewContext(source, context);
const { matchesAnswer, firstOutcome } = context.module.exports;

test('sentence checks require correct Japanese order and every token', () => {
  assert.equal(matchesAnswer(['私', 'は', '学生', 'です', '。'], '私は学生です。'), true);
  assert.equal(matchesAnswer(['私', '学生', 'は', 'です', '。'], '私は学生です。'), false);
  assert.equal(matchesAnswer(['私', 'は', '学生', '。'], '私は学生です。'), false);
  assert.equal(matchesAnswer(['私', 'は', '先生', 'です', '。'], '私は学生です。'), false);
});

test('a corrected answer cannot erase an earlier mistake within the same attempt', () => {
  const attempt = { recorded: false };
  assert.equal(firstOutcome(attempt, false), false);
  assert.equal(firstOutcome(attempt, false), null);
  assert.equal(firstOutcome(attempt, true), null);
  assert.equal(firstOutcome({ recorded: false }, true), true);
});

test('showing the answer consumes the attempt, so copying it cannot clear review', () => {
  const attempt = { recorded: false };
  assert.equal(firstOutcome(attempt, false), false);
  assert.equal(firstOutcome(attempt, true), null);
});

function session({stats = {}, sync = {}, learningAudio = {provider:'ElevenLabs',voice:'Koichi Yashiro – Deep Cinematic Voice',clips:{'私は学生です。':'audio/koichi/identity.mp3','こんにちは。':'audio/koichi/greeting.mp3'}}} = {}) {
  const listeners = new Map(), nodes = new Map(), stopped = [], revoked = [], attempts = [], microphoneRequests = [], captures = [], translations = {}, speechCalls = [], rates = [], speechStops = [], speechManifests = [];
  let language = 'en';
  const listen = (type, listener) => { if (!listeners.has(type)) listeners.set(type, []); listeners.get(type).push(listener); };
  function node() { const events=new Map(); return { addEventListener(type, callback) { if(!events.has(type))events.set(type,[]);events.get(type).push(callback); }, fire(type) { for(const callback of events.get(type)||[])callback({target:this}); }, value: '', children: [], dataset: {}, classList: { toggle() {} }, get innerHTML() { return this.html || ''; }, set innerHTML(value) { this.html=value; this.renderCount=(this.renderCount || 0)+1; }, replaceChildren() { this.children = []; }, append(child) { this.children.push(child); }, pause() {}, load() {}, removeAttribute() {}, setAttribute() {}, focus() {}, querySelector() { return null; } }; }
  const get = id => { if (!nodes.has(id)) nodes.set(id, node()); return nodes.get(id); };
  const document = { readyState: 'complete', hidden: false, addEventListener: listen, getElementById: get, createElement: node };
  class Capture {
    static isTypeSupported() { return true; }
    constructor(stream) { this.stream = stream; this.mimeType = 'audio/webm'; this.state = 'inactive'; captures.push(this); }
    start() { this.state = 'recording'; }
    stop() { this.state = 'inactive'; this.ondataavailable?.({ data: new Blob(['test recording']) }); this.onstop?.(); }
  }
  const dispatch = (type, detail) => { for (const listener of listeners.get(type) || []) listener({ detail }); };
  const snapshot = () => ({signedIn:false,loadState:'ready',pendingCount:0,error:'',storageError:false,...sync,stats});
  const window = {
    addEventListener: listen,
    NihongoI18n: { register(values) { Object.assign(translations, values); }, get() { return language; }, t(key, params = {}) { return (translations[key]?.[language] || key).replace(/\{(\w+)\}/g, (_, name) => params[name] ?? ''); } },
    MediaRecorder: Capture,
    speechSynthesis: { getVoices() { return [{name:'Kyoko',voiceURI:'kyoko',lang:'ja-JP'},{name:'Eddy',voiceURI:'eddy',lang:'ja-JP'}]; } },
    NihongoSpeech: class { constructor(options) { speechManifests.push(options.clips); } stop() { speechStops.push(true); } setRate(rate) { rates.push(rate); } play(text,options) { speechCalls.push({text,options}); } },
    NIHONGO_AUDIO: {clips:{'私は学生です。':'audio/kokoro/identity.mp3','こんにちは。':'audio/kokoro/greeting.mp3'}},
    NIHONGO_LEARNING_AUDIO: learningAudio,
    NIHONGO_GRAMMAR: [{ id: 'identity', level: 'N5', title: { en: 'Identity', my: 'မိတ်ဆက်ခြင်း' }, explanation: { en: 'A polite statement.' }, pattern: 'A は B です。', example: { jp: '私は学生です。', reading: 'わたしは がくせいです。', meaning: { en: 'I am a student.' } }, exercise: { prompt: { en: 'Build the sentence.' }, tokens: ['私', 'は', '先生', 'です。'], answer: '私は先生です。' } }],
    NIHONGO_DIALOGUES: [{ id: 'greeting', level: 'N5', title: { en: 'Greeting' }, goal: { en: 'Say hello' }, turns: [
      { role: 'partner', jp: 'こんにちは。', reading: 'こんにちは。', meaning: { en: 'Hello.' } },
      { role: 'you', jp: 'こんにちは。', reading: 'こんにちは。', meaning: { en: 'Hello.' } }
    ] }],
    NihongoLearning: {
      record(event) { attempts.push(event); const item=stats[event.itemKey] || {attempts:0,correct:0}; item.attempts++; item.correct+=Number(event.correct); stats[event.itemKey]=item; dispatch('learningchange',snapshot()); },
      getItemStats(key) { return stats[key] || {attempts:0,correct:0}; },
      getSnapshot: snapshot
    },
    NihongoPractice: { navigate(view) { dispatch('practiceviewchange', { view }); } }
  };
  vm.runInNewContext(source, {
    window, document, navigator: { mediaDevices: { getUserMedia() { return new Promise(resolve => microphoneRequests.push(resolve)); } } },
    Blob, URL: { createObjectURL() { return 'blob:local-recording'; }, revokeObjectURL(url) { revoked.push(url); } },
    setTimeout, clearTimeout, setInterval, clearInterval
  });
  const incoming = () => ({ getTracks() { return [{ stop() { stopped.push(true); } }]; } });
  window.NihongoLessons.openConversation('greeting'); get('conversation-next').onclick();
  return { get, window, dispatch, incoming, stopped, revoked, attempts, microphoneRequests, captures, speechCalls, rates, speechStops, speechManifests,
    setHidden(value) { document.hidden=value; dispatch('visibilitychange'); },
    setLanguage(value) { language=value; dispatch('languagechange'); },
    setSync(value) { Object.assign(sync,value); dispatch('learningchange',snapshot()); }
  };
}

test('a delayed microphone permission is discarded after the user leaves the conversation', async () => {
  const app = session(), pending = app.get('conversation-record').onclick();
  app.dispatch('practiceviewchange', { view: 'practice' });
  app.microphoneRequests[0](app.incoming()); await pending;
  assert.equal(app.stopped.length, 1);
  assert.equal(app.attempts.length, 0);
});

test('an identity change discards a delayed microphone permission', async () => {
  const app = session(), pending = app.get('conversation-record').onclick();
  app.dispatch('identitychange', {});
  app.microphoneRequests[0](app.incoming()); await pending;
  assert.equal(app.stopped.length, 1);
  assert.equal(app.attempts.length, 0);
});

test('recordings are released when leaving and recording alone never saves completion', async () => {
  const app = session(), pending = app.get('conversation-record').onclick();
  app.microphoneRequests[0](app.incoming()); await pending;
  app.get('conversation-record').onclick();
  assert.equal(app.get('conversation-recording').src, 'blob:local-recording');
  assert.equal(app.attempts.length, 0);
  app.dispatch('practiceviewchange', { view: 'practice' });
  assert.deepEqual(app.revoked, ['blob:local-recording']);
  assert.equal(app.get('conversation-recording').hidden, true);
});

test('conversation completion is recorded only after the explicit final self-practice action', () => {
  const app = session();
  assert.equal(app.attempts.length, 0);
  app.get('conversation-next').onclick();
  assert.equal(app.attempts.length, 1);
  assert.equal(app.attempts[0].itemKey, 'conversation:greeting');
  assert.equal(app.attempts[0].kind, 'conversation');
  app.get('conversation-next').onclick();
  assert.equal(app.attempts.length, 1);
});

test('switching away cancels a pending microphone permission before it can record', async () => {
  const app=session(), request=app.get('conversation-record').onclick();
  app.setHidden(true);
  app.microphoneRequests[0](app.incoming()); await request;
  assert.equal(app.stopped.length,1);
  assert.equal(app.captures.length,0);
  assert.equal(app.get('conversation-record').disabled,false);
  assert.equal(app.get('conversation-record-status').textContent,'');
  assert.equal(app.attempts.length,0);
});

test('switching away stops an active microphone but preserves the clip for replay', async () => {
  const app=session(), request=app.get('conversation-record').onclick();
  app.microphoneRequests[0](app.incoming()); await request;
  assert.equal(app.captures[0].state,'recording');
  app.setHidden(true);
  assert.equal(app.captures[0].state,'inactive');
  assert.ok(app.stopped.length>0);
  assert.equal(app.get('conversation-recording').src,'blob:local-recording');
  assert.equal(app.get('conversation-recording').hidden,false);
  assert.deepEqual(app.revoked,[]);
  assert.equal(app.attempts.length,0);
  app.setHidden(false);
  app.get('conversation-next').onclick();
  assert.deepEqual(app.revoked,['blob:local-recording']);
  assert.equal(app.attempts.length,1);
});

test('language changes preserve the recording controls and never complete a conversation', async () => {
  const app=session(), request=app.get('conversation-record').onclick();
  app.microphoneRequests[0](app.incoming()); await request;
  app.setLanguage('my');
  assert.equal(app.get('conversation-record').textContent,'အသံသွင်းမှု ရပ်ပါ');
  assert.equal(app.get('conversation-next').disabled,true);
  assert.equal(app.captures[0].state,'recording');
  assert.equal(app.attempts.length,0);
  app.get('conversation-record').onclick();
  app.setLanguage('en');
  assert.equal(app.get('conversation-record').textContent,'Record again');
  assert.equal(app.get('conversation-recording').src,'blob:local-recording');
  app.dispatch('pagehide');
  assert.deepEqual(app.revoked,['blob:local-recording']);
});

test('grammar language changes preserve the first result; only a fresh attempt records a correction', () => {
  const app=session(); app.window.NihongoLessons.openGrammar('identity');
  const choose=words=>words.forEach(word=>app.get('sentence-bank').children.find(button=>button.textContent===word).onclick());
  choose(['先生','私','は','です。']);
  app.get('sentence-check').onclick();
  assert.equal(app.attempts.length,1); assert.equal(app.attempts[0].correct,false);
  app.setLanguage('my');
  assert.deepEqual(app.get('sentence-chosen').children.map(button=>button.textContent),['先生','私','は','です。']);
  while(app.get('sentence-chosen').children.some(button=>button.onclick)) app.get('sentence-chosen').children.find(button=>button.onclick).onclick();
  choose(['私','は','先生','です。']); app.get('sentence-check').onclick();
  assert.equal(app.attempts.length,1);
  assert.equal(app.get('sentence-check').disabled,true);
  app.get('sentence-retry').onclick();
  choose(['私','は','先生','です。']); app.get('sentence-check').onclick();
  assert.equal(app.attempts.length,2); assert.equal(app.attempts[1].correct,true);
  app.setLanguage('en'); app.get('sentence-check').onclick();
  assert.equal(app.attempts.length,2);
});

test('restored item history is visible and a fresh conversation completion updates its saved count', () => {
  const stats={'grammar:identity':{attempts:5,correct:3},'conversation:greeting':{attempts:2,correct:2}};
  const app=session({stats});
  assert.equal(app.get('grammar-history-summary').textContent,'5 attempts · 3 correct first answers');
  assert.equal(app.get('conversation-history-summary').textContent,'2 completed self-practice sessions');
  app.get('conversation-next').onclick();
  assert.equal(app.get('conversation-history-summary').textContent,'3 completed self-practice sessions');
  const reopened=session({stats});
  assert.equal(reopened.get('conversation-history-summary').textContent,'3 completed self-practice sessions');
  assert.equal(reopened.get('grammar-history-summary').textContent,'5 attempts · 3 correct first answers');
  reopened.setLanguage('my');
  assert.match(reopened.get('grammar-history-summary').textContent,/ဖြေဆိုမှု 5 ကြိမ်/);
  assert.match(reopened.get('conversation-history-summary').textContent,/3 ကြိမ်/);
});

test('history sync reports pending and device-only failures without rebuilding an active recording', async () => {
  const app=session({sync:{signedIn:true,loadState:'loading'}});
  assert.equal(app.get('conversation-save-status').textContent,'Loading your learning history…');
  const request=app.get('conversation-record').onclick();
  app.microphoneRequests[0](app.incoming()); await request;
  const renders=app.get('conversation-view').renderCount, button=app.get('conversation-record');
  app.setSync({loadState:'ready',pendingCount:2});
  assert.equal(app.get('conversation-save-status').textContent,'Saving 2 practice attempts…');
  assert.equal(app.get('grammar-save-status').textContent,'Saving 2 practice attempts…');
  app.setSync({error:'Learning history cloud setup is not ready. Practice is saved on this device.'});
  assert.equal(app.get('conversation-save-status').textContent,'Learning history cloud setup is not ready. Practice is saved on this device.');
  app.setSync({error:'',pendingCount:0});
  assert.equal(app.get('conversation-save-status').textContent,'Learning history saved to your account');
  app.setSync({storageError:true});
  assert.equal(app.get('conversation-save-status').textContent,'This browser cannot save learning history. Keep this tab open and allow site storage.');
  assert.equal(app.get('conversation-view').renderCount,renders);
  assert.equal(app.get('conversation-record'),button);
  assert.equal(app.captures[0].state,'recording');
  assert.equal(app.attempts.length,0);
  app.dispatch('pagehide');
});

test('grammar and conversations use only their dedicated manifest and never infer main-practice fallbacks', () => {
  const app=session();
  assert.equal(app.speechManifests.length,1);
  assert.deepEqual({...app.speechManifests[0]},app.window.NIHONGO_LEARNING_AUDIO.clips);
  assert.notEqual(app.speechManifests[0],app.window.NIHONGO_AUDIO.clips);
  app.window.NihongoLessons.openGrammar('identity'); app.get('grammar-listen').onclick();
  app.window.NihongoLessons.openConversation('greeting'); app.get('conversation-listen').onclick();
  assert.deepEqual(app.speechCalls.map(({text})=>app.speechManifests[0][text]),['audio/koichi/identity.mp3','audio/koichi/greeting.mp3']);
  for(const learningAudio of [null,{clips:{},fallbackClips:{}}]) {
    const missing=session({learningAudio});
    assert.equal(Object.keys(missing.speechManifests[0]).length,0,'missing dedicated clips must never reuse main-practice audio');
    for(const kind of ['grammar','conversation']) {
      missing.get(`${kind}-listen`).onclick();
      assert.equal(missing.get(`${kind}-audio-status`).textContent,'Lesson audio is unavailable. Please reload the page and try again.');
      assert.doesNotMatch(missing.get(`${kind}-view`).innerHTML,/learning-voice-credit/,'missing recordings must not claim a voice provider');
    }
    assert.equal(missing.speechCalls.length,0);
  }
});

test('explicit prerecorded Kokoro lines show their own provider while Koichi wins any overlap', () => {
  const learningAudio={
    clips:{'私は学生です。':'audio/koichi/identity.mp3','こんにちは。':'audio/koichi/greeting.mp3'},
    fallbackClips:{'こんにちは。':'audio/explicit/old-greeting.mp3','ありがとうございます。':'audio/explicit/thanks.mp3'}
  };
  const app=session({learningAudio});
  app.window.NIHONGO_DIALOGUES[0].turns[1]={role:'you',jp:'ありがとうございます。',reading:'ありがとうございます。',meaning:{en:'Thank you.'}};
  app.get('voice-select').value='kyoko'; app.get('speed').value='0.25';
  app.window.NihongoLessons.openConversation('greeting');
  assert.equal(app.speechManifests[0]['こんにちは。'],'audio/koichi/greeting.mp3');
  assert.match(app.get('conversation-view').innerHTML,/AI voice: Koichi Yashiro/);
  app.get('conversation-listen').onclick();
  assert.equal(app.get('conversation-audio-status').textContent,'Loading Koichi Japanese audio…');
  app.get('conversation-next').onclick();
  const markup=app.get('conversation-view').innerHTML;
  assert.match(markup,/<h3 class="learning-help learning-voice-credit">AI voice: Natural Japanese · Kokoro<\/h3>/);
  assert.doesNotMatch(markup,/Koichi Yashiro|elevenlabs\.io/);
  app.get('conversation-listen').onclick();
  const call=app.speechCalls.at(-1), callCount=app.speechCalls.length;
  assert.equal(app.speechManifests[0][call.text],'audio/explicit/thanks.mp3');
  assert.equal(call.options.voice,null); assert.equal(call.options.preferDevice,false); assert.equal(call.options.rate,0.25);
  assert.equal(app.get('conversation-audio-status').textContent,'Loading Natural Japanese audio…');
  call.options.onStart();
  assert.equal(app.get('conversation-audio-status').textContent,'Playing · Natural Japanese (AI voice)');
  call.options.onError();
  assert.equal(app.get('conversation-audio-status').textContent,'Natural Japanese audio could not play. Check your connection and tap Listen again.');
  assert.equal(app.speechCalls.length,callCount,'a failed recording cannot start another provider');
  app.get('conversation-listen').onclick();
  assert.equal(app.speechCalls.at(-1).text,call.text);
  assert.equal(app.speechManifests[0][app.speechCalls.at(-1).text],'audio/explicit/thanks.mp3');
  assert.equal(app.attempts.length,0);
});

test('grammar and both conversation roles use Koichi clips regardless of the device-voice selection', () => {
  const app=session(); app.get('speed').value='0.75';
  for(const voice of ['kyoko','eddy']) {
    app.get('voice-select').value=voice;
    app.window.NihongoLessons.openGrammar('identity');
    app.get('grammar-listen').onclick();
    app.window.NihongoLessons.openConversation('greeting');
    app.get('conversation-listen').onclick();
    app.get('conversation-next').onclick();
    app.get('conversation-listen').onclick();
  }
  assert.equal(app.speechCalls.length,6);
  for(const {options} of app.speechCalls) {
    assert.equal(options.voice,null);
    assert.equal(options.preferDevice,false);
    assert.equal(options.rate,0.75);
  }
  const before=app.speechStops.length;
  app.get('voice-select').fire('change');
  assert.equal(app.speechStops.length,before,'the unrelated voice picker cannot interrupt lesson clips');
  app.get('speed').value='0.25'; app.get('speed').fire('change');
  assert.deepEqual(app.rates,[0.25]);
});

test('Koichi-clip errors on both pages invite retry and never advertise another voice fallback', () => {
  const app=session();
  for(const kind of ['grammar','conversation']) {
    if(kind==='grammar') app.window.NihongoLessons.openGrammar('identity');
    else app.window.NihongoLessons.openConversation('greeting');
    const listen=app.get(`${kind}-listen`), status=app.get(`${kind}-audio-status`);
    listen.onclick();
    assert.equal(status.textContent,'Loading Koichi Japanese audio…');
    const failed=app.speechCalls.at(-1);
    failed.options.onStart();
    assert.equal(status.textContent,'Playing · Koichi Japanese (AI voice)');
    const callCount=app.speechCalls.length;
    failed.options.onError();
    assert.equal(status.textContent,'Koichi Japanese audio could not play. Check your connection and tap Listen again.');
    assert.equal(app.speechCalls.length,callCount,'a failed Koichi clip cannot silently start another recording');
    listen.onclick();
    assert.equal(status.textContent,'Loading Koichi Japanese audio…');
    assert.equal(app.speechCalls.at(-1).text,failed.text);
    assert.equal(app.speechCalls.at(-1).options.voice,null);
    app.speechCalls.at(-1).options.onEnd();
    assert.equal(status.textContent,'Ready to listen again.');
  }
  assert.equal(app.attempts.length,0);
});

test('explicit Natural Japanese fallback guidance and credit stay accurate in all five languages', () => {
  const app=session({learningAudio:{clips:{'私は学生です。':'audio/koichi/identity.mp3'},fallbackClips:{'こんにちは。':'audio/explicit/greeting.mp3'}}});
  const errors=new Set(),loading=new Set(),playing=new Set(),credits=new Set();
  for(const language of ['en','my','ko','vi','zh']) {
    app.setLanguage(language);
    const credit=app.get('conversation-view').innerHTML.match(/<h3 class="learning-help learning-voice-credit">(.*?)<\/h3>/)?.[1];
    assert.match(credit,/Natural Japanese · Kokoro/);
    assert.doesNotMatch(credit,/Koichi Yashiro|elevenlabs\.io/);
    credits.add(credit);
    app.get('conversation-listen').onclick(); loading.add(app.get('conversation-audio-status').textContent);
    app.speechCalls.at(-1).options.onStart(); playing.add(app.get('conversation-audio-status').textContent);
    app.speechCalls.at(-1).options.onError(); errors.add(app.get('conversation-audio-status').textContent);
  }
  assert.equal(loading.size,5); assert.equal(playing.size,5); assert.equal(errors.size,5); assert.equal(credits.size,5);
});

test('Koichi AI-voice status, retry guidance and a persistent attributed audio title appear in all five languages', () => {
  const app=session();
  for(const kind of ['grammar','conversation']) {
    if(kind==='grammar') app.window.NihongoLessons.openGrammar('identity');
    else app.window.NihongoLessons.openConversation('greeting');
    const errors=new Set(), loading=new Set(), playing=new Set(), credits=new Set();
    for(const language of ['en','my','ko','vi','zh']) {
      app.setLanguage(language);
      const markup=app.get(`${kind}-view`).innerHTML;
      const credit=markup.match(/<h3 class="learning-help learning-voice-credit">(.*?)<\/h3>/)?.[1];
      assert.ok(credit,'the audio has a semantic title with provider attribution before playback begins');
      assert.match(credit,/Koichi Yashiro · <a href="https:\/\/elevenlabs\.io" target="_blank" rel="noopener noreferrer">elevenlabs\.io<\/a>/);
      if(language==='en') assert.ok(credit.startsWith('AI voice: Koichi Yashiro'));
      credits.add(credit);
      const afterListen=markup.slice(markup.indexOf(`id="${kind}-listen"`));
      assert.ok(afterListen.indexOf('learning-voice-credit')<afterListen.indexOf(`id="${kind}-audio-status"`),'attribution follows the listen control');
      app.get(`${kind}-listen`).onclick();
      loading.add(app.get(`${kind}-audio-status`).textContent);
      app.speechCalls.at(-1).options.onStart(); playing.add(app.get(`${kind}-audio-status`).textContent);
      app.speechCalls.at(-1).options.onError(); errors.add(app.get(`${kind}-audio-status`).textContent);
      assert.equal(app.get(`${kind}-view`).innerHTML,markup,'playback status cannot remove persistent credit');
    }
    assert.equal(loading.size,5); assert.equal(playing.size,5); assert.equal(errors.size,5); assert.equal(credits.size,5);
  }
});
