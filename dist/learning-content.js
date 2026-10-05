'use strict';
// Original guided practice. Levels are study guides, not an official JLPT syllabus.
// Keep Japanese text independent of the interface language.
(() => {
  const languages = (en, my, ko, vi, zh) => ({en, my, ko, vi, zh});
  const line = (jp, reading, meaning) => ({jp, reading, meaning, speech: jp});
  const turn = (role, jp, reading, meaning) => ({role, ...line(jp, reading, meaning)});

  window.NIHONGO_GRAMMAR = [
    {
      id: 'grammar-n5-identity', level: 'N5',
      title: languages('Introduce yourself with です', 'です နဲ့ ကိုယ့်အကြောင်း မိတ်ဆက်ခြင်း', 'です로 자기소개하기', 'Giới thiệu bản thân với です', '用です介绍自己'),
      explanation: languages(
        'Use A は B です to say what someone or something is. は marks the topic and is read “wa”. Put です after the noun for a polite statement.',
        'တစ်ယောက်ယောက် သို့မဟုတ် တစ်ခုခုက ဘာဖြစ်တယ်ဆိုတာ ပြောဖို့ A は B です ကို သုံးပါ။ は က အကြောင်းအရာကို ပြပြီး “wa” လို့ ဖတ်ပါတယ်။ ယဉ်ကျေးစွာ ပြောဖို့ နာမ်နောက်မှာ です ထည့်ပါ။',
        'A は B です는 사람이나 사물이 무엇인지 말하는 표현입니다. は는 화제를 나타내며 “와”로 읽습니다. 명사 뒤에 です를 붙이면 정중한 문장이 됩니다.',
        'Dùng A は B です để nói ai hoặc cái gì là gì. は đánh dấu chủ đề và đọc là “wa”. Thêm です sau danh từ để nói lịch sự.',
        '用A は B です说明某人或某物是什么。は表示话题，读作“wa”。在名词后加です，使表达更礼貌。'
      ),
      pattern: 'A は B です。',
      example: line('私は学生です。', 'わたしは がくせいです。', languages('I am a student.', 'ကျွန်တော်/ကျွန်မက ကျောင်းသား/ကျောင်းသူပါ။', '저는 학생입니다.', 'Tôi là học sinh/sinh viên.', '我是学生。')),
      exercise: {
        prompt: languages('Build: I am a teacher.', 'ဝါကျဖွဲ့ပါ — ကျွန်တော်/ကျွန်မက ဆရာ/ဆရာမပါ။', '문장 만들기: 저는 선생님입니다.', 'Ghép câu: Tôi là giáo viên.', '组句：我是老师。'),
        tokens: ['私', 'は', '先生', 'です。'], answer: '私は先生です。'
      }
    },
    {
      id: 'grammar-n5-ownership', level: 'N5',
      title: languages('Show ownership with の', 'の နဲ့ ပိုင်ဆိုင်မှု ပြခြင်း', 'の로 소유 표현하기', 'Diễn đạt sở hữu với の', '用の表示所属'),
      explanation: languages(
        'Put の between an owner and a thing: 私の本 means “my book”. これ means this, それ means that near the listener, and あれ means that over there.',
        'ပိုင်ရှင်နဲ့ ပစ္စည်းကြားမှာ の ထည့်ပါ။ 私の本 က “ကျွန်တော်/ကျွန်မရဲ့ စာအုပ်” ပါ။ これ က ကိုယ့်အနီးက “ဒါ”၊ それ က နားထောင်သူအနီးက “အဲဒါ”၊ あれ က နှစ်ယောက်လုံးနဲ့ ဝေးတဲ့ “ဟိုဟာ” ပါ။',
        '소유자와 물건 사이에 の를 넣습니다. 私の本은 “내 책”입니다. これは 화자 가까이에 있는 것, それ는 듣는 사람 가까이에 있는 것, あれ는 둘 다에게서 멀리 있는 것을 가리킵니다.',
        'Đặt の giữa người sở hữu và đồ vật: 私の本 nghĩa là “sách của tôi”. これ là cái này, それ là cái đó gần người nghe, あれ là cái kia ở xa cả hai người.',
        '在所有者与物品之间加の：私の本表示“我的书”。これ指说话人附近的东西，それ指听话人附近的东西，あれ指离双方都较远的东西。'
      ),
      pattern: '持ち主 の 物',
      example: line('あれは友達のかばんです。', 'あれは ともだちの かばんです。', languages('That over there is my friend’s bag.', 'ဟိုကဟာက သူငယ်ချင်းရဲ့ အိတ်ပါ။', '저것은 친구의 가방입니다.', 'Cái kia là túi của bạn tôi.', '那边那个是朋友的包。')),
      exercise: {
        prompt: languages('Build: This is my book.', 'ဝါကျဖွဲ့ပါ — ဒါက ကျွန်တော်/ကျွန်မရဲ့ စာအုပ်ပါ။', '문장 만들기: 이것은 제 책입니다.', 'Ghép câu: Đây là sách của tôi.', '组句：这是我的书。'),
        tokens: ['これ', 'は', '私', 'の', '本', 'です。'], answer: 'これは私の本です。'
      }
    },
    {
      id: 'grammar-n5-action-place', level: 'N5',
      title: languages('Actions with を and で', 'を နဲ့ で သုံးပြီး လုပ်ဆောင်မှု ပြောခြင်း', 'を와 で로 행동 표현하기', 'Diễn đạt hành động với を và で', '用を和で描述行动'),
      explanation: languages(
        'を marks what the action affects and is read “o”. で marks where the action happens. Use place + で + object + を + verb to build this sentence.',
        'လုပ်ဆောင်ခံရတဲ့ ကံပုဒ်နောက်မှာ を ထည့်ပြီး “o” လို့ ဖတ်ပါတယ်။ လုပ်ဆောင်တဲ့နေရာနောက်မှာ で ထည့်ပါ။ “နေရာ + で + ကံပုဒ် + を + ကြိယာ” ပုံစံနဲ့ ဝါကျဖွဲ့ပါ။',
        'を는 행동의 대상을 나타내며 “오”로 읽습니다. で는 행동이 일어나는 장소를 나타냅니다. “장소 + で + 대상 + を + 동사” 순서로 문장을 만드세요.',
        'を đánh dấu đối tượng của hành động và đọc là “o”. で chỉ nơi diễn ra hành động. Ghép theo thứ tự: nơi chốn + で + đối tượng + を + động từ.',
        'を表示动作的对象，读作“o”。で表示动作发生的地点。按“地点 + で + 对象 + を + 动词”的顺序组句。'
      ),
      pattern: '場所 で 物 を 動詞',
      example: line('家で日本語の歌を聞きます。', 'いえで にほんごの うたを ききます。', languages('I listen to Japanese songs at home.', 'အိမ်မှာ ဂျပန်သီချင်း နားထောင်ပါတယ်။', '집에서 일본어 노래를 듣습니다.', 'Tôi nghe bài hát tiếng Nhật ở nhà.', '我在家听日语歌曲。')),
      exercise: {
        prompt: languages('Build: I read a book at the library.', 'ဝါကျဖွဲ့ပါ — စာကြည့်တိုက်မှာ စာအုပ်ဖတ်ပါတယ်။', '문장 만들기: 도서관에서 책을 읽습니다.', 'Ghép câu: Tôi đọc sách ở thư viện.', '组句：我在图书馆看书。'),
        tokens: ['図書館', 'で', '本', 'を', '読みます。'], answer: '図書館で本を読みます。'
      }
    },
    {
      id: 'grammar-n5-existence', level: 'N5',
      title: languages('Say what is there', 'ဘာတွေ ရှိလဲ ပြောခြင်း', '무엇이 있는지 말하기', 'Nói ở đâu có gì', '描述某处有什么'),
      explanation: languages(
        'Use あります for things and います for people or animals. に marks the location; が marks what exists there. 机の上 means “on the desk”.',
        'ပစ္စည်း ရှိတာကို あります၊ လူ သို့မဟုတ် တိရစ္ဆာန် ရှိတာကို います နဲ့ ပြောပါ။ に က နေရာကို၊ が က အဲဒီနေရာမှာ ရှိတဲ့အရာကို ပြပါတယ်။ 机の上 က “စားပွဲပေါ်” လို့ အဓိပ္ပာယ်ရပါတယ်။',
        '사물에는 あります, 사람이나 동물에는 います를 씁니다. に는 위치를, が는 그곳에 있는 대상을 나타냅니다. 机の上는 “책상 위”라는 뜻입니다.',
        'Dùng あります cho đồ vật, います cho người hoặc động vật. に chỉ vị trí; が đánh dấu thứ có ở đó. 机の上 nghĩa là “trên bàn”.',
        '物品用あります，人或动物用います。に表示所在地点，が表示该处存在的人或物。机の上表示“桌子上”。'
      ),
      pattern: '場所 に 物 が あります。',
      example: line('机の上に青いノートがあります。', 'つくえの うえに あおい ノートが あります。', languages('There is a blue notebook on the desk.', 'စားပွဲပေါ်မှာ အပြာရောင် မှတ်စုစာအုပ် ရှိပါတယ်။', '책상 위에 파란 공책이 있습니다.', 'Có một quyển vở màu xanh trên bàn.', '桌子上有一本蓝色的笔记本。')),
      exercise: {
        prompt: languages('Build: There is a desk in the room.', 'ဝါကျဖွဲ့ပါ — အခန်းထဲမှာ စားပွဲ ရှိပါတယ်။', '문장 만들기: 방에 책상이 있습니다.', 'Ghép câu: Có một cái bàn trong phòng.', '组句：房间里有一张桌子。'),
        tokens: ['部屋', 'に', '机', 'が', 'あります。'], answer: '部屋に机があります。'
      }
    },
    {
      id: 'grammar-n5-request', level: 'N5',
      title: languages('Make a request with てください', 'てください နဲ့ တောင်းဆိုခြင်း', 'てください로 부탁하기', 'Nhờ ai làm việc gì với てください', '用てください提出请求'),
      explanation: languages(
        'Add ください to a verb’s て-form to ask someone to do something. 言う becomes 言って and 待つ becomes 待って. 少し means “a little” or “a moment”.',
        'တစ်ခုခု လုပ်ပေးဖို့ တောင်းဆိုရင် ကြိယာရဲ့ て ပုံစံနောက်မှာ ください ထည့်ပါ။ 言う က 言って၊ 待つ က 待って ဖြစ်ပါတယ်။ 少し က “နည်းနည်း” သို့မဟုတ် “ခဏ” ပါ။',
        '동사의 て형 뒤에 ください를 붙이면 어떤 행동을 부탁할 수 있습니다. 言う는 言って, 待つ는 待って가 됩니다. 少し는 “조금” 또는 “잠시”라는 뜻입니다.',
        'Thêm ください sau thể て của động từ để nhờ ai làm gì. 言う chuyển thành 言って; 待つ chuyển thành 待って. 少し nghĩa là “một chút” hoặc “một lát”.',
        '在动词て形后加ください，可以请对方做某事。言う变成言って，待つ变成待って。少し表示“一点儿”或“一会儿”。'
      ),
      pattern: '動詞のて形 + ください。',
      example: line('もう一度言ってください。', 'もういちど いってください。', languages('Please say it again.', 'နောက်တစ်ခေါက် ပြောပေးပါ။', '다시 한번 말해 주세요.', 'Xin hãy nói lại một lần nữa.', '请再说一遍。')),
      exercise: {
        prompt: languages('Build: Please wait here for a moment.', 'ဝါကျဖွဲ့ပါ — ဒီမှာ ခဏစောင့်ပေးပါ။', '문장 만들기: 여기서 잠시 기다려 주세요.', 'Ghép câu: Xin hãy đợi ở đây một lát.', '组句：请在这里稍等一下。'),
        tokens: ['ここ', 'で', '少し', '待って', 'ください。'], answer: 'ここで少し待ってください。'
      }
    },
    {
      id: 'grammar-n4-ability', level: 'N4',
      title: languages('Talk about what you can do', 'လုပ်နိုင်တာကို ပြောခြင်း', '할 수 있는 일 말하기', 'Nói về khả năng', '表达能力'),
      explanation: languages(
        'Dictionary-form verb + ことができます expresses ability. 話すことができます means “can speak”. Keep the verb before こと in dictionary form, even though the sentence ends politely.',
        'ကြိယာမူရင်းပုံစံ + ことができます က လုပ်နိုင်စွမ်းကို ပြပါတယ်။ 話すことができます က “ပြောနိုင်ပါတယ်” ပါ။ ဝါကျအဆုံးကို ယဉ်ကျေးစွာ ပြောပေမဲ့ こと ရှေ့က ကြိယာကို မူရင်းပုံစံ သုံးပါ။',
        '동사 사전형 + ことができます는 능력을 나타냅니다. 話すことができます는 “말할 수 있습니다”입니다. 문장이 정중하게 끝나도 こと 앞의 동사는 사전형을 유지합니다.',
        'Động từ thể từ điển + ことができます diễn tả khả năng. 話すことができます nghĩa là “có thể nói”. Động từ trước こと vẫn ở thể từ điển dù câu kết thúc lịch sự.',
        '动词词典形 + ことができます表示能力。話すことができます表示“会说”。即使句末用礼貌形式，こと前的动词仍用词典形。'
      ),
      pattern: '動詞の辞書形 + ことができます。',
      example: line('日本語を話すことができます。', 'にほんごを はなすことが できます。', languages('I can speak Japanese.', 'ဂျပန်လို ပြောနိုင်ပါတယ်။', '일본어를 할 수 있습니다.', 'Tôi có thể nói tiếng Nhật.', '我会说日语。')),
      exercise: {
        prompt: languages('Build: I can read Japanese.', 'ဝါကျဖွဲ့ပါ — ဂျပန်စာ ဖတ်နိုင်ပါတယ်။', '문장 만들기: 일본어를 읽을 수 있습니다.', 'Ghép câu: Tôi có thể đọc tiếng Nhật.', '组句：我能读日语。'),
        tokens: ['日本語', 'を', '読む', 'こと', 'が', 'できます。'], answer: '日本語を読むことができます。'
      }
    },
    {
      id: 'grammar-n4-experience', level: 'N4',
      title: languages('Talk about an experience', 'အတွေ့အကြုံကို ပြောခြင်း', '경험 말하기', 'Kể về trải nghiệm', '谈论经历'),
      explanation: languages(
        'Verb in the た-form + ことがあります means you have done something before. It describes an experience, without saying exactly when it happened. 行く becomes 行った; 食べる becomes 食べた.',
        'ကြိယာ た ပုံစံ + ことがあります က တစ်ခုခု လုပ်ဖူးတယ်လို့ ဆိုပါတယ်။ ဘယ်အချိန် လုပ်ခဲ့တယ်ဆိုတာ မပြောဘဲ အတွေ့အကြုံကို ပြောတာပါ။ 行く က 行った၊ 食べる က 食べた ဖြစ်ပါတယ်။',
        '동사 た형 + ことがあります는 어떤 일을 해 본 경험이 있다는 뜻입니다. 정확한 시점보다 경험 자체를 말합니다. 行く는 行った, 食べる는 食べた가 됩니다.',
        'Động từ thể た + ことがあります nghĩa là đã từng làm gì. Mẫu này nói về trải nghiệm mà không nêu thời điểm cụ thể. 行く chuyển thành 行った; 食べる chuyển thành 食べた.',
        '动词た形 + ことがあります表示曾经做过某事。它强调经历，不说明具体时间。行く变成行った，食べる变成食べた。'
      ),
      pattern: '動詞のた形 + ことがあります。',
      example: line('日本に行ったことがあります。', 'にほんに いったことが あります。', languages('I have been to Japan.', 'ဂျပန်ကို ရောက်ဖူးပါတယ်။', '일본에 가 본 적이 있습니다.', 'Tôi đã từng đến Nhật Bản.', '我去过日本。')),
      exercise: {
        prompt: languages('Build: I have eaten sushi before.', 'ဝါကျဖွဲ့ပါ — ဆူရှီ စားဖူးပါတယ်။', '문장 만들기: 초밥을 먹어 본 적이 있습니다.', 'Ghép câu: Tôi đã từng ăn sushi.', '组句：我吃过寿司。'),
        tokens: ['すし', 'を', '食べた', 'こと', 'が', 'あります。'], answer: 'すしを食べたことがあります。'
      }
    },
    {
      id: 'grammar-n4-intention', level: 'N4',
      title: languages('Describe your intention', 'လုပ်ဖို့ ရည်ရွယ်ချက်ကို ပြောခြင်း', '계획과 의도 말하기', 'Nói về dự định', '表达打算'),
      explanation: languages(
        'Dictionary-form verb + つもりです states an intention you have decided on. Use the ない-form before つもりです for something you intend not to do.',
        'ကြိယာမူရင်းပုံစံ + つもりです က ဆုံးဖြတ်ထားတဲ့ ရည်ရွယ်ချက်ကို ပြပါတယ်။ မလုပ်ဖို့ ရည်ရွယ်ထားရင် つもりです ရှေ့မှာ ကြိယာရဲ့ ない ပုံစံကို သုံးပါ။',
        '동사 사전형 + つもりです는 이미 정한 의도를 나타냅니다. 하지 않을 생각이면 つもりです 앞에 동사의 ない형을 씁니다.',
        'Động từ thể từ điển + つもりです diễn tả dự định đã quyết định. Dùng thể ない trước つもりです để nói dự định không làm gì.',
        '动词词典形 + つもりです表示已经作出的打算。表示打算不做某事时，在つもりです前使用动词ない形。'
      ),
      pattern: '動詞の辞書形 + つもりです。',
      example: line('今月は毎日、音読するつもりです。', 'こんげつは まいにち、おんどくする つもりです。', languages('I intend to read aloud every day this month.', 'ဒီလမှာ နေ့တိုင်း အသံထွက်ဖတ်ဖို့ ရည်ရွယ်ထားပါတယ်။', '이번 달에는 매일 소리 내어 읽을 생각입니다.', 'Tháng này tôi định đọc thành tiếng mỗi ngày.', '这个月我打算每天朗读。')),
      exercise: {
        prompt: languages('Build: Tomorrow, I intend to study Japanese.', 'ဝါကျဖွဲ့ပါ — မနက်ဖြန် ဂျပန်စာ လေ့လာဖို့ ရည်ရွယ်ထားပါတယ်။', '문장 만들기: 내일 일본어를 공부할 생각입니다.', 'Ghép câu: Ngày mai tôi định học tiếng Nhật.', '组句：明天我打算学习日语。'),
        tokens: ['明日、', '日本語', 'を', '勉強する', 'つもりです。'], answer: '明日、日本語を勉強するつもりです。'
      }
    },
    {
      id: 'grammar-n3-purpose', level: 'N3',
      title: languages('Work towards a result with ように', 'ように နဲ့ ရည်မှန်းရလဒ်ကို ပြောခြင်း', 'ように로 목표 결과 말하기', 'Diễn đạt mục tiêu với ように', '用ように表达目标'),
      explanation: languages(
        'Put the desired result before ように and the action after it. It often follows a potential form such as 話せる (“can speak”) or a negative form such as 忘れない (“not forget”).',
        'ရချင်တဲ့ရလဒ်ကို ように ရှေ့မှာ၊ အဲဒီရလဒ်ရဖို့ လုပ်တဲ့အရာကို နောက်မှာ ထားပါ။ 話せる (“ပြောနိုင်”) လို စွမ်းနိုင်ပုံစံ သို့မဟုတ် 忘れない (“မမေ့”) လို အငြင်းပုံစံနောက်မှာ သုံးလေ့ရှိပါတယ်။',
        'ように 앞에는 원하는 결과를, 뒤에는 그 결과를 위한 행동을 놓습니다. 話せる(말할 수 있다) 같은 가능형이나 忘れない(잊지 않는다) 같은 부정형 뒤에 자주 씁니다.',
        'Đặt kết quả mong muốn trước ように và hành động để đạt kết quả sau đó. Thường dùng sau thể khả năng như 話せる (“có thể nói”) hoặc thể phủ định như 忘れない (“không quên”).',
        '在ように前放希望达到的结果，后面放为此采取的行动。前面常用可能形，如話せる（能说），或否定形，如忘れない（不忘记）。'
      ),
      pattern: '目標の状態 + ように、行動。',
      example: line('忘れないように、毎日復習しています。', 'わすれないように、まいにち ふくしゅうしています。', languages('I review every day so I don’t forget.', 'မမေ့အောင် နေ့တိုင်း ပြန်လေ့လာပါတယ်။', '잊지 않도록 매일 복습하고 있습니다.', 'Tôi ôn tập mỗi ngày để không quên.', '为了不忘记，我每天都复习。')),
      exercise: {
        prompt: languages('Build: I practise every day so that I can speak Japanese.', 'ဝါကျဖွဲ့ပါ — ဂျပန်လို ပြောနိုင်အောင် နေ့တိုင်း လေ့ကျင့်နေပါတယ်။', '문장 만들기: 일본어를 할 수 있도록 매일 연습하고 있습니다.', 'Ghép câu: Tôi luyện tập mỗi ngày để có thể nói tiếng Nhật.', '组句：为了能说日语，我每天都练习。'),
        tokens: ['日本語', 'が', '話せる', 'ように、', '毎日', '練習しています。'], answer: '日本語が話せるように、毎日練習しています。'
      }
    },
    {
      id: 'grammar-n3-more-more', level: 'N3',
      title: languages('The more… the more…', 'လုပ်လေလေ ပိုဖြစ်လေလေ', '하면 할수록', 'Càng… càng…', '越……越……'),
      explanation: languages(
        'Repeat the same verb as conditional ば-form + dictionary form + ほど. This links an increase in one action with an increase in a result. する becomes すればするほど.',
        'ကြိယာတူကို ば အခြေအနေပြပုံစံ + မူရင်းပုံစံ + ほど နဲ့ ထပ်သုံးပါ။ တစ်ခု ပိုလုပ်လေလေ ရလဒ်တစ်ခု ပိုဖြစ်လေလေဆိုတာကို ပြပါတယ်။ する က すればするほど ဖြစ်ပါတယ်။',
        '같은 동사를 조건형 ば + 사전형 + ほど로 반복합니다. 한 행동이 늘어날수록 결과도 더해짐을 나타냅니다. する는 すればするほど가 됩니다.',
        'Lặp lại cùng một động từ theo mẫu: thể điều kiện ば + thể từ điển + ほど. Mẫu này diễn tả càng làm một việc thì kết quả càng tăng. する trở thành すればするほど.',
        '把同一个动词重复为“ば条件形 + 词典形 + ほど”。这个句型表示某种行为越多，某种结果越明显。する变成すればするほど。'
      ),
      pattern: '動詞のば形 + 動詞の辞書形 + ほど、結果。',
      example: line('練習すればするほど、自信がつきます。', 'れんしゅうすれば するほど、じしんが つきます。', languages('The more I practise, the more confident I become.', 'လေ့ကျင့်လေလေ၊ ကိုယ့်ကိုယ်ကို ယုံကြည်မှု ပိုရှိလာလေလေပါ။', '연습하면 할수록 자신감이 생깁니다.', 'Càng luyện tập, tôi càng tự tin.', '越练习，我越有信心。')),
      exercise: {
        prompt: languages('Build: The more I study Japanese, the more enjoyable it becomes.', 'ဝါကျဖွဲ့ပါ — ဂျပန်စာက လေ့လာလေလေ ပိုပျော်ဖို့ကောင်းလာလေလေပါ။', '문장 만들기: 일본어는 공부하면 할수록 재미있어집니다.', 'Ghép câu: Càng học tiếng Nhật, tôi càng thấy thú vị.', '组句：日语越学越有趣。'),
        tokens: ['日本語', 'は', '勉強すれば', 'するほど、', '楽しく', 'なります。'], answer: '日本語は勉強すればするほど、楽しくなります。'
      }
    }
  ];

  window.NIHONGO_DIALOGUES = [
    {
      id: 'conversation-introduction', level: 'N5',
      title: languages('Meet someone new', 'မိတ်ဆွေအသစ်နဲ့ တွေ့ဆုံခြင်း', '처음 만난 사람과 인사하기', 'Làm quen với người mới', '认识新朋友'),
      goal: languages('Introduce yourself and say that you study Japanese. Charles is an example name; use your own name when recording.', 'ကိုယ့်ကိုယ်ကို မိတ်ဆက်ပြီး ဂျပန်စာ လေ့လာနေတယ်လို့ ပြောပါ။ Charles က နမူနာနာမည်ပါ။ အသံသွင်းတဲ့အခါ ကိုယ့်နာမည်ကို သုံးပါ။', '자기소개를 하고 일본어를 공부한다고 말해 보세요. Charles는 예시 이름입니다. 녹음할 때는 자신의 이름을 사용하세요.', 'Giới thiệu bản thân và nói rằng bạn đang học tiếng Nhật. Charles là tên ví dụ; hãy dùng tên của bạn khi ghi âm.', '介绍自己，并说你正在学习日语。Charles只是示例姓名，录音时请换成自己的名字。'),
      turns: [
        turn('partner', '初めまして。私は田中です。', 'はじめまして。わたしは たなかです。', languages('Nice to meet you. I’m Tanaka.', 'တွေ့ရတာ ဝမ်းသာပါတယ်။ ကျွန်တော်/ကျွန်မက တနကပါ။', '처음 뵙겠습니다. 저는 다나카입니다.', 'Rất vui được gặp bạn. Tôi là Tanaka.', '初次见面。我是田中。')),
        turn('you', '初めまして。私はチャールズです。', 'はじめまして。わたしは チャールズです。', languages('Nice to meet you. I’m Charles.', 'တွေ့ရတာ ဝမ်းသာပါတယ်။ ကျွန်တော်က Charles ပါ။', '처음 뵙겠습니다. 저는 찰스입니다.', 'Rất vui được gặp bạn. Tôi là Charles.', '初次见面。我是Charles。')),
        turn('partner', '日本語を勉強していますか。', 'にほんごを べんきょうしていますか。', languages('Are you studying Japanese?', 'ဂျပန်စာ လေ့လာနေပါသလား။', '일본어를 공부하고 계신가요?', 'Bạn đang học tiếng Nhật à?', '你在学习日语吗？')),
        turn('you', '日本語を勉強しています。', 'にほんごを べんきょうしています。', languages('I am studying Japanese.', 'ဂျပန်စာ လေ့လာနေပါတယ်။', '일본어를 공부하고 있습니다.', 'Tôi đang học tiếng Nhật.', '我正在学习日语。')),
        turn('partner', 'よろしくお願いします。', 'よろしく おねがいします。', languages('It’s a pleasure to meet you.', 'မိတ်ဆွေဖြစ်ရတာ ဝမ်းသာပါတယ်။', '잘 부탁드립니다.', 'Rất mong được làm quen với bạn.', '请多关照。')),
        turn('you', 'こちらこそ、よろしくお願いします。', 'こちらこそ、よろしく おねがいします。', languages('Likewise, it’s a pleasure to meet you.', 'ကျွန်တော်/ကျွန်မလည်း မိတ်ဆွေဖြစ်ရတာ ဝမ်းသာပါတယ်။', '저야말로 잘 부탁드립니다.', 'Tôi cũng rất vui được làm quen với bạn.', '我也请您多多关照。'))
      ]
    },
    {
      id: 'conversation-restaurant', level: 'N5',
      title: languages('Order at a café', 'ကော်ဖီဆိုင်မှာ မှာယူခြင်း', '카페에서 주문하기', 'Gọi món ở quán cà phê', '在咖啡店点单'),
      goal: languages('Ask for a table for one, order coffee, and request water politely.', 'တစ်ယောက်စာ နေရာတောင်းပြီး ကော်ဖီနဲ့ ရေကို ယဉ်ကျေးစွာ မှာယူပါ။', '한 명이라고 말하고 커피와 물을 정중하게 주문해 보세요.', 'Xin bàn cho một người, gọi cà phê và lịch sự xin nước.', '说明只有一位，点咖啡，并礼貌地要水。'),
      turns: [
        turn('partner', 'いらっしゃいませ。何名様ですか。', 'いらっしゃいませ。なんめいさまですか。', languages('Welcome. How many people?', 'ကြိုဆိုပါတယ်။ ဘယ်နှစ်ယောက်ပါလဲ။', '어서 오세요. 몇 분이세요?', 'Xin chào quý khách. Quý khách đi mấy người ạ?', '欢迎光临。请问几位？')),
        turn('you', '一人です。', 'ひとりです。', languages('Just one.', 'တစ်ယောက်တည်းပါ။', '한 명입니다.', 'Một người ạ.', '一位。')),
        turn('partner', 'ご注文は何になさいますか。', 'ごちゅうもんは なにに なさいますか。', languages('What would you like to order?', 'ဘာမှာယူချင်ပါသလဲ။', '무엇을 주문하시겠어요?', 'Quý khách muốn gọi món gì ạ?', '请问您想点什么？')),
        turn('you', 'コーヒーを一つお願いします。', 'コーヒーを ひとつ おねがいします。', languages('One coffee, please.', 'ကော်ဖီတစ်ခွက် ပေးပါ။', '커피 한 잔 부탁드립니다.', 'Cho tôi một cà phê.', '请给我一杯咖啡。')),
        turn('partner', 'ほかに何かいかがですか。', 'ほかに なにか いかがですか。', languages('Would you like anything else?', 'တခြား ဘာများ လိုပါသေးလဲ။', '다른 것도 필요하신가요?', 'Quý khách có muốn thêm gì không ạ?', '还需要别的吗？')),
        turn('you', 'お水もお願いします。', 'おみずも おねがいします。', languages('Some water too, please.', 'ရေလည်း ပေးပါ။', '물도 부탁드립니다.', 'Cho tôi thêm nước nữa.', '也请给我一些水。'))
      ]
    },
    {
      id: 'conversation-directions', level: 'N5',
      title: languages('Find the station', 'ဘူတာရုံကို လမ်းမေးခြင်း', '역으로 가는 길 묻기', 'Hỏi đường đến ga', '问去车站的路'),
      goal: languages('Ask where the station is and check whether it is nearby. The other speaker begins by offering help.', 'ဘူတာရုံ ဘယ်မှာလဲ၊ အနီးမှာ ရှိလားဆိုတာ မေးပါ။ တစ်ဖက်လူက အကူအညီပေးဖို့ စမေးပါမယ်။', '역이 어디에 있는지 묻고 가까운지 확인하세요. 상대방이 먼저 도움을 제안합니다.', 'Hỏi ga ở đâu và có gần không. Người kia sẽ mở đầu bằng cách đề nghị giúp đỡ.', '询问车站在哪里、离这里近不近。对方先主动提出帮助。'),
      turns: [
        turn('partner', 'どこへ行きたいですか。', 'どこへ いきたいですか。', languages('Where would you like to go?', 'ဘယ်ကို သွားချင်ပါသလဲ။', '어디로 가고 싶으세요?', 'Bạn muốn đi đâu?', '您想去哪里？')),
        turn('you', '駅はどこですか。', 'えきは どこですか。', languages('Where is the station?', 'ဘူတာရုံ ဘယ်မှာလဲ။', '역은 어디에 있나요?', 'Nhà ga ở đâu?', '车站在哪里？')),
        turn('partner', 'この道をまっすぐ行ってください。', 'この みちを まっすぐ いってください。', languages('Please go straight along this road.', 'ဒီလမ်းအတိုင်း တည့်တည့် သွားပါ။', '이 길을 쭉 가세요.', 'Hãy đi thẳng theo đường này.', '请沿这条路直走。')),
        turn('you', '駅は近いですか。', 'えきは ちかいですか。', languages('Is the station nearby?', 'ဘူတာရုံ နီးပါသလား။', '역이 가까운가요?', 'Nhà ga có gần không?', '车站近吗？')),
        turn('partner', 'はい、歩いて五分ぐらいです。', 'はい、あるいて ごふんぐらいです。', languages('Yes, it’s about five minutes on foot.', 'ဟုတ်ကဲ့၊ လမ်းလျှောက်ရင် ငါးမိနစ်လောက်ပါ။', '네, 걸어서 5분 정도입니다.', 'Có, đi bộ khoảng năm phút.', '近，步行大约五分钟。')),
        turn('you', 'ありがとうございます。', 'ありがとうございます。', languages('Thank you.', 'ကျေးဇူးတင်ပါတယ်။', '감사합니다.', 'Cảm ơn bạn.', '谢谢。'))
      ]
    },
    {
      id: 'conversation-shopping', level: 'N5',
      title: languages('Buy a notebook', 'မှတ်စုစာအုပ် ဝယ်ခြင်း', '공책 사기', 'Mua một quyển vở', '买笔记本'),
      goal: languages('Ask the price of a notebook, choose it, and decline a shopping bag.', 'မှတ်စုစာအုပ်ဈေး မေးပြီး ဝယ်ပါ။ အိတ် မလိုဘူးလို့ ယဉ်ကျေးစွာ ပြောပါ။', '공책 가격을 묻고 구매한 뒤, 봉투가 필요 없다고 말하세요.', 'Hỏi giá quyển vở, chọn mua và lịch sự từ chối túi đựng.', '询问笔记本的价格，决定购买，并说明不需要购物袋。'),
      turns: [
        turn('partner', 'いらっしゃいませ。', 'いらっしゃいませ。', languages('Welcome.', 'ကြိုဆိုပါတယ်။', '어서 오세요.', 'Xin chào quý khách.', '欢迎光临。')),
        turn('you', 'このノートはいくらですか。', 'この ノートは いくらですか。', languages('How much is this notebook?', 'ဒီမှတ်စုစာအုပ် ဘယ်လောက်ပါလဲ။', '이 공책은 얼마인가요?', 'Quyển vở này bao nhiêu tiền?', '这本笔记本多少钱？')),
        turn('partner', '三百円です。', 'さんびゃくえんです。', languages('It’s 300 yen.', 'ယန်းသုံးရာပါ။', '300엔입니다.', 'Ba trăm yên ạ.', '三百日元。')),
        turn('you', 'これをください。', 'これを ください。', languages('I’ll take this, please.', 'ဒါကို ပေးပါ။', '이걸 주세요.', 'Cho tôi cái này.', '请给我这个。')),
        turn('partner', '袋は要りますか。', 'ふくろは いりますか。', languages('Do you need a bag?', 'အိတ် လိုပါသလား။', '봉투가 필요하신가요?', 'Bạn có cần túi không?', '需要袋子吗？')),
        turn('you', 'いいえ、要りません。ありがとうございます。', 'いいえ、いりません。ありがとうございます。', languages('No, I don’t. Thank you.', 'မလိုပါဘူး။ ကျေးဇူးတင်ပါတယ်။', '아니요, 필요 없습니다. 감사합니다.', 'Không cần ạ. Cảm ơn.', '不需要，谢谢。'))
      ]
    },
    {
      id: 'conversation-classroom', level: 'N5',
      title: languages('Ask your teacher for help', 'ဆရာ/ဆရာမထံ အကူအညီ တောင်းခြင်း', '선생님께 도움 요청하기', 'Nhờ giáo viên giúp đỡ', '向老师求助'),
      goal: languages('Ask for repetition and check the meaning of a Japanese word.', 'နောက်တစ်ခေါက် ပြောပေးဖို့ တောင်းဆိုပြီး ဂျပန်စကားလုံးတစ်လုံးရဲ့ အဓိပ္ပာယ်ကို မေးပါ။', '다시 말해 달라고 부탁하고 일본어 단어의 뜻을 확인하세요.', 'Nhờ nói lại và hỏi nghĩa của một từ tiếng Nhật.', '请老师重复，并确认一个日语单词的意思。'),
      turns: [
        turn('partner', 'この短い文を読んでください。', 'この みじかい ぶんを よんでください。', languages('Please read this short sentence.', 'ဒီဝါကျတိုကို ဖတ်ပေးပါ။', '이 짧은 문장을 읽어 주세요.', 'Hãy đọc câu ngắn này.', '请读这个短句。')),
        turn('you', 'もう一度言ってください。', 'もういちど いってください。', languages('Please say it again.', 'နောက်တစ်ခေါက် ပြောပေးပါ။', '다시 한번 말해 주세요.', 'Xin hãy nói lại một lần nữa.', '请再说一遍。')),
        turn('partner', 'はい。この短い文を読んでください。', 'はい。この みじかい ぶんを よんでください。', languages('Of course. Please read this short sentence.', 'ဟုတ်ကဲ့။ ဒီဝါကျတိုကို ဖတ်ပေးပါ။', '네. 이 짧은 문장을 읽어 주세요.', 'Được. Hãy đọc câu ngắn này.', '好的。请读这个短句。')),
        turn('you', '「短い」はどういう意味ですか。', '「みじかい」は どういう いみですか。', languages('What does “mijikai” mean?', '“mijikai” က ဘာအဓိပ္ပာယ်လဲ။', '“미지카이”는 무슨 뜻인가요?', '“Mijikai” có nghĩa là gì?', '“mijikai”是什么意思？')),
        turn('partner', '「長くない」という意味です。', '「ながくない」という いみです。', languages('It means “not long”.', '“မရှည်ဘူး” လို့ အဓိပ္ပာယ်ရပါတယ်။', '“길지 않다”라는 뜻입니다.', 'Nghĩa là “không dài”.', '意思是“不长”。')),
        turn('you', '分かりました。ありがとうございます。', 'わかりました。ありがとうございます。', languages('I understand. Thank you.', 'နားလည်ပါပြီ။ ကျေးဇူးတင်ပါတယ်။', '알겠습니다. 감사합니다.', 'Tôi hiểu rồi. Cảm ơn.', '明白了，谢谢。'))
      ]
    }
  ];
})();
