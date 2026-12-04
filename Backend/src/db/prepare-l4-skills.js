// Dữ liệu Nghe (Listening) & Nói (Speaking) chuẩn Cambridge Prepare 2e Level 4 (B1).
// Các bài Term/EOY dùng file .mp3 thật qua `/media/prepare-l4/...`; các bài theo Unit dùng audio TTS chuẩn câu mẫu.

const m4 = (dir, file) => `/media/prepare-l4/${encodeURI(dir)}/${encodeURI(file)}`;

const makeTtsUnit = (order, unitNum, slug, title, summary, tier, sentences) => ({
  slug,
  title,
  summary,
  level: 'B1',
  accessTier: tier,
  order,
  audioUrl: '',
  transcript: sentences.map((s, i) => `${i + 1}. ${s.tts}`).join('\n'),
  items: sentences.map((s, i) => ({
    id: `l4-u${unitNum}-${i + 1}`,
    audioUrl: null,
    ttsText: s.tts,
    type: s.type || 'MULTIPLE_CHOICE',
    prompt: s.prompt,
    ...(s.options ? { options: s.options, answer: s.answer } : { answers: s.answers }),
    explanation: s.explanation,
  })),
});

export const prepareL4Listening = [
  makeTtsUnit(61, 1, 'prepare-l4-listen-u01-personality', 'Listening B1 Unit 1: Nghe nhận diện tính cách & tiền tố phủ định', 'Nghe 4 câu mô tả tính cách và xác định tính từ chính xác.', 'FREE', [
    { tts: 'Don’t be impatient, the bus will arrive in five minutes.', prompt: 'Câu 1: Người nói khuyên không nên thế nào?', options: ['impatient', 'unkind', 'incorrect'], answer: 0, explanation: 'Audio: "Don’t be impatient..."' },
    { tts: 'Two of your answers on the history test were incorrect.', prompt: 'Câu 2: Có hai câu trả lời như thế nào?', options: ['impossible', 'incorrect', 'invisible'], answer: 1, explanation: 'Audio: "...were incorrect."' },
    { tts: 'It was unkind to laugh at his mistake.', prompt: 'Câu 3: Hành động cười nhạo lỗi sai được mô tả là gì?', options: ['unkind', 'unlucky', 'unknown'], answer: 0, explanation: 'Audio: "It was unkind..."' },
    { tts: 'This café serves delicious, inexpensive meals.', type: 'FILL_BLANK', prompt: 'Câu 4: Điền tính từ chỉ giá cả phải chăng: "This café serves delicious, ___ meals."', answers: ['inexpensive'], explanation: 'inexpensive = không đắt.' },
  ]),
  makeTtsUnit(62, 2, 'prepare-l4-listen-u02-fashion', 'Listening B1 Unit 2: Nghe miêu tả trang phục & trạng từ', 'Nghe 4 câu về thời trang và điền từ khóa chính xác.', 'FREE', [
    { tts: 'He wore a brand new jacket to the party.', prompt: 'Câu 1: Chiếc áo khoác của cậu ấy như thế nào?', options: ['second-hand', 'brand new', 'tight'], answer: 1, explanation: 'brand new = mới tinh.' },
    { tts: 'I bought a great second-hand bike online.', prompt: 'Câu 2: Người nói đã mua gì trên mạng?', options: ['a new coat', 'a second-hand bike', 'casual jeans'], answer: 1, explanation: 'a second-hand bike.' },
    { tts: 'Read the instructions carefully before starting.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền trạng từ: "Read the instructions ___ before starting."', answers: ['carefully'], explanation: 'carefully = một cách cẩn thận.' },
    { tts: 'New leather shoes can feel uncomfortable at first.', prompt: 'Câu 4: Giày da mới lúc đầu mang lại cảm giác gì?', options: ['casual', 'uncomfortable', 'skinny'], answer: 1, explanation: 'uncomfortable.' },
  ]),
  makeTtsUnit(63, 3, 'prepare-l4-listen-u03-life-events', 'Listening B1 Unit 3: Nghe kể các cột mốc cuộc đời', 'Nghe 4 câu về học tập, công việc và độ tuổi.', 'FREE', [
    { tts: 'Many students leave home when they go to university.', prompt: 'Câu 1: Nhiều sinh viên làm gì khi lên đại học?', options: ['get married', 'leave home', 'retire'], answer: 1, explanation: 'leave home.' },
    { tts: 'She worked hard to get a degree in medicine.', prompt: 'Câu 2: Cô ấy học để lấy bằng ngành gì?', options: ['law', 'medicine', 'architecture'], answer: 1, explanation: 'a degree in medicine.' },
    { tts: 'In most countries you can vote at eighteen.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền động từ: "In most countries you can ___ at eighteen."', answers: ['vote'], explanation: 'vote = bầu cử.' },
    { tts: 'That smartphone is too expensive for me.', prompt: 'Câu 4: Tại sao người nói không mua điện thoại?', options: ['too small', 'too old', 'too expensive'], answer: 2, explanation: 'too expensive.' },
  ]),
  makeTtsUnit(64, 4, 'prepare-l4-listen-u04-sports', 'Listening B1 Unit 4: Nghe tin thể thao & thi đấu', 'Nghe 4 câu tường thuật trận đấu và luyện tập.', 'FREE', [
    { tts: 'Our football coach encourages us to train hard.', prompt: 'Câu 1: Ai khích lệ cả đội tập luyện?', options: ['The captain', 'The football coach', 'The referee'], answer: 1, explanation: 'Our football coach.' },
    { tts: 'Our team scored the winning point in the final minute.', prompt: 'Câu 2: Đội bóng ghi điểm quyết định vào lúc nào?', options: ['in the first half', 'in the final minute', 'at half-time'], answer: 1, explanation: 'in the final minute.' },
    { tts: 'Let’s book a badminton court for Saturday.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ sân chơi: "Let’s book a badminton ___ for Saturday."', answers: ['court'], explanation: 'badminton court.' },
    { tts: 'The football pitch was wet after the heavy rain.', prompt: 'Câu 4: Mặt sân bóng đá như thế nào?', options: ['dry', 'wet', 'frozen'], answer: 1, explanation: 'wet after the heavy rain.' },
  ]),
  {
    slug: 'prepare-l4-listen-u05-term1-photography',
    title: 'Listening B1 Unit 5 (Term 1 Audio): Phỏng vấn nhiếp ảnh gia trẻ',
    summary: 'Nghe file audio chuẩn Term 1 Test Level 4 về Martina Lewis — nhiếp ảnh gia 18 tuổi.',
    level: 'B1',
    accessTier: 'FREE',
    order: 65,
    audioUrl: m4('08 Tests/Prepare_2ed_4_Term1_test_standard', 'PRE-TT-1S_ex.10.mp3'),
    transcript: `Interviewer: On today’s programme we have teenage photographer Martina Lewis with us. When did you become interested in photography, Martina?
Martina: Well, I got my first camera when I was fourteen and I’ve just had my eighteenth birthday, so that was a few years ago. I won a photography competition and started taking photos for newspapers and magazines when I was sixteen.
Interviewer: Martina, what do you usually take pictures of?
Martina: Well, I’m a bit different from most of my friends who like taking photos of themselves or places that they visit. Most of my pictures are of big moments in people’s lives.`,
    items: [
      { id: 'l4-u5-1', audioUrl: m4('08 Tests/Prepare_2ed_4_Term1_test_standard', 'PRE-TT-1S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Martina nhận chiếc máy ảnh đầu tiên năm bao nhiêu tuổi?', options: ['14 tuổi', '16 tuổi', '18 tuổi'], answer: 0, explanation: 'Cô ấy nói: "I got my first camera when I was fourteen".' },
      { id: 'l4-u5-2', audioUrl: m4('08 Tests/Prepare_2ed_4_Term1_test_standard', 'PRE-TT-1S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Cô ấy bắt đầu chụp ảnh cho báo chí năm bao nhiêu tuổi?', options: ['14 tuổi', '16 tuổi', '18 tuổi'], answer: 1, explanation: '"...started taking photos for newspapers and magazines when I was sixteen."' },
      { id: 'l4-u5-3', audioUrl: m4('08 Tests/Prepare_2ed_4_Term1_test_standard', 'PRE-TT-1S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: Phần lớn ảnh của Martina chụp về chủ đề gì?', options: ['Cảnh thiên nhiên', 'Ảnh tự chụp', 'Những khoảnh khắc lớn trong đời người'], answer: 2, explanation: '"Most of my pictures are of big moments in people’s lives."' },
    ],
  },
  makeTtsUnit(66, 6, 'prepare-l4-listen-u06-city', 'Listening B1 Unit 6: Nghe vấn đề đô thị & giao thông', 'Nghe 4 câu về giao thông, ô nhiễm và sinh hoạt thành phố.', 'FREE', [
    { tts: 'I was late for school because of a huge traffic jam.', prompt: 'Câu 1: Tại sao người nói bị muộn học?', options: ['power cut', 'traffic jam', 'rainstorm'], answer: 1, explanation: 'a huge traffic jam.' },
    { tts: 'Always use the pedestrian crossing to cross the road.', prompt: 'Câu 2: Cần băng qua đường ở đâu?', options: ['pedestrian crossing', 'bus stop', 'car park'], answer: 0, explanation: 'pedestrian crossing.' },
    { tts: 'Cycling helps reduce air pollution in big cities.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ: "Cycling helps reduce air ___ in big cities."', answers: ['pollution'], explanation: 'air pollution.' },
    { tts: 'We used candles during the evening power cut.', prompt: 'Câu 4: Chuyện gì đã xảy ra vào buổi tối?', options: ['power cut', 'fire', 'storm'], answer: 0, explanation: 'power cut = mất điện.' },
  ]),
  makeTtsUnit(67, 7, 'prepare-l4-listen-u07-friends', 'Listening B1 Unit 7: Nghe hội thoại bạn bè & hoạt động nhóm', 'Nghe 4 câu về việc kết bạn, giúp đỡ và hòa thuận.', 'FREE', [
    { tts: 'Could you do me a favour and carry this heavy box?', prompt: 'Câu 1: Người nói nhờ làm gì?', options: ['carry a box', 'lend a pen', 'call a taxi'], answer: 0, explanation: 'carry this heavy box.' },
    { tts: 'I get on well with all my classmates.', prompt: 'Câu 2: Mối quan hệ với bạn cùng lớp thế nào?', options: ['arguing', 'getting on well', 'annoyed'], answer: 1, explanation: 'get on well with = hòa thuận với.' },
    { tts: 'Teenagers like to hang out at the shopping mall.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền 2 từ: "Teenagers like to ___ ___ at the shopping mall."', answers: ['hang out'], explanation: 'hang out = đi chơi, tụ tập.' },
    { tts: 'Mum was annoyed when I forgot my house keys.', prompt: 'Câu 4: Mẹ cảm thấy thế nào?', options: ['proud', 'annoyed', 'grateful'], answer: 1, explanation: 'annoyed.' },
  ]),
  makeTtsUnit(68, 8, 'prepare-l4-listen-u08-airport', 'Listening B1 Unit 8: Nghe thông báo tại sân bay', 'Nghe 4 câu về check-in, kiểm tra an ninh và cất cánh.', 'FREE', [
    { tts: 'Our flight leaves from departure gate twelve.', prompt: 'Câu 1: Chuyến bay khởi hành từ cổng số mấy?', options: ['Gate 2', 'Gate 12', 'Gate 20'], answer: 1, explanation: 'departure gate twelve.' },
    { tts: 'Collect your suitcases in the baggage hall.', prompt: 'Câu 2: Nhận hành lý ở khu vực nào?', options: ['customs', 'baggage hall', 'check-in desk'], answer: 1, explanation: 'baggage hall.' },
    { tts: 'The plane is going to take off on time.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền cụm động từ cất cánh: "The plane is going to ___ ___ on time."', answers: ['take off'], explanation: 'take off = cất cánh.' },
    { tts: 'Take off your belt at the security check.', prompt: 'Câu 4: Cần tháo gì khi qua cửa kiểm tra an ninh?', options: ['your hat', 'your belt', 'your glasses'], answer: 1, explanation: 'your belt.' },
  ]),
  makeTtsUnit(69, 9, 'prepare-l4-listen-u09-money', 'Listening B1 Unit 9: Nghe tình huống mua sắm & tiền bạc', 'Nghe 4 câu về giảm giá, đổi trả và tiết kiệm tiền.', 'FREE', [
    { tts: 'I’m saving up for a new laptop for school.', prompt: 'Câu 1: Người nói đang tiết kiệm tiền để mua gì?', options: ['a bike', 'a new laptop', 'trainers'], answer: 1, explanation: 'a new laptop.' },
    { tts: 'If the shirt doesn’t fit, take it back to the shop.', prompt: 'Câu 2: Nếu áo không vừa thì làm gì?', options: ['give it away', 'take it back', 'sell it online'], answer: 1, explanation: 'take it back.' },
    { tts: 'Pay for your groceries at the checkout.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ quầy thu ngân: "Pay for your groceries at the ___."', answers: ['checkout'], explanation: 'checkout.' },
    { tts: 'She opened her first bank account at sixteen.', prompt: 'Câu 4: Cô ấy mở tài khoản ngân hàng năm mấy tuổi?', options: ['14', '16', '18'], answer: 1, explanation: 'at sixteen.' },
  ]),
  {
    slug: 'prepare-l4-listen-u10-term2-tv-guide',
    title: 'Listening B1 Unit 10 (Term 2 Audio): Lịch phát sóng TV & Ẩm thực',
    summary: 'Nghe file audio chuẩn Term 2 Test Level 4 giới thiệu chương trình nấu ăn và phim cuối tuần.',
    level: 'B1',
    accessTier: 'FREE',
    order: 70,
    audioUrl: m4('08 Tests/Prepare_2ed_4_Term2_test_standard', 'PRE-TT-2S_ex.10.mp3'),
    transcript: `The time is now twenty-five past four. We have five minutes before our popular drama, Oak Road, begins, so we’ve got enough time to talk about what’s on later. At five past five, we have chef Frank Dawson with his series on food from around the world. Frank’s already given us a wonderful recipe for Indian curry and we’ve also seen him doing Mexican rice. Well, today it’s salmon sushi. Sounds delicious! Then it’ll be time for Film of the week. Tonight we’re going to take a break from science fiction – we’ve chosen an animated film which we think you’ll enjoy very much.`,
    items: [
      { id: 'l4-u10-1', audioUrl: m4('08 Tests/Prepare_2ed_4_Term2_test_standard', 'PRE-TT-2S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Bây giờ là mấy giờ?', options: ['4:25', '4:30', '5:05'], answer: 0, explanation: '"The time is now twenty-five past four."' },
      { id: 'l4-u10-2', audioUrl: m4('08 Tests/Prepare_2ed_4_Term2_test_standard', 'PRE-TT-2S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Đầu bếp Frank Dawson nấu món gì hôm nay?', options: ['Indian curry', 'Mexican rice', 'Salmon sushi'], answer: 2, explanation: '"Well, today it’s salmon sushi."' },
      { id: 'l4-u10-3', audioUrl: m4('08 Tests/Prepare_2ed_4_Term2_test_standard', 'PRE-TT-2S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: Bộ phim tuần này thuộc thể loại gì?', options: ['Science fiction', 'Animated film', 'Thriller'], answer: 1, explanation: '"we’ve chosen an animated film..."' },
    ],
  },
  makeTtsUnit(71, 11, 'prepare-l4-listen-u11-health', 'Listening B1 Unit 11: Nghe khám sức khỏe & triệu chứng', 'Nghe 4 câu về đau họng, cảm lạnh và chấn thương.', 'PREMIUM', [
    { tts: 'Drink warm honey tea if you have a sore throat.', prompt: 'Câu 1: Nên uống gì khi bị đau họng?', options: ['cold water', 'warm honey tea', 'coffee'], answer: 1, explanation: 'warm honey tea.' },
    { tts: 'She injured her knee during the football match.', prompt: 'Câu 2: Cô ấy bị chấn thương bộ phận nào?', options: ['elbow', 'knee', 'forehead'], answer: 1, explanation: 'her knee.' },
    { tts: 'Wear a warm coat so you don’t catch a cold.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền 1 từ: "Wear a warm coat so you don’t ___ a cold."', answers: ['catch'], explanation: 'catch a cold.' },
    { tts: 'I cut my finger while chopping onions.', prompt: 'Câu 4: Chuyện gì xảy ra khi thái hành?', options: ['burned hand', 'cut finger', 'broke arm'], answer: 1, explanation: 'cut my finger.' },
  ]),
  makeTtsUnit(72, 12, 'prepare-l4-listen-u12-animals', 'Listening B1 Unit 12: Nghe thế giới động vật & dự đoán', 'Nghe 4 câu về loài vật và mức độ chắc chắn.', 'PREMIUM', [
    { tts: 'Bats fly at night and sleep during the day.', prompt: 'Câu 1: Loài dơi hoạt động vào lúc nào?', options: ['during the day', 'at night', 'only in winter'], answer: 1, explanation: 'fly at night.' },
    { tts: 'Bees collect nectar from flowers to make honey.', prompt: 'Câu 2: Ong làm mật từ gì?', options: ['leaves', 'nectar from flowers', 'wild fruit'], answer: 1, explanation: 'nectar from flowers.' },
    { tts: 'It is definitely going to rain — look at those dark clouds!', type: 'FILL_BLANK', prompt: 'Câu 3: Điền trạng từ chắc chắn: "It is ___ going to rain!"', answers: ['definitely'], explanation: 'definitely.' },
    { tts: 'Perhaps we will visit the wildlife park tomorrow.', prompt: 'Câu 4: Mức độ chắc chắn của việc đi công viên?', options: ['100% chắc chắn', 'Có lẽ (50/50)', 'Chắc chắn không'], answer: 1, explanation: 'Perhaps = có lẽ.' },
  ]),
  makeTtsUnit(73, 13, 'prepare-l4-listen-u13-feelings', 'Listening B1 Unit 13: Nghe diễn tả cảm xúc (-ed / -ing)', 'Nghe 4 câu phân biệt cảm xúc cá nhân (-ed) và tính chất sự việc (-ing).', 'PREMIUM', [
    { tts: 'I felt confused by the complicated city map.', prompt: 'Câu 1: Người nói cảm thấy thế nào?', options: ['proud', 'confused', 'grateful'], answer: 1, explanation: 'felt confused.' },
    { tts: 'She was disappointed when the concert was cancelled.', prompt: 'Câu 2: Tại sao cô ấy thất vọng?', options: ['concert was cancelled', 'missed the bus', 'lost her ticket'], answer: 0, explanation: 'the concert was cancelled.' },
    { tts: 'I am very grateful for your kind help.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền tính từ biết ơn: "I am very ___ for your kind help."', answers: ['grateful'], explanation: 'grateful.' },
    { tts: 'Her parents were proud of her exam results.', prompt: 'Câu 4: Bố mẹ cô ấy cảm thấy thế nào?', options: ['stressed', 'proud', 'embarrassed'], answer: 1, explanation: 'proud of.' },
  ]),
  {
    slug: 'prepare-l4-listen-u14-term3-favourite-things',
    title: 'Listening B1 Unit 14 (Term 3 Audio): Đồ vật yêu thích của thanh thiếu niên',
    summary: 'Nghe 2 đoạn audio chuẩn Term 3 Test Level 4 về Alison và Mark.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 74,
    audioUrl: m4('08 Tests/Prepare_2ed_4_Term3_test_standard', 'PRE-TT-3S_ex.10_01.mp3'),
    transcript: `1. Alison: My bike is special to me because it was given to me for my fourteenth birthday, but I think I prefer my skateboard. I saved up some money and I bought it for myself online. I got this cap for free, too.
2. Mark: I love my mobile phone too — I install new apps on it every day. My computer is useful for homework, but my cat means more to me than anything else.`,
    items: [
      { id: 'l4-u14-1', audioUrl: m4('08 Tests/Prepare_2ed_4_Term3_test_standard', 'PRE-TT-3S_ex.10_01.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 (Audio 1): Món đồ yêu thích nhất của Alison là gì?', options: ['Chiếc xe đạp', 'Ván trượt (skateboard)', 'Chiếc mũ lưỡi trai'], answer: 1, explanation: '"I think I prefer my skateboard."' },
      { id: 'l4-u14-2', audioUrl: m4('08 Tests/Prepare_2ed_4_Term3_test_standard', 'PRE-TT-3S_ex.10_01.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 (Audio 1): Alison mua ván trượt bằng cách nào?', options: ['Quà sinh nhật', 'Tiết kiệm tiền mua online', 'Được tặng miễn phí'], answer: 1, explanation: '"I saved up some money and I bought it for myself online."' },
      { id: 'l4-u14-3', audioUrl: m4('08 Tests/Prepare_2ed_4_Term3_test_standard', 'PRE-TT-3S_ex.10_02.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 (Audio 2): Điều gì có ý nghĩa nhất với Mark?', options: ['Điện thoại di động', 'Máy tính', 'Chú mèo của cậu ấy'], answer: 2, explanation: '"my cat means more to me than anything else."' },
    ],
  },
  makeTtsUnit(75, 15, 'prepare-l4-listen-u15-tech', 'Listening B1 Unit 15: Nghe hướng dẫn công nghệ & bảo mật', 'Nghe 4 câu về cài đặt phần mềm và an toàn mạng.', 'PREMIUM', [
    { tts: 'You need to install the latest software update.', prompt: 'Câu 1: Cần làm gì với bản cập nhật mới?', options: ['delete it', 'install it', 'print it'], answer: 1, explanation: 'install the latest update.' },
    { tts: 'Only share personal photos with close friends.', prompt: 'Câu 2: Chỉ nên chia sẻ ảnh cá nhân với ai?', options: ['everyone', 'close friends', 'strangers'], answer: 1, explanation: 'close friends.' },
    { tts: 'Never tell anyone your account password.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền từ bảo mật: "Never tell anyone your account ___."', answers: ['password'], explanation: 'password.' },
    { tts: 'You can download the worksheet as a PDF.', prompt: 'Câu 4: Tệp bài tập tải về ở định dạng gì?', options: ['PDF', 'MP3', 'DOCX'], answer: 0, explanation: 'as a PDF.' },
  ]),
  makeTtsUnit(76, 16, 'prepare-l4-listen-u16-science', 'Listening B1 Unit 16: Nghe hướng dẫn thí nghiệm khoa học', 'Nghe 4 bước thực hiện thí nghiệm vật lý & hóa học.', 'PREMIUM', [
    { tts: 'Water boils at one hundred degrees Celsius.', prompt: 'Câu 1: Nước sôi ở bao nhiêu độ C?', options: ['50°C', '100°C', '120°C'], answer: 1, explanation: '100 degrees Celsius.' },
    { tts: 'Pour the warm water into the glass slowly.', prompt: 'Câu 2: Đổ nước ấm vào cốc như thế nào?', options: ['quickly', 'slowly', 'carelessly'], answer: 1, explanation: 'slowly.' },
    { tts: 'Stir the sugar until it disappears completely.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền động từ khuấy: "___ the sugar until it disappears."', answers: ['Stir'], explanation: 'Stir = khuấy.' },
    { tts: 'Rub the balloon on your hair to make static electricity.', prompt: 'Câu 4: Chà bóng bay lên tóc để tạo ra gì?', options: ['heat', 'static electricity', 'wind'], answer: 1, explanation: 'static electricity.' },
  ]),
  makeTtsUnit(77, 17, 'prepare-l4-listen-u17-arts', 'Listening B1 Unit 17: Nghe giới thiệu triển lãm & sách', 'Nghe 4 câu về điêu khắc, tiểu thuyết và nhà hát.', 'PREMIUM', [
    { tts: 'There is a bronze sculpture in the museum garden.', prompt: 'Câu 1: Tác phẩm điêu khắc làm bằng chất liệu gì?', options: ['stone', 'bronze', 'wood'], answer: 1, explanation: 'bronze sculpture.' },
    { tts: 'The audience clapped loudly at the end of the play.', prompt: 'Câu 2: Khán giả phản ứng thế nào cuối vở kịch?', options: ['left early', 'clapped loudly', 'fell asleep'], answer: 1, explanation: 'clapped loudly.' },
    { tts: 'I read an inspiring biography of Marie Curie.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền thể loại sách tiểu sử: "I read an inspiring ___ of Marie Curie."', answers: ['biography'], explanation: 'biography.' },
    { tts: 'We visited a historical castle in Scotland.', prompt: 'Câu 4: Lâu đài ở Scotland được miêu tả là gì?', options: ['modern', 'historical', 'tiny'], answer: 1, explanation: 'historical.' },
  ]),
  makeTtsUnit(78, 18, 'prepare-l4-listen-u18-careers', 'Listening B1 Unit 18: Nghe mô tả nghề nghiệp', 'Nghe 4 câu mô tả công việc của kiến trúc sư, thú y, nhà báo...', 'PREMIUM', [
    { tts: 'An architect designs modern houses and office buildings.', prompt: 'Câu 1: Nghề nào thiết kế nhà cửa?', options: ['builder', 'architect', 'lawyer'], answer: 1, explanation: 'architect.' },
    { tts: 'Take your sick puppy to the vet right away.', prompt: 'Câu 2: Đưa cún bị ốm tới gặp ai?', options: ['vet', 'babysitter', 'journalist'], answer: 0, explanation: 'vet = bác sĩ thú y.' },
    { tts: 'The journalist interviewed the city mayor yesterday.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền nghề nghiệp: "The ___ interviewed the city mayor."', answers: ['journalist'], explanation: 'journalist.' },
    { tts: 'Firefighters work bravely to put out dangerous fires.', prompt: 'Câu 4: Ai làm công việc dập tắt đám cháy?', options: ['lawyers', 'firefighters', 'scientists'], answer: 1, explanation: 'firefighters.' },
  ]),
  makeTtsUnit(79, 19, 'prepare-l4-listen-u19-reading', 'Listening B1 Unit 19: Nghe thông tin ấn phẩm & thông báo', 'Nghe 4 câu về sách điện tử, áp phích và tờ rơi.', 'PREMIUM', [
    { tts: 'Pick up a travel brochure at the tourist office.', prompt: 'Câu 1: Lấy tờ giới thiệu du lịch ở đâu?', options: ['bookshop', 'tourist office', 'library'], answer: 1, explanation: 'tourist office.' },
    { tts: 'We designed a colourful poster for the school book fair.', prompt: 'Câu 2: Họ thiết kế gì cho hội sách?', options: ['a poster', 'an e-book', 'a notice'], answer: 0, explanation: 'a colourful poster.' },
    { tts: 'I read e-books on my tablet when travelling.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền tên thiết bị: "I read e-books on my ___ when travelling."', answers: ['tablet'], explanation: 'tablet.' },
    { tts: 'Read the notice on the classroom door carefully.', prompt: 'Câu 4: Thông báo được dán ở đâu?', options: ['on the board', 'on the classroom door', 'in the brochure'], answer: 1, explanation: 'on the classroom door.' },
  ]),
  {
    slug: 'prepare-l4-listen-u20-eoy-teenage-years',
    title: 'Listening B1 Unit 20 (End-of-Year Audio): Sự kiện "Teenage Years"',
    summary: 'Nghe file audio chuẩn End-of-Year Test Level 4 về triển lãm Teenage Years.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 80,
    audioUrl: m4('08 Tests/Prepare_2ed_4_End_of_year_test_standard', 'PRE-FT-S_ex.10.mp3'),
    transcript: `Radio presenter: Just before we finish the show, I’d like to tell you about an incredible event called Teenage Years. The event opened to visitors on the ninth of March and I went to the special evening tour on the eleventh. It’s at the exhibition centre until the fifteenth of March. You’re invited to visit three different areas: Sports World, It’s My Life and That’s Entertainment. In each area you can try different activities like rock climbing in Sports World or become a DJ for 30 minutes in That’s Entertainment. In It’s My Life, you can taste unusual food from all over the world. You really must try the delicious kangaroo burger – you won’t be disappointed!`,
    items: [
      { id: 'l4-u20-1', audioUrl: m4('08 Tests/Prepare_2ed_4_End_of_year_test_standard', 'PRE-FT-S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Sự kiện mở cửa cho tới ngày nào của tháng Ba?', options: ['Ngày 9', 'Ngày 11', 'Ngày 15'], answer: 2, explanation: '"until the fifteenth of March."' },
      { id: 'l4-u20-2', audioUrl: m4('08 Tests/Prepare_2ed_4_End_of_year_test_standard', 'PRE-FT-S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Khu vực nào cho phép thử các món ăn độc đáo trên thế giới?', options: ['Sports World', 'It’s My Life', 'That’s Entertainment'], answer: 1, explanation: '"In It’s My Life, you can taste unusual food..."' },
      { id: 'l4-u20-3', audioUrl: m4('08 Tests/Prepare_2ed_4_End_of_year_test_standard', 'PRE-FT-S_ex.10.mp3'), type: 'FILL_BLANK', prompt: 'Câu 3: Món burger đặc biệt được khuyên nên thử làm từ thịt gì? "___ burger"', answers: ['kangaroo'], explanation: '"try the delicious kangaroo burger"' },
    ],
  },
];

export const prepareL4Speaking = [
  {
    slug: 'prepare-l4-speak-01-talking-about-yourself',
    title: 'Speaking B1 1: Nói về bản thân & sở thích',
    summary: 'Diễn đạt sở thích nâng cao với I’m really into..., I’m not keen on... và mở rộng câu trả lời (Prepare L4 Speaking 1).',
    level: 'B1',
    accessTier: 'FREE',
    order: 61,
    keyLanguage: [
      { group: 'Nói về đam mê & không thích', phrases: ['I’m really into dance / photography.', 'I’m not keen on computer games.', 'I love going to the cinema with my friends.'] },
      { group: 'Mở rộng thông tin', phrases: ['In my free time, I usually…', 'I prefer… because…'] },
    ],
    sampleTitle: 'Bài nói mẫu B1 (Talking about yourself)',
    sampleText: 'I love going to the cinema with my friends at the weekend. I’m really into science fiction films because the special effects are amazing. However, I’m not keen on horror movies.',
    practiceItems: [
      { id: 'l4-s1-1', promptVi: 'Nói bạn rất thích khiêu vũ hoặc nhiếp ảnh', targetEn: 'I am really into photography because it is creative', hint: 'Dùng "I am really into..."' },
      { id: 'l4-s1-2', promptVi: 'Nói bạn không mặn mà lắm với trò chơi điện tử', targetEn: 'I am not keen on playing computer games', hint: 'Dùng "I am not keen on..."' },
      { id: 'l4-s1-3', promptVi: 'Nói bạn thích đi xem phim cùng bạn bè cuối tuần', targetEn: 'I love going to the cinema with my friends at the weekend', hint: 'Dùng "love + V-ing"' },
    ],
  },
  {
    slug: 'prepare-l4-speak-02-making-suggestions',
    title: 'Speaking B1 2: Thảo luận kế hoạch & Đưa ra gợi ý',
    summary: 'Đề xuất địa điểm gặp gỡ bạn bè (Why don’t we...?, How about...?) và thống nhất kế hoạch (Prepare L4 Speaking 2).',
    level: 'B1',
    accessTier: 'FREE',
    order: 62,
    keyLanguage: [
      { group: 'Đưa ra gợi ý', phrases: ['Why don’t we meet at the café?', 'How about going to the park?', 'Let’s go to the shopping centre.'] },
      { group: 'Phản hồi gợi ý', phrases: ['That’s a great idea!', 'I’m not sure — the park might be too cold.'] },
    ],
    sampleTitle: 'Hội thoại bàn kế hoạch cuối tuần',
    sampleText: 'Where shall we meet on Saturday? Why don’t we meet at the new café near the park? That’s a great idea, because we can get some hot chocolate and then go for a walk.',
    practiceItems: [
      { id: 'l4-s2-1', promptVi: 'Gợi ý gặp nhau ở quán cà phê gần công viên', targetEn: 'Why do we not meet at the cafe near the park', hint: 'Dùng "Why don’t we..."' },
      { id: 'l4-s2-2', promptVi: 'Gợi ý đi trung tâm thương mại bằng "How about"', targetEn: 'How about going to the shopping centre this afternoon', hint: 'How about + V-ing' },
      { id: 'l4-s2-3', promptVi: 'Phản hồi đồng ý hào hứng', targetEn: 'That sounds like a great idea', hint: 'Dùng "That sounds like a great idea"' },
    ],
  },
  {
    slug: 'prepare-l4-speak-03-ordering-food',
    title: 'Speaking B1 3: Gọi món & Hỏi thông tin tại nhà hàng',
    summary: 'Giao tiếp tự nhiên tại nhà hàng, gọi món, hỏi thành phần và thanh toán (Prepare L4 Speaking 3).',
    level: 'B1',
    accessTier: 'FREE',
    order: 63,
    keyLanguage: [
      { group: 'Gọi món & Yêu cầu', phrases: ['Could I have the grilled chicken, please?', 'What would you recommend?', 'Could we have the bill, please?'] },
    ],
    sampleTitle: 'Hội thoại tại nhà hàng (Kelly & Nola)',
    sampleText: 'Excuse me, what would you recommend today? The grilled salmon is very fresh. Great, could I have the grilled salmon with a side salad, please? And a bottle of sparkling water.',
    practiceItems: [
      { id: 'l4-s3-1', promptVi: 'Hỏi nhân viên xem hôm nay có món gì ngon gợi ý', targetEn: 'Excuse me what would you recommend today', hint: 'Dùng "What would you recommend?"' },
      { id: 'l4-s3-2', promptVi: 'Gọi món cá hồi nướng kèm salad', targetEn: 'Could I have the grilled salmon with a side salad please', hint: 'Dùng "Could I have..."' },
      { id: 'l4-s3-3', promptVi: 'Xin hóa đơn để thanh toán', targetEn: 'Could we have the bill please', hint: 'Dùng "Could we have the bill, please?"' },
    ],
  },
  {
    slug: 'prepare-l4-speak-04-describing-picture',
    title: 'Speaking B1 4: Miêu tả tranh & Phỏng đoán tình huống',
    summary: 'Miêu tả hành động trong phòng thí nghiệm/lớp học và phỏng đoán bằng must/might/looks like (Prepare L4 Speaking 4).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 64,
    keyLanguage: [
      { group: 'Miêu tả & Phỏng đoán', phrases: ['The picture shows two teenagers who are doing a science experiment.', 'They might be in a school chemistry lab.', 'They look very concentrated.'] },
    ],
    sampleTitle: 'Bài miêu tả tranh của Carl (Science lab)',
    sampleText: 'The picture shows two teenagers who are doing a science experiment. They are wearing white coats and safety glasses, so they must be in a school chemistry lab. I think they might be testing a new liquid.',
    practiceItems: [
      { id: 'l4-s4-1', promptVi: 'Giới thiệu hai bạn trẻ đang làm thí nghiệm khoa học', targetEn: 'The picture shows two teenagers doing a science experiment', hint: 'Dùng "The picture shows..."' },
      { id: 'l4-s4-2', promptVi: 'Suy đoán chắc hẳn họ đang ở phòng hóa học', targetEn: 'They must be in a school chemistry lab', hint: 'Dùng "must be..."' },
      { id: 'l4-s4-3', promptVi: 'Phỏng đoán có lẽ họ đang kiểm tra dung dịch mới', targetEn: 'I think they might be testing a new liquid', hint: 'Dùng "might be + V-ing"' },
    ],
  },
  {
    slug: 'prepare-l4-speak-05-telling-story-reactions',
    title: 'Speaking B1 5: Kể chuyện & Bày tỏ sự ngạc nhiên khi nghe',
    summary: 'Kể lại sự việc bất ngờ và phản hồi người kể bằng Really?, No way!, You’re kidding! (Prepare L4 Speaking 5).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 65,
    keyLanguage: [
      { group: 'Phản hồi ngạc nhiên', phrases: ['Really? What happened next?', 'No way! You’re kidding!', 'How annoying / amazing!'] },
    ],
    sampleTitle: 'Hội thoại kể chuyện (Elliot & Daisy)',
    sampleText: 'Guess what happened to me yesterday? While I was walking home, a famous film actor asked me for directions to the station! No way! Really? What did you say?',
    practiceItems: [
      { id: 'l4-s5-1', promptVi: 'Bày tỏ sự ngạc nhiên và hỏi chuyện gì xảy ra tiếp theo', targetEn: 'Really what happened next', hint: 'Dùng "Really? What happened next?"' },
      { id: 'l4-s5-2', promptVi: 'Kể việc một diễn viên nổi tiếng hỏi đường bạn', targetEn: 'While I was walking home a famous actor asked me for directions', hint: 'While + Past continuous, Past simple' },
      { id: 'l4-s5-3', promptVi: 'Thốt lên không thể tin được', targetEn: 'No way you are kidding', hint: 'Dùng "No way! You are kidding!"' },
    ],
  },
];
