import { extraListeningLessons } from './prepare-listening-all.js';
import { prepareL2Listening, prepareL2Speaking } from './prepare-l2-skills.js';
import { prepareL3Listening, prepareL3Speaking } from './prepare-l3-skills.js';
import { prepareL4Listening, prepareL4Speaking } from './prepare-l4-skills.js';
import { prepareL5Listening, prepareL5Speaking } from './prepare-l5-skills.js';

// Dữ liệu Nghe (Listening) & Nói (Speaking) trích xuất từ Cambridge Prepare 2e Level 1.
// Các file audioUrl trỏ trực tiếp tới file .mp3 thật trong `Prepare 2e Level 1/`.

const coreListeningLessons = [
  {
    slug: 'prepare-listen-u05-can-cant',
    title: 'Listening Unit 5: Nghe phân biệt can & can’t',
    summary: 'Luyện nghe phát âm mạnh/yếu giữa "can" và "can’t" qua 6 câu hỏi chuẩn Unit 5 Test.',
    level: 'A1',
    accessTier: 'FREE',
    audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit5_standard/Activity5_1.mp3',
    order: 5,
    transcript: `1. Can you swim?
2. He can’t speak Italian.
3. She can take very nice photos.
4. Can’t he open his eyes underwater?
5. Mum can’t ride a horse.
6. Can they swim?`,
    items: [
      {
        id: 'u5-1',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit5_standard/Activity5_1.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 1: Bạn nghe được "can" hay "can’t"?',
        options: ['Can (you swim?)', 'Can’t (you swim?)'],
        answer: 0,
        explanation: 'Audio đọc câu hỏi: "Can you swim?"',
      },
      {
        id: 'u5-2',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit5_standard/Activity5_2.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 2: Anh ấy có biết nói tiếng Ý không?',
        options: ['can (speak Italian)', 'can’t (speak Italian)'],
        answer: 1,
        explanation: 'Audio đọc: "He can’t speak Italian."',
      },
      {
        id: 'u5-3',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit5_standard/Activity5_3.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 3: Cô ấy có thể chụp ảnh đẹp không?',
        options: ['can (take very nice photos)', 'can’t (take very nice photos)'],
        answer: 0,
        explanation: 'Audio đọc: "She can take very nice photos."',
      },
      {
        id: 'u5-4',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit5_standard/Activity5_4.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 4: Bạn nghe được "Can" hay "Can’t"?',
        options: ['Can', 'Can’t'],
        answer: 1,
        explanation: 'Audio đọc: "Can’t he open his eyes underwater?"',
      },
      {
        id: 'u5-5',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit5_standard/Activity5_5.mp3',
        type: 'FILL_BLANK',
        prompt: 'Câu 5: Nghe và điền 1 từ còn thiếu: "Mum ___ ride a horse."',
        answers: ["can't", 'can’t', 'cannot'],
        explanation: 'Audio đọc: "Mum can’t ride a horse."',
      },
      {
        id: 'u5-6',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit5_standard/Activity5_6.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 6: Bạn nghe được "Can" hay "Can’t"?',
        options: ['Can (they swim?)', 'Can’t (they swim?)'],
        answer: 0,
        explanation: 'Audio đọc: "Can they swim?"',
      },
    ],
  },
  {
    slug: 'prepare-listen-u10-present-continuous',
    title: 'Listening Unit 10: Nghe hội thoại ngắn Hiện tại tiếp diễn',
    summary: 'Nghe 5 đoạn hỏi-đáp ngắn và chọn câu trả lời đúng (Unit 10 Test).',
    level: 'A1',
    accessTier: 'FREE',
    order: 10,
    audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit10_standard/Activity5_1.mp3',
    transcript: `1. A: Are you tidying your room? — B: Yes, I am.
2. A: Is he doing the washing-up? — B: No, he isn’t.
3. A: Are you cooking dinner? — B: No, I’m not.
4. A: Is she doing yoga? — B: Yes, she is.
5. A: Are they practising their English? — B: Yes, they are.`,
    items: [
      {
        id: 'u10-1',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit10_standard/Activity5_1.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 1: Bạn ấy có đang dọn phòng không?',
        options: ['Yes, I am.', 'No, I’m not.'],
        answer: 0,
        explanation: 'A: Are you tidying your room? — B: Yes, I am.',
      },
      {
        id: 'u10-2',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit10_standard/Activity5_2.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 2: Anh ấy có đang rửa bát không?',
        options: ['Yes, he is.', 'No, he isn’t.'],
        answer: 1,
        explanation: 'A: Is he doing the washing-up? — B: No, he isn’t.',
      },
      {
        id: 'u10-3',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit10_standard/Activity5_3.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 3: Bạn ấy có đang nấu bữa tối không?',
        options: ['Yes, I am.', 'No, I’m not.'],
        answer: 1,
        explanation: 'A: Are you cooking dinner? — B: No, I’m not.',
      },
      {
        id: 'u10-4',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit10_standard/Activity5_4.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 4: Cô ấy có đang tập yoga không?',
        options: ['Yes, she is.', 'No, she isn’t.'],
        answer: 0,
        explanation: 'A: Is she doing yoga? — B: Yes, she is.',
      },
      {
        id: 'u10-5',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit10_standard/Activity5_5.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 5: Họ có đang luyện tiếng Anh không?',
        options: ['Yes, they are.', 'No, they aren’t.'],
        answer: 0,
        explanation: 'A: Are they practising their English? — B: Yes, they are.',
      },
    ],
  },
  {
    slug: 'prepare-listen-u03-my-room',
    title: 'Listening Unit 3: Nghe miêu tả đồ vật trong phòng',
    summary: 'Nghe và gõ lại đúng từ/cụm từ còn thiếu về đồ đạc trong phòng (Unit 3 Audio).',
    level: 'A1',
    accessTier: 'FREE',
    order: 3,
    audioUrl: '/media/prepare/01%20Grammar%20worksheets/PREPARE_1_Grammar_Standard_Unit_03_Audio_01.mp3',
    transcript: `1. There’s a guitar, a computer and a radio.
2. In my room, I’ve got a table, chairs and a bed.
3. I’ve got a pet fish, a dog and a cat.`,
    items: [
      {
        id: 'u3-1',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit3_test_standard/Activity5_1.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe câu 1 và điền nhạc cụ bạn nghe được: "There’s a ___, a computer and a radio."',
        answers: ['guitar'],
        explanation: 'Audio đọc: "There’s a guitar, a computer and a radio."',
      },
      {
        id: 'u3-2',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit3_test_standard/Activity5_2.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe câu 2 và điền đồ vật cuối cùng: "In my room, I’ve got a table, chairs and a ___."',
        answers: ['bed'],
        explanation: 'Audio đọc: "In my room, I’ve got a table, chairs and a bed."',
      },
    ],
  },
  {
    slug: 'prepare-listen-u11-w-vs-v',
    title: 'Listening Unit 11: Phân biệt âm /w/ và /v/ & Chính tả',
    summary: 'Luyện nghe phân biệt hai phụ âm /w/ và /v/ dễ nhầm lẫn ở người Việt (Unit 11 Test).',
    level: 'A1',
    accessTier: 'PREMIUM',
    order: 11,
    audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit11_standard/Activity5_1.mp3',
    transcript: `1. weekend (/w/)
2. visit (/v/)
3. website (/w/)
4. love (/v/)
5. wait (/w/)
6. movie (/v/)`,
    items: [
      {
        id: 'u11-1',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit11_standard/Activity5_1.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe và gõ lại từ bạn nghe được (câu 1): ___',
        answers: ['weekend'],
        explanation: 'Từ phát âm là "weekend" (âm /w/).',
      },
      {
        id: 'u11-2',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit11_standard/Activity5_2.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe và gõ lại từ bạn nghe được (câu 2): ___',
        answers: ['visit'],
        explanation: 'Từ phát âm là "visit" (âm /v/).',
      },
      {
        id: 'u11-3',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit11_standard/Activity5_3.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe và gõ lại từ bạn nghe được (câu 3): ___',
        answers: ['website'],
        explanation: 'Từ phát âm là "website" (âm /w/).',
      },
      {
        id: 'u11-4',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit11_standard/Activity5_4.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe và gõ lại từ bạn nghe được (câu 4): ___',
        answers: ['love'],
        explanation: 'Từ phát âm là "love" (âm /v/).',
      },
      {
        id: 'u11-5',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit11_standard/Activity5_5.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe và gõ lại từ bạn nghe được (câu 5): ___',
        answers: ['wait'],
        explanation: 'Từ phát âm là "wait" (âm /w/).',
      },
      {
        id: 'u11-6',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit11_standard/Activity5_6.mp3',
        type: 'FILL_BLANK',
        prompt: 'Nghe và gõ lại từ bạn nghe được (câu 6): ___',
        answers: ['movie'],
        explanation: 'Từ phát âm là "movie" (âm /v/).',
      },
    ],
  },
  {
    slug: 'prepare-listen-u14-m-vs-n',
    title: 'Listening Unit 14: Nghe âm cuối /m/ và /n/',
    summary: 'Luyện nghe nhận diện phụ âm cuối /m/ và /n/ qua từ vựng giao thông & địa điểm (Unit 14 Test).',
    level: 'A1',
    accessTier: 'PREMIUM',
    order: 14,
    audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit14_standard/Activity5_1.mp3',
    transcript: `1. film (/m/)
2. museum (/m/)
3. musician (/n/)
4. train (/n/)
5. tram (/m/)
6. station (/n/)`,
    items: [
      {
        id: 'u14-1',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit14_standard/Activity5_1.mp3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Câu 1: Âm cuối của từ vừa nghe là /m/ hay /n/?',
        options: ['/m/ (film)', '/n/'],
        answer: 0,
        explanation: 'Audio đọc "film" — kết thúc bằng âm /m/.',
      },
      {
        id: 'u14-2',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit14_standard/Activity5_2.mp3',
        type: 'FILL_BLANK',
        prompt: 'Câu 2: Nghe và gõ lại từ chỉ địa điểm bạn nghe được: ___',
        answers: ['museum'],
        explanation: 'Audio đọc "museum" — kết thúc bằng âm /m/.',
      },
      {
        id: 'u14-3',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit14_standard/Activity5_4.mp3',
        type: 'FILL_BLANK',
        prompt: 'Câu 3: Nghe và gõ lại phương tiện giao thông (câu 4): ___',
        answers: ['train'],
        explanation: 'Audio đọc "train" — kết thúc bằng âm /n/.',
      },
      {
        id: 'u14-4',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit14_standard/Activity5_5.mp3',
        type: 'FILL_BLANK',
        prompt: 'Câu 4: Nghe và gõ lại phương tiện giao thông (câu 5): ___',
        answers: ['tram'],
        explanation: 'Audio đọc "tram" — kết thúc bằng âm /m/.',
      },
      {
        id: 'u14-5',
        audioUrl: '/media/prepare/08%20Tests/Prepare_2ed_1_Unit14_standard/Activity5_6.mp3',
        type: 'FILL_BLANK',
        prompt: 'Câu 5: Nghe và gõ lại từ bạn nghe được (câu 6): ___',
        answers: ['station'],
        explanation: 'Audio đọc "station" — kết thúc bằng âm /n/.',
      },
    ],
  },
];

export const listeningLessons = [
  ...coreListeningLessons,
  ...extraListeningLessons,
  ...prepareL2Listening,
  ...prepareL3Listening,
  ...prepareL4Listening,
  ...prepareL5Listening,
]
  .map((l) => ({ ...l, accessTier: l.order === 1 ? 'FREE' : 'PREMIUM' }))
  .sort((a, b) => a.order - b.order);

const coreSpeakingLessons = [
  {
    slug: 'prepare-speak-01-about-yourself',
    title: 'Speaking 1: Giới thiệu bản thân & Gia đình',
    summary: 'Nói về tên, tuổi, quê quán, anh chị em và ngôi nhà của bạn (Prepare Speaking 1).',
    level: 'A1',
    accessTier: 'FREE',
    order: 1,
    keyLanguage: [
      { group: 'Về bản thân', phrases: ['My name’s …', 'I’m from …', 'I’m (14).'] },
      { group: 'Về gia đình', phrases: ['I’ve got (a brother / two sisters).', 'My brother / sister is called …', 'His / Her name is …'] },
      { group: 'Về nhà ở', phrases: ['I live in a house / a flat.', 'There’s a kitchen and a living room.', 'There are three bedrooms.', 'I’ve got lots of books.'] },
    ],
    sampleTitle: 'Bài nói mẫu của Eva (London)',
    sampleText: 'Hi. My name’s Eva and I’m from London. I’m 14. I’ve got a brother and a sister. My brother is called Paul and he’s 12. My sister is 10. Her name is Amelia. I live in a flat. It isn’t big, it’s small. There’s a kitchen and a living room, and there are three bedrooms. My bedroom is nice! There’s a bed and a desk. I’ve got a computer and I’ve also got lots of books.',
    practiceItems: [
      { id: 's1-1', promptVi: 'Giới thiệu tên và nơi bạn đến', targetEn: 'My name is Eva and I am from London', hint: 'Dùng "My name is ... and I am from ..."' },
      { id: 's1-2', promptVi: 'Nói về anh chị em trong gia đình', targetEn: 'I have got a brother and a sister', hint: 'Dùng "I have got ..."' },
      { id: 's1-3', promptVi: 'Miêu tả nơi bạn sống và các phòng', targetEn: 'I live in a flat and there are three bedrooms', hint: 'Dùng "I live in ... there are ..."' },
      { id: 's1-4', promptVi: 'Kể đồ vật trong phòng ngủ của bạn', targetEn: 'I have got a computer and lots of books', hint: 'Dùng "I have got ..."' },
    ],
  },
  {
    slug: 'prepare-speak-02-daily-routines',
    title: 'Speaking 2: Kể về thói quen hằng ngày',
    summary: 'Nói về lịch sinh hoạt ngày đi học và ngày cuối tuần kèm giờ giấc (Prepare Speaking 2).',
    level: 'A1',
    accessTier: 'FREE',
    order: 2,
    keyLanguage: [
      { group: 'Thời gian trong tuần', phrases: ['On school days, I get up at …', 'On Saturdays, I don’t go to school.', 'In the morning / afternoon / evening …'] },
      { group: 'Cách nói giờ', phrases: ['at six o’clock', 'at half past eight', 'at quarter past nine', 'at quarter to five'] },
      { group: 'Hoạt động & Sở thích', phrases: ['I have a shower and breakfast.', 'I catch the bus to school.', 'My favourite breakfast is …'] },
    ],
    sampleTitle: 'Bài nói mẫu của Sam',
    sampleText: 'On school days, I get up at 6.45 am. I have a shower and then I have breakfast. My favourite breakfast is eggs, and bread and butter. I don’t walk to school. I catch the bus. I get home from school at 5.30 pm. I do my homework and then I play on the computer. On Saturdays, I get up at half past eight. I go to the park with my friends and we play football.',
    practiceItems: [
      { id: 's2-1', promptVi: 'Nói giờ thức dậy vào ngày đi học', targetEn: 'On school days I get up at seven o clock', hint: 'Nhớ dùng "On school days..."' },
      { id: 's2-2', promptVi: 'Nói cách bạn đi tới trường', targetEn: 'I do not walk to school I catch the bus', hint: 'Dùng "I catch the bus"' },
      { id: 's2-3', promptVi: 'Kể việc bạn làm sau giờ học', targetEn: 'I do my homework and then I play on the computer', hint: 'Dùng "do my homework"' },
      { id: 's2-4', promptVi: 'Kể hoạt động ngày thứ Bảy cùng bạn bè', targetEn: 'On Saturdays I go to the park with my friends', hint: 'Dùng "On Saturdays..."' },
    ],
  },
  {
    slug: 'prepare-speak-03-ordering-food',
    title: 'Speaking 3: Gọi đồ ăn & thức uống tại quán',
    summary: 'Thực hành hội thoại đóng vai nhân viên và khách gọi món, hỏi giá tiền (Prepare Speaking 3).',
    level: 'A1',
    accessTier: 'FREE',
    order: 3,
    keyLanguage: [
      { group: 'Nhân viên phục vụ', phrases: ['Hi. Can I help you?', 'What would you like?', 'Would you like anything to drink?', 'That’s £4.80, please.'] },
      { group: 'Khách gọi món', phrases: ['Can I have a cheeseburger, please?', 'I’d like some orange juice, please.', 'No, thank you. / Yes, please.'] },
      { group: 'Đọc giá tiền bảng Anh', phrases: ['£1.80 → One pound eighty', '£2.70 → Two pounds seventy', '£3.40 → Three pounds forty'] },
    ],
    sampleTitle: 'Hội thoại gọi món tại quán ăn nhanh',
    sampleText: 'Waiter: Hi. Can I help you? — Sara: Yes, please. Can I have a chicken sandwich and some vegetable soup? — Waiter: Sure. Would you like anything to drink? — Sara: Yes, I’d like an apple juice, please. How much is that? — Waiter: That’s six pounds eighty, please.',
    practiceItems: [
      { id: 's3-1', promptVi: 'Hỏi giúp khách hàng (vai nhân viên)', targetEn: 'Hi can I help you', hint: 'Câu mở đầu lịch sự' },
      { id: 's3-2', promptVi: 'Gọi một chiếc bánh mì kẹp gà và súp rau', targetEn: 'Can I have a chicken sandwich and some vegetable soup please', hint: 'Dùng "Can I have ... please?"' },
      { id: 's3-3', promptVi: 'Gọi thêm một ly nước ép táo', targetEn: 'I would like an apple juice please', hint: 'Dùng "I would like..."' },
      { id: 's3-4', promptVi: 'Hỏi tổng giá tiền', targetEn: 'How much is that please', hint: 'Dùng "How much is that?"' },
    ],
  },
  {
    slug: 'prepare-speak-04-describing-photo',
    title: 'Speaking 4: Miêu tả bức ảnh với Hiện tại tiếp diễn',
    summary: 'Quan sát, miêu tả vị trí, trang phục và hành động của nhân vật trong ảnh (Prepare Speaking 4).',
    level: 'A1',
    accessTier: 'PREMIUM',
    order: 4,
    keyLanguage: [
      { group: 'Mở đầu & Vị trí', phrases: ['In the photo, I can see …', 'There’s / There are …', 'on the left / on the right'] },
      { group: 'Hành động (Hiện tại tiếp diễn)', phrases: ['They’re sitting down / standing up.', 'One boy is wearing a black T-shirt.', 'They’re playing a computer game.'] },
      { group: 'Ngoại hình & Phỏng đoán', phrases: ['old / young · long / short hair · fair / dark hair', 'I think they’re trying to win!'] },
    ],
    sampleTitle: 'Bài miêu tả ảnh hai bạn nam',
    sampleText: 'In the photo, I can see two boys. They’re in a room and they’re sitting down. There’s a big TV on the left and the two boys are on the right. The boys are looking at the TV and they’re playing a computer game. One boy is wearing a black T-shirt, black jeans and white trainers. He’s got short, fair hair. I think they’re watching the game and trying to win!',
    practiceItems: [
      { id: 's4-1', promptVi: 'Giới thiệu người bạn nhìn thấy trong ảnh', targetEn: 'In the photo I can see two boys', hint: 'Dùng "In the photo, I can see..."' },
      { id: 's4-2', promptVi: 'Nói vị trí chiếc TV và hai bạn', targetEn: 'There is a big TV on the left', hint: 'Dùng "on the left / right"' },
      { id: 's4-3', promptVi: 'Miêu tả trang phục một bạn đang mặc', targetEn: 'One boy is wearing a black T-shirt and blue jeans', hint: 'Dùng "is wearing..."' },
      { id: 's4-4', promptVi: 'Đưa ra phỏng đoán về bức ảnh', targetEn: 'I think they are playing a computer game', hint: 'Dùng "I think..."' },
    ],
  },
  {
    slug: 'prepare-speak-05-fun-day-story',
    title: 'Speaking 5: Kể lại một ngày vui đã qua',
    summary: 'Sử dụng thì Quá khứ đơn và tính từ cảm xúc để kể câu chuyện cuối tuần (Prepare Speaking 5).',
    level: 'A1',
    accessTier: 'PREMIUM',
    order: 5,
    keyLanguage: [
      { group: 'Kể sự việc (Past Simple)', phrases: ['Last Saturday was a fun day for me.', 'My friend Abi asked me to go to the cinema.', 'We watched the film Spiderman.', 'When the film finished, we had a meal.'] },
      { group: 'Miêu tả cảm xúc & sự kiện (was/were)', phrases: ['I was very excited / happy / tired.', 'The film was fast and exciting.', 'The food was fantastic!', 'They weren’t polite.'] },
    ],
    sampleTitle: 'Câu chuyện ngày thứ Bảy của Hana',
    sampleText: 'Last Saturday was a fun day for me. My friend Abi asked me to go to the cinema with her. It was her birthday. I was very excited because I love going to the cinema! We watched the film Spiderman. It was fast and exciting, and the actors were very good. Then, when the film finished, there was a birthday meal in a pizza restaurant. The food was fantastic!',
    practiceItems: [
      { id: 's5-1', promptVi: 'Mở đầu câu chuyện về ngày thứ Bảy vui vẻ', targetEn: 'Last Saturday was a fun day for me', hint: 'Dùng "Last Saturday was..."' },
      { id: 's5-2', promptVi: 'Kể việc bạn của bạn rủ đi xem phim', targetEn: 'My friend asked me to go to the cinema', hint: 'Động từ quá khứ "asked"' },
      { id: 's5-3', promptVi: 'Nêu cảm xúc hào hứng của bạn', targetEn: 'I was very excited because I love going to the cinema', hint: 'Dùng "I was very excited..."' },
      { id: 's5-4', promptVi: 'Nhận xét về bộ phim và bữa ăn', targetEn: 'The film was exciting and the food was fantastic', hint: 'Dùng "was exciting / was fantastic"' },
    ],
  },
];

export const speakingLessons = [
  ...coreSpeakingLessons,
  ...prepareL2Speaking,
  ...prepareL3Speaking,
  ...prepareL4Speaking,
  ...prepareL5Speaking,
]
  .map((s) => ({ ...s, accessTier: s.order === 1 ? 'FREE' : 'PREMIUM' }))
  .sort((a, b) => a.order - b.order);
