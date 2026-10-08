'use strict';
(() => {
  const labels = {
    'Choose a grammar lesson': ['သဒ္ဒါသင်ခန်းစာ ရွေးပါ', '문법 수업 선택', 'Chọn bài ngữ pháp', '选择语法课'],
    'Choose a conversation': ['စကားပြောခန်း ရွေးပါ', '대화 선택', 'Chọn hội thoại', '选择对话'],
    'Pattern': ['ဝါကျပုံစံ', '문형', 'Mẫu câu', '句型'],
    'Example': ['ဥပမာ', '예문', 'Ví dụ', '例句'],
    'Listen to the example': ['ဥပမာကို နားထောင်ပါ', '예문 듣기', 'Nghe ví dụ', '听例句'],
    'Build the sentence': ['ဝါကျ တည်ဆောက်ပါ', '문장 만들기', 'Ghép câu', '组成句子'],
    'Tap words in order. Tap a chosen word to remove it.': ['စကားလုံးတွေကို အစဉ်လိုက် နှိပ်ပါ။ ရွေးထားတဲ့ စကားလုံးကို ပြန်နှိပ်ရင် ဖယ်ရှားပါမယ်။', '단어를 순서대로 누르세요. 선택한 단어를 누르면 취소됩니다.', 'Chọn từ theo thứ tự. Nhấn vào từ đã chọn để bỏ ra.', '按顺序点击词语，点击已选词语即可移除。'],
    'Your sentence': ['သင့်ဝါကျ', '내 문장', 'Câu của bạn', '你的句子'],
    'Word bank': ['စကားလုံးများ', '단어 목록', 'Các từ cho sẵn', '词语库'],
    'Choose words below': ['အောက်က စကားလုံးတွေ ရွေးပါ', '아래에서 단어를 선택하세요', 'Chọn từ bên dưới', '选择下面的词语'],
    'Check sentence': ['ဝါကျကို စစ်ပါ', '문장 확인', 'Kiểm tra câu', '检查句子'],
    'Try a fresh attempt': ['အစမှ ပြန်စမ်းပါ', '새로 도전하기', 'Làm lại từ đầu', '重新尝试'],
    'Show correct sentence': ['မှန်တဲ့ဝါကျကို ကြည့်ပါ', '정답 보기', 'Xem câu đúng', '显示正确句子'],
    'Correct on your first try. Well done!': ['ပထမအကြိမ်မှာ မှန်ပါတယ်။ ကောင်းပါတယ်။', '첫 시도에 맞혔어요. 잘했어요!', 'Đúng ngay lần đầu. Tốt lắm!', '第一次就答对了，做得好！'],
    'That order is not quite right. Try moving the words.': ['အစီအစဉ် မမှန်သေးပါ။ စကားလုံးတွေ ပြန်စီကြည့်ပါ။', '순서가 조금 달라요. 단어를 다시 배치해 보세요.', 'Thứ tự chưa đúng. Hãy sắp xếp lại.', '顺序还不对，请重新排列词语。'],
    'Correct now. Your earlier mistake stays in review until a fresh attempt.': ['အခု မှန်ပါတယ်။ အသစ်ပြန်မဖြေမချင်း အရင်အမှားကို ပြန်လေ့ကျင့်ရန် သိမ်းထားပါမယ်။', '이제 맞았어요. 이전 오답은 새로 도전할 때까지 복습에 남습니다.', 'Bây giờ đã đúng. Lỗi trước đó vẫn được giữ để ôn đến khi bạn làm lại từ đầu.', '现在答对了。之前的错误会保留在复习中，直到你重新独立作答。'],
    'Read the answer, then try a fresh attempt from memory.': ['အဖြေကို ဖတ်ပြီး မှတ်မိသလောက် အစမှ ပြန်စမ်းပါ။', '정답을 읽은 뒤 기억해서 새로 도전해 보세요.', 'Đọc đáp án rồi làm lại từ đầu theo trí nhớ.', '阅读答案后，请凭记忆重新尝试。'],
    'Listen, read, then build your own sentence.': ['နားထောင်၊ ဖတ်ပြီး ကိုယ်တိုင် ဝါကျတည်ဆောက်ပါ။', '듣고 읽은 다음 직접 문장을 만드세요.', 'Nghe, đọc rồi tự ghép câu.', '先听、再读，然后自己组成句子。'],
    'Partner': ['တစ်ဖက်လူ', '상대방', 'Người đối thoại', '对方'],
    'Your turn': ['သင့်အလှည့်', '내 차례', 'Đến lượt bạn', '轮到你了'],
    'Turn {current} of {total}': ['အလှည့် {current} / {total}', '{current} / {total} 차례', 'Lượt {current} / {total}', '第 {current} 轮，共 {total} 轮'],
    'Listen to your partner': ['တစ်ဖက်လူကို နားထောင်ပါ', '상대방 말 듣기', 'Nghe người đối thoại', '听对方说话'],
    'Listen to the sample reply': ['နမူနာအဖြေကို နားထောင်ပါ', '답변 예시 듣기', 'Nghe câu trả lời mẫu', '听示范回答'],
    'Show Japanese text': ['ဂျပန်စာကို ပြပါ', '일본어 표시', 'Hiện tiếng Nhật', '显示日语'],
    'Hide Japanese text': ['ဂျပန်စာကို ဖျောက်ပါ', '일본어 숨기기', 'Ẩn tiếng Nhật', '隐藏日语'],
    'Say a reply aloud. You can record it and compare it with the sample.': ['အဖြေကို အသံထွက်ပြောပါ။ အသံသွင်းပြီး နမူနာနဲ့ နှိုင်းယှဉ်နိုင်ပါတယ်။', '소리 내어 답하세요. 녹음한 뒤 예시와 비교할 수 있어요.', 'Trả lời thành tiếng. Bạn có thể ghi âm và so sánh với mẫu.', '大声回答。你可以录音并与示范进行比较。'],
    'Read or listen, then continue to your reply.': ['ဖတ်ပါ သို့မဟုတ် နားထောင်ပြီး သင့်အဖြေဆီ ဆက်သွားပါ။', '읽거나 들은 뒤 답변으로 넘어가세요.', 'Đọc hoặc nghe rồi chuyển sang câu trả lời của bạn.', '阅读或聆听，然后继续回答。'],
    'Next turn': ['နောက်အလှည့်', '다음 차례', 'Lượt tiếp theo', '下一轮'],
    'I said this aloud': ['အသံထွက် ပြောပြီးပြီ', '소리 내어 말했어요', 'Tôi đã nói thành tiếng', '我已大声练习'],
    'Finish conversation': ['စကားပြောလေ့ကျင့်မှု ပြီးပါပြီ', '대화 마치기', 'Hoàn thành hội thoại', '完成对话'],
    'Conversation self-practised': ['စကားပြောကို ကိုယ်တိုင် လေ့ကျင့်ပြီးပါပြီ', '대화 자율 연습 완료', 'Đã tự luyện hội thoại', '已自主练习对话'],
    'This is self-practice, not a pronunciation score.': ['ဒါက ကိုယ်တိုင်လေ့ကျင့်မှုပါ။ အသံထွက် အမှတ်မဟုတ်ပါ။', '자율 연습이며 발음 점수는 아닙니다.', 'Đây là tự luyện tập, không phải điểm phát âm.', '这是自主练习，不是发音评分。'],
    '{attempts} attempts · {correct} correct first answers': ['ဖြေဆိုမှု {attempts} ကြိမ် · ပထမအဖြေမှန် {correct} ကြိမ်', '시도 {attempts}회 · 첫 답변 정답 {correct}회', '{attempts} lần thử · {correct} lần đúng ngay câu trả lời đầu', '{attempts}次尝试 · {correct}次首次作答正确'],
    '{count} completed self-practice sessions': ['ကိုယ်တိုင်လေ့ကျင့်ပြီး {count} ကြိမ်', '자율 연습 {count}회 완료', 'Đã hoàn thành {count} buổi tự luyện', '已完成{count}次自主练习'],
    'Practise the conversation again': ['စကားပြောကို ထပ်လေ့ကျင့်ပါ', '대화 다시 연습하기', 'Luyện lại hội thoại', '再次练习对话'],
    'Record my reply': ['ကျွန်ုပ်အဖြေကို အသံသွင်းပါ', '내 답변 녹음', 'Ghi âm câu trả lời', '录制我的回答'],
    'Stop recording': ['အသံသွင်းမှု ရပ်ပါ', '녹음 중지', 'Dừng ghi âm', '停止录音'],
    'Record again': ['ပြန်အသံသွင်းပါ', '다시 녹음', 'Ghi âm lại', '重新录音'],
    'Listen to your recording': ['ကိုယ့်အသံသွင်းချက်ကို နားထောင်ပါ', '내 녹음 듣기', 'Nghe bản ghi của bạn', '听自己的录音'],
    'Your recording stays in this tab and is never uploaded. Changing the turn clears it.': ['အသံသွင်းချက်က ဒီတဘ်မှာပဲ ရှိပြီး ဘယ်နေရာကိုမှ မပို့ပါ။ အလှည့်ပြောင်းရင် ဖျက်ပါမယ်။', '녹음은 이 탭에만 남고 업로드되지 않습니다. 차례를 바꾸면 삭제됩니다.', 'Bản ghi chỉ ở trong thẻ này và không được tải lên. Chuyển lượt sẽ xóa bản ghi.', '录音仅保留在此标签页内，绝不会上传。切换轮次会清除录音。'],
    'Allow microphone access to record your reply.': ['အဖြေ အသံသွင်းဖို့ မိုက်ခရိုဖုန်း အသုံးပြုခွင့် ပေးပါ။', '답변을 녹음하려면 마이크 사용을 허용하세요.', 'Cho phép dùng micrô để ghi âm câu trả lời.', '请允许使用麦克风来录制回答。'],
    'Recording… {seconds}s / 60s': ['အသံသွင်းနေသည်… {seconds} စက္ကန့် / ၆၀', '녹음 중… {seconds}초 / 60초', 'Đang ghi… {seconds} giây / 60 giây', '录音中… {seconds} 秒 / 60 秒'],
    'Play your recording, then the sample. Compare the sounds and rhythm.': ['ကိုယ့်အသံနဲ့ နမူနာကို အလှည့်ကျ နားထောင်ပြီး အသံနဲ့ စည်းချက်ကို နှိုင်းယှဉ်ပါ။', '내 녹음과 예시를 번갈아 듣고 소리와 리듬을 비교하세요.', 'Nghe bản ghi rồi nghe mẫu. So sánh âm và nhịp điệu.', '先播放自己的录音，再播放示范，比较声音和节奏。'],
    'Recording is unavailable in this browser. You can still practise aloud.': ['ဒီဘရောက်ဇာမှာ အသံသွင်းမရပါ။ အသံထွက်ပြောပြီး လေ့ကျင့်နိုင်ပါတယ်။', '이 브라우저에서는 녹음할 수 없습니다. 소리 내어 연습할 수는 있어요.', 'Trình duyệt này không hỗ trợ ghi âm. Bạn vẫn có thể luyện nói thành tiếng.', '此浏览器不支持录音，你仍然可以大声练习。'],
    'Microphone access was not allowed. You can still practise aloud.': ['မိုက်ခရိုဖုန်း အသုံးပြုခွင့် မရပါ။ အသံထွက်ပြောပြီး လေ့ကျင့်နိုင်ပါတယ်။', '마이크 사용이 허용되지 않았습니다. 소리 내어 연습할 수는 있어요.', 'Quyền dùng micrô chưa được cho phép. Bạn vẫn có thể luyện nói.', '未获得麦克风权限，你仍然可以大声练习。'],
    'Recording failed. Try again or practise aloud.': ['အသံသွင်းမရပါ။ ပြန်စမ်းပါ သို့မဟုတ် အသံထွက်ပြောပါ။', '녹음하지 못했어요. 다시 시도하거나 소리 내어 연습하세요.', 'Ghi âm thất bại. Hãy thử lại hoặc luyện nói thành tiếng.', '录音失败，请重试或直接大声练习。'],
    'No audio was captured. Please try again.': ['အသံ မရရှိပါ။ ပြန်စမ်းပါ။', '녹음된 소리가 없어요. 다시 시도하세요.', 'Chưa thu được âm thanh. Hãy thử lại.', '未录到声音，请重试。'],
    'Stop recording before playing the example.': ['နမူနာ မဖွင့်ခင် အသံသွင်းတာကို ရပ်ပါ။', '예시를 재생하기 전에 녹음을 멈추세요.', 'Dừng ghi âm trước khi phát ví dụ.', '请先停止录音，再播放示范。'],
    'Loading Koichi Japanese audio…': ['Koichi ဂျပန်အသံ ရယူနေသည်…', 'Koichi 일본어 음성 불러오는 중…', 'Đang tải giọng tiếng Nhật Koichi…', '正在加载Koichi日语音频…'],
    'Playing · Koichi Japanese (AI voice)': ['ဖွင့်နေသည် · Koichi ဂျပန်အသံ (AI အသံ)', '재생 중 · Koichi 일본어 (AI 음성)', 'Đang phát · Koichi tiếng Nhật (giọng AI)', '正在播放 · Koichi日语（AI语音）'],
    'Loading Natural Japanese audio…': ['Natural Japanese အသံ ရယူနေသည်…', 'Natural Japanese 음성 불러오는 중…', 'Đang tải âm thanh Natural Japanese…', '正在加载Natural Japanese音频…'],
    'Playing · Natural Japanese (AI voice)': ['ဖွင့်နေသည် · Natural Japanese (AI အသံ)', '재생 중 · Natural Japanese (AI 음성)', 'Đang phát · Natural Japanese (giọng AI)', '正在播放 · Natural Japanese（AI语音）'],
    'AI voice': ['AI အသံ', 'AI 음성', 'Giọng AI', 'AI语音'],
    'Ready to listen again.': ['ပြန်နားထောင်နိုင်ပါပြီ။', '다시 들을 수 있어요.', 'Sẵn sàng nghe lại.', '可以再次聆听。'],
    'Koichi Japanese audio could not play. Check your connection and tap Listen again.': ['Koichi ဂျပန်အသံ ဖွင့်မရပါ။ အင်တာနက်ချိတ်ဆက်မှု စစ်ပြီး နားထောင်ခလုတ်ကို ထပ်နှိပ်ပါ။', 'Koichi 일본어 음성을 재생하지 못했습니다. 연결을 확인한 뒤 듣기를 다시 누르세요.', 'Không phát được giọng tiếng Nhật Koichi. Kiểm tra kết nối rồi nhấn Nghe lần nữa.', '无法播放Koichi日语音频。请检查网络连接，再次点击聆听按钮。'],
    'Natural Japanese audio could not play. Check your connection and tap Listen again.': ['Natural Japanese အသံ ဖွင့်မရပါ။ အင်တာနက်ချိတ်ဆက်မှု စစ်ပြီး နားထောင်ခလုတ်ကို ထပ်နှိပ်ပါ။', 'Natural Japanese 음성을 재생하지 못했습니다. 연결을 확인한 뒤 듣기를 다시 누르세요.', 'Không phát được âm thanh Natural Japanese. Kiểm tra kết nối rồi nhấn Nghe lần nữa.', '无法播放Natural Japanese音频。请检查网络连接，再次点击聆听按钮。'],
    'Lesson audio is unavailable. Please reload the page and try again.': ['သင်ခန်းစာအသံ မရရှိပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပြီး ထပ်စမ်းပါ။', '수업 음성을 사용할 수 없습니다. 페이지를 새로고침한 뒤 다시 시도하세요.', 'Âm thanh bài học chưa khả dụng. Hãy tải lại trang rồi thử lại.', '课程音频暂不可用，请刷新页面后重试。'],
    'Progress could not be saved. Please retry after checking your connection.': ['တိုးတက်မှု မသိမ်းနိုင်ပါ။ ချိတ်ဆက်မှု စစ်ပြီး ပြန်စမ်းပါ။', '진도를 저장하지 못했어요. 연결을 확인한 뒤 다시 시도하세요.', 'Chưa lưu được tiến độ. Kiểm tra kết nối rồi thử lại.', '无法保存进度，请检查连接后重试。'],
    'Lessons are not available yet. Please reload the page.': ['သင်ခန်းစာတွေ မရရှိသေးပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပါ။', '수업을 불러오지 못했습니다. 페이지를 새로고침하세요.', 'Chưa có bài học. Hãy tải lại trang.', '课程暂不可用，请刷新页面。']
  };
  window.NihongoI18n?.register(Object.fromEntries(Object.entries(labels).map(([en, values]) => [en, { en, my: values[0], ko: values[1], vi: values[2], zh: values[3] }])));
  const locale = () => window.NihongoI18n?.get() || 'en';
  const t = (key, params = {}) => window.NihongoI18n?.t(key, params) || key.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? '');
  const local = value => typeof value === 'string' ? value : value?.[locale()] || value?.en || '';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const h = (key, params) => esc(t(key, params));
  let koichiClips = {}, naturalClips = {};
  const voiceFor = value => typeof koichiClips[value] === 'string' ? 'koichi' : typeof naturalClips[value] === 'string' ? 'natural' : null;
  const voiceCredit = value => {
    const voice = voiceFor(value); if (!voice) return '';
    const credit = voice === 'koichi' ? 'Koichi Yashiro · <a href="https://elevenlabs.io" target="_blank" rel="noopener noreferrer">elevenlabs.io</a>' : 'Natural Japanese · Kokoro';
    return `<h3 class="learning-help learning-voice-credit">${h('AI voice')}: ${credit}</h3>`;
  };
  const voiceMessages = {
    koichi: { loading: 'Loading Koichi Japanese audio…', playing: 'Playing · Koichi Japanese (AI voice)', error: 'Koichi Japanese audio could not play. Check your connection and tap Listen again.' },
    natural: { loading: 'Loading Natural Japanese audio…', playing: 'Playing · Natural Japanese (AI voice)', error: 'Natural Japanese audio could not play. Check your connection and tap Listen again.' }
  };
  const shuffle = values => { const result = [...values]; for (let index = result.length - 1; index > 0; index--) { const other = Math.floor(Math.random() * (index + 1)); [result[index], result[other]] = [result[other], result[index]]; } return result; };
  const normalize = value => String(value).normalize('NFKC').replace(/\s+/g, '');
  const matchesAnswer = (words, answer) => normalize(words.join('')) === normalize(answer);
  // A corrected or revealed answer is still assisted; only a fresh attempt can clear it.
  const firstOutcome = (state, correct) => state.recorded ? null : (state.recorded = true, Boolean(correct));
  let grammarRoot, conversationRoot, speech, view = '', initialized = false;
  let grammar = { id: '', chosen: [], bank: [], recorded: false, answered: false, revealed: false, feedback: '' };
  let conversation = { id: '', turn: 0, showText: false, completed: false, practised: new Set(), status: '' };
  let generation = 0, mediaStream = null, recorder = null, pending = false, recordingURL = null, timer = null, ticker = null, started = 0;
  const messages = new Map();
  const grammars = () => window.NIHONGO_GRAMMAR || [];
  const dialogues = () => window.NIHONGO_DIALOGUES || [];
  const currentGrammar = () => grammars().find(item => item.id === grammar.id);
  const currentDialogue = () => dialogues().find(item => item.id === conversation.id);
  const currentTurn = () => currentDialogue()?.turns[conversation.turn];
  const currentRate = () => Number(document.getElementById('speed')?.value || 1);
  const q = id => document.getElementById(id);
  function message(id, key, error = false, params = {}) {
    messages.set(id, { key, error, params });
    const node = q(id); if (!node) return;
    node.textContent = t(key, params); node.classList.toggle('error', error);
  }
  function applyMessages() { for (const [id, { key, error, params }] of messages) message(id, key, error, params); }
  function updateHistory(snapshot) {
    const store = window.NihongoLearning;
    snapshot = snapshot || store?.getSnapshot?.() || {signedIn:false};
    let key = !store ? 'Progress could not be saved. Please retry after checking your connection.'
      : snapshot.storageError ? 'This browser cannot save learning history. Keep this tab open and allow site storage.'
      : !snapshot.signedIn ? 'Guest history stays on this device. Sign in for your private account history.'
      : snapshot.error || (['loading','cached'].includes(snapshot.loadState) ? 'Loading your learning history…'
      : snapshot.pendingCount ? 'Saving {count} practice attempts…' : 'Learning history saved to your account');
    for (const [kind, id] of [['grammar', grammar.id], ['conversation', conversation.id]]) {
      const stats = store?.getItemStats?.(`${kind}:${id}`) || snapshot.stats?.[`${kind}:${id}`] || {};
      const summary = q(`${kind}-history-summary`), status = q(`${kind}-save-status`);
      if (summary) summary.textContent = kind === 'grammar'
        ? t('{attempts} attempts · {correct} correct first answers', {attempts:stats.attempts || 0, correct:stats.correct || 0})
        : t('{count} completed self-practice sessions', {count:stats.correct || 0});
      if (status && !messages.get(`${kind}-save-status`)?.error) {
        status.textContent = t(key, {count:snapshot.pendingCount || 0});
        status.classList.toggle('error', Boolean(snapshot.storageError || snapshot.error || !store));
      }
    }
  }
  function recordOutcome(itemKey, kind, correct) {
    const statusId = kind === 'grammar' ? 'grammar-save-status' : 'conversation-save-status';
    messages.delete(statusId);
    try {
      const result = window.NihongoLearning?.record({ itemKey, kind, correct });
      if (!window.NihongoLearning) throw new Error('Learning store unavailable');
      updateHistory();
      if (result?.catch) result.catch(() => message(statusId, 'Progress could not be saved. Please retry after checking your connection.', true));
    } catch { message(statusId, 'Progress could not be saved. Please retry after checking your connection.', true); }
  }
  function play(value, statusId) {
    if (pending || recorder?.state === 'recording') { message(statusId, 'Stop recording before playing the example.'); return; }
    q('conversation-recording')?.pause();
    const voice = voiceFor(value);
    if (!voice) { speech?.stop(); message(statusId, 'Lesson audio is unavailable. Please reload the page and try again.', true); return; }
    const status = voiceMessages[voice];
    message(statusId, status.loading);
    const failed = () => message(statusId, status.error, true);
    if (!speech) { failed(); return; }
    // Only recordings listed in the dedicated lesson manifest are eligible.
    // Its explicit Kokoro entries are used only for lines without a Koichi clip.
    // A null device voice makes a failed clip report an error instead of switching voices.
    speech.play(value, { voice: null, preferDevice: false, rate: currentRate(),
      onStart: () => message(statusId, status.playing),
      onEnd: () => message(statusId, 'Ready to listen again.'),
      onError: failed
    });
  }
  function chooseGrammar(id) {
    const item = grammars().find(row => row.id === id); if (!item) return;
    speech?.stop();
    const tokens = [...item.exercise.tokens, ...(item.exercise.distractors || [])].map((text, index) => ({ text, index }));
    let bank = shuffle(tokens);
    if (tokens.length > 1 && matchesAnswer(bank.map(token => token.text), item.exercise.answer)) bank = [...bank.slice(1), bank[0]];
    grammar = { id, chosen: [], bank, recorded: false, answered: false, revealed: false, feedback: '' };
    messages.delete('grammar-audio-status'); messages.delete('grammar-save-status'); renderGrammar();
  }
  function renderGrammar() {
    if (!grammarRoot) return;
    const item = currentGrammar();
    if (!item) { grammarRoot.innerHTML = `<p class="panel">${h('Lessons are not available yet. Please reload the page.')}</p>`; return; }
    grammarRoot.innerHTML = `<div class="lesson-bar learning-picker"><label for="grammar-lesson">${h('Choose a grammar lesson')}</label><select id="grammar-lesson">${grammars().map(row => `<option value="${esc(row.id)}"${row.id === item.id ? ' selected' : ''}>${esc(row.level)} · ${esc(local(row.title))}</option>`).join('')}</select></div>
      <div class="learning-grid"><article class="panel grammar-explanation"><span class="pill">${esc(item.level)}</span><h2>${esc(local(item.title))}</h2><p>${esc(local(item.explanation))}</p><h3>${h('Pattern')}</h3><p class="learning-japanese" lang="ja">${esc(item.pattern)}</p><h3>${h('Example')}</h3><p class="learning-japanese" lang="ja">${esc(item.example.jp)}</p><p class="learning-reading" lang="ja">${esc(item.example.reading)}</p><p>${esc(local(item.example.meaning))}</p><button class="secondary" id="grammar-listen">▶ ${h('Listen to the example')}</button>${voiceCredit(item.example.speech || item.example.jp)}<p class="learning-status" id="grammar-audio-status" role="status"></p></article>
      <article class="panel sentence-builder"><h2>${h('Build the sentence')}</h2><p id="grammar-history-summary" class="learning-help"></p><p>${esc(local(item.exercise.prompt))}</p><p class="learning-help">${h('Tap words in order. Tap a chosen word to remove it.')}</p><h3 id="sentence-label">${h('Your sentence')}</h3><div id="sentence-chosen" class="sentence-tokens chosen-tokens" role="group" aria-labelledby="sentence-label"></div><h3 id="word-bank-label">${h('Word bank')}</h3><div id="sentence-bank" class="sentence-tokens" role="group" aria-labelledby="word-bank-label"></div><div class="learning-actions"><button id="sentence-check" class="primary">${h('Check sentence')}</button><button id="sentence-retry" class="secondary">${h('Try a fresh attempt')}</button><button id="sentence-reveal" class="text-button">${h('Show correct sentence')}</button></div><p class="learning-status" id="sentence-feedback" role="status">${h(grammar.feedback)}</p><p id="sentence-answer" class="learning-japanese" lang="ja"${grammar.revealed ? '' : ' hidden'}>${esc(item.exercise.answer)}</p><p class="learning-status" id="grammar-save-status" role="status"></p></article></div>`;
    q('grammar-lesson').onchange = event => chooseGrammar(event.target.value);
    q('grammar-listen').onclick = () => play(item.example.speech || item.example.jp, 'grammar-audio-status');
    q('sentence-check').onclick = checkSentence;
    q('sentence-retry').onclick = () => { chooseGrammar(grammar.id); q('sentence-bank')?.querySelector('button')?.focus(); };
    q('sentence-reveal').onclick = () => {
      const outcome = firstOutcome(grammar, false); if (outcome !== null) recordOutcome(`grammar:${item.id}`, 'grammar', outcome);
      grammar.revealed = true; grammar.feedback = 'Read the answer, then try a fresh attempt from memory.'; renderGrammar();
    };
    renderTokens(); applyMessages(); updateHistory();
  }
  function renderTokens(focusIndex) {
    const chosen = q('sentence-chosen'), bank = q('sentence-bank'); if (!chosen || !bank) return;
    chosen.replaceChildren(); bank.replaceChildren();
    if (!grammar.chosen.length) { const placeholder = document.createElement('span'); placeholder.className = 'learning-help'; placeholder.textContent = t('Choose words below'); chosen.append(placeholder); }
    for (const token of grammar.bank) {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'sentence-token'; button.lang = 'ja'; button.textContent = token.text; button.dataset.tokenIndex = token.index;
      const selected = grammar.chosen.includes(token.index); button.disabled = grammar.answered;
      if (selected) button.onclick = () => { grammar.chosen = grammar.chosen.filter(index => index !== token.index); grammar.feedback = ''; renderTokens(token.index); q('sentence-feedback').textContent = ''; };
      else button.onclick = () => { grammar.chosen.push(token.index); grammar.feedback = ''; renderTokens(token.index); q('sentence-feedback').textContent = ''; };
      if (selected) continue; bank.append(button);
    }
    for (const index of grammar.chosen) {
      const token = grammar.bank.find(item => item.index === index), button = document.createElement('button'); button.type = 'button'; button.className = 'sentence-token'; button.lang = 'ja'; button.textContent = token.text; button.dataset.tokenIndex = index; button.disabled = grammar.answered;
      button.onclick = () => { grammar.chosen = grammar.chosen.filter(value => value !== index); grammar.feedback = ''; renderTokens(index); q('sentence-feedback').textContent = ''; }; chosen.append(button);
    }
    q('sentence-check').disabled = !grammar.chosen.length || grammar.answered || grammar.revealed;
    q('sentence-reveal').disabled = grammar.answered || grammar.revealed;
    if (focusIndex !== undefined) grammarRoot.querySelector(`[data-token-index="${focusIndex}"]`)?.focus();
  }
  function checkSentence() {
    if (grammar.answered || grammar.revealed || !grammar.chosen.length) return;
    const item = currentGrammar(), words = grammar.chosen.map(index => grammar.bank.find(token => token.index === index).text);
    const correct = matchesAnswer(words, item.exercise.answer), outcome = firstOutcome(grammar, correct);
    if (outcome !== null) recordOutcome(`grammar:${item.id}`, 'grammar', outcome);
    grammar.answered = correct;
    grammar.feedback = correct ? outcome === true ? 'Correct on your first try. Well done!' : 'Correct now. Your earlier mistake stays in review until a fresh attempt.' : 'That order is not quite right. Try moving the words.';
    q('sentence-feedback').textContent = t(grammar.feedback); renderTokens();
  }
  function clearRecording() {
    generation++; pending = false; clearTimeout(timer); clearInterval(ticker);
    if (recorder) { recorder.ondataavailable = recorder.onstop = recorder.onerror = null; if (recorder.state !== 'inactive') { try { recorder.stop(); } catch {} } recorder = null; }
    if (mediaStream) { mediaStream.getTracks().forEach(track => track.stop()); mediaStream = null; }
    const player = q('conversation-recording'); if (player) { player.pause(); player.removeAttribute('src'); player.load(); player.hidden = true; }
    if (recordingURL) { URL.revokeObjectURL(recordingURL); recordingURL = null; }
    messages.delete('conversation-record-status');
    const status = q('conversation-record-status'); if (status) { status.textContent = ''; status.classList.toggle('error', false); }
  }
  function stopRecording() {
    clearTimeout(timer); clearInterval(ticker);
    if (recorder?.state === 'recording') { try { recorder.stop(); } catch { clearRecording(); message('conversation-record-status', 'Recording failed. Try again or practise aloud.', true); } }
    if (mediaStream) { mediaStream.getTracks().forEach(track => track.stop()); mediaStream = null; }
    updateRecorderButton();
  }
  function updateRecorderButton() {
    const button = q('conversation-record'); if (!button) return;
    const active = recorder?.state === 'recording'; button.disabled = pending; button.classList.toggle('recording', active); button.textContent = t(active ? 'Stop recording' : recordingURL ? 'Record again' : 'Record my reply');
    q('conversation-next') && (q('conversation-next').disabled = pending || active);
  }
  async function recordReply() {
    if (recorder?.state === 'recording') { stopRecording(); return; }
    if (pending || document.hidden || currentTurn()?.role !== 'you') return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { message('conversation-record-status', 'Recording is unavailable in this browser. You can still practise aloud.', true); return; }
    speech?.stop(); clearRecording(); const token = generation; pending = true; updateRecorderButton(); message('conversation-record-status', 'Allow microphone access to record your reply.');
    let incoming;
    try {
      incoming = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (token !== generation || document.hidden || view !== 'conversation' || currentTurn()?.role !== 'you') { incoming.getTracks().forEach(track => track.stop()); return; }
      mediaStream = incoming;
      const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'].find(type => window.MediaRecorder.isTypeSupported?.(type));
      const capture = new window.MediaRecorder(incoming, mime ? { mimeType: mime } : {}), chunks = []; recorder = capture;
      capture.ondataavailable = event => { if (token === generation && event.data.size) chunks.push(event.data); };
      capture.onstop = () => {
        incoming.getTracks().forEach(track => track.stop()); if (token !== generation) return;
        clearTimeout(timer); clearInterval(ticker); mediaStream = null; recorder = null;
        const blob = new Blob(chunks, { type: capture.mimeType || 'audio/webm' });
        if (!blob.size) { message('conversation-record-status', 'No audio was captured. Please try again.', true); updateRecorderButton(); return; }
        recordingURL = URL.createObjectURL(blob); const player = q('conversation-recording'); if (player) { player.src = recordingURL; player.hidden = false; }
        message('conversation-record-status', 'Play your recording, then the sample. Compare the sounds and rhythm.'); updateRecorderButton();
      };
      capture.onerror = () => { if (token !== generation) return; clearRecording(); message('conversation-record-status', 'Recording failed. Try again or practise aloud.', true); updateRecorderButton(); };
      capture.start(); started = Date.now();
      message('conversation-record-status', 'Recording… {seconds}s / 60s', false, { seconds: 0 });
      ticker = setInterval(() => message('conversation-record-status', 'Recording… {seconds}s / 60s', false, { seconds: Math.min(60, Math.floor((Date.now() - started) / 1000)) }), 1000);
      timer = setTimeout(stopRecording, 60000);
    } catch (error) {
      incoming?.getTracks().forEach(track => track.stop()); if (token !== generation) return;
      mediaStream = null; recorder = null;
      message('conversation-record-status', ['NotAllowedError', 'SecurityError'].includes(error.name) ? 'Microphone access was not allowed. You can still practise aloud.' : 'Recording failed. Try again or practise aloud.', true);
    } finally { if (token === generation) { pending = false; updateRecorderButton(); } }
  }
  function chooseConversation(id) {
    if (!dialogues().some(item => item.id === id)) return;
    speech?.stop(); clearRecording(); conversation = { id, turn: 0, showText: false, completed: false, practised: new Set(), status: '' }; messages.delete('conversation-audio-status'); messages.delete('conversation-save-status'); renderConversation();
  }
  function renderConversation() {
    if (!conversationRoot) return;
    q('conversation-recording')?.pause();
    const item = currentDialogue(), turn = currentTurn();
    if (!item || !turn) { conversationRoot.innerHTML = `<p class="panel">${h('Lessons are not available yet. Please reload the page.')}</p>`; return; }
    const isYou = turn.role === 'you';
    conversationRoot.innerHTML = `<div class="lesson-bar learning-picker"><label for="conversation-lesson">${h('Choose a conversation')}</label><select id="conversation-lesson">${dialogues().map(row => `<option value="${esc(row.id)}"${row.id === item.id ? ' selected' : ''}>${esc(row.level)} · ${esc(local(row.title))}</option>`).join('')}</select></div>
      <article class="panel conversation-card"><div class="learning-card-heading"><span class="pill">${esc(item.level)}</span><span class="learning-help">${h('Turn {current} of {total}', { current: conversation.turn + 1, total: item.turns.length })}</span></div><h2>${esc(local(item.title))}</h2><p>${esc(local(item.goal))}</p><p id="conversation-history-summary" class="learning-help"></p>
      ${conversation.completed ? `<div class="conversation-done"><h3>${h('Conversation self-practised')}</h3><p>${h('This is self-practice, not a pronunciation score.')}</p><button id="conversation-restart" class="primary">${h('Practise the conversation again')}</button></div>` : `<div class="conversation-turn ${isYou ? 'your-turn' : 'partner-turn'}"><h3>${h(isYou ? 'Your turn' : 'Partner')}</h3><p class="learning-help">${h(isYou ? 'Say a reply aloud. You can record it and compare it with the sample.' : 'Read or listen, then continue to your reply.')}</p><p class="conversation-meaning">${esc(local(turn.meaning))}</p><div id="conversation-japanese"${conversation.showText ? '' : ' hidden'}><p class="learning-japanese" lang="ja">${esc(turn.jp)}</p><p class="learning-reading" lang="ja">${esc(turn.reading)}</p></div><div class="learning-actions"><button id="conversation-listen" class="secondary">▶ ${h(isYou ? 'Listen to the sample reply' : 'Listen to your partner')}</button><button id="conversation-toggle" class="text-button" aria-expanded="${conversation.showText}" aria-controls="conversation-japanese">${h(conversation.showText ? 'Hide Japanese text' : 'Show Japanese text')}</button></div>${voiceCredit(turn.speech || turn.jp)}<p id="conversation-audio-status" class="learning-status" role="status"></p>
      ${isYou ? `<div class="conversation-record-box"><button id="conversation-record" class="record-button">${h('Record my reply')}</button><p class="learning-help">${h('Your recording stays in this tab and is never uploaded. Changing the turn clears it.')}</p><p id="conversation-record-status" class="learning-status" role="status"></p><audio id="conversation-recording" controls aria-label="${h('Listen to your recording')}"${recordingURL ? ` src="${esc(recordingURL)}"` : ' hidden'}></audio></div>` : ''}
      <button id="conversation-next" class="primary">${h(isYou ? conversation.turn === item.turns.length - 1 ? 'Finish conversation' : 'I said this aloud' : 'Next turn')}</button></div>`}<p id="conversation-save-status" class="learning-status" role="status"></p></article>`;
    q('conversation-lesson').onchange = event => chooseConversation(event.target.value);
    if (conversation.completed) q('conversation-restart').onclick = () => chooseConversation(item.id);
    else {
      q('conversation-listen').onclick = () => play(turn.speech || turn.jp, 'conversation-audio-status');
      q('conversation-toggle').onclick = () => { conversation.showText = !conversation.showText; q('conversation-japanese').hidden = !conversation.showText; q('conversation-toggle').textContent = t(conversation.showText ? 'Hide Japanese text' : 'Show Japanese text'); q('conversation-toggle').setAttribute('aria-expanded', String(conversation.showText)); };
      q('conversation-next').onclick = advanceConversation;
      if (isYou) { q('conversation-record').onclick = recordReply; q('conversation-recording').onplay = () => speech?.stop(); updateRecorderButton(); }
    }
    applyMessages(); updateHistory();
  }
  function advanceConversation() {
    if (pending || recorder?.state === 'recording' || conversation.completed) return;
    const item = currentDialogue(), turn = currentTurn();
    if (turn.role === 'you') conversation.practised.add(conversation.turn);
    speech?.stop(); clearRecording(); messages.delete('conversation-audio-status');
    if (conversation.turn === item.turns.length - 1) {
      if (!item.turns.every((row, index) => row.role !== 'you' || conversation.practised.has(index))) return;
      conversation.completed = true; recordOutcome(`conversation:${item.id}`, 'conversation', true);
    } else { conversation.turn++; conversation.showText = false; }
    renderConversation();
    q('conversation-next')?.focus();
  }
  function resetIdentity() {
    speech?.stop(); clearRecording();
    if (grammar.id) chooseGrammar(grammar.id);
    if (conversation.id) chooseConversation(conversation.id);
  }
  function init() {
    if (initialized) return; initialized = true;
    grammarRoot = q('grammar-view'); conversationRoot = q('conversation-view');
    koichiClips = window.NIHONGO_LEARNING_AUDIO?.clips || {};
    naturalClips = window.NIHONGO_LEARNING_AUDIO?.fallbackClips || {};
    if (window.NihongoSpeech) speech = new window.NihongoSpeech({ clips: { ...naturalClips, ...koichiClips } });
    chooseGrammar(grammars()[0]?.id); chooseConversation(dialogues()[0]?.id);
    if (!grammars().length) renderGrammar(); if (!dialogues().length) renderConversation();
    window.addEventListener('practiceviewchange', event => {
      const next = event.detail?.view || '';
      if (next !== view) { speech?.stop(); clearRecording(); messages.delete('grammar-audio-status'); messages.delete('conversation-audio-status'); }
      view = next;
      if (view === 'grammar') renderGrammar(); if (view === 'conversation') renderConversation();
    });
    window.addEventListener('languagechange', () => { renderGrammar(); renderConversation(); });
    window.addEventListener('learningchange', event => updateHistory(event.detail));
    window.addEventListener('identitychange', resetIdentity);
    window.addEventListener('pagehide', () => { speech?.stop(); clearRecording(); });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) return;
      speech?.stop(); q('conversation-recording')?.pause();
      // Do not start the microphone behind another tab after a delayed permission
      // response. An active recording is stopped and kept for replay on return.
      if (pending) { clearRecording(); updateRecorderButton(); }
      else if (recorder?.state === 'recording') stopRecording();
    });
    q('speed')?.addEventListener('change', () => speech?.setRate(currentRate()));
    window.NihongoLessons = {
      openGrammar(id) { if (!grammars().some(item => item.id === id)) return false; chooseGrammar(id); window.NihongoPractice?.navigate('grammar'); return true; },
      openConversation(id) { if (!dialogues().some(item => item.id === id)) return false; chooseConversation(id); window.NihongoPractice?.navigate('conversation'); return true; }
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { matchesAnswer, firstOutcome };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
