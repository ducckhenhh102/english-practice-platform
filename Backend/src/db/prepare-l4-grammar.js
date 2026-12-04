// Ngữ pháp chuẩn Cambridge Prepare 2e Level 4 (B1) — 20 Units (order 61–80).
// Unit 1–10 (order 61–70): FREE | Unit 11–20 (order 71–80): PREMIUM.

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

export const prepareL4Lessons = [
  {
    slug: 'prepare-l4-u01-present-simple-continuous-state',
    title: 'B1 Unit 1: Present simple, Present continuous & State verbs',
    summary: 'Ôn tập chuyên sâu hiện tại đơn, hiện tại tiếp diễn và động từ trạng thái (prefer, understand, own, mean, believe).',
    level: 'B1',
    accessTier: 'FREE',
    order: 61,
    contentMd: `### Present simple vs Present continuous & State verbs
- **Present simple**: thói quen, sự thật lâu dài (*I live in London.*).
- **Present continuous**: đang diễn ra lúc nói hoặc tạm thời (*I’m learning the guitar this month.*).
- **State verbs** (*prefer, understand, own, mean, believe, need, want*): không dùng ở thì tiếp diễn:
  - *I prefer listening to pop than rock music.*
  - *My uncle owns three cars.*`,
    questions: [
      mc('I ___ listening to pop than rock music.', ['prefer', 'am preferring', 'prefers'], 0, 'prefer là động từ trạng thái, không dùng thì tiếp diễn.'),
      mc('I ___ this exercise. Can you help me?', ['am not understanding', 'don’t understand', 'not understand'], 1, 'understand là động từ trạng thái → don’t understand.'),
      fb('My uncle ___ (own) a small bookshop in town.', ['owns'], 'own là động từ trạng thái, chia số ít owns.'),
      fb('I ___ (learn) how to play the drums this term.', ['am learning', "'m learning"], 'Sự việc tạm thời trong học kỳ này → Present continuous.'),
    ],
  },
  {
    slug: 'prepare-l4-u02-past-simple-irregular',
    title: 'B1 Unit 2: Past simple (Động từ quy tắc & bất quy tắc)',
    summary: 'Thì Quá khứ đơn trong câu khẳng định, phủ định và câu hỏi về thời trang/sự kiện quá khứ.',
    level: 'B1',
    accessTier: 'FREE',
    order: 62,
    contentMd: `### Past simple
- Khẳng định: *In the 1980s, my parents listened to hip-hop. / I bought a brand new jacket.*
- Phủ định: *didn’t + V nguyên mẫu* (*We didn’t have maths today.*)
- Câu hỏi: *Did + S + V nguyên mẫu?* (*Where did you go yesterday?*)`,
    questions: [
      mc('I ___ to bed late last night because I was tired.', ['didn’t go', 'didn’t went', 'wasn’t go'], 0, 'Sau didn’t dùng động từ nguyên mẫu "go".'),
      fb('In the 1980s, my parents ___ (listen) to hip-hop.', ['listened'], 'listen là động từ quy tắc → listened.'),
      fb('She ___ (buy) a second-hand coat at the market.', ['bought'], 'Quá khứ bất quy tắc của buy là bought.'),
      mc('___ you watch the fashion show on TV?', ['Did', 'Were', 'Do'], 0, 'Câu hỏi quá khứ đơn với động từ thường "watch" → Did.'),
    ],
  },
  {
    slug: 'prepare-l4-u03-comparatives-superlatives-as',
    title: 'B1 Unit 3: So sánh hơn, nhất & (not) as ... as',
    summary: 'So sánh tính từ ngắn, dài, bất quy tắc (better, worse) và cấu trúc ngang bằng (not) as ... as.',
    level: 'B1',
    accessTier: 'FREE',
    order: 63,
    contentMd: `### So sánh tính từ
- **So sánh hơn:** *older than, easier than, more comfortable than, worse than*.
- **So sánh nhất:** *the fastest, the friendliest, the best, the worst*.
- **Ngang bằng:** *(not) as + adj + as*: *I’m not as tall as my classmates.*`,
    questions: [
      mc('My brother is ___ runner in his school.', ['faster', 'the fastest', 'the most fast'], 1, 'So sánh nhất trong trường → the fastest.'),
      fb('These trainers are ___ (comfortable) than my old ones.', ['more comfortable'], 'comfortable là tính từ dài → more comfortable.'),
      mc('I’m not ___ my classmates.', ['as tall as', 'taller as', 'so tall than'], 0, 'Cấu trúc so sánh không bằng: not as + adj + as.'),
      fb('The weather today is ___ (bad) than yesterday.', ['worse'], 'So sánh hơn bất quy tắc của bad là worse.'),
    ],
  },
  {
    slug: 'prepare-l4-u04-past-continuous',
    title: 'B1 Unit 4: Past continuous (Quá khứ tiếp diễn)',
    summary: 'Diễn tả hành động đang diễn ra tại một thời điểm xác định trong quá khứ (was/were + V-ing).',
    level: 'B1',
    accessTier: 'FREE',
    order: 64,
    contentMd: `### Past continuous
- **Khẳng định / Phủ định:** *S + was / were (+ not) + V-ing*
  - *We were winning the match.* / *I wasn’t sleeping at 7 am.*
- **Câu hỏi:** *Was / Were + S + V-ing?*
  - *What were you doing at 8 o’clock last night?*`,
    questions: [
      mc('I was really happy because we ___ the match.', ['were winning', 'was winning', 'won'], 0, 'Chủ ngữ "we" đi với were + V-ing → were winning.'),
      fb('It was early in the morning, so I ___ (not / sleep) — I was already awake.', ["wasn't sleeping", 'was not sleeping', 'wasn’t sleeping'], 'Chủ ngữ I → wasn’t sleeping.'),
      fb('What ___ (you / do) when the coach arrived?', ['were you doing'], 'Câu hỏi quá khứ tiếp diễn với you → were you doing.'),
    ],
  },
  {
    slug: 'prepare-l4-u05-past-simple-vs-continuous',
    title: 'B1 Unit 5: Kết hợp Past simple & Past continuous',
    summary: 'Kể lại câu chuyện quá khứ với hành động nền (Past continuous) và sự kiện bất ngờ xen vào (Past simple).',
    level: 'B1',
    accessTier: 'FREE',
    order: 65,
    contentMd: `### Kết hợp Past simple & Past continuous
- **Past continuous**: bối cảnh, hành động đang diễn ra (*We were riding our bikes...*).
- **Past simple**: hành động đột ngột xen vào hoặc chuỗi sự kiện liên tiếp (*...when a dog ran across the road.*).`,
    questions: [
      mc('We ___ our bikes when we saw a strange man near the shop.', ['rode', 'were riding', 'are riding'], 1, 'Hành động nền đang diễn ra → were riding.'),
      fb('It was Sunday afternoon and my friends and I ___ (feel) bored.', ['were feeling'], 'Bối cảnh đang diễn ra → were feeling.'),
      fb('While they ___ (have) dinner, someone knocked on the door.', ['were having'], 'Sau While dùng Quá khứ tiếp diễn.'),
    ],
  },
  {
    slug: 'prepare-l4-u06-quantifiers-city',
    title: 'B1 Unit 6: Lượng từ (some, any, much, many, a few, a little)',
    summary: 'Dùng đúng some/any và lượng từ với danh từ đếm được (many, a few) và không đếm được (much, a little).',
    level: 'B1',
    accessTier: 'FREE',
    order: 66,
    contentMd: `### Lượng từ (Quantifiers)
- **some** (câu khẳng định / mời), **any** (câu phủ định / câu hỏi).
- **Đếm được số nhiều:** *many, a few, a lot of*.
- **Không đếm được:** *much, a little, a lot of*.
- *There aren’t any traffic jams.* / *There is only a little pollution here.*`,
    questions: [
      mc('Most people use public transport so there aren’t ___ traffic jams.', ['some', 'any', 'much'], 1, 'Câu phủ định với danh từ đếm được số nhiều → any.'),
      mc('How ___ rubbish is recycled in your city?', ['many', 'much', 'a few'], 1, 'rubbish là danh từ không đếm được → How much.'),
      fb('There are only ___ (a few / a little) street markets in this district.', ['a few'], 'street markets đếm được số nhiều → a few.'),
    ],
  },
  {
    slug: 'prepare-l4-u07-modals-have-to-should',
    title: 'B1 Unit 7: have to, mustn’t & should / shouldn’t',
    summary: 'Diễn đạt nghĩa vụ (have to / had to), điều cấm (mustn’t) và lời khuyên (should / shouldn’t).',
    level: 'B1',
    accessTier: 'FREE',
    order: 67,
    contentMd: `### Nghĩa vụ & Lời khuyên
- **mustn’t** = cấm; **don’t have to / didn’t have to** = không cần thiết.
- **have to / had to** = bắt buộc phải làm.
- **should / shouldn’t + V** = nên / không nên (lời khuyên): *You should join a sports club to make friends.*`,
    questions: [
      mc('They’re doing an exam in there. You ___ go in.', ['don’t have to', 'mustn’t', 'should'], 1, 'Không được phép vào phòng thi → mustn’t.'),
      fb('You ___ (should / join) a school club if you want to make new friends.', ['should join'], 'Lời khuyên → should join.'),
      fb('I ___ (have to) study for my maths exam tonight.', ['have to'], 'I + have to + study.'),
    ],
  },
  {
    slug: 'prepare-l4-u08-future-going-to-present-cont',
    title: 'B1 Unit 8: Tương lai với be going to & Present continuous',
    summary: 'Diễn tả dự định tương lai (be going to) và lịch trình/vé đã đặt sẵn (Present continuous).',
    level: 'B1',
    accessTier: 'FREE',
    order: 68,
    contentMd: `### Tương lai (be going to & Present continuous)
- **be going to + V**: dự định, kế hoạch cá nhân (*We’re going to climb the Eiffel Tower.*).
- **Present continuous**: lịch trình cố định có giờ giấc/địa điểm cụ thể (*Our flight is leaving at 8 am tomorrow.*).`,
    questions: [
      mc('I’m really looking forward to Paris. We ___ a lot of fun.', ['have', 'are going to have', 'had'], 1, 'Dự định tương lai → are going to have.'),
      fb('What ___ (you / going to / do) in London next week?', ['are you going to do'], 'Câu hỏi với be going to → are you going to do.'),
      fb('We ___ (not / going to / return) until Sunday evening.', ["aren't going to return", 'are not going to return', 'aren’t going to return'], 'We aren’t going to return.'),
    ],
  },
  {
    slug: 'prepare-l4-u09-present-perfect-been-gone',
    title: 'B1 Unit 9: Present perfect & Phân biệt been / gone',
    summary: 'Phân biệt been (đã đi và đã về) với gone (đã đi và vẫn đang ở đó chưa về) trong Hiện tại hoàn thành.',
    level: 'B1',
    accessTier: 'FREE',
    order: 69,
    contentMd: `### been vs gone
- **have / has gone to**: đã đi tới đó và **hiện chưa về** (*The teacher’s gone to make a phone call. She’ll be back soon.*)
- **have / has been to**: đã từng đi tới đó (và **đã quay về** hoặc kể trải nghiệm): *Have you ever been to New York?*`,
    questions: [
      mc('The teacher’s ___ to make a phone call. She’ll be back soon.', ['been', 'gone', 'went'], 1, 'Cô ấy đi ra ngoài và chưa quay lại → gone.'),
      mc('Have you ever ___ to New York?', ['been', 'gone', 'go'], 0, 'Hỏi trải nghiệm đã từng tới đó → been.'),
      fb('I ___ (never / play) golf in my life.', ['have never played', "'ve never played"], 'Present perfect với never.'),
    ],
  },
  {
    slug: 'prepare-l4-u10-present-perfect-since-for-past',
    title: 'B1 Unit 10: Present perfect (since/for) vs Past simple',
    summary: 'Đối chiếu Quá khứ đơn (last week, yesterday) với Hiện tại hoàn thành (since, for, yet).',
    level: 'B1',
    accessTier: 'FREE',
    order: 70,
    contentMd: `### Present perfect vs Past simple
- **Past simple:** có mốc thời gian đã kết thúc (*Last week we were in New Orleans.* / *When did you get there?*)
- **Present perfect:** hành động bắt đầu ở quá khứ kéo dài tới hiện tại (*since 2018, for three years*).`,
    questions: [
      mc('Last week we ___ in New Orleans, and now we’re in San Francisco.', ['have been', 'were', 'are'], 1, '"Last week" là mốc quá khứ đã qua → were.'),
      mc('We have lived in this street ___ five years.', ['since', 'for', 'ago'], 1, '"five years" là khoảng thời gian → for.'),
      fb('I haven’t eaten anything ___ breakfast.', ['since'], '"breakfast" là mốc thời gian → since.'),
    ],
  },
  {
    slug: 'prepare-l4-u11-will-vs-going-to',
    title: 'B1 Unit 11: Phân biệt will và be going to',
    summary: 'Dùng will cho quyết định tức thời / dự đoán chung, và be going to cho dự định có sẵn / dấu hiệu rõ ràng.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 71,
    contentMd: `### will vs be going to
- **will:** quyết định ngay lúc nói (*Wait, I’ll help you carry that!*) hoặc dự đoán chủ quan (*I think he’ll pass.*).
- **be going to:** kế hoạch đã định trước hoặc dự đoán dựa vào dấu hiệu trước mắt (*Look at the dark clouds! It’s going to rain.*).`,
    questions: [
      mc('Look at those black clouds! It ___ rain.', ['will', 'is going to', 'rains'], 1, 'Có dấu hiệu rõ ràng trước mắt → is going to.'),
      fb('Your bag looks heavy. I ___ (help) you carry it!', ['will help', "'ll help"], 'Quyết định giúp ngay lúc nói → will help.'),
      mc('I think doctors ___ find a cure soon.', ['will', 'are going to', 'going to'], 0, 'Dự đoán sau "I think" → will.'),
    ],
  },
  {
    slug: 'prepare-l4-u12-modals-deduction',
    title: 'B1 Unit 12: Động từ khuyết thiếu suy đoán (must, might, could, can’t)',
    summary: 'Suy đoán khả năng xảy ra ở hiện tại dựa trên bằng chứng: must (chắc chắn đúng), might/could (có thể), can’t (chắc chắn sai).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 72,
    contentMd: `### Modals of deduction (Present)
- **must + V**: chắc hẳn là (tin ~95%) → *Everybody’s wearing a jumper. It must be cold.*
- **might / could + V**: có lẽ, có thể (~50%) → *I’ve got a cough. I might have a cold.*
- **can’t + V**: chắc chắn không thể (không dùng *mustn’t* để suy đoán!) → *He just ate lunch, so he can’t be hungry.*`,
    questions: [
      mc('Everybody’s wearing a jumper today. It ___ be cold.', ['must', 'can’t', 'might'], 0, 'Bằng chứng rõ ràng → chắc hẳn trời lạnh (must).'),
      mc('He’s only five years old. He ___ drive a car!', ['mustn’t', 'can’t', 'might'], 1, 'Suy đoán điều không thể xảy ra → can’t.'),
      fb('She isn’t answering her phone. She ___ (might / be) in a meeting.', ['might be'], 'Khả năng 50/50 → might be.'),
    ],
  },
  {
    slug: 'prepare-l4-u13-present-perfect-just-already-yet',
    title: 'B1 Unit 13: Present perfect với just, already, yet',
    summary: 'Củng cố cách dùng và vị trí của just, already, yet trong hội thoại B1.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 73,
    contentMd: `### just, already, yet
- **yet**: cuối câu hỏi & phủ định (*Have you had lunch yet?*).
- **just**: vừa mới xảy ra (*I’ve just run a half marathon.*).
- **already**: đã làm xong rồi (*I’ve already eaten two burgers.*).`,
    questions: [
      mc('Have you had lunch ___? – Yes, I have.', ['just', 'already', 'yet'], 2, 'Cuối câu hỏi Hiện tại hoàn thành → yet.'),
      fb('You look exhausted! – Yes, I’ve ___ (just / run) five kilometres.', ['just run'], 'just + V3 (run).'),
      fb('I don’t need to buy tickets; Dad has ___ (already / buy) them.', ['already bought'], 'already + V3 (bought).'),
    ],
  },
  {
    slug: 'prepare-l4-u14-relative-clauses',
    title: 'B1 Unit 14: Mệnh đề quan hệ (who, which, that, where)',
    summary: 'Xác định danh từ chỉ người (who/that), vật (which/that) và nơi chốn (where).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 74,
    contentMd: `### Relative clauses
- **who / that**: người (*Johnny Depp is an actor who starred in many films.*)
- **which / that**: vật (*Windsurfing is a water sport which you can do on a lake.*)
- **where**: nơi chốn (*I saw the film in the new cinema where we met.*) — không lặp lại *there*.`,
    questions: [
      mc('A bee is an insect ___ makes honey.', ['who', 'which', 'where'], 1, '"an insect" là con vật → which (hoặc that).'),
      mc('That’s the cinema ___ we watched the superhero film.', ['which', 'who', 'where'], 2, 'Chỉ nơi chốn ("ở đó chúng ta xem phim") → where.'),
      fb('The director ___ (who / which) made this documentary is from Canada.', ['who'], 'director là người → who.'),
    ],
  },
  {
    slug: 'prepare-l4-u15-present-simple-passive',
    title: 'B1 Unit 15: Câu bị động Hiện tại đơn',
    summary: 'Dùng am / is / are + V3/ed khi nói về quy trình công nghệ, mạng xã hội và sản phẩm.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 75,
    contentMd: `### Present simple passive
- **Khẳng định:** *On Facebook, your posts are read by friends.*
- **Phủ định:** *Deleted messages aren’t saved.*
- **Câu hỏi:** *Are Samsung phones made in Korea?*`,
    questions: [
      mc('On social media, millions of messages ___ every minute.', ['are sent', 'send', 'is sent'], 0, 'messages số nhiều + bị động → are sent.'),
      fb('This app ___ (not / own) by a big company.', ["isn't owned", 'is not owned', 'isn’t owned'], 'This app số ít, phủ định bị động → isn’t owned.'),
      fb('___ (Are / Is) these laptops sold online?', ['Are'], 'laptops số nhiều → Are.'),
    ],
  },
  {
    slug: 'prepare-l4-u16-zero-first-conditional-unless',
    title: 'B1 Unit 16: Zero / First conditional & unless',
    summary: 'Câu điều kiện loại 0 (sự thật khoa học), loại 1 và cách dùng unless (= if ... not).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 76,
    contentMd: `### Zero & First conditional + unless
- **Zero conditional** (sự thật khoa học): *If you heat water to 100°C, it boils.*
- **First conditional** (khả năng tương lai): *We’ll go to the park if it stops raining.*
- **unless = if ... not**: *You’ll break your phone unless you’re more careful.* (= if you aren’t more careful).`,
    questions: [
      mc('We’ll go to the park ___ it stops raining.', ['if', 'unless', 'because'], 0, 'Nếu trời tạnh mưa (if it stops) chúng ta sẽ đi.'),
      mc('You’ll miss the train ___ you hurry up.', ['if', 'unless', 'when'], 1, 'Trừ phi bạn nhanh lên (= if you don’t hurry) → unless.'),
      fb('If she ___ (not / get) enough sleep, she will be tired tomorrow.', ["doesn't get", 'does not get', 'doesn’t get'], 'Mệnh đề if loại 1 chia Hiện tại đơn.'),
    ],
  },
  {
    slug: 'prepare-l4-u17-reported-commands',
    title: 'B1 Unit 17: Tường thuật mệnh lệnh & lời khuyên (verb + O + to-V)',
    summary: 'Dùng ask, tell, advise, persuade, warn, remind, encourage + tân ngữ + (not) to-infinitive.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 77,
    contentMd: `### Reported commands & requests
- Cấu trúc: **S + ask / tell / advise / warn / remind / persuade / order + O + (not) to + V**.
- *‘You really should go to the party.’ → She persuaded him to go to the party.*
- *‘Don’t go near that snake!’ → He warned us not to go near that snake.*`,
    questions: [
      mc('The teacher ___ us not to talk during the exam.', ['ordered', 'said', 'spoke'], 0, 'order/tell + O + not to V (không dùng say + O + to V).'),
      fb('My sister asked me ___ (do) her homework, so I said no!', ['to do'], 'ask + O + to-infinitive → to do.'),
      fb('She warned him ___ (not / touch) the hot cooker.', ['not to touch'], 'warn + O + not to V → not to touch.'),
    ],
  },
  {
    slug: 'prepare-l4-u18-second-conditional',
    title: 'B1 Unit 18: Câu điều kiện loại 2 (Second conditional)',
    summary: 'Diễn tả tình huống giả định không có thật ở hiện tại/tương lai: If + Past simple, would / wouldn’t + V.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 78,
    contentMd: `### Second conditional
- Cấu trúc: **If + S + V2/ed (were), S + would (’d) / wouldn’t + V nguyên mẫu**.
- *If I were rich and famous, I’d live in a large house.*
- *If I had to choose a new sport, I’d try diving.*`,
    questions: [
      mc('If I ___ rich and famous, I’d live in a large house.', ['am', 'were', 'would be'], 1, 'Mệnh đề if loại 2 chia Quá khứ đơn (were/was).'),
      fb('What ___ (you / do) if you found a wallet in the street?', ['would you do'], 'Mệnh đề chính câu điều kiện loại 2 → would + S + V.'),
      fb('If he ___ (not / eat) so many sweets, he wouldn’t have toothache.', ["didn't eat", 'did not eat', 'didn’t eat'], 'Mệnh đề if loại 2 phủ định → didn’t eat.'),
    ],
  },
  {
    slug: 'prepare-l4-u19-reported-speech',
    title: 'B1 Unit 19: Câu tường thuật (Reported speech)',
    summary: 'Quy tắc lùi thì trong câu tường thuật (am → was, can → could, will → would, Present → Past).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 79,
    contentMd: `### Reported speech (Lùi thì)
- *‘I’m having a party.’* → *She said she **was having** a party.*
- *‘My aunt can play tennis.’* → *I said my aunt **could** play tennis.*
- *‘I’ll help you.’* → *He said he **would** help me.*`,
    questions: [
      mc('‘I’m having a party on Saturday.’ → She said she ___ a party on Saturday.', ['has', 'was having', 'is having'], 1, 'Lùi thì Present continuous → Past continuous (was having).'),
      mc('‘My aunt can play tennis well.’ → I said my aunt ___ play tennis well.', ['can', 'could', 'will'], 1, 'can lùi thành could.'),
      fb('‘I won’t be late.’ → He promised he ___ (wouldn’t) be late.', ["wouldn't", 'would not', 'wouldn’t'], 'won’t lùi thành wouldn’t.'),
    ],
  },
  {
    slug: 'prepare-l4-u20-past-simple-passive',
    title: 'B1 Unit 20: Câu bị động Quá khứ đơn',
    summary: 'Chuyển câu chủ động quá khứ sang bị động was / were + V3/ed.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 80,
    contentMd: `### Past simple passive
- **Khẳng định / Phủ định:** *S + was / were (+ not) + V3/ed (+ by ...)*.
  - *They built our school in 1985. → Our school was built in 1985.*
  - *Vincent Van Gogh painted Sunflowers. → Sunflowers was painted by Vincent Van Gogh.*
- **Câu hỏi:** *Was that film directed by Spielberg?*`,
    questions: [
      mc('Our school ___ in 1985.', ['was built', 'is built', 'built'], 0, 'Mốc quá khứ 1985 + bị động → was built.'),
      fb('These posters ___ (design) by our art class last week.', ['were designed'], 'posters số nhiều, quá khứ → were designed.'),
      fb('___ (Was / Were) your leather shoes made in Italy?', ['Were'], 'shoes số nhiều → Were.'),
    ],
  },
];
