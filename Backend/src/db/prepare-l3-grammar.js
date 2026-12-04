// Ngữ pháp chuẩn Cambridge Prepare 2e Level 3 (A2 Key for Schools) — 20 Units (order 41–60).
// Unit 1–10 (order 41–50): FREE | Unit 11–20 (order 51–60): PREMIUM.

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

const kt = (prompt, keyWord, answers, explanation) => ({
  skill: 'GRAMMAR',
  type: 'FILL_BLANK',
  payload: { prompt: `Viết lại câu với từ "${keyWord}": "${prompt}" → ___`, answers },
  explanation,
});

export const prepareL3Lessons = [
  {
    slug: 'prepare-l3-u01-present-simple-continuous',
    title: 'A2+ Unit 1: Present simple & Present continuous',
    summary: 'Phân biệt thói quen hiện tại đơn (usually, often, always) với hành động đang diễn ra lúc nói / trong học kỳ này.',
    level: 'A2',
    accessTier: 'FREE',
    order: 41,
    contentMd: `### 1. Present simple (Thì hiện tại đơn)
- Dùng cho **thói quen, sự thật hiển nhiên**: *Peter usually plays tennis at the weekends.*
- Trạng từ tần suất (*always, usually, often, sometimes, never*) đứng **trước động từ thường**, **sau động từ to be**: *Lucy is always lazy at school.*

### 2. Present continuous (Thì hiện tại tiếp diễn)
- Dùng cho hành động **đang xảy ra ngay lúc nói** hoặc **tạm thời trong giai đoạn hiện tại** (*this term, this week, this year*):
  - *Jane is studying English this term.*
  - *Please be quiet! I’m watching an exciting football match.*`,
    questions: [
      mc('Peter ___ tennis at the weekends.', ['usually plays', 'plays usually', 'is usually playing'], 0, 'Trạng từ tần suất usually đứng trước động từ thường plays ở thì Hiện tại đơn.'),
      mc('Jane ___ English this term.', ['studies', 'is studying', 'study'], 1, '"this term" diễn tả sự việc tạm thời ở hiện tại → dùng Present continuous.'),
      fb('Please be quiet! I ___ (watch) an exciting football match on TV.', ['am watching', "'m watching"], 'Dấu hiệu "Please be quiet!" → hành động đang diễn ra lúc nói.'),
      fb('Lucy ___ (be) always lazy at school.', ['is'], 'Động từ to be chia "is" và đứng trước trạng từ tần suất "always".'),
      mc('Are your friends coming? – ___', ['Yes, they do.', 'No, they aren’t.', 'Yes, we are.'], 1, 'Câu hỏi bắt đầu bằng "Are they...?" → trả lời "No, they aren’t."'),
    ],
  },
  {
    slug: 'prepare-l3-u02-state-verbs',
    title: 'A2+ Unit 2: Động từ trạng thái (State verbs)',
    summary: 'Nhận biết các động từ không chia tiếp diễn (believe, belong, need, hate, know) và ngoại lệ của think/feel/taste.',
    level: 'A2',
    accessTier: 'FREE',
    order: 42,
    contentMd: `### Động từ trạng thái (State verbs)
- Nhóm động từ chỉ suy nghĩ, cảm xúc, sở hữu, giác quan (**believe, belong, know, need, hate, love, want, understand**) thường **không dùng ở thì tiếp diễn**:
  - *Do you believe our planet is changing?* (Không dùng *Are you believing*)
  - *To which family of animals does the whale belong?*
- **Lưu ý động từ đa nghĩa:**
  - *think* = tin/nghĩ rằng (State): *What do you think?*
  - *think about* = đang cân nhắc (Action): *We’re thinking about going to the sea.*`,
    questions: [
      mc('___ our planet is changing?', ['Are you believing', 'Do you believe', 'Does you believe'], 1, '"believe" là động từ trạng thái, không chia tiếp diễn.'),
      mc('We ___ about going to the sea this summer.', ['think', 'are thinking', 'thinks'], 1, '"think about" mang nghĩa đang suy nghĩ/cân nhắc → dùng được Hiện tại tiếp diễn.'),
      fb('To which family of animals ___ the whale belong?', ['does'], 'belong là động từ trạng thái; chủ ngữ "the whale" số ít → dùng "does".'),
      fb('She ___ (hate) cold weather in winter.', ['hates'], 'hate là động từ trạng thái chỉ cảm xúc → chia Hiện tại đơn "hates".'),
      mc('This soup ___ delicious!', ['is tasting', 'tastes', 'taste'], 1, 'taste (có vị) là động từ trạng thái → tastes.'),
    ],
  },
  {
    slug: 'prepare-l3-u03-past-simple',
    title: 'A2+ Unit 3: Past simple (Quá khứ đơn)',
    summary: 'Ôn tập was/were, động từ quy tắc -ed (travelled, studied) và động từ bất quy tắc (gave, spent, flew) trong câu hỏi & phủ định.',
    level: 'A2',
    accessTier: 'FREE',
    order: 43,
    contentMd: `### Thì Quá khứ đơn (Past simple)
- **To be:** *was / wasn’t* (số ít) và *were / weren’t* (số nhiều): *We weren’t tired so we didn’t take the lift.*
- **Động từ quy tắc:** *study → studied*, *travel → travelled*.
- **Động từ bất quy tắc:** *give → gave*, *spend → spent*, *fly → flew*, *make → made*.
- **Câu hỏi & Phủ định:** dùng *did / didn’t + V nguyên mẫu*: *Did Stephen pass his exam?*`,
    questions: [
      mc('We ___ tired so we didn’t take the lift.', ['wasn’t', 'weren’t', 'didn’t be'], 1, 'Chủ ngữ "We" số nhiều → dùng "weren’t".'),
      fb('___ Stephen pass his driving test yesterday?', ['Did'], 'Câu hỏi quá khứ đơn với động từ thường → Did + S + V nguyên mẫu.'),
      fb('Mark ___ (fly) to New York by plane last week.', ['flew'], 'Quá khứ của fly là flew.'),
      mc('How much money did Alex ___ on souvenirs?', ['spent', 'spend', 'spends'], 1, 'Sau "did", động từ giữ nguyên mẫu "spend".'),
      fb('They ___ (travel) around Scotland by coach.', ['travelled', 'traveled'], 'travel thêm -ed (Anh-Anh gấp đôi l: travelled).'),
    ],
  },
  {
    slug: 'prepare-l3-u04-past-continuous-simple',
    title: 'A2+ Unit 4: Past continuous & Past simple',
    summary: 'Diễn tả hành động đang diễn ra trong quá khứ (was/were + V-ing) bị một hành động khác xen vào (when + Past simple).',
    level: 'A2',
    accessTier: 'FREE',
    order: 44,
    contentMd: `### Quá khứ tiếp diễn & Quá khứ đơn
- **Past continuous:** *was / were + V-ing* diễn tả hành động đang diễn ra tại một thời điểm trong quá khứ:
  - *I was sitting on the sofa when it started to snow.*
  - *We were cleaning the garage when you called.*
- Hành động dài đang diễn ra → **Past continuous**; hành động ngắn xen vào → **Past simple**.`,
    questions: [
      mc('I ___ on the sofa when it started to snow.', ['sat', 'was sitting', 'am sitting'], 1, 'Hành động đang diễn ra khi tuyết bắt đầu rơi → was sitting.'),
      fb('We ___ (clean) the garage when you called.', ['were cleaning'], 'Chủ ngữ "We" → were cleaning.'),
      mc('While Tom ___ his book, the phone rang.', ['was reading', 'read', 'reads'], 0, 'Sau "While" dùng Quá khứ tiếp diễn cho hành động nền đang diễn ra.'),
      fb('Who ___ you talking to at the gate?', ['were'], 'Chủ ngữ "you" đi với "were".'),
      mc('She ___ me because she was studying in her room.', ['wasn’t seeing', 'didn’t see', 'doesn’t see'], 1, '"see" không dùng tiếp diễn ở nghĩa nhìn thấy; sự việc quá khứ → didn’t see.'),
    ],
  },
  {
    slug: 'prepare-l3-u05-comparative-superlative-adverbs',
    title: 'A2+ Unit 5: Trạng từ so sánh hơn & nhất',
    summary: 'So sánh hành động với trạng từ ngắn (faster, harder), trạng từ dài (more carefully, more easily) và bất quy tắc (better, worse).',
    level: 'A2',
    accessTier: 'FREE',
    order: 45,
    contentMd: `### So sánh trạng từ (Comparative & Superlative adverbs)
- **Trạng từ 1 âm tiết:** thêm *-er / -est*: *fast → faster → the fastest*, *hard → harder*.
- **Trạng từ tận cùng -ly:** dùng *more / the most*: *more carefully*, *more quietly*, *more easily*.
- **Bất quy tắc:** *well → better → the best*; *badly → worse → the worst*.
- Ví dụ: *Dan speaks English better than I do.*`,
    questions: [
      mc('We can’t run ___ Charlie. That’s impossible!', ['faster than', 'more fast than', 'fastest than'], 0, 'fast là trạng từ ngắn → faster than.'),
      fb('Dan speaks English ___ (well) than I do.', ['better'], 'So sánh hơn của trạng từ "well" là "better".'),
      mc('Emma checks her homework ___ than her brother.', ['carefullier', 'more carefully', 'most carefully'], 1, 'Trạng từ đuôi -ly dùng "more + adv + than".'),
      fb('Speak ___ (quietly) in the library, please — more ___ than yesterday.', ['quietly'], 'more quietly than yesterday.'),
      kt('Tim doesn’t work as hard as Sara.', 'HARDER', ['Sara works harder than Tim', 'Sara works harder than Tim does'], 'Dùng so sánh hơn với trạng từ ngắn "harder".'),
    ],
  },
  {
    slug: 'prepare-l3-u06-possession',
    title: 'A2+ Unit 6: Sở hữu cách (’s / s’) & Đại từ sở hữu',
    summary: 'Phân biệt sở hữu cách số ít/số nhiều (Peter’s, parents’, men’s) và đại từ sở hữu (mine, yours, his, hers, ours, theirs).',
    level: 'A2',
    accessTier: 'FREE',
    order: 46,
    contentMd: `### 1. Sở hữu cách (Possessive ’s)
- Danh từ số ít & danh từ số nhiều bất quy tắc: thêm **’s** → *Peter’s T-shirt*, *men’s shoes*, *children’s books*.
- Danh từ số nhiều tận cùng bằng **s**: chỉ thêm dấu **’** → *my parents’ car*, *the students’ bags*.

### 2. Đại từ sở hữu (Possessive pronouns)
- Dùng thay cho **tính từ sở hữu + danh từ** để tránh lặp từ: *mine, yours, his, hers, ours, theirs*.
- *She’s a friend of mine.* (= one of my friends)`,
    questions: [
      mc('I think these are ___ shoes.', ['mens’', 'men’s', 'mens'], 1, '"men" là số nhiều bất quy tắc không có -s → thêm ’s: men’s.'),
      mc('Isn’t that your ___ car? I know they’ve got a red one.', ['parent’s', 'parents’', 'parents'], 1, 'Họ ("they") là bố mẹ số nhiều → thêm dấu nháy sau s: parents’.'),
      fb('This wool sweater belongs to me. It’s ___.', ['mine'], 'Đại từ sở hữu tương ứng với "me / my" là "mine".'),
      mc('She’s a friend of ___.', ['her', 'hers', 'she'], 1, 'Cấu trúc "a friend of + đại từ sở hữu" → hers.'),
      kt('That leather bag belongs to Peter.', 'IS', ["That leather bag is Peter's", 'That leather bag is Peter’s'], 'Dùng sở hữu cách Peter’s.'),
    ],
  },
  {
    slug: 'prepare-l3-u07-present-continuous-future',
    title: 'A2+ Unit 7: Present continuous for future',
    summary: 'Dùng Hiện tại tiếp diễn (am/is/are + V-ing) để nói về kế hoạch chắc chắn đã sắp xếp trong tương lai gần.',
    level: 'A2',
    accessTier: 'FREE',
    order: 47,
    contentMd: `### Hiện tại tiếp diễn mang nghĩa tương lai
- Dùng *am / is / are + V-ing* cho **kế hoạch, lịch hẹn đã chốt thời gian/địa điểm** (*next weekend, tomorrow, at 7 o’clock, on Friday*).
- *We’re going kite surfing next weekend.*
- *My friends are taking the train at 7 o’clock this evening.*
- Phân biệt với hiện tại (*now, at the moment*).`,
    questions: [
      mc('We ___ kite surfing next weekend.', ['go', 'are going', 'went'], 1, 'Kế hoạch đã lên lịch cho cuối tuần tới → are going.'),
      fb('My friends ___ (take) the train at 7 o’clock this evening.', ['are taking', "'re taking"], 'Lịch trình đã định tối nay → Present continuous for future.'),
      mc('What ___ Mark ___ for his birthday next week?', ['is / doing', 'does / do', 'did / do'], 0, 'Hỏi kế hoạch sinh nhật tuần tới → What is Mark doing...?'),
      fb('They ___ (not / play) tennis tomorrow because it’s raining.', ["aren't playing", 'are not playing', 'aren’t playing'], 'Phủ định kế hoạch tương lai → aren’t playing.'),
      mc('Câu nào nói về TƯƠNG LAI (Future)?', ['Look! It’s snowing now.', 'I’m meeting Sam at 5 pm tomorrow.', 'She’s wearing a blue coat today.'], 1, '"tomorrow" chỉ kế hoạch tương lai.'),
    ],
  },
  {
    slug: 'prepare-l3-u08-future-will-wont',
    title: 'A2+ Unit 8: Tương lai đơn với will / won’t',
    summary: 'Dự đoán về tương lai (technology, houses) với will / won’t + V nguyên mẫu và câu trả lời ngắn.',
    level: 'A2',
    accessTier: 'FREE',
    order: 48,
    contentMd: `### Future with will / won’t
- Dùng **will (’ll) / won’t + V nguyên mẫu** để **dự đoán tương lai** (thường đi với *I think, maybe, probably*).
- *I think technology will change our lives in many ways.*
- *People won’t use door keys in 2050.*
- **Câu hỏi & Trả lời ngắn:** *Will houses be smaller? – Yes, they will. / No, they won’t.*`,
    questions: [
      mc('I think technology ___ our lives in many ways.', ['will change', 'changes', 'is changing'], 0, 'Dự đoán tương lai với "I think" → will change.'),
      fb('People ___ (not / have) to clean the house; robots will do it.', ["won't have", 'will not have'], 'Phủ định với will là won’t + V nguyên mẫu.'),
      mc('Will we live in smart houses? – Yes, ___.', ['we do', 'we will', 'we are'], 1, 'Câu hỏi bắt đầu bằng "Will we...?" → Yes, we will.'),
      fb('___ you watch the football match on Saturday?', ['Will'], 'Câu hỏi dự đoán/ý định → Will + S + V.'),
      mc('There ___ be enough clean water if we waste it.', ['won’t', 'isn’t', 'don’t'], 0, 'There won’t be = sẽ không có.'),
    ],
  },
  {
    slug: 'prepare-l3-u09-modals-obligation',
    title: 'A2+ Unit 9: must, mustn’t, have to & don’t have to',
    summary: 'Phân biệt nghĩa vụ bắt buộc (must / have to), điều cấm đoán (mustn’t) và việc không cần thiết (don’t have to).',
    level: 'A2',
    accessTier: 'FREE',
    order: 49,
    contentMd: `### Động từ khuyết thiếu chỉ nghĩa vụ
- **must / have to:** bắt buộc phải làm (*You must listen carefully.* / *She has to wear a uniform.*)
- **mustn’t:** **cấm**, không được phép làm (*You mustn’t play video games in class.*)
- **don’t have to / didn’t have to:** **không cần thiết** phải làm (làm cũng được, không làm cũng không sao).
- Quá khứ của *must / have to* đều dùng **had to**; phủ định quá khứ là **didn’t have to**.`,
    questions: [
      mc('You ___ play video games in class, so turn your phone off.', ['don’t have to', 'mustn’t', 'have to'], 1, 'Điều bị cấm trong lớp học → mustn’t.'),
      mc('Tomorrow is Sunday, so I ___ get up early.', ['mustn’t', 'don’t have to', 'had to'], 1, 'Không bắt buộc/không cần thiết dậy sớm → don’t have to.'),
      fb('We ___ (not / have to) go to dance class yesterday because the teacher was ill.', ["didn't have to", 'did not have to', 'didn’t have to'], 'Quá khứ của don’t have to là didn’t have to.'),
      fb('___ Lisa have to wear trainers for PE?', ['Does'], 'Câu hỏi với have to ở Hiện tại đơn cho Lisa (số ít) → Does Lisa have to...?'),
      kt('It is not necessary for you to bring a racket.', 'HAVE', ["You don't have to bring a racket", 'You do not have to bring a racket', 'You don’t have to bring a racket'], '"not necessary" = don’t have to.'),
    ],
  },
  {
    slug: 'prepare-l3-u10-verb-patterns',
    title: 'A2+ Unit 10: Verb patterns (V-ing & to-infinitive)',
    summary: 'Cách dùng động từ theo sau bởi V-ing (enjoy, finish, giới từ + V-ing) và to-infinitive (hope, forget, decide, want).',
    level: 'A2',
    accessTier: 'FREE',
    order: 50,
    contentMd: `### Động từ theo sau bởi V-ing hay to-V
1. **Động từ + to-infinitive:** *hope, want, decide, forget (quên làm gì), need, learn, plan*:
   - *Don’t forget to upload all your holiday photos.*
   - *He hopes to go camping with some classmates.*
2. **Động từ / Giới từ + V-ing:** *enjoy, finish, mind, keep, miss, thank you for, good at, interested in*:
   - *Thank you very much for helping our neighbour.*
   - *I didn’t finish saving all my files.*`,
    questions: [
      mc('Don’t forget ___ all your holiday photos.', ['uploading', 'to upload', 'upload'], 1, 'forget + to-V: đừng quên làm việc cần làm.'),
      mc('Thank you very much for ___ our neighbour yesterday.', ['help', 'to help', 'helping'], 2, 'Sau giới từ "for" luôn dùng V-ing.'),
      fb('He hopes ___ (go) camping with some classmates.', ['to go'], 'hope + to-infinitive → to go.'),
      fb('I didn’t finish ___ (save) all my new files.', ['saving'], 'finish + V-ing → saving.'),
      mc('My sister is really good at ___ websites.', ['create', 'to create', 'creating'], 2, 'Sau cụm "good at" (giới từ at) dùng V-ing.'),
    ],
  },
  {
    slug: 'prepare-l3-u11-determiners-uncountable',
    title: 'A2+ Unit 11: Determiners & Danh từ không đếm được',
    summary: 'Phân biệt a/an/the, both/all, other/another và lượng từ much/many/a lot of với danh từ không đếm được.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 51,
    contentMd: `### 1. Từ hạn định (Determiners)
- **both** (cả 2), **all** (tất cả 3+ trở lên).
- **another** + danh từ đếm được số ít (một cái khác); **other** + danh từ số nhiều/không đếm được.
- **a/an** (nhắc lần đầu) → **the** (đã xác định / duy nhất: *the River Nile*).

### 2. Danh từ không đếm được
- *furniture, luggage, traffic, news, electricity, jewellery, homework, staff* luôn ở dạng số ít, đi với **much / a lot of / some / any** (không dùng *many* hay thêm *-s*).`,
    questions: [
      mc('There is ___ new café near the cathedral.', ['a', 'the', 'another'], 0, 'Nhắc tới quán cà phê lần đầu → dùng "a".'),
      mc('How ___ luggage do you have?', ['many', 'much', 'a lot'], 1, 'luggage là danh từ không đếm được → dùng How much.'),
      fb('Would you like ___ (another / other) cup of tea?', ['another'], 'cup là danh từ đếm được số ít → dùng another.'),
      mc('The hotel ___ are very friendly and helpful.', ['staff', 'staffs', 'a staff'], 0, 'staff là danh từ tập hợp không thêm -s.'),
      fb('___ (Both / All) of my two brothers live in Hanoi.', ['Both'], 'Có hai người ("two brothers") → dùng Both.'),
    ],
  },
  {
    slug: 'prepare-l3-u12-relative-pronouns',
    title: 'A2+ Unit 12: Mệnh đề quan hệ (who, which, that)',
    summary: 'Nối câu bằng đại từ quan hệ chỉ người (who/that) và chỉ vật (which/that), kết hợp liên từ when, while, where.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 52,
    contentMd: `### Đại từ quan hệ (Relative pronouns)
- **who / that**: thay thế cho danh từ **chỉ người** (*The actor who / that starred in that comedy is famous.*)
- **which / that**: thay thế cho danh từ **chỉ vật / sự việc** (*This is the thriller which / that won the award.*)
- Không lặp lại đại từ tân ngữ (*it / him*) ở cuối mệnh đề quan hệ.`,
    questions: [
      mc('That’s the director ___ made the animated film.', ['which', 'who', 'where'], 1, '"the director" là người → dùng who (hoặc that).'),
      mc('I watched a horror film ___ was really scary.', ['who', 'which', 'where'], 1, '"a horror film" là vật → dùng which (hoặc that).'),
      fb('The cinema ___ (where / which) we met is closed now.', ['where'], 'Chỉ nơi chốn ("ở đó chúng ta đã gặp nhau") → where.'),
      mc('She likes musicals ___ have lots of great songs.', ['who', 'that', 'whom'], 1, 'that dùng thay cho vật ("musicals").'),
      kt('A thriller is a film. It is very exciting.', 'WHICH', ['A thriller is a film which is very exciting'], 'Nối hai câu bằng which thay cho It.'),
    ],
  },
  {
    slug: 'prepare-l3-u13-present-perfect-ever-never',
    title: 'A2+ Unit 13: Present perfect (ever & never)',
    summary: 'Hỏi và kể trải nghiệm cuộc sống từ trước tới nay với have/has + V3/ed, ever (đã từng) và never (chưa từng).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 53,
    contentMd: `### Hiện tại hoàn thành với ever & never
- Cấu trúc: **S + have / has + V3/ed (Past participle)**.
- **ever** (đã từng) dùng trong câu hỏi: *Have you ever flown in a helicopter?*
- **never** (chưa từng) dùng trong câu khẳng định mang nghĩa phủ định: *I have never eaten Thai food.*
- Động từ bất quy tắc: *break–broken, grow–grown, swim–swum, ride–ridden, be–been*.`,
    questions: [
      mc('___ you ever ___ in a helicopter?', ['Have / flown', 'Did / flown', 'Has / fly'], 0, 'Hỏi trải nghiệm từ trước tới nay → Have you ever + V3 (flown)?'),
      fb('I have ___ (never) played cricket in my life.', ['never'], 'have never + V3 = chưa bao giờ làm gì.'),
      mc('Has Robert ever ___ a horse?', ['rode', 'ridden', 'ride'], 1, 'Phân từ hai của ride là ridden.'),
      fb('We ___ (never / swim) in a cold river.', ['have never swum', "'ve never swum"], 'We + have never + swum (V3 của swim).'),
      kt('This is my first time exploring a cave.', 'NEVER', ['I have never explored a cave before', "I've never explored a cave before"], 'Dùng Present perfect với never... before.'),
    ],
  },
  {
    slug: 'prepare-l3-u14-present-perfect-just-already-yet',
    title: 'A2+ Unit 14: Present perfect (just, already, yet)',
    summary: 'Vị trí và cách dùng just (vừa mới), already (đã rồi) và yet (chưa / đã chưa) trong thì Hiện tại hoàn thành.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 54,
    contentMd: `### just, already, yet
- **just** (vừa mới xong): đứng giữa *have/has* và *V3* → *She has just eaten lunch.*
- **already** (đã làm rồi, sớm hơn dự kiến): đứng giữa *have/has* và *V3* → *I’ve already finished my homework.*
- **yet** (chưa / đã chưa): đứng **cuối câu phủ định và câu hỏi** → *Have you been shopping yet? – No, I haven’t bought anything yet.*`,
    questions: [
      mc('Have you done your homework ___?', ['already', 'just', 'yet'], 2, 'Cuối câu hỏi Hiện tại hoàn thành dùng "yet".'),
      mc('Yes, I’ve ___ finished it five minutes ago — look!', ['yet', 'just', 'ever'], 1, '"vừa mới xong" trong câu khẳng định dùng "just".'),
      fb('She hasn’t planned her birthday party ___.', ['yet'], 'Cuối câu phủ định dùng "yet".'),
      fb('They have ___ (already) seen that comedy twice.', ['already'], 'already đứng giữa have và seen.'),
      kt('Sam arrived at the bookshop a moment ago.', 'JUST', ['Sam has just arrived at the bookshop', "Sam's just arrived at the bookshop"], '"a moment ago" = has just + V3.'),
    ],
  },
  {
    slug: 'prepare-l3-u15-present-perfect-since-for',
    title: 'A2+ Unit 15: Present perfect với since & for',
    summary: 'Phân biệt since (+ mốc thời gian) và for (+ khoảng thời gian) để nói về sự việc bắt đầu trong quá khứ và kéo dài tới hiện tại.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 55,
    contentMd: `### since & for
- **for + khoảng thời gian**: *for an hour, for five years, for a couple of weeks, for a long time*.
  - *I’ve known John for five years.*
- **since + mốc thời gian / mệnh đề quá khứ đơn**: *since 2019, since May, since he was a child*.
  - *Peter has acted since he was a child.*
  - *Ava has collected theatre programmes since she started going to the theatre.*`,
    questions: [
      mc('We’ve waited at the train station ___ an hour now.', ['since', 'for', 'from'], 1, '"an hour" là khoảng thời gian → dùng for.'),
      mc('Peter has acted ___ he was a child.', ['for', 'since', 'when'], 1, '"he was a child" là mốc thời gian trong quá khứ → dùng since.'),
      fb('I haven’t watched TV ___ a couple of weeks.', ['for'], '"a couple of weeks" là khoảng thời gian → for.'),
      fb('I’ve lived here ___ 2018.', ['since'], '"2018" là mốc thời gian → since.'),
      kt('She started playing badminton three years ago.', 'FOR', ['She has played badminton for three years', "She's played badminton for three years"], 'Chuyển từ ago (Past simple) sang Present perfect + for.'),
    ],
  },
  {
    slug: 'prepare-l3-u16-present-perfect-vs-past-simple',
    title: 'A2+ Unit 16: Present perfect vs Past simple',
    summary: 'Phân biệt hành động đã kết thúc ở thời điểm xác định trong quá khứ (Past simple) với hành động liên quan tới hiện tại (Present perfect).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 56,
    contentMd: `### Hiện tại hoàn thành hay Quá khứ đơn?
- **Past simple:** khi có **thời gian xác định đã qua** (*last year, yesterday, in 2020, on my last holiday, when...?*):
  - *I started learning French last year.*
  - *Where did you go on your last holiday?*
- **Present perfect:** khi **không rõ/không quan trọng lúc nào**, hoặc kéo dài tới hiện tại (*ever, never, just, already, yet, since, for*):
  - *We haven’t spoken English since yesterday.*`,
    questions: [
      mc('I ___ learning French last year.', ['have started', 'started', 'start'], 1, '"last year" là mốc thời gian đã kết thúc → Past simple (started).'),
      mc('We ___ English since yesterday.', ['didn’t speak', 'haven’t spoken', 'don’t speak'], 1, 'Có "since yesterday" → Present perfect (haven’t spoken).'),
      fb('Where ___ you go on your last holiday?', ['did'], '"on your last holiday" là quá khứ xác định → dùng did.'),
      fb('Daniel ___ (just / finish) his final English exam.', ['has just finished', "'s just finished"], 'Có "just" → Present perfect.'),
      mc('___ you ever ___ to Australia?', ['Did / travel', 'Have / travelled', 'Do / travel'], 1, 'Hỏi trải nghiệm với "ever" → Have you ever travelled?'),
    ],
  },
  {
    slug: 'prepare-l3-u17-reflexive-pronouns',
    title: 'A2+ Unit 17: Đại từ phản thân (Reflexive pronouns)',
    summary: 'Dùng đúng myself, yourself, himself, herself, itself, ourselves, yourselves, themselves khi chủ ngữ và tân ngữ là một.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 57,
    contentMd: `### Đại từ phản thân (Reflexive pronouns)
- *I → myself* | *you (1 người) → yourself* | *he → himself* | *she → herself* | *it → itself*
- *we → ourselves* | *you (nhiều người) → yourselves* | *they → themselves*
- Ví dụ:
  - *I always enjoy myself when I’m with my grandparents.*
  - *Laura and Gemma bought themselves new dresses.*
  - *David hurt himself while playing football.*`,
    questions: [
      mc('Laura and Gemma bought ___ new dresses.', ['herself', 'themselves', 'ourselves'], 1, 'Chủ ngữ là hai người ("Laura and Gemma" = they) → themselves.'),
      mc('David hurt ___ while he was playing football.', ['himself', 'itself', 'yourself'], 0, 'David (he) → himself.'),
      fb('I always enjoy ___ when I’m with my grandparents.', ['myself'], 'Chủ ngữ "I" → myself.'),
      fb('I think we know ___ very well.', ['ourselves'], 'Chủ ngữ "we" → ourselves.'),
      mc('Help ___ to some fruit, everyone!', ['yourself', 'yourselves', 'themselves'], 1, '"everyone" (nhiều người) → yourselves.'),
    ],
  },
  {
    slug: 'prepare-l3-u18-first-conditional',
    title: 'A2+ Unit 18: Câu điều kiện loại 1 (First conditional)',
    summary: 'Diễn tả tình huống có thật có thể xảy ra ở tương lai: If + Present simple, will / won’t + V.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 58,
    contentMd: `### First conditional (Câu điều kiện loại 1)
- Cấu trúc: **If + S + V (Hiện tại đơn), S + will / won’t + V nguyên mẫu**.
- **Lưu ý quan trọng:** Mệnh đề chứa **if** **KHÔNG** dùng *will*!
  - *I’ll buy this book for you if you lend it to me.*
  - *If you meet me later, I’ll give you my news!*
  - *You’ll get cold if you don’t wear a jumper.*`,
    questions: [
      mc('I’ll buy this book for you if you ___ it to me.', ['will lend', 'lend', 'lent'], 1, 'Trong mệnh đề "if" của câu điều kiện loại 1 dùng Hiện tại đơn (lend).'),
      mc('If you ___ me later, I’ll give you my news!', ['meet', 'will meet', 'met'], 0, 'Mệnh đề if → Hiện tại đơn (meet).'),
      fb('Sarah ___ (not / read) any books if they’re from the library.', ["won't read", 'will not read', 'won’t read'], 'Mệnh đề chính dùng won’t + V.'),
      fb('If we hurry, we ___ (get) there before the bookshop closes.', ['will get', "'ll get"], 'Mệnh đề chính dùng will get.'),
      kt('Read the first chapter and you will love the story.', 'IF', ['If you read the first chapter, you will love the story', "If you read the first chapter, you'll love the story"], 'Chuyển mệnh đề mệnh lệnh sang If + hiện tại đơn.'),
    ],
  },
  {
    slug: 'prepare-l3-u19-present-simple-passive',
    title: 'A2+ Unit 19: Câu bị động Hiện tại đơn (Present passive)',
    summary: 'Cấu trúc am / is / are + V3/ed để nhấn mạnh vào đối tượng chịu tác động (quy trình nấu ăn, sản xuất).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 59,
    contentMd: `### Present simple passive
- Cấu trúc: **S + am / is / are (+ not) + V3/ed (+ by + tác nhân)**.
- Dùng khi đối tượng chịu tác động quan trọng hơn người làm, hoặc không rõ ai làm:
  - *A lot of food is cooked in our restaurant.*
  - *The tomatoes are dried in the sun.*
  - *Is French spoken in Canada?*`,
    questions: [
      mc('A lot of food ___ cooked in our restaurant.', ['is', 'are', 'be'], 0, 'food là danh từ không đếm được → chia số ít "is".'),
      mc('How many emails ___ sent every day?', ['is', 'are', 'do'], 1, '"emails" số nhiều → dùng "are".'),
      fb('The tomatoes ___ (dry) in the sun.', ['are dried'], 'tomatoes số nhiều; quá khứ phân từ của dry là dried → are dried.'),
      fb('My favourite cake ___ (cover) in chocolate.', ['is covered'], 'cake số ít → is covered.'),
      kt('John bakes a lot of cakes.', 'ARE', ['A lot of cakes are baked by John'], 'Chuyển sang bị động Hiện tại đơn.'),
    ],
  },
  {
    slug: 'prepare-l3-u20-past-simple-passive',
    title: 'A2+ Unit 20: Câu bị động Quá khứ đơn (Past passive)',
    summary: 'Cấu trúc was / were + V3/ed để nói về sự kiện, phát minh, tác phẩm được tạo ra trong quá khứ.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 60,
    contentMd: `### Past simple passive
- Cấu trúc: **S + was / were (+ not) + V3/ed (+ by + tác nhân)**.
- Dùng với mốc thời gian quá khứ (*100 years ago, last week, when it opened*):
  - *Those poems were written one hundred years ago.*
  - *We were taken to the theatre last week.*
  - *When was the first email sent?*`,
    questions: [
      mc('Those poems ___ one hundred years ago.', ['are written', 'were written', 'wrote'], 1, '"one hundred years ago" là quá khứ, "poems" số nhiều → were written.'),
      mc('The local museum ___ by thousands of people when it opened.', ['was visited', 'is visited', 'visited'], 0, 'Quá khứ ("when it opened") + bị động → was visited.'),
      fb('The Mona Lisa ___ (paint) by Leonardo da Vinci.', ['was painted'], 'Sự việc lịch sử trong quá khứ → was painted.'),
      fb('We ___ (not / invite) to the party last night.', ["weren't invited", 'were not invited', 'weren’t invited'], 'Chủ ngữ We số nhiều, phủ định quá khứ → weren’t invited.'),
      kt('Leonardo da Vinci painted the Mona Lisa.', 'BY', ['The Mona Lisa was painted by Leonardo da Vinci'], 'Chuyển sang bị động Quá khứ đơn.'),
    ],
  },
];
