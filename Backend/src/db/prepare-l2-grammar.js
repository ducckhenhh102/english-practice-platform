// 20 bài Ngữ pháp A2 chuẩn Cambridge Prepare 2nd Edition Level 2.
// Unit 01-10: FREE | Unit 11-20: PREMIUM (Pro).

export const prepareL2Lessons = [
  {
    slug: 'prepare-a2-u01-adverbs-frequency', title: 'A2 Unit 1: Trạng từ tần suất & Cụm từ chỉ tần suất', level: 'A2', accessTier: 'FREE', order: 21,
    summary: 'Dùng always, usually, often, sometimes, never và cụm five times a week (Prepare L2 Unit 1).',
    contentMd: `## 1. Vị trí trạng từ tần suất
- **Trước động từ thường**: *I **often** play rugby. She **never** goes snowboarding.*
- **Sau động từ "to be"**: *They are **usually** tired after athletics.*
- Cụm chỉ số lần đứng **cuối câu**: *five times a week, twice a month, every day*.`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I play rugby five times a week. I ___ play it.', options: ['never', 'often', 'rarely', 'hardly'], answer: 1 }, explanation: '5 lần mỗi tuần → tần suất cao, dùng "often".' },
      { type: 'FILL_BLANK', payload: { prompt: 'She ___ (always / be) ready on time.', answers: ['is always'] }, explanation: 'Trạng từ tần suất đứng SAU động từ "to be": is always.' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "We go cycling twice a week." đặt cụm tần suất đúng vị trí.', answer: true }, explanation: 'Cụm từ chỉ số lần (twice a week) đặt ở cuối câu.' },
    ],
  },
  {
    slug: 'prepare-a2-u02-simple-vs-continuous', title: 'A2 Unit 2: Hiện tại đơn vs. Hiện tại tiếp diễn', level: 'A2', accessTier: 'FREE', order: 22,
    summary: 'Phân biệt thói quen buổi sáng và hành động đang diễn ra ngay lúc này (Prepare L2 Unit 2).',
    contentMd: `## 1. Đối chiếu trực tiếp
- **Present Simple** (*usually, every morning*): *My brother **usually gets** up at 6.30.*
- **Present Continuous** (*now, at the moment, today*): *I **am tidying** my room **at the moment**.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I ___ my room at the moment.', options: ['tidy', 'tidies', 'am tidying', 'tidied'], answer: 2 }, explanation: '"At the moment" → Hiện tại tiếp diễn: am tidying.' },
      { type: 'FILL_BLANK', payload: { prompt: 'My brother usually ___ (get) dressed at seven.', answers: ['gets'] }, explanation: '"Usually" → Hiện tại đơn, chủ ngữ số ít "gets".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Look! She ___ (check) her messages right now.', answers: ['is checking', "'s checking"] }, explanation: 'Hành động đang xảy ra ngay lúc nói → is checking.' },
    ],
  },
  {
    slug: 'prepare-a2-u03-like-love-hate-ing', title: 'A2 Unit 3: Động từ chỉ sở thích + V-ing', level: 'A2', accessTier: 'FREE', order: 23,
    summary: 'Dùng like, love, prefer, hate + V-ing và quy tắc chính tả thêm -ing (Prepare L2 Unit 3).',
    contentMd: `## 1. Chính tả thêm -ing
- Gấp đôi phụ âm cuối (1 nguyên âm + 1 phụ âm): *run → **running**, swim → **swimming***
- Bỏ **-e** cuối: *have → **having**, become → **becoming**, write → **writing***
- Bình thường: *go → **going**, listen → **listening***`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Chọn dạng V-ing đúng của "run" và "have":', options: ['runing / haveing', 'running / having', 'running / haveing', 'runing / having'], answer: 1 }, explanation: 'run → running (gấp đôi n); have → having (bỏ e).' },
      { type: 'FILL_BLANK', payload: { prompt: 'She loves ___ (listen) to classical music.', answers: ['listening'] }, explanation: 'Sau "love" dùng V-ing → listening.' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp câu hoàn chỉnh', tokens: ['I', 'prefer', 'playing', 'jazz', 'music'], answer: 'I prefer playing jazz music' }, explanation: 'prefer + V-ing + O.' },
    ],
  },
  {
    slug: 'prepare-a2-u04-past-simple-be', title: 'A2 Unit 4: Quá khứ của "to be" (was / were)', level: 'A2', accessTier: 'FREE', order: 24,
    summary: 'Chia was / were với tính từ cảm xúc và sự kiện quá khứ (Prepare L2 Unit 4).',
    contentMd: `## 1. Quy tắc nhớ nhanh
- **I / He / She / It**: **was / wasn't** (*I wasn't at school yesterday.*)
- **You / We / They**: **were / weren't** (*We were happy at the concert.*)
- Câu hỏi: **Was / Were + S ...?**`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I ___ at school yesterday. It was a holiday.', options: ["wasn't", "weren't", 'was', "isn't"], answer: 0 }, explanation: '"Yesterday" + là ngày nghỉ → "wasn\'t".' },
      { type: 'FILL_BLANK', payload: { prompt: 'We ___ (be) very glad to hear the news.', answers: ['were'] }, explanation: 'Chủ ngữ "We" quá khứ dùng "were".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "Were you nervous before the exam?" đúng ngữ pháp.', answer: true }, explanation: 'Chủ ngữ "you" đi với "Were".' },
    ],
  },
  {
    slug: 'prepare-a2-u05-past-regular-in-on', title: 'A2 Unit 5: Quá khứ đơn (Có quy tắc) & in / on', level: 'A2', accessTier: 'FREE', order: 25,
    summary: 'Chia động từ V-ed và dùng đúng giới từ ngày/tháng/năm trong quá khứ (Prepare L2 Unit 5).',
    contentMd: `## 1. Giới từ thời gian quá khứ
- **on** + thứ / ngày cụ thể (*on Tuesday, on 10th December*)
- **in** + tháng / năm / thế kỷ (*in May, in 1995, in the 19th century*)

## 2. Động từ có quy tắc V-ed
- *climb → climbed, cross → crossed, travel → travelled, die → died*.`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I played rugby ___ Tuesday last week.', options: ['in', 'on', 'at', 'for'], answer: 1 }, explanation: 'Trước thứ trong tuần dùng giới từ "on".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'We were in Dublin ___ 10th December.', options: ['in', 'on', 'at', 'by'], answer: 1 }, explanation: 'Trước ngày cụ thể dùng "on".' },
      { type: 'FILL_BLANK', payload: { prompt: 'The old cathedral ___ (open) in 1890.', answers: ['opened'] }, explanation: 'Động từ có quy tắc thêm -ed: opened.' },
    ],
  },
  {
    slug: 'prepare-a2-u06-past-negative-questions', title: 'A2 Unit 6: Quá khứ đơn (Phủ định & Câu hỏi)', level: 'A2', accessTier: 'FREE', order: 26,
    summary: 'Dùng didn\'t + V và Did + S + V? nói về nghề nghiệp quá khứ (Prepare L2 Unit 6).',
    contentMd: `## 1. Phủ định & Nghi vấn
- Phủ định: **S + didn't + V nguyên mẫu** (*He **didn't work** as an actor.*)
- Câu hỏi: **Did + S + V nguyên mẫu?** → *Yes, S did. / No, S didn't.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'He didn’t ___ as an actor when he was young.', options: ['worked', 'work', 'works', 'working'], answer: 1 }, explanation: 'Sau "didn\'t" động từ trở về nguyên mẫu "work".' },
      { type: 'FILL_BLANK', payload: { prompt: '___ you enjoy your summer job? — Yes, I did.', answers: ['Did'] }, explanation: 'Câu hỏi quá khứ đơn bắt đầu bằng "Did".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "We didn’t enjoyed the trip." đúng ngữ pháp.', answer: false }, explanation: 'Phải là "We didn\'t enjoy" (không thêm -ed sau didn\'t).' },
    ],
  },
  {
    slug: 'prepare-a2-u07-past-irregular', title: 'A2 Unit 7: Động từ bất quy tắc Quá khứ đơn', level: 'A2', accessTier: 'FREE', order: 27,
    summary: 'Ghi nhớ nhóm động từ bất quy tắc thông dụng khi kể chuyện du lịch (Prepare L2 Unit 7).',
    contentMd: `## 1. Bảng động từ bất quy tắc cốt lõi
| Nguyên mẫu (V1) | Quá khứ (V2) | Nghĩa |
|---|---|---|
| **go** | **went** | đi |
| **take** | **took** | lấy, chụp (ảnh) |
| **buy** | **bought** | mua |
| **ride** | **rode** | đạp (xe), cưỡi |
| **swim** | **swam** | bơi |
| **see** | **saw** | nhìn thấy |`,
    questions: [
      { type: 'FILL_BLANK', payload: { prompt: 'We ___ (take) lots of photos at the beach.', answers: ['took'] }, explanation: 'Quá khứ bất quy tắc của "take" là "took".' },
      { type: 'FILL_BLANK', payload: { prompt: 'They ___ (go) sightseeing around the city yesterday.', answers: ['went'] }, explanation: 'Quá khứ bất quy tắc của "go" là "went".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'She ___ presents for all her friends.', options: ['buyed', 'bought', 'buys', 'buying'], answer: 1 }, explanation: 'Quá khứ của "buy" là "bought".' },
    ],
  },
  {
    slug: 'prepare-a2-u08-indefinite-pronouns', title: 'A2 Unit 8: Đại từ bất định (someone, anything, nowhere)', level: 'A2', accessTier: 'FREE', order: 28,
    summary: 'Phân biệt some- / any- / every- / no- cho người, vật và nơi chốn (Prepare L2 Unit 8).',
    contentMd: `## 1. Bảng tổng hợp
| Tiền tố | Người (-one/-body) | Vật (-thing) | Nơi chốn (-where) |
|---|---|---|---|
| **some-** (khẳng định) | someone | something | somewhere |
| **any-** (phủ định / hỏi) | anyone | anything | anywhere |
| **every-** (tất cả) | everyone | everything | everywhere |
| **no-** (không) | no one | nothing | nowhere |`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Is there ___ in the cupboard?', options: ['something', 'anything', 'nothing', 'someone'], answer: 1 }, explanation: 'Câu hỏi Yes/No về vật dùng "anything".' },
      { type: 'FILL_BLANK', payload: { prompt: 'I looked ___ (mọi nơi), but I couldn’t find my keys.', answers: ['everywhere'] }, explanation: '"Mọi nơi" là "everywhere".' },
      { type: 'FILL_BLANK', payload: { prompt: 'There is ___ (không có gì) on the bookshelf.', answers: ['nothing'] }, explanation: 'Động từ khẳng định "is" + "nothing" (= isn\'t anything).' },
    ],
  },
  {
    slug: 'prepare-a2-u09-possessive-pronouns', title: 'A2 Unit 9: Đại từ sở hữu (mine, yours, hers, theirs)', level: 'A2', accessTier: 'FREE', order: 29,
    summary: 'Tránh lặp lại danh từ bằng mine, yours, his, hers, ours, theirs (Prepare L2 Unit 9).',
    contentMd: `## 1. Tính từ sở hữu vs. Đại từ sở hữu
- *This is **my** book.* → *This book is **mine**.*
- *my → **mine** · your → **yours** · his → **his** · her → **hers** · our → **ours** · their → **theirs***`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'That’s my scarf. It’s ___.', options: ['my', 'mine', 'me', 'I'], answer: 1 }, explanation: 'Đứng một mình thay cho "my scarf" dùng đại từ sở hữu "mine".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Look! There’s your dress, and this blue one is ___ (của cô ấy).', answers: ['hers'] }, explanation: 'Đại từ sở hữu của "she / her" là "hers".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "Are these boots yours?" đúng ngữ pháp.', answer: true }, explanation: '"Yours" đứng cuối câu thay cho "your boots" là chính xác.' },
    ],
  },
  {
    slug: 'prepare-a2-u10-quantifiers', title: 'A2 Unit 10: Lượng từ (some, any, a bit of, a few, a lot of)', level: 'A2', accessTier: 'FREE', order: 30,
    summary: 'Diễn đạt số lượng ít hay nhiều khi mua sắm (Prepare L2 Unit 10).',
    contentMd: `## 1. Cách dùng
- **a few** + danh từ đếm được số nhiều (*a few discounts, a few coins*)
- **a bit of** + danh từ không đếm được (*a bit of cash, a bit of jewellery*)
- **a lot of** + cả đếm được & không đếm được (*a lot of clothes, a lot of money*)`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'We bought ___ expensive clothes last weekend.', options: ['any', 'some', 'a bit', 'much'], answer: 1 }, explanation: 'Câu khẳng định với danh từ số nhiều → "some".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'She’s got ___ cash in her purse, not much.', options: ['a few', 'a bit of', 'many', 'any'], answer: 1 }, explanation: '"Cash" không đếm được → dùng "a bit of".' },
      { type: 'FILL_BLANK', payload: { prompt: 'We haven’t got ___ (bất kỳ) receipts left.', answers: ['any'] }, explanation: 'Câu phủ định dùng "any".' },
    ],
  },

  // ────────── UNIT 11 - 20 (PREMIUM / PRO) ──────────
  {
    slug: 'prepare-a2-u11-comparatives-as-as', title: 'A2 Unit 11: So sánh hơn & So sánh bằng (as ... as)', level: 'A2', accessTier: 'PREMIUM', order: 31,
    summary: 'So sánh món ăn và giá cả với -er/more và as...as (Prepare L2 Unit 11).',
    contentMd: `## 1. So sánh bằng & không bằng
- **as + adj + as**: *Madrid is **as beautiful as** Rome.*
- **not as + adj + as**: *Burgers are **not as healthy as** fresh salad.*`,
    questions: [
      { type: 'FILL_BLANK', payload: { prompt: 'Madrid is as beautiful ___ Rome.', answers: ['as'] }, explanation: 'Cấu trúc so sánh bằng: as + adj + as.' },
      { type: 'KEYWORD_TRANSFORM', payload: { leadSentence: 'Fresh salad is healthier than fried chips.', keyWord: 'AS', prefix: 'Fried chips are not', suffix: 'fresh salad.', minWords: 2, maxWords: 4, answers: ['as healthy as'] }, explanation: 'Chuyển so sánh hơn sang phủ định ngang bằng: not as healthy as.' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Lemonade is ___ than mineral water.', options: ['sweet', 'sweeter', 'more sweet', 'sweetest'], answer: 1 }, explanation: 'Tính từ ngắn "sweet" → "sweeter".' },
    ],
  },
  {
    slug: 'prepare-a2-u12-superlatives', title: 'A2 Unit 12: So sánh nhất (the -est / the most ...)', level: 'A2', accessTier: 'PREMIUM', order: 32,
    summary: 'So sánh các thiết bị công nghệ với tính từ so sánh nhất (Prepare L2 Unit 12).',
    contentMd: `## 1. Công thức So sánh nhất
- Tính từ ngắn: **the + adj-est** (*the lightest, the fastest, the cheapest*)
- Tính từ dài: **the most + adj** (*the most expensive, the most useful*)
- Bất quy tắc: *good → **the best**, bad → **the worst***`,
    questions: [
      { type: 'FILL_BLANK', payload: { prompt: 'E-readers are usually the ___ (light) devices to carry.', answers: ['lightest'] }, explanation: 'Có "the" → so sánh nhất của "light" là "lightest".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'This laptop is ___ in the store.', options: ['the most expensive', 'more expensive', 'the expensivest', 'most expensive'], answer: 0 }, explanation: 'Tính từ dài "expensive" dùng "the most expensive".' },
      { type: 'KEYWORD_TRANSFORM', payload: { leadSentence: 'No other phone in this shop is cheaper than this one.', keyWord: 'THE', prefix: 'This phone is', suffix: 'in this shop.', minWords: 2, maxWords: 4, answers: ['the cheapest'] }, explanation: 'So sánh nhất của "cheap" là "the cheapest".' },
    ],
  },
  {
    slug: 'prepare-a2-u13-should-shouldnt', title: 'A2 Unit 13: Lời khuyên với should / shouldn\'t', level: 'A2', accessTier: 'PREMIUM', order: 33,
    summary: 'Đưa lời khuyên về sức khỏe và tập luyện (Prepare L2 Unit 13).',
    contentMd: `## 1. Cấu trúc
- **S + should / shouldn't + V nguyên mẫu**
- *You **should** sleep well and eat fruit. You **shouldn't** eat too many sweets.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'You ___ study before an important exam.', options: ['should', "shouldn't", 'has to', 'mustn’t'], answer: 0 }, explanation: 'Lời khuyên nên làm → "should".' },
      { type: 'FILL_BLANK', payload: { prompt: 'He has a toothache. He ___ (not) eat sweets.', answers: ["shouldn't", 'should not'] }, explanation: 'Khuyên không nên làm → "shouldn\'t".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp lời khuyên đúng', tokens: ['You', 'should', 'have', 'a', 'rest'], answer: 'You should have a rest' }, explanation: 'You + should + have a rest.' },
    ],
  },
  {
    slug: 'prepare-a2-u14-prepositions-place', title: 'A2 Unit 14: Giới từ chỉ vị trí & đường đi', level: 'A2', accessTier: 'PREMIUM', order: 34,
    summary: 'Chỉ đường trong thị trấn với opposite, next to, near, in front of, between (Prepare L2 Unit 14).',
    contentMd: `## 1. Các giới từ cốt lõi
- **opposite** (đối diện), **next to** (bên cạnh), **near** (gần), **in front of** (phía trước), **behind** (phía sau), **between ... and ...** (ở giữa hai nơi).`,
    questions: [
      { type: 'FILL_BLANK', payload: { prompt: 'The cinema is ___ (đối diện) the library.', answers: ['opposite'] }, explanation: 'Đối diện là "opposite".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'The café is ___ the bank and the post office.', options: ['next', 'between', 'opposite', 'near to'], answer: 1 }, explanation: 'Ở giữa hai địa điểm dùng "between ... and ...".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Cụm "next to the bus station" đúng ngữ pháp.', answer: true }, explanation: '"next to" luôn đi với giới từ "to".' },
    ],
  },
  {
    slug: 'prepare-a2-u15-past-continuous', title: 'A2 Unit 15: Thì quá khứ tiếp diễn (Past Continuous)', level: 'A2', accessTier: 'PREMIUM', order: 35,
    summary: 'Diễn tả hành động đang diễn ra tại một thời điểm trong quá khứ (Prepare L2 Unit 15).',
    contentMd: `## 1. Công thức
- **I / He / She / It + was (wasn't) + V-ing**
- **You / We / They + were (weren't) + V-ing**
- *Last night I **was reading** a book about islands.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Last night at 8 pm, I ___ reading a book.', options: ['was', 'were', 'am', 'did'], answer: 0 }, explanation: 'Chủ ngữ "I" ở quá khứ tiếp diễn dùng "was".' },
      { type: 'FILL_BLANK', payload: { prompt: 'They ___ (swim) in the lake at 4 pm yesterday.', answers: ['were swimming'] }, explanation: '"They" → were + swimming (gấp đôi m).' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp câu hỏi quá khứ tiếp diễn', tokens: ['Were', 'you', 'walking', 'in', 'the', 'rain'], answer: 'Were you walking in the rain' }, explanation: 'Were + you + V-ing?' },
    ],
  },
  {
    slug: 'prepare-a2-u16-when-while', title: 'A2 Unit 16: Quá khứ đơn vs. Quá khứ tiếp diễn (when / while)', level: 'A2', accessTier: 'PREMIUM', order: 36,
    summary: 'Kết hợp hành động đang diễn ra (Past Continuous) và hành động xen vào (Past Simple) (Prepare L2 Unit 16).',
    contentMd: `## 1. Quy tắc vàng when & while
- Hành động **đang kéo dài** → **Past Continuous** (*was/were + V-ing*)
- Hành động **ngắn, xen ngang** → **Past Simple** (*V2/ed*)
- *I **was feeding** my rabbit **when** you **phoned** me.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I fell asleep while I ___ for the test.', options: ['studied', 'was studying', 'am studying', 'study'], answer: 1 }, explanation: 'Hành động đang kéo dài sau "while" → "was studying".' },
      { type: 'FILL_BLANK', payload: { prompt: 'My friends were looking after a dog when it ___ (start) to rain.', answers: ['started'] }, explanation: 'Hành động ngắn xen vào dùng quá khứ đơn: started.' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Sau "while" thường dùng thì Quá khứ tiếp diễn để chỉ hành động đang diễn ra.', answer: true }, explanation: 'Chính xác: while + Past Continuous.' },
    ],
  },
  {
    slug: 'prepare-a2-u17-going-to-future', title: 'A2 Unit 17: Tương lai dự định với "be going to"', level: 'A2', accessTier: 'PREMIUM', order: 37,
    summary: 'Nói về kế hoạch xem chương trình, dự định cuối tuần với be going to (Prepare L2 Unit 17).',
    contentMd: `## 1. Công thức
- **S + am / is / are + going to + V nguyên mẫu**
- *I **am going to watch** cartoons all weekend.*
- *What **are** you **going to do** tonight?*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I ___ going to watch cartoons all weekend.', options: ['am', 'are', 'is', 'do'], answer: 0 }, explanation: '"I" đi với "am going to".' },
      { type: 'FILL_BLANK', payload: { prompt: 'What ___ you going to watch on TV tonight?', answers: ['are'] }, explanation: 'Chủ ngữ "you" đi với "are".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp thành câu dự định đúng', tokens: ['She', 'is', 'going', 'to', 'vote', 'today'], answer: 'She is going to vote today' }, explanation: 'She + is + going to + V.' },
    ],
  },
  {
    slug: 'prepare-a2-u18-making-suggestions', title: 'A2 Unit 18: Đưa ra lời gợi ý (Why don\'t we / Let\'s / Shall we)', level: 'A2', accessTier: 'PREMIUM', order: 38,
    summary: 'Thảo luận ý tưởng làm báo tường, tạp chí với các mẫu gợi ý tự nhiên (Prepare L2 Unit 18).',
    contentMd: `## 1. Ba mẫu gợi ý phổ biến
- **Why don't we + V?** (*Why don't we start a school magazine?*)
- **Shall we + V?** (*Shall we write a film review?*)
- **Let's + V.** (*Let's interview our sports coach.*)
- **What / How about + V-ing?** (*How about adding some cartoons?*)`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Why don’t we ___ a school magazine?', options: ['start', 'starting', 'to start', 'started'], answer: 0 }, explanation: 'Sau "Why don\'t we" dùng động từ nguyên mẫu "start".' },
      { type: 'FILL_BLANK', payload: { prompt: 'How about ___ (write) an article about music?', answers: ['writing'] }, explanation: 'Sau giới từ "about" dùng V-ing → writing.' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "Let’s take some photographs for the headline." đúng ngữ pháp.', answer: true }, explanation: 'Let\'s + V nguyên mẫu "take".' },
    ],
  },
  {
    slug: 'prepare-a2-u19-have-to', title: 'A2 Unit 19: Nghĩa vụ với have to / don\'t have to', level: 'A2', accessTier: 'PREMIUM', order: 39,
    summary: 'Phân biệt việc bắt buộc phải làm (have to) và không cần thiết (don\'t have to) (Prepare L2 Unit 19).',
    contentMd: `## 1. Quy tắc dùng
- **have to / has to + V**: Bắt buộc theo nội quy, hoàn cảnh (*I **have to** be quiet in the museum.*)
- **don't / doesn't have to + V**: **Không cần thiết** (*You **don't have to** wear a uniform on the trip.*)
- Câu hỏi: **Do / Does + S + have to + V?**`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'We ___ be quiet inside the museum.', options: ['have to', "don't have to", 'has to', 'having to'], answer: 0 }, explanation: 'Quy định bắt buộc với chủ ngữ "We" → "have to".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Tomorrow is Sunday, so she ___ (not) wake up early.', answers: ["doesn't have to", 'does not have to'] }, explanation: 'Không cần thiết ở ngôi thứ 3 số ít: doesn\'t have to.' },
      { type: 'KEYWORD_TRANSFORM', payload: { leadSentence: 'It is not necessary for you to bring a tent.', keyWord: 'HAVE', prefix: 'You', suffix: 'bring a tent.', minWords: 3, maxWords: 4, answers: ["don't have to", 'do not have to'] }, explanation: '"Không cần thiết" viết lại bằng "don\'t have to".' },
    ],
  },
  {
    slug: 'prepare-a2-u20-adverbs-manner', title: 'A2 Unit 20: Trạng từ chỉ cách thức (slowly, carefully, well)', level: 'A2', accessTier: 'PREMIUM', order: 40,
    summary: 'Biến đổi tính từ thành trạng từ (-ly và bất quy tắc well, fast, hard) (Prepare L2 Unit 20).',
    contentMd: `## 1. Tính từ → Trạng từ
- Thông thường: **adj + -ly** (*slow → **slowly**, bad → **badly**, careful → **carefully***)
- Bất quy tắc: *good → **well**, fast → **fast**, hard → **hard***`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'She speaks English very ___.', options: ['good', 'well', 'goodly', 'nice'], answer: 1 }, explanation: 'Bổ nghĩa cho động từ "speaks" dùng trạng từ của "good" là "well".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Drive ___ (careful) when it is foggy!', answers: ['carefully'] }, explanation: 'Tính từ "careful" → trạng từ "carefully".' },
      { type: 'WORD_FORMATION', payload: { prompt: 'The old train moved very ___ up the hill.', baseWord: 'SLOW', answers: ['slowly'] }, explanation: 'Cần trạng từ bổ nghĩa cho động từ "moved" → slowly.' },
    ],
  },
];
