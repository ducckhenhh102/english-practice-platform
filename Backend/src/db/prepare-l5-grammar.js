// Ngữ pháp chuẩn Cambridge Prepare 2e Level 5 (B1+ Preliminary for Schools) — 20 Units (order 81–100).
// Unit 1–10 (order 81–90): FREE | Unit 11–20 (order 91–100): PREMIUM.

const mc = (prompt, options, answer, explanation) => ({
  skill: 'GRAMMAR',
  type: 'MULTIPLE_CHOICE',
  payload: { prompt, options, answer },
  explanation,
});

const fb = (prompt, answers, explanation) => ({
  skill: 'GRAMMAR',
  type: 'FILL_BLANK',
  payload: { prompt, answers },
  explanation,
});

export const prepareL5Lessons = [
  {
    slug: 'prepare-l5-u01-quantifiers-uncountable',
    title: 'B1+ Unit 1: Danh từ đếm được / không đếm được & Lượng từ',
    summary: 'Phân biệt danh từ không đếm được (money, shopping, fun) và lượng từ several, plenty of, a lot of, much, many.',
    level: 'B1',
    accessTier: 'FREE',
    order: 81,
    contentMd: `### Danh từ & Lượng từ (B1+)
- **Không đếm được:** *money, shopping, fun, advice, information* → đi với **much, a little, plenty of, a lot of, no**.
- **Đếm được số nhiều:** *teenagers, phones, purchases* → đi với **many, several, a few, plenty of**.`,
    questions: [
      mc('I have ___ good friends at my new school.', ['several', 'much', 'a little'], 0, 'friends đếm được số nhiều → several.'),
      mc('There isn’t ___ money left in my bank account.', ['many', 'much', 'several'], 1, 'money không đếm được → much.'),
      fb('We have ___ (plenty / many) of time before the shop closes.', ['plenty'], 'plenty of + danh từ không đếm được/đếm được.'),
    ],
  },
  {
    slug: 'prepare-l5-u02-gerunds-prepositions',
    title: 'B1+ Unit 2: V-ing & Tính từ + Giới từ',
    summary: 'Dùng V-ing sau enjoy/keep/avoid và đúng giới từ đi kèm tính từ (good at, afraid of, interested in, keen on, worried about).',
    level: 'B1',
    accessTier: 'FREE',
    order: 82,
    contentMd: `### V-ing & Giới từ đi kèm tính từ
- *good / bad **at*** + V-ing
- *afraid / proud / tired **of*** + V-ing
- *interested **in*** + V-ing | *keen **on*** + V-ing | *worried / excited **about*** + V-ing`,
    questions: [
      mc('I don’t enjoy ___ boring films on TV.', ['watch', 'watching', 'to watch'], 1, 'enjoy + V-ing → watching.'),
      mc('My best friend is really good ___ solving puzzles.', ['at', 'in', 'on'], 0, 'good at + V-ing.'),
      fb('Are you interested ___ (in / on) joining our drama club?', ['in'], 'interested in.'),
    ],
  },
  {
    slug: 'prepare-l5-u03-present-tenses-review',
    title: 'B1+ Unit 3: Present simple & Present continuous nâng cao',
    summary: 'Đối chiếu thói quen hằng ngày, kế hoạch tương lai gần và động từ trạng thái (prefer, believe).',
    level: 'B1',
    accessTier: 'FREE',
    order: 83,
    contentMd: `### Present simple vs Present continuous
- Thói quen: *Nathan usually goes to bed at ten every day.*
- Kế hoạch tương lai: *My cousin is coming to visit us this weekend.*
- Động từ trạng thái: *I don’t believe that story.*`,
    questions: [
      mc('Nathan usually ___ to bed at about ten every day.', ['goes', 'is going', 'go'], 0, 'usually every day → Hiện tại đơn (goes).'),
      fb('My cousin ___ (come) to stay with us this weekend.', ['is coming', "'s coming"], 'Kế hoạch đã hẹn cuối tuần này → is coming.'),
      fb('I ___ (not / believe) that rumour.', ["don't believe", 'do not believe', 'don’t believe'], 'believe là động từ trạng thái → don’t believe.'),
    ],
  },
  {
    slug: 'prepare-l5-u04-past-simple-used-to',
    title: 'B1+ Unit 4: Past simple & used to',
    summary: 'Ôn động từ bất quy tắc (broke, felt, rose, ran) và thói quen trong quá khứ không còn ở hiện tại với used to.',
    level: 'B1',
    accessTier: 'FREE',
    order: 84,
    contentMd: `### used to + V nguyên mẫu
- Diễn tả thói quen/trạng thái **từng có trong quá khứ, nay không còn**:
  - Khẳng định: *I used to catch the bus to school.*
  - Phủ định: *It didn’t use to cost so much.*
  - Câu hỏi: *Did you use to have a pet?*`,
    questions: [
      mc('I ___ catch the bus to school, but now I cycle.', ['used to', 'use to', 'was used to'], 0, 'Thói quen quá khứ đã bỏ → used to.'),
      mc('Tickets ___ cost so much ten years ago.', ['didn’t used to', 'didn’t use to', 'weren’t use to'], 1, 'Sau didn’t dùng "use to" (không có -d).'),
      fb('The river ___ (rise) two metres during the storm.', ['rose'], 'Quá khứ bất quy tắc của rise là rose.'),
    ],
  },
  {
    slug: 'prepare-l5-u05-past-continuous-simple-story',
    title: 'B1+ Unit 5: Past continuous & Past simple trong kể chuyện',
    summary: 'Kết hợp hành động nền và chuỗi sự kiện quá khứ kèm từ nối First, Next, Then, Suddenly, Finally.',
    level: 'B1',
    accessTier: 'FREE',
    order: 85,
    contentMd: `### Kể chuyện quá khứ mạch lạc
- *We waited for the bus for twenty minutes.* (hành động đã hoàn tất)
- *While I was doing my homework, my friend called.* (hành động đang diễn ra bị xen vào)`,
    questions: [
      mc('My sister ___ to the cinema twice last week.', ['went', 'was going', 'has gone'], 0, '"twice last week" là sự việc hoàn tất trong quá khứ → went.'),
      fb('I ___ (do) my art project when my phone rang.', ['was doing'], 'Hành động đang diễn ra → was doing.'),
      fb('While they ___ (play) chess, it started to snow.', ['were playing'], 'Sau While dùng Quá khứ tiếp diễn.'),
    ],
  },
  {
    slug: 'prepare-l5-u06-modals-should-ought-must',
    title: 'B1+ Unit 6: Modals (must, have to, should, ought to)',
    summary: 'So sánh mức độ bắt buộc (must / have to) và lời khuyên (should / ought to) trong ngữ cảnh sức khỏe.',
    level: 'B1',
    accessTier: 'FREE',
    order: 86,
    contentMd: `### must / have to vs should / ought to
- **should / ought to**: lời khuyên (*You ought to rest if you feel tired.*).
- **must / have to**: nghĩa vụ bắt buộc (*You must take this medicine.*).
- **mustn’t**: cấm làm.`,
    questions: [
      mc('You ___ touch that hot pan — you’ll burn your hand!', ['don’t have to', 'mustn’t', 'ought to'], 1, 'Cảnh báo cấm/nguy hiểm → mustn’t.'),
      fb('You ___ (ought / rest) if your back aches.', ['ought to rest'], 'ought luôn đi với to + V nguyên mẫu.'),
      mc('Which sentence has a DIFFERENT meaning?', ['You should see a doctor.', 'You ought to see a doctor.', 'You must see a doctor.'], 2, 'must mang tính bắt buộc mạnh hơn lời khuyên should/ought to.'),
    ],
  },
  {
    slug: 'prepare-l5-u07-present-perfect-vs-past',
    title: 'B1+ Unit 7: Present perfect vs Past simple',
    summary: 'Phân biệt kinh nghiệm/kết quả hiện tại (Present perfect) với mốc thời gian cụ thể đã qua (Past simple).',
    level: 'B1',
    accessTier: 'FREE',
    order: 87,
    contentMd: `### Present perfect vs Past simple
- *I’m enjoying my holiday and I’ve met some really nice people.* (vẫn đang trong kỳ nghỉ)
- *We saw a great band at the festival last night.* (thời gian đã kết thúc: last night)`,
    questions: [
      mc('I’m enjoying my holiday and I ___ some really nice people.', ['met', '’ve met', 'meet'], 1, 'Kỳ nghỉ vẫn đang tiếp diễn → Present perfect (’ve met).'),
      mc('She ___ her homework an hour ago.', ['has finished', 'finished', 'finishes'], 1, '"an hour ago" → Past simple (finished).'),
      fb('___ you looked at that music website yet?', ['Have'], 'Câu hỏi Hiện tại hoàn thành với yet → Have.'),
    ],
  },
  {
    slug: 'prepare-l5-u08-comparatives-superlatives-irregular',
    title: 'B1+ Unit 8: So sánh tính từ nâng cao (far, ugly, cosy)',
    summary: 'Quy tắc biến đổi tính từ 2 âm tiết tận cùng -y (cosiest, uglier), gấp đôi phụ âm (thinner) và bất quy tắc (far, bad, good).',
    level: 'B1',
    accessTier: 'FREE',
    order: 88,
    contentMd: `### Quy tắc so sánh
- *cosy → cosier → the cosiest* | *ugly → uglier → the ugliest*
- *thin → thinner → the thinnest*
- *good → better → the best* | *bad → worse → the worst* | *far → further → the furthest*`,
    questions: [
      mc('This is the ___ room in the whole house.', ['cosyest', 'cosiest', 'most cosy'], 1, 'cosy bỏ y thêm iest → cosiest.'),
      fb('This novel is ___ (original) than the one I read last week.', ['more original'], 'original là tính từ dài → more original.'),
      fb('Which city is ___ (far) from here: Hue or Da Nang?', ['further', 'farther'], 'So sánh hơn của far là further / farther.'),
    ],
  },
  {
    slug: 'prepare-l5-u09-future-forms-continuous',
    title: 'B1+ Unit 9: Các dạng tương lai (will, going to, Present continuous, Future continuous)',
    summary: 'Phân biệt will, going to, Present continuous và giới thiệu Future continuous (will be + V-ing).',
    level: 'B1',
    accessTier: 'FREE',
    order: 89,
    contentMd: `### Các thì Tương lai (B1+)
- **will:** dự đoán chắc chắn / quyết định tức thời (*Judy will know the answer.*)
- **be going to:** dự định (*We’re going to play tennis.*)
- **Future continuous (will be + V-ing):** hành động sẽ đang diễn ra tại một thời điểm tương lai (*At 8 pm tomorrow, I’ll be studying for my test.*) `,
    questions: [
      mc('Judy ___ the answer, so let’s ask her!', ['will know', 'is knowing', 'knows going to'], 0, 'know là động từ trạng thái → dùng will know.'),
      fb('This time next week, I ___ (be / stay) in a hotel by the sea.', ['will be staying', "'ll be staying"], 'Future continuous: will be + V-ing.'),
      mc('Wait! I ___ you how to plug in the printer.', ['am showing', '’ll show', 'going to show'], 1, 'Quyết định giúp ngay lúc nói → ’ll show.'),
    ],
  },
  {
    slug: 'prepare-l5-u10-conditionals-1-2',
    title: 'B1+ Unit 10: Câu điều kiện loại 1 & loại 2',
    summary: 'Đối chiếu tình huống có thật ở tương lai (Type 1: If + Present, will) và giả định (Type 2: If + Past, would).',
    level: 'B1',
    accessTier: 'FREE',
    order: 90,
    contentMd: `### Type 1 vs Type 2
- **Type 1:** *If she has time, she will enjoy the rainforest tour.*
- **Type 2:** *If I moved to the countryside, I would miss my city friends.*`,
    questions: [
      mc('If I ___ more free time, I would lend you a hand.', ['have', 'had', 'will have'], 1, 'Mệnh đề chính dùng "would lend" (loại 2) → mệnh đề if dùng Quá khứ đơn (had).'),
      fb('If he ___ (move) to another city, he’ll make new friends.', ['moves'], 'Mệnh đề chính là will (loại 1) → Hiện tại đơn (moves).'),
      fb('She ___ (would / love) to visit the rainforest if she had the chance.', ['would love', "'d love"], 'Điều kiện loại 2 → would love.'),
    ],
  },
  {
    slug: 'prepare-l5-u11-past-perfect',
    title: 'B1+ Unit 11: Thì Quá khứ hoàn thành (Past perfect)',
    summary: 'Dùng had + V3/ed để diễn tả hành động xảy ra TRƯỚC một hành động khác trong quá khứ.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 91,
    contentMd: `### Past perfect (had + V3/ed)
- Khi hai sự việc xảy ra trong quá khứ, việc xảy ra **trước** dùng **Past perfect**, việc xảy ra **sau** dùng **Past simple**:
  - *Before Luisa left home, she had bought a present for her sister.*
  - *She hadn’t told anyone about her surprise visit.*`,
    questions: [
      mc('Before she left home, Luisa ___ a present for her sister.', ['bought', 'had bought', 'has bought'], 1, 'Xảy ra trước thời điểm "left home" → had bought.'),
      fb('When I arrived at the station, the train ___ (already / leave).', ['had already left', "'d already left"], 'Tàu đã rời đi trước khi tôi tới → had already left.'),
      fb('She ___ (not / choose) her university course yet when I asked her.', ["hadn't chosen", 'had not chosen', 'hadn’t chosen'], 'Phủ định Quá khứ hoàn thành → hadn’t chosen.'),
    ],
  },
  {
    slug: 'prepare-l5-u12-modals-necessity-neednt',
    title: 'B1+ Unit 12: Động từ chỉ sự cần thiết (need to, don’t need to, needn’t)',
    summary: 'Phân biệt nghĩa vụ/cần thiết (have to / need to) với không cần thiết (don’t have to / don’t need to / needn’t).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 92,
    contentMd: `### Necessity & Lack of necessity
- *You **don’t have to** leave before 6 am.* = *It isn’t necessary for you to leave before 6 am.* = *You **needn’t** leave before 6 am.*
- Lưu ý: **needn’t + V nguyên mẫu** (không có *to*); **don’t need + to V**.`,
    questions: [
      mc('You ___ bring a sleeping bag — the hostel provides blankets.', ['needn’t', 'needn’t to', 'mustn’t'], 0, 'needn’t đi trực tiếp với V nguyên mẫu (không có to).'),
      fb('It isn’t necessary to unpack now; you ___ (don’t / need) to hurry.', ["don't need", 'do not need', 'don’t need'], 'don’t need + to V.'),
      mc('Which pair means the SAME?', ['You mustn’t go / You don’t have to go', 'You don’t have to go / You needn’t go', 'You should go / You have to go'], 1, 'don’t have to = needn’t (không cần thiết).'),
    ],
  },
  {
    slug: 'prepare-l5-u13-passive-with-modals',
    title: 'B1+ Unit 13: Câu bị động với Động từ khuyết thiếu',
    summary: 'Chuyển đổi chủ động ↔ bị động ở Hiện tại, Quá khứ và với Modal verbs (must/should/can + be + V3/ed).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 93,
    contentMd: `### Passive with Modals
- Cấu trúc: **S + modal (must / should / can / might) + be + V3/ed**.
  - *Safety helmets must be worn.*
  - *Your room should be tidied before guests arrive.*`,
    questions: [
      mc('Safety helmets ___ worn by all cyclists in the race.', ['must be', 'must', 'are must'], 0, 'Bị động với modal → must be + V3 (worn).'),
      fb('The bedrooms ___ (should / tidy) before the guests arrive.', ['should be tidied'], 'should be + V3/ed.'),
      fb('People heard the noise five kilometres away. → The noise ___ (hear) five kilometres away.', ['was heard'], 'Chuyển sang bị động Quá khứ đơn → was heard.'),
    ],
  },
  {
    slug: 'prepare-l5-u14-non-defining-relative-clauses',
    title: 'B1+ Unit 14: Mệnh đề quan hệ không xác định (whose, who, which)',
    summary: 'Dùng mệnh đề quan hệ có dấu phẩy để bổ sung thông tin và đại từ sở hữu "whose".',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 94,
    contentMd: `### Non-defining relative clauses & whose
- **whose** = của người/vật nào đó: *My best friend, whose mother is a very good cook, often invites me for dinner.*
- Mệnh đề không xác định luôn đặt giữa hai dấu phẩy và **KHÔNG dùng that** thay cho *who / which*.`,
    questions: [
      mc('My best friend, ___ mother is a great cook, invited me for dinner.', ['who', 'whose', 'which'], 1, '"mother" thuộc về "my best friend" → whose.'),
      mc('My violin teacher, ___ plays in an orchestra, is very talented.', ['that', 'who', 'whose'], 1, 'Trong mệnh đề quan hệ có dấu phẩy không dùng that → dùng who.'),
      fb('My grandmother’s cake, ___ (which / that) is made with fresh fruit, is delicious.', ['which'], 'Có dấu phẩy → dùng which (không dùng that).'),
    ],
  },
  {
    slug: 'prepare-l5-u15-articles-a-an-the-zero',
    title: 'B1+ Unit 15: Mạo từ (a, an, the & zero article)',
    summary: 'Khi nào dùng a/an, the và khi nào không dùng mạo từ (danh từ số nhiều / không đếm được nói chung).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 95,
    contentMd: `### Articles (a / an / the / –)
- **Không dùng mạo từ (–)** khi nói chung: *People should take more care of the environment.*
- **the**: vật duy nhất (*the environment, the sun*) hoặc đã xác định.
- **a / an**: nhắc lần đầu với danh từ đếm được số ít.`,
    questions: [
      mc('I think ___ people should take more care of ___ environment.', ['the / the', '– / the', 'a / an'], 1, 'people nói chung không dùng mạo từ; the environment là duy nhất.'),
      fb('William bought ___ (a / the) new coat yesterday.', ['a'], 'Nhắc tới chiếc áo mới lần đầu → a.'),
      fb('___ (The / –) pollution in big cities is a serious problem.', ['–', '-'], 'pollution nói chung (không đếm được) → không dùng mạo từ.'),
    ],
  },
  {
    slug: 'prepare-l5-u16-reported-speech-tenses',
    title: 'B1+ Unit 16: Câu tường thuật (Lùi thì đầy đủ)',
    summary: 'Tường thuật lời nói với các thì: Present → Past, Past/Present perfect → Past perfect, will → would, can → could.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 96,
    contentMd: `### Reported speech (B1+)
- *‘I’m at the station.’* → *He said he **was** at the station.*
- *‘It will rain.’* → *She said it **would** rain.*
- *‘I haven’t understood.’* → *He said he **hadn’t understood**.*`,
    questions: [
      mc('‘I’m going to buy some bread,’ she said. → She said she ___ buy some bread.', ['is going to', 'was going to', 'will'], 1, 'am going to lùi thành was going to.'),
      fb('‘I can’t see the stage,’ he said. → He said he ___ (couldn’t) see the stage.', ["couldn't", 'could not', 'couldn’t'], 'can’t lùi thành couldn’t.'),
      fb('‘The bus hasn’t arrived yet,’ she said. → She said the bus ___ (not / arrive) yet.', ["hadn't arrived", 'had not arrived', 'hadn’t arrived'], 'Present perfect lùi thành Past perfect.'),
    ],
  },
  {
    slug: 'prepare-l5-u17-reported-questions',
    title: 'B1+ Unit 17: Câu hỏi tường thuật (Reported questions)',
    summary: 'Tường thuật câu hỏi Yes/No (if/whether) và câu hỏi Wh- theo trật tự câu trần thuật (không đảo trợ động từ).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 97,
    contentMd: `### Reported questions
- **Yes/No:** *‘Did you come by bike?’* → *She asked him **if he had come** by bike.*
- **Wh-:** *‘Where is your phone?’* → *He asked her **where her phone was**.* (Chủ ngữ đứng trước động từ, không dùng *do/did*).`,
    questions: [
      mc('He asked her where ___.', ['was her phone', 'her phone was', 'is her phone'], 1, 'Câu hỏi tường thuật giữ trật tự S + V (her phone was).'),
      fb('‘Can you start tomorrow?’ → They asked me ___ (if / whether) I could start the next day.', ['if', 'whether'], 'Câu hỏi Yes/No dùng if hoặc whether.'),
      fb('‘Who are you texting?’ → Mum asked me who I ___ (be) texting.', ['was'], 'Lùi thì are → was.'),
    ],
  },
  {
    slug: 'prepare-l5-u18-have-something-done',
    title: 'B1+ Unit 18: Cấu trúc nhờ vả (have something done)',
    summary: 'Dùng have / get + tân ngữ + V3/ed khi thuê hoặc nhờ người khác làm việc gì cho mình.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 98,
    contentMd: `### have something done
- Cấu trúc: **S + have (chia theo thì) + O (vật) + V3/ed**.
  - *Sonia has had her hair cut.* (Sonia vừa đi cắt tóc.)
  - *Charlie had his camera repaired last week.*
  - *Jill is going to have her car fixed.*`,
    questions: [
      mc('Charlie ___ his camera repaired last week.', ['had', 'has', 'was'], 0, 'last week → quá khứ: had + O + V3.'),
      fb('Jill is going to have her car ___ (fix) tomorrow.', ['fixed'], 'have + something + V3/ed → fixed.'),
      fb('Sonia has ___ (have) her hair cut.', ['had'], 'Hiện tại hoàn thành của have something done → has had.'),
    ],
  },
  {
    slug: 'prepare-l5-u19-linking-words',
    title: 'B1+ Unit 19: Từ nối chỉ mục đích & tương phản (in order to, so that, although, whereas)',
    summary: 'Nối mệnh đề chỉ mục đích (in order to, so that) và nhượng bộ/tương phản (although, while, whereas).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 99,
    contentMd: `### Linking words
- **Mục đích:** *in order to + V* | *so that + S + V* (*I took notes in order to remember the lesson.*)
- **Tương phản / Nhượng bộ:** *Although / While + S + V* | *whereas* (*Although it rained, we enjoyed the trip.*)
- **Nguyên nhân:** *as / because + S + V*.`,
    questions: [
      mc('___ I know it’s not my best subject, I really enjoy history lessons.', ['Because', 'While', 'So that'], 1, 'While / Although diễn tả sự tương phản ("Mặc dù...").'),
      mc('I wrote down the address ___ forget it.', ['in order not to', 'so that', 'although'], 0, 'in order (not) to + V nguyên mẫu.'),
      fb('I’m saving money ___ (so that / in order to) I can buy a new guitar.', ['so that'], 'Theo sau là mệnh đề "I can buy..." → so that.'),
    ],
  },
  {
    slug: 'prepare-l5-u20-verb-objects-to-for',
    title: 'B1+ Unit 20: Động từ có 2 tân ngữ (to vs for)',
    summary: 'Cách đặt vị trí tân ngữ gián tiếp và chọn đúng giới từ to (give, show, send) hay for (cook, buy, choose, make).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 100,
    contentMd: `### Verbs with two objects (to vs for)
- **Dùng to:** *give, show, send, offer, lend, tell* → *Stuart showed the photo **to** his sister.* (= Stuart showed his sister the photo.)
- **Dùng for:** *cook, buy, choose, make, find* → *Anna cooked a meal **for** her parents.*`,
    questions: [
      mc('Anna cooked a delicious meal ___ her parents.', ['to', 'for', 'at'], 1, 'cook something FOR someone.'),
      mc('Stuart showed the photo ___ his sister.', ['to', 'for', 'with'], 0, 'show something TO someone.'),
      fb('My mother chose a new T-shirt ___ my brother.', ['for'], 'choose something FOR someone.'),
    ],
  },
];
