'use strict';
(() => {
  const i18n = window.NihongoI18n;
  const rows = [
    ['Card {number}','ကတ် {number}','카드 {number}','Thẻ {number}','卡片{number}'],
    ['{count} listening cards','နားထောင်ကတ် {count} ခု','듣기 카드 {count}개','{count} thẻ nghe','{count}张听力卡'],
    ["Today's practice",'ဒီနေ့ လေ့ကျင့်ခန်း','오늘의 연습','Luyện tập hôm nay','今日练习'],
    ['Review my mistakes','မှားခဲ့တာတွေ ပြန်လေ့ကျင့်မယ်','틀린 문제 복습','Ôn lại lỗi sai','错题复习'],
    ['A small daily plan, made from your practice history.','သင့်လေ့ကျင့်မှုမှတ်တမ်းအရ နေ့စဉ်အစီအစဉ်လေးပါ။','연습 기록에 맞춘 작은 일일 계획입니다.','Kế hoạch nhỏ mỗi ngày dựa trên lịch sử luyện tập của bạn.','根据练习记录安排每日小计划。'],
    ['Another chance to learn, one answer at a time.','တစ်ခုပြီးတစ်ခု ပြန်ဖြေပြီး လေ့လာပါ။','한 문제씩 다시 배우는 기회입니다.','Thêm một cơ hội học, từng câu trả lời một.','再学一次，每次掌握一个答案。'],
    ['Your daily 15','နေ့စဉ် ကတ် ၁၅ ခု','매일 15개','15 thẻ mỗi ngày','每日15张'],
    ['{done} of {total} listening cards practised','နားထောင်ကတ် {total} ခုအနက် {done} ခု လေ့ကျင့်ပြီး','듣기 카드 {total}개 중 {done}개 연습','Đã luyện {done}/{total} thẻ nghe','已练习{done}/{total}张听力卡'],
    ['New cards','ကတ်အသစ်များ','새 카드','Thẻ mới','新卡片'],
    ['Scheduled review','ပြန်လေ့ကျင့်ချိန်ရောက်ပြီ','예정된 복습','Ôn tập định kỳ','定期复习'],
    ['Past mistakes','အရင်က အမှားများ','지난 오답','Lỗi sai trước đây','以前的错题'],
    ['Start daily practice','နေ့စဉ် လေ့ကျင့်မှု စမယ်','오늘 연습 시작','Bắt đầu luyện hôm nay','开始今日练习'],
    ['Continue daily practice','နေ့စဉ် လေ့ကျင့်မှု ဆက်မယ်','오늘 연습 계속','Tiếp tục luyện hôm nay','继续今日练习'],
    ['Daily practice complete','ဒီနေ့ လေ့ကျင့်ပြီးပါပြီ','오늘 연습 완료','Đã hoàn thành hôm nay','今日练习完成'],
    ['Practise today again','ဒီနေ့ကတ်တွေ ထပ်လေ့ကျင့်မယ်','오늘 카드 다시 연습','Luyện lại thẻ hôm nay','再练今日卡片'],
    ['Every first answer counts as practice. Missed answers stay in Review my mistakes until you answer correctly in a fresh attempt.','ပထမအဖြေတိုင်းကို လေ့ကျင့်မှုအဖြစ် မှတ်ပါတယ်။ နောက်တစ်ကြိမ် အသစ်ဖြေရာမှာ မှန်တဲ့အထိ အမှားစာရင်းမှာ ရှိနေပါမယ်။','첫 답변은 연습으로 기록됩니다. 틀린 문제는 새 시도에서 맞힐 때까지 오답 목록에 남습니다.','Câu trả lời đầu tiên được tính là luyện tập. Câu sai ở lại danh sách ôn tập đến khi bạn trả lời đúng trong lần thử mới.','首次作答计为练习。错题会保留，直到你在新的尝试中独立答对。'],
    ['Your plan today','ဒီနေ့အစီအစဉ်','오늘의 계획','Kế hoạch hôm nay','今日计划'],
    ['Practised','လေ့ကျင့်ပြီး','연습함','Đã luyện','已练习'],
    ['Ready to practise','လေ့ကျင့်ရန် အသင့်','연습 준비','Sẵn sàng luyện','准备练习'],
    ['Listen and choose','နားထောင်ပြီး ရွေးပါ','듣고 고르기','Nghe và chọn','听音选择'],
    ['No mistakes to review yet','ပြန်လေ့ကျင့်ဖို့ အမှားမရှိသေးပါ','아직 복습할 오답이 없어요','Chưa có lỗi sai để ôn','暂无错题'],
    ['Try a listening card. If you miss an answer or reveal it, it will appear here.','နားထောင်ကတ်တစ်ခု ဖြေကြည့်ပါ။ မှားရင် ဒါမှမဟုတ် အဖြေကြည့်ရင် ဒီမှာ ပေါ်လာပါမယ်။','듣기 카드를 풀어 보세요. 틀리거나 정답을 보면 여기에 나타납니다.','Thử một thẻ nghe. Nếu trả lời sai hoặc xem đáp án, thẻ sẽ hiện ở đây.','试试听力卡。答错或查看答案后，卡片会出现在这里。'],
    ['Review listening mistakes','နားထောင်အမှားတွေ ပြန်လေ့ကျင့်မယ်','듣기 오답 복습','Ôn lỗi nghe','复习听力错题'],
    ['{count} items to revisit','ပြန်လေ့ကျင့်ရန် {count} ခု','다시 볼 항목 {count}개','{count} mục cần ôn lại','{count}项待复习'],
    ['Review this item','ဒီတစ်ခု ပြန်လေ့ကျင့်မယ်','이 항목 복습','Ôn mục này','复习此项'],
    ['An independent correct answer clears a mistake. Reviews return after 1, 3, 7, 14 and 30 days as you improve.','ကိုယ်တိုင်မှန်အောင် ဖြေပြီးရင် အမှားစာရင်းမှ ဖယ်ပေးပါမယ်။ တိုးတက်လာတာနဲ့အမျှ ၁၊ ၃၊ ၇၊ ၁၄၊ ၃၀ ရက်အကြာ ပြန်လေ့ကျင့်ပါမယ်။','스스로 맞히면 오답이 해제됩니다. 실력이 늘면 1, 3, 7, 14, 30일 후 복습합니다.','Trả lời đúng một cách độc lập sẽ xóa lỗi sai. Lịch ôn là sau 1, 3, 7, 14 và 30 ngày khi bạn tiến bộ.','独立答对即可清除错题。随着进步，复习间隔为1、3、7、14和30天。'],
    ['Guest history stays on this device. Sign in for your private account history.','ဧည့်သည်မှတ်တမ်းကို ဒီစက်မှာပဲ သိမ်းပါတယ်။ ကိုယ်ပိုင်အကောင့်မှတ်တမ်းအတွက် ဝင်ပါ။','게스트 기록은 이 기기에 저장됩니다. 로그인하면 개인 계정 기록을 이용할 수 있어요.','Lịch sử khách ở trên thiết bị này. Đăng nhập để dùng lịch sử riêng của tài khoản.','访客记录仅存于此设备。登录可使用私人账户记录。'],
    ['Loading your learning history…','လေ့ကျင့်မှုမှတ်တမ်း ဖတ်နေပါတယ်…','학습 기록을 불러오는 중…','Đang tải lịch sử học…','正在加载学习记录…'],
    ['Learning history saved to your account','လေ့ကျင့်မှုမှတ်တမ်းကို အကောင့်မှာ သိမ်းပြီး','학습 기록이 계정에 저장되었습니다','Đã lưu lịch sử học vào tài khoản','学习记录已保存到账户'],
    ['Learning history is saved on this device. Retry sync when connected.','ဒီစက်မှာ မှတ်တမ်းသိမ်းထားပါတယ်။ အင်တာနက်ရရင် ပြန်ချိတ်ပါ။','학습 기록이 이 기기에 저장되었습니다. 연결 후 동기화를 다시 시도하세요.','Lịch sử học đã lưu trên thiết bị. Thử đồng bộ khi có mạng.','学习记录已存于此设备。联网后请重试同步。'],
    ['Learning history cloud setup is not ready. Practice is saved on this device.','အကောင့်မှတ်တမ်းစနစ် အဆင်သင့်မဖြစ်သေးပါ။ ဒီစက်မှာ သိမ်းထားပါတယ်။','학습 기록의 클라우드 설정이 아직 준비되지 않았습니다. 이 기기에 저장됩니다.','Lưu lịch sử trên đám mây chưa sẵn sàng. Bài luyện đã lưu trên thiết bị.','云端学习记录尚未就绪，练习已存于此设备。'],
    ['Saving {count} practice attempts…','လေ့ကျင့်မှု {count} ကြိမ် သိမ်းနေပါတယ်…','연습 기록 {count}개 저장 중…','Đang lưu {count} lần luyện…','正在保存{count}次练习…'],
    ['This browser cannot save learning history. Keep this tab open and allow site storage.','ဒီဘရောက်ဇာမှာ မှတ်တမ်းမသိမ်းနိုင်ပါ။ ဒီစာမျက်နှာကို ဖွင့်ထားပြီး သိမ်းဆည်းခွင့်ပေးပါ။','이 브라우저에서 학습 기록을 저장할 수 없습니다. 탭을 열어 두고 사이트 저장을 허용하세요.','Trình duyệt không lưu được lịch sử. Giữ thẻ này mở và cho phép lưu dữ liệu.','此浏览器无法保存学习记录。请保持标签页打开并允许网站存储。'],
    ['Back to overview →','အစီအစဉ်သို့ →','개요로 돌아가기 →','Về tổng quan →','返回概览 →'],
    ['Older completed cards are treated as practice, not proof of mastery.','အရင်ပြီးခဲ့တဲ့ကတ်တွေကို လေ့ကျင့်ပြီးအဖြစ်ပဲ မှတ်ပါတယ်။ ကျွမ်းကျင်ပြီးလို့ မသတ်မှတ်ပါ။','이전에 완료한 카드는 연습한 것으로만 간주하며 숙달을 의미하지 않습니다.','Thẻ đã hoàn thành trước đây được tính là đã luyện, chưa phải đã thành thạo.','以前完成的卡片仅表示练习过，不代表已经掌握。']
  ];
  i18n.register(Object.fromEntries(rows.map(([en,my,ko,vi,zh]) => [en,{my,ko,vi,zh}])));
  const t = (key, params) => i18n.t(key, params);
  const node = (tag, text, className) => {const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el;};
  const button = (text, fn, className='primary') => {const el=node('button',t(text),className);el.type='button';el.onclick=fn;return el;};
  const lessons = () => window.LESSONS || LESSONS;
  function lookup(key) {const split=key.lastIndexOf(':'),lesson=lessons().find(l=>l.id===key.slice(0,split)),index=Number(key.slice(split+1));return lesson?.cards[index]?{lesson,card:lesson.cards[index],index}:null;}
  const categories = {new:'New cards',review:'Scheduled review',mistake:'Past mistakes'};
  function status(snapshot) {
    let key=snapshot.storageError?'This browser cannot save learning history. Keep this tab open and allow site storage.':!snapshot.signedIn?'Guest history stays on this device. Sign in for your private account history.':snapshot.error||((snapshot.loadState==='loading'||snapshot.loadState==='cached')?'Loading your learning history…':snapshot.pendingCount?'Saving {count} practice attempts…':'Learning history saved to your account');
    const el=node('p',t(key,{count:snapshot.pendingCount}),'learning-sync');el.setAttribute('role','status');return el;
  }
  function renderToday(snapshot) {
    const root=document.getElementById('today-view');if(!root)return;
    if(snapshot.signedIn&&(snapshot.loadState==='loading'||(snapshot.loadState==='cached'&&!snapshot.error)||window.NihongoAccount?.getSnapshot().loadState==='loading')){root.replaceChildren(status({...snapshot,loadState:'loading'}));return}
    const plan=window.NihongoLearning.buildDailyPlan(lessons(),window.NihongoAccount?.getKeys()||[]);
    const done=plan.completedCount,finished=done===plan.keys.length&&done>0;
    const hero=node('article',undefined,'daily-hero');
    hero.append(node('p',new Intl.DateTimeFormat(i18n.get()==='my'?'my-MM':i18n.get(),{weekday:'long',month:'long',day:'numeric'}).format(new Date()),'daily-date'));
    hero.append(node('h2',t(finished?'Daily practice complete':'Your daily 15')));
    hero.append(node('p',t('{done} of {total} listening cards practised',{done,total:plan.keys.length}),'daily-summary'));
    const meter=node('progress');meter.max=plan.keys.length||15;meter.value=done;meter.setAttribute('aria-label',t('{done} of {total} listening cards practised',{done,total:plan.keys.length}));hero.append(meter);
    const counts=node('div',undefined,'daily-counts');
    for(const [category,label] of Object.entries(categories)){const item=node('div');item.append(node('strong',String(plan.items.filter(item=>item.category===category).length)),node('span',t(label)));counts.append(item)}
    hero.append(counts);
    const start=button(finished?'Practise today again':done?'Continue daily practice':'Start daily practice',()=>window.NihongoPractice.openQueue(plan.keys,"Today's practice",'today',finished?[]:plan.completedKeys));start.disabled=!plan.keys.length;hero.append(start);
    hero.append(node('p',t('Every first answer counts as practice. Missed answers stay in Review my mistakes until you answer correctly in a fresh attempt.'),'daily-help'));
    const layout=node('div',undefined,'daily-layout'),listPanel=node('section',undefined,'learning-panel');listPanel.append(node('h2',t('Your plan today')));
    const list=node('ol',undefined,'daily-list');
    for(const item of plan.items){const info=lookup(item.key);if(!info)continue;const li=node('li'),copy=node('div'),tag=node('span',t(categories[item.category]||'Scheduled review'),'learning-tag');copy.append(tag,node('strong',i18n.lessonName(info.lesson)),node('small',t('Card {number}',{number:info.index+1})+' · '+t(plan.completedKeys.includes(item.key)?'Practised':'Ready to practise')));li.append(copy);const open=button('Listen and choose',()=>window.NihongoPractice.openQueue([item.key],"Today's practice",'today'),'secondary');li.append(open);list.append(li)}
    listPanel.append(list);
    const aside=node('aside',undefined,'learning-panel');aside.append(node('h2',t('Review my mistakes')),node('p',t('{count} items to revisit',{count:snapshot.unresolvedMistakes.length})),button('Review my mistakes',()=>window.NihongoPractice.navigate('review'),'secondary'),node('p',t('An independent correct answer clears a mistake. Reviews return after 1, 3, 7, 14 and 30 days as you improve.'),'daily-help'),node('p',t('Older completed cards are treated as practice, not proof of mastery.'),'daily-help'));
    layout.append(listPanel,aside);root.replaceChildren(hero,status(snapshot),layout);
  }
  function renderReview(snapshot) {
    const root=document.getElementById('review-view');if(!root)return;
    const mistakes=snapshot.unresolvedMistakes.filter(item=>item.kind==='listening'?lookup(item.itemKey):item.kind==='grammar'&&window.NIHONGO_GRAMMAR?.some(g=>`grammar:${g.id}`===item.itemKey));
    const panel=node('section',undefined,'learning-panel');panel.append(node('h2',t(mistakes.length?'{count} items to revisit':'No mistakes to review yet',{count:mistakes.length})),node('p',t(mistakes.length?'An independent correct answer clears a mistake. Reviews return after 1, 3, 7, 14 and 30 days as you improve.':'Try a listening card. If you miss an answer or reveal it, it will appear here.')));
    const listening=mistakes.filter(item=>item.kind==='listening');
    if(listening.length)panel.append(button('Review listening mistakes',()=>window.NihongoPractice.openQueue(listening.slice(0,15).map(item=>item.itemKey),'Review my mistakes','review')));
    if(!mistakes.length)panel.append(button('Start daily practice',()=>window.NihongoPractice.navigate('today')));
    const list=node('ul',undefined,'mistake-list');
    for(const item of mistakes){const li=node('li'),copy=node('div');let open;
      if(item.kind==='listening'){const info=lookup(item.itemKey);const jp=node('strong',info.card.jp,'mistake-japanese');jp.lang='ja';copy.append(jp,node('small',i18n.lessonName(info.lesson)));open=()=>window.NihongoPractice.openQueue([item.itemKey],'Review my mistakes','review')}
      else{const grammar=window.NIHONGO_GRAMMAR.find(g=>`grammar:${g.id}`===item.itemKey);copy.append(node('strong',grammar.title[i18n.get()]||grammar.title.en));open=()=>window.NihongoLessons?.openGrammar(grammar.id)}
      li.append(copy,button('Review this item',open,'secondary'));list.append(li);
    }
    panel.append(list);root.replaceChildren(status(snapshot),panel);
  }
  function render(){const snapshot=window.NihongoLearning.getSnapshot();renderToday(snapshot);renderReview(snapshot)}
  window.NihongoPractice.registerPage('today',"Today's practice",'A small daily plan, made from your practice history.');
  window.NihongoPractice.registerPage('review','Review my mistakes','Another chance to learn, one answer at a time.');
  ['learningchange','progresschange','languagechange'].forEach(event=>window.addEventListener(event,render));
  window.addEventListener('practiceviewchange',event=>{if(['today','review'].includes(event.detail.view))render()});
  document.addEventListener('DOMContentLoaded',()=>{render();i18n.refresh();window.NihongoPractice.navigate('today')});
})();
