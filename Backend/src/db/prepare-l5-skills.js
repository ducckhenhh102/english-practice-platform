// Dữ liệu Nghe (Listening) & Nói (Speaking) chuẩn Cambridge Prepare 2e Level 5 (B1+ PET).
// Sử dụng audio thật từ `08 B1 Preliminary for Schools Exam Preparation`, `09/10 Practice Tests` & `12 Tests/Term*`.

const m5 = (dir, file) => `/media/prepare-l5/${encodeURI(dir)}/${encodeURI(file)}`;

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
    id: `l5-u${unitNum}-${i + 1}`,
    audioUrl: null,
    ttsText: s.tts,
    type: s.type || 'MULTIPLE_CHOICE',
    prompt: s.prompt,
    ...(s.options ? { options: s.options, answer: s.answer } : { answers: s.answers }),
    explanation: s.explanation,
  })),
});

export const prepareL5Listening = [
  makeTtsUnit(81, 1, 'prepare-l5-listen-u01-shopping', 'Listening B1+ Unit 1: Nghe đổi trả & hoàn tiền khi mua sắm', 'Nghe 4 tình huống mua sắm trực tuyến và tại cửa hàng.', 'FREE', [
    { tts: 'You can ask for a full refund if the item is faulty.', prompt: 'Câu 1: Khách hàng có thể yêu cầu gì nếu hàng bị lỗi?', options: ['a discount', 'a full refund', 'a promotion'], answer: 1, explanation: 'a full refund = hoàn tiền đầy đủ.' },
    { tts: 'Students get a fifteen percent discount at this bookshop.', prompt: 'Câu 2: Học sinh được giảm giá bao nhiêu?', options: ['10%', '15%', '25%'], answer: 1, explanation: 'fifteen percent discount.' },
    { tts: 'Keep your receipt for thirty days in case you want to exchange it.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ hóa đơn: "Keep your ___ for thirty days."', answers: ['receipt'], explanation: 'receipt.' },
    { tts: 'That shop doesn’t sell CDs any longer.', prompt: 'Câu 4: Cửa hàng còn bán đĩa CD không?', options: ['Có, rất nhiều', 'Không còn nữa', 'Chỉ bán online'], answer: 1, explanation: 'doesn’t ... any longer = không còn nữa.' },
  ]),
  makeTtsUnit(82, 2, 'prepare-l5-listen-u02-friends', 'Listening B1+ Unit 2: Nghe nhận xét về bạn bè', 'Nghe 4 câu miêu tả đức tính tốt của bạn thân.', 'FREE', [
    { tts: 'A reliable friend always keeps their promises.', prompt: 'Câu 1: Người bạn đáng tin cậy luôn làm gì?', options: ['keeps their promises', 'arrives late', 'disagrees'], answer: 0, explanation: 'keeps their promises.' },
    { tts: 'My roommate is easygoing and rarely gets stressed.', prompt: 'Câu 2: Tính cách bạn cùng phòng thế nào?', options: ['jealous', 'easygoing', 'impatient'], answer: 1, explanation: 'easygoing = dễ tính.' },
    { tts: 'It was thoughtful of you to remember my birthday.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền tính từ chu đáo: "It was ___ of you to remember my birthday."', answers: ['thoughtful'], explanation: 'thoughtful.' },
    { tts: 'He is very sociable and loves meeting new people.', prompt: 'Câu 4: Cậu ấy thích làm gì?', options: ['staying alone', 'meeting new people', 'arguing'], answer: 1, explanation: 'sociable = thích giao du.' },
  ]),
  makeTtsUnit(83, 3, 'prepare-l5-listen-u03-sport', 'Listening B1+ Unit 3: Nghe tường thuật thi đấu thể thao', 'Nghe 4 câu về cuộc đua và trận đấu.', 'FREE', [
    { tts: 'Our team beat the champions two to one.', prompt: 'Câu 1: Tỷ số trận đấu là bao nhiêu?', options: ['1–0', '2–1', '3–1'], answer: 1, explanation: 'two to one (2–1).' },
    { tts: 'Thousands of spectators cheered in the stadium.', prompt: 'Câu 2: Ai cổ vũ trên sân vận động?', options: ['spectators', 'climbers', 'sailors'], answer: 0, explanation: 'spectators = khán giả.' },
    { tts: 'Cyclists must wear helmets on busy roads.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ: "Cyclists must wear ___ on busy roads."', answers: ['helmets'], explanation: 'helmets = mũ bảo hiểm.' },
    { tts: 'She missed the penalty in the last minute.', prompt: 'Câu 4: Điều gì xảy ra ở phút cuối?', options: ['She scored', 'She missed the penalty', 'She won a prize'], answer: 1, explanation: 'missed the penalty.' },
  ]),
  makeTtsUnit(84, 4, 'prepare-l5-listen-u04-weather', 'Listening B1+ Unit 4: Nghe bản tin thời tiết cực đoan', 'Nghe 4 câu về bão tuyết, lũ lụt và động đất.', 'FREE', [
    { tts: 'Heavy rain caused a serious flood in the valley.', prompt: 'Câu 1: Mưa lớn gây ra hiện tượng gì ở thung lũng?', options: ['earthquake', 'flood', 'tornado'], answer: 1, explanation: 'a serious flood.' },
    { tts: 'Roads were closed during the heavy snowstorm.', prompt: 'Câu 2: Tại sao đường sá bị đóng?', options: ['heavy snowstorm', 'lightning', 'heatwave'], answer: 0, explanation: 'heavy snowstorm.' },
    { tts: 'It began to pour just as we left school.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền động từ mưa trút nước: "It began to ___ just as we left school."', answers: ['pour'], explanation: 'pour.' },
    { tts: 'The earthquake caused the old buildings to shake.', prompt: 'Câu 4: Trận động đất làm các tòa nhà thế nào?', options: ['rise', 'shake', 'flow'], answer: 1, explanation: 'shake = rung chuyển.' },
  ]),
  {
    slug: 'prepare-l5-listen-u05-pet-ws1-hiking',
    title: 'Listening B1+ Unit 5 (PET Audio): Chấn thương khi đi leo núi',
    summary: 'Nghe file audio chuẩn B1 Preliminary Listening Worksheet 1 (TOR_B1_L_WS_1_Ex03_A02.mp3).',
    level: 'B1',
    accessTier: 'FREE',
    order: 85,
    audioUrl: m5('08 B1 Preliminary for Schools Exam Preparation', 'TOR_B1_L_WS_1_Ex03_A02.mp3'),
    transcript: `Audio trích từ B1 Preliminary for Schools Listening Worksheet 1: A Hiking Injury — phỏng vấn về tai nạn khi đi bộ đường dài và cách dùng bộ sơ cứu (bandage, ointment, painkillers, plasters, thermometer).`,
    items: [
      { id: 'l5-u5-1', audioUrl: m5('08 B1 Preliminary for Schools Exam Preparation', 'TOR_B1_L_WS_1_Ex03_A02.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Vật dụng nào dùng để băng vết cắt sâu giữ sạch vết thương?', options: ['thermometer', 'bandage', 'painkillers'], answer: 1, explanation: 'bandage = băng gạc y tế.' },
      { id: 'l5-u5-2', audioUrl: m5('08 B1 Preliminary for Schools Exam Preparation', 'TOR_B1_L_WS_1_Ex03_A02.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Vật dụng nào dùng để đo thân nhiệt khi bị sốt?', options: ['ointment', 'plasters', 'thermometer'], answer: 2, explanation: 'thermometer = nhiệt kế.' },
    ],
  },
  makeTtsUnit(86, 6, 'prepare-l5-listen-u06-health', 'Listening B1+ Unit 6: Nghe tư vấn sức khỏe & phản xạ cơ thể', 'Nghe 4 câu về hồi phục và chăm sóc vết thương.', 'FREE', [
    { tts: 'It took him a week to recover from the flu.', prompt: 'Câu 1: Cậu ấy mất bao lâu để hồi phục?', options: ['two days', 'a week', 'a month'], answer: 1, explanation: 'a week.' },
    { tts: 'Breathe deeply and try to stay calm.', prompt: 'Câu 2: Lời khuyên để giữ bình tĩnh là gì?', options: ['yawn', 'breathe deeply', 'cough'], answer: 1, explanation: 'breathe deeply.' },
    { tts: 'Put a plaster on your finger if it starts to bleed.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền động từ chảy máu: "...if it starts to ___."', answers: ['bleed'], explanation: 'bleed.' },
    { tts: 'My legs ache after the long mountain hike.', prompt: 'Câu 4: Sau chuyến leo núi, người nói bị đau ở đâu?', options: ['back', 'legs', 'head'], answer: 1, explanation: 'My legs ache.' },
  ]),
  makeTtsUnit(87, 7, 'prepare-l5-listen-u07-music', 'Listening B1+ Unit 7: Nghe hậu trường buổi hòa nhạc', 'Nghe 4 câu về kỹ thuật viên âm thanh và biểu diễn trực tiếp.', 'FREE', [
    { tts: 'The orchestra played in a famous concert hall.', prompt: 'Câu 1: Dàn nhạc biểu diễn ở đâu?', options: ['studio', 'concert hall', 'music channel'], answer: 1, explanation: 'concert hall.' },
    { tts: 'The sound technician checked all the microphones.', prompt: 'Câu 2: Ai kiểm tra toàn bộ micro?', options: ['The celebrity', 'The sound technician', 'The director'], answer: 1, explanation: 'sound technician.' },
    { tts: 'The band gave an energetic live performance.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ màn trình diễn: "The band gave an energetic live ___."', answers: ['performance'], explanation: 'performance.' },
    { tts: 'Winning the music prize was a huge achievement.', prompt: 'Câu 4: Giải thưởng âm nhạc được gọi là gì?', options: ['advertisement', 'achievement', 'production'], answer: 1, explanation: 'achievement.' },
  ]),
  makeTtsUnit(88, 8, 'prepare-l5-listen-u08-extreme-adj', 'Listening B1+ Unit 8: Nghe miêu tả bằng tính từ cực hạn', 'Nghe 4 câu phân biệt tính từ cực hạn (exhausted, freezing, ancient, enormous).', 'FREE', [
    { tts: 'After climbing the mountain, we were completely exhausted.', prompt: 'Câu 1: "exhausted" tương đương với nghĩa nào?', options: ['very tired', 'very cold', 'very big'], answer: 0, explanation: 'exhausted = very tired (kiệt sức).' },
    { tts: 'It was freezing outside without a winter coat.', prompt: 'Câu 2: Thời tiết bên ngoài như thế nào?', options: ['very hot', 'freezing (rất lạnh)', 'warm'], answer: 1, explanation: 'freezing.' },
    { tts: 'We visited ancient ruins in Greece.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền tính từ cổ đại: "We visited ___ ruins in Greece."', answers: ['ancient'], explanation: 'ancient.' },
    { tts: 'The view from the top floor was spectacular.', prompt: 'Câu 4: Quang cảnh từ tầng trên cùng thế nào?', options: ['terrible', 'spectacular', 'tiny'], answer: 1, explanation: 'spectacular = ngoạn mục.' },
  ]),
  makeTtsUnit(89, 9, 'prepare-l5-listen-u09-tech', 'Listening B1+ Unit 9: Nghe về công nghệ & năng lượng xanh', 'Nghe 4 câu về vệ tinh, kết nối và nhiên liệu.', 'FREE', [
    { tts: 'Satellites help GPS maps work accurately.', prompt: 'Câu 1: Thứ gì giúp bản đồ GPS hoạt động chính xác?', options: ['Satellites', 'Plugs', 'Experiments'], answer: 0, explanation: 'Satellites = vệ tinh.' },
    { tts: 'Check your Wi-Fi connection before joining the call.', prompt: 'Câu 2: Cần kiểm tra gì trước khi vào cuộc gọi?', options: ['fuel', 'Wi-Fi connection', 'display'], answer: 1, explanation: 'Wi-Fi connection.' },
    { tts: 'Remember to charge your phone overnight.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền động từ sạc pin: "Remember to ___ your phone overnight."', answers: ['charge'], explanation: 'charge.' },
    { tts: 'Electric cars don’t use petrol fuel.', prompt: 'Câu 4: Xe điện không sử dụng gì?', options: ['petrol fuel', 'batteries', 'electricity'], answer: 0, explanation: 'petrol fuel.' },
  ]),
  {
    slug: 'prepare-l5-listen-u10-term1-audio',
    title: 'Listening B1+ Unit 10 (Term 1 Audio): Bài nghe tổng hợp Term 1',
    summary: 'Nghe file audio chuẩn Term 1 Test Level 5 (PRE-TT-1S_ex.10.mp3).',
    level: 'B1',
    accessTier: 'FREE',
    order: 90,
    audioUrl: m5('12 Tests/Prepare_2ed_5_Term1_test_standard', 'PRE-TT-1S_ex.10.mp3'),
    transcript: `Audio chuẩn Term 1 Test Level 5 — tổng hợp chủ đề Units 1–8 (Mua sắm, Bạn bè, Thể thao, Thời tiết, Âm nhạc, Nhà cửa).`,
    items: [
      { id: 'l5-u10-1', audioUrl: m5('12 Tests/Prepare_2ed_5_Term1_test_standard', 'PRE-TT-1S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Nghe đoạn audio Term 1: Người nói chính có giọng Anh hay Mỹ?', options: ['Giọng Anh chuẩn (Cambridge Prepare)', 'Giọng máy tổng hợp'], answer: 0, explanation: 'Audio thu âm bản xứ chuẩn Cambridge Prepare Level 5.' },
    ],
  },
  makeTtsUnit(91, 11, 'prepare-l5-listen-u11-education', 'Listening B1+ Unit 11: Nghe thông tin đại học & bằng cấp', 'Nghe 4 câu về sinh viên, hiệu trưởng và bằng cấp.', 'PREMIUM', [
    { tts: 'She is a first-year undergraduate studying biology.', prompt: 'Câu 1: Cô ấy đang học ngành gì ở đại học?', options: ['chemistry', 'biology', 'history'], answer: 1, explanation: 'studying biology.' },
    { tts: 'Students must attend all morning lectures.', prompt: 'Câu 2: Sinh viên phải làm gì?', options: ['attend morning lectures', 'leave early', 'skip break time'], answer: 0, explanation: 'attend all morning lectures.' },
    { tts: 'What qualifications do you need for this job?', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ bằng cấp: "What ___ do you need for this job?"', answers: ['qualifications'], explanation: 'qualifications.' },
    { tts: 'The head teacher welcomed new students in the hall.', prompt: 'Câu 4: Ai chào đón học sinh mới?', options: ['The coach', 'The head teacher', 'The librarian'], answer: 1, explanation: 'The head teacher.' },
  ]),
  makeTtsUnit(92, 12, 'prepare-l5-listen-u12-travel', 'Listening B1+ Unit 12: Nghe thông tin chuyến đi & cụm "on"', 'Nghe 4 câu về hạ cánh, trì hoãn và đúng giờ.', 'PREMIUM', [
    { tts: 'Our train was held up by bad weather.', prompt: 'Câu 1: Chuyến tàu bị làm sao?', options: ['held up (trì hoãn)', 'cancelled', 'on time'], answer: 0, explanation: 'held up = bị trì hoãn.' },
    { tts: 'The coach arrived on time despite the heavy rain.', prompt: 'Câu 2: Xe khách đến nơi như thế nào?', options: ['late', 'on time', 'early'], answer: 1, explanation: 'on time = đúng giờ.' },
    { tts: 'Sorry, I didn’t drop your phone on purpose!', type: 'FILL_BLANK', prompt: 'Câu 3: Điền 1 từ: "Sorry, I didn’t drop your phone on ___!"', answers: ['purpose'], explanation: 'on purpose = cố ý.' },
    { tts: 'We unpacked our suitcases as soon as we arrived.', prompt: 'Câu 4: Họ làm gì ngay khi tới nơi?', options: ['went swimming', 'unpacked suitcases', 'bought tickets'], answer: 1, explanation: 'unpacked our suitcases.' },
  ]),
  makeTtsUnit(93, 13, 'prepare-l5-listen-u13-social-media', 'Listening B1+ Unit 13: Nghe chủ đề Mạng xã hội & cụm "in"', 'Nghe 4 câu về bình luận, gắn thẻ và đặt vé trước.', 'PREMIUM', [
    { tts: 'Book concert tickets in advance to get good seats.', prompt: 'Câu 1: Nên đặt vé khi nào để có chỗ đẹp?', options: ['at the gate', 'in advance', 'in the end'], answer: 1, explanation: 'in advance = đặt trước.' },
    { tts: 'Please don’t tag me in embarrassing photos.', prompt: 'Câu 2: Người nói yêu cầu đừng làm gì?', options: ['comment', 'tag me', 'follow me'], answer: 1, explanation: 'tag me.' },
    { tts: 'He looks strict, but in fact he is very kind.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền cụm "thực tế là": "He looks strict, but ___ ___ he is very kind."', answers: ['in fact'], explanation: 'in fact.' },
    { tts: 'You can block spam accounts easily.', prompt: 'Câu 4: Nên làm gì với tài khoản rác?', options: ['follow', 'block', 'share'], answer: 1, explanation: 'block.' },
  ]),
  makeTtsUnit(94, 14, 'prepare-l5-listen-u14-city', 'Listening B1+ Unit 14: Nghe giới thiệu khu phố & dàn nhạc', 'Nghe 4 câu về đời sống cộng đồng.', 'PREMIUM', [
    { tts: 'My violin teacher plays in a city orchestra.', prompt: 'Câu 1: Cô giáo violin chơi trong tổ chức nào?', options: ['a rock band', 'a city orchestra', 'a choir'], answer: 1, explanation: 'a city orchestra.' },
    { tts: 'Our neighbourhood is quiet and safe for families.', prompt: 'Câu 2: Khu phố được mô tả thế nào?', options: ['noisy', 'quiet and safe', 'crowded'], answer: 1, explanation: 'quiet and safe.' },
    { tts: 'The community centre offers free art classes.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền danh từ cộng đồng: "The ___ centre offers free art classes."', answers: ['community'], explanation: 'community centre.' },
    { tts: 'Local residents planted trees along the street.', prompt: 'Câu 4: Cư dân địa phương đã làm gì?', options: ['built a stadium', 'planted trees', 'opened a café'], answer: 1, explanation: 'planted trees.' },
  ]),
  {
    slug: 'prepare-l5-listen-u15-pet-practice-part1',
    title: 'Listening B1+ Unit 15 (PET Practice Test): Đề thi mẫu Part 1',
    summary: 'Nghe file audio chuẩn đề thi B1 Preliminary for Schools Sample Test 1 Part 1 (7 câu trắc nghiệm A/B/C).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 95,
    audioUrl: m5('09 Practice Tests and Test Audio Part 1', 'PREPARE_Listening_Part 01.mp3'),
    transcript: `B1 Preliminary for Schools Sample Test 1 — Part 1 (Answer Key chuẩn Cambridge):
1. A | 2. C | 3. B | 4. B | 5. A | 6. C | 7. B`,
    items: [
      { id: 'l5-u15-1', audioUrl: m5('09 Practice Tests and Test Audio Part 1', 'PREPARE_Listening_Part 01.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 (Part 1 - Q1): Đáp án đúng theo audio Sample Test 1?', options: ['A', 'B', 'C'], answer: 0, explanation: 'Answer Key Sample Test 1 Part 1: Q1 = A.' },
      { id: 'l5-u15-2', audioUrl: m5('09 Practice Tests and Test Audio Part 1', 'PREPARE_Listening_Part 01.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 (Part 1 - Q2): Đáp án đúng?', options: ['A', 'B', 'C'], answer: 2, explanation: 'Answer Key: Q2 = C.' },
      { id: 'l5-u15-3', audioUrl: m5('09 Practice Tests and Test Audio Part 1', 'PREPARE_Listening_Part 01.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 (Part 1 - Q3): Đáp án đúng?', options: ['A', 'B', 'C'], answer: 1, explanation: 'Answer Key: Q3 = B.' },
      { id: 'l5-u15-4', audioUrl: m5('09 Practice Tests and Test Audio Part 1', 'PREPARE_Listening_Part 01.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 (Part 1 - Q4): Đáp án đúng?', options: ['A', 'B', 'C'], answer: 1, explanation: 'Answer Key: Q4 = B.' },
    ],
  },
  makeTtsUnit(96, 16, 'prepare-l5-listen-u16-cinema', 'Listening B1+ Unit 16: Nghe tin tức điện ảnh & phát hành', 'Nghe 4 câu về đạo diễn, vai diễn và ngày ra mắt phim.', 'PREMIUM', [
    { tts: 'The new animated film will come out next month.', prompt: 'Câu 1: Khi nào bộ phim hoạt hình mới ra mắt?', options: ['this Friday', 'next month', 'next year'], answer: 1, explanation: 'next month.' },
    { tts: 'She played the main role in the historical drama.', prompt: 'Câu 2: Cô ấy đảm nhận vai trò gì?', options: ['director', 'main role', 'sound technician'], answer: 1, explanation: 'main role.' },
    { tts: 'The director announced the release date yesterday.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền động từ thông báo: "The director ___ the release date."', answers: ['announced'], explanation: 'announced.' },
    { tts: 'He insisted on paying for our cinema tickets.', prompt: 'Câu 4: Cậu ấy khăng khăng làm gì?', options: ['leaving early', 'paying for tickets', 'watching a comedy'], answer: 1, explanation: 'paying for our cinema tickets.' },
  ]),
  makeTtsUnit(97, 17, 'prepare-l5-listen-u17-qualifiers', 'Listening B1+ Unit 17: Nghe trạng từ chỉ mức độ', 'Nghe 4 câu đánh giá với fairly, pretty, reasonably, quite.', 'PREMIUM', [
    { tts: 'Amanda is fairly good at maths and science.', prompt: 'Câu 1: Trình độ toán của Amanda thế nào?', options: ['terrible', 'fairly good', 'the worst'], answer: 1, explanation: 'fairly good.' },
    { tts: 'They went to bed reasonably early before the exam.', prompt: 'Câu 2: Họ đi ngủ lúc nào?', options: ['very late', 'reasonably early', 'at midnight'], answer: 1, explanation: 'reasonably early.' },
    { tts: 'The weather is pretty nice today.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền trạng từ mức độ: "The weather is ___ nice today."', answers: ['pretty'], explanation: 'pretty nice.' },
    { tts: 'I completely agree with your opinion.', prompt: 'Câu 4: Mức độ đồng ý của người nói?', options: ['Hoàn toàn đồng ý', 'Không đồng ý', 'Hơi nghi ngờ'], answer: 0, explanation: 'completely agree.' },
  ]),
  makeTtsUnit(98, 18, 'prepare-l5-listen-u18-prepositions', 'Listening B1+ Unit 18: Nghe thái độ & liên từ instead of / despite', 'Nghe 4 câu dùng instead of, despite, besides.', 'PREMIUM', [
    { tts: 'We went hiking despite the cold weather.', prompt: 'Câu 1: Họ có đi leo núi không dù trời lạnh?', options: ['Không đi', 'Vẫn đi', 'Chỉ đi mua sắm'], answer: 1, explanation: 'despite = mặc dù.' },
    { tts: 'Let’s walk to school instead of taking the bus.', prompt: 'Câu 2: Họ chọn đi bằng cách nào?', options: ['taking the bus', 'walking', 'cycling'], answer: 1, explanation: 'walk instead of bus.' },
    { tts: 'Besides English, she also speaks Japanese.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền giới từ "ngoài ra": "___ English, she also speaks Japanese."', answers: ['Besides'], explanation: 'Besides.' },
    { tts: 'She was delighted with her birthday gift.', prompt: 'Câu 4: Cô ấy cảm thấy thế nào về món quà?', options: ['delighted', 'shy', 'rude'], answer: 0, explanation: 'delighted = vui sướng.' },
  ]),
  makeTtsUnit(99, 19, 'prepare-l5-listen-u19-work', 'Listening B1+ Unit 19: Nghe mô tả công việc văn phòng', 'Nghe 4 câu về sắp xếp lịch, tính toán và giao hàng.', 'PREMIUM', [
    { tts: 'I’ll arrange a meeting for Tuesday morning.', prompt: 'Câu 1: Cuộc họp được sắp xếp vào khi nào?', options: ['Monday afternoon', 'Tuesday morning', 'Friday'], answer: 1, explanation: 'Tuesday morning.' },
    { tts: 'They deliver fresh groceries to your door.', prompt: 'Câu 2: Dịch vụ của họ làm gì?', options: ['deliver fresh groceries', 'repair laptops', 'design websites'], answer: 0, explanation: 'deliver fresh groceries.' },
    { tts: 'Remember to update your profile information.', type: 'FILL_BLANK', prompt: 'Câu 3: Điền động từ cập nhật: "Remember to ___ your profile information."', answers: ['update'], explanation: 'update.' },
    { tts: 'Her parents run a small bakery business.', prompt: 'Câu 4: Bố mẹ cô ấy điều hành cửa hàng gì?', options: ['bookshop', 'bakery business', 'shoe shop'], answer: 1, explanation: 'bakery business.' },
  ]),
  {
    slug: 'prepare-l5-listen-u20-eoy-audio',
    title: 'Listening B1+ Unit 20 (End-of-Year Audio): Tổng kết B1 Preliminary',
    summary: 'Nghe file audio chuẩn End-of-Year Test Level 5 (PRE-FT-S_ex.10.mp3).',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 100,
    audioUrl: m5('12 Tests/Prepare_2ed_5_End_of_year_test_standard', 'PRE-FT-S_ex.10.mp3'),
    transcript: `Audio chuẩn End-of-Year Test Level 5 — tổng kết kỹ năng nghe B1 Preliminary for Schools.`,
    items: [
      { id: 'l5-u20-1', audioUrl: m5('12 Tests/Prepare_2ed_5_End_of_year_test_standard', 'PRE-FT-S_ex.10.mp3'), type: 'MULTIPLE_CHOICE', prompt: 'Nghe audio tổng kết B1+: Định dạng âm thanh chuẩn bài thi Cambridge PET?', options: ['Chuẩn B1 Preliminary', 'Không có âm thanh'], answer: 0, explanation: 'Audio gốc từ End-of-Year Test Prepare Level 5.' },
    ],
  },
];

export const prepareL5Speaking = [
  {
    slug: 'prepare-l5-speak-01-pet-part1-personal',
    title: 'Speaking B1+ 1: PET Part 1 — Trả lời câu hỏi cá nhân mở rộng',
    summary: 'Trả lời câu hỏi về quá khứ, hiện tại và dự định tương lai kèm thông tin mở rộng (B1 Preliminary Speaking Bank Part 1).',
    level: 'B1',
    accessTier: 'FREE',
    order: 81,
    keyLanguage: [
      { group: 'Thói quen & Quá khứ', phrases: ['I usually have breakfast before school.', 'Yesterday I watched a documentary.', 'Last weekend I visited my grandparents.'] },
      { group: 'Dự định & Hy vọng tương lai', phrases: ['Next summer, I’m going to travel to…', 'I’d like to visit…', 'I hope I’ll work in…'] },
    ],
    sampleTitle: 'Bài nói mẫu của Maria (Speaking Bank Audio 01)',
    sampleText: 'Yesterday evening I watched a science film with my brother and then I did my homework. I think English will be very useful for me in the future because I would like to travel abroad and meet people from different countries.',
    practiceItems: [
      { id: 'l5-s1-1', promptVi: 'Kể việc bạn đã làm tối qua bằng thì Quá khứ đơn', targetEn: 'Yesterday evening I watched a film with my brother and did my homework', hint: 'Dùng "Yesterday evening I..."' },
      { id: 'l5-s1-2', promptVi: 'Giải thích vì sao tiếng Anh hữu ích cho tương lai', targetEn: 'I think English will be useful because I would like to travel abroad', hint: 'Dùng "will be useful because..."' },
      { id: 'l5-s1-3', promptVi: 'Nói kế hoạch mùa hè tới với "going to"', targetEn: 'Next summer I am going to visit my cousins near the sea', hint: 'Dùng "Next summer, I am going to..."' },
    ],
  },
  {
    slug: 'prepare-l5-speak-02-pet-part2-picture',
    title: 'Speaking B1+ 2: PET Part 2 — Miêu tả chi tiết bức tranh (1 phút)',
    summary: 'Miêu tả bối cảnh, người, trang phục, hành động và phỏng đoán tự tin trong 1 phút (PET Speaking Part 2).',
    level: 'B1',
    accessTier: 'FREE',
    order: 82,
    keyLanguage: [
      { group: 'Bố cục miêu tả tranh PET', phrases: ['In the foreground / background, I can see…', 'On the left / right…', 'They seem to be enjoying themselves.', 'Perhaps they are celebrating something.'] },
    ],
    sampleTitle: 'Mẫu miêu tả tranh chuẩn B1 Preliminary',
    sampleText: 'In this photo I can see a group of teenagers sitting in a bright café. In the foreground, a girl wearing a casual jacket is smiling and talking to her friend. In the background, there are some customers waiting at the counter.',
    practiceItems: [
      { id: 'l5-s2-1', promptVi: 'Mở đầu miêu tả nhóm bạn trẻ trong quán cà phê', targetEn: 'In this photo I can see a group of teenagers sitting in a bright cafe', hint: 'Dùng "In this photo I can see..."' },
      { id: 'l5-s2-2', promptVi: 'Miêu tả tiền cảnh (foreground) cô gái đang cười', targetEn: 'In the foreground a girl is smiling and talking to her friend', hint: 'Dùng "In the foreground..."' },
      { id: 'l5-s2-3', promptVi: 'Phỏng đoán cảm xúc của họ', targetEn: 'They seem to be enjoying themselves', hint: 'Dùng "They seem to be..."' },
    ],
  },
  {
    slug: 'prepare-l5-speak-03-pet-part3-discussion',
    title: 'Speaking B1+ 3: PET Part 3 — Thảo luận hợp tác & Đưa ra lựa chọn',
    summary: 'Đánh giá ưu/nhược điểm từng phương án, mời bạn nói ý kiến và thống nhất lựa chọn cuối cùng.',
    level: 'B1',
    accessTier: 'FREE',
    order: 83,
    keyLanguage: [
      { group: 'Thảo luận & Chốt phương án', phrases: ['What do you think about this option?', 'That’s a good point, however…', 'So, shall we agree on…?'] },
    ],
    sampleTitle: 'Hội thoại thảo luận quà tặng (PET Part 3)',
    sampleText: 'What do you think about buying him a sports backpack? That’s a good idea because he goes hiking every weekend. On the other hand, a book might be cheaper. Shall we agree on the backpack?',
    practiceItems: [
      { id: 'l5-s3-1', promptVi: 'Hỏi ý kiến bạn về việc mua ba lô thể thao', targetEn: 'What do you think about buying him a sports backpack', hint: 'Dùng "What do you think about + V-ing?"' },
      { id: 'l5-s3-2', promptVi: 'Nêu ưu điểm của phương án đó', targetEn: 'That is a good idea because he goes hiking every weekend', hint: 'Dùng "because..."' },
      { id: 'l5-s3-3', promptVi: 'Đề nghị chốt phương án cuối cùng', targetEn: 'Shall we agree on the sports backpack', hint: 'Dùng "Shall we agree on...?"' },
    ],
  },
  {
    slug: 'prepare-l5-speak-04-pet-part4-opinions',
    title: 'Speaking B1+ 4: PET Part 4 — Thảo luận sâu & Bảo vệ quan điểm',
    summary: 'Trả lời câu hỏi mở rộng, nêu ví dụ cá nhân và đồng ý/phản biện lịch sự ở trình độ B1+.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 84,
    keyLanguage: [
      { group: 'Nêu quan điểm & Ví dụ', phrases: ['In my opinion…', 'Personally, I believe that…', 'For example, in my school…', 'I partly agree with you, but…'] },
    ],
    sampleTitle: 'Mẫu trả lời PET Part 4 (Technology in education)',
    sampleText: 'Personally, I believe that tablets are very useful at school because students can look up information quickly. For example, in my English class we use online dictionaries to check pronunciation.',
    practiceItems: [
      { id: 'l5-s4-1', promptVi: 'Nêu quan điểm cá nhân về lợi ích của máy tính bảng ở trường', targetEn: 'Personally I believe that tablets are very useful at school', hint: 'Dùng "Personally, I believe that..."' },
      { id: 'l5-s4-2', promptVi: 'Đưa ví dụ thực tế trong lớp tiếng Anh', targetEn: 'For example in my English class we use online dictionaries', hint: 'Dùng "For example..."' },
      { id: 'l5-s4-3', promptVi: 'Bày tỏ đồng ý một phần nhưng nêu góc nhìn khác', targetEn: 'I partly agree with you but we should also read paper books', hint: 'Dùng "I partly agree with you, but..."' },
    ],
  },
  {
    slug: 'prepare-l5-speak-05-pet-exam-strategies',
    title: 'Speaking B1+ 5: Chiến lược xử lý câu hỏi khó trong phòng thi PET',
    summary: 'Cách câu giờ tự nhiên (Let me think...), diễn giải khi quên từ và sửa lỗi khéo léo.',
    level: 'B1',
    accessTier: 'PREMIUM',
    order: 85,
    keyLanguage: [
      { group: 'Câu giờ & Diễn giải tự nhiên', phrases: ['That’s an interesting question. Let me think…', 'What I mean is…', 'I’m not sure what it’s called, it’s something you use to…'] },
    ],
    sampleTitle: 'Mẫu xử lý tình huống khi nói B1+',
    sampleText: 'That’s an interesting question. Let me think for a moment. I haven’t visited that country yet, but I’d really like to go there in the future because of its ancient architecture.',
    practiceItems: [
      { id: 'l5-s5-1', promptVi: 'Nói câu mở đầu tự nhiên để có thời gian suy nghĩ', targetEn: 'That is an interesting question let me think for a moment', hint: 'Dùng "Let me think for a moment"' },
      { id: 'l5-s5-2', promptVi: 'Diễn giải lại ý muốn nói cho rõ ràng hơn', targetEn: 'What I mean is that protecting nature is everyone responsibility', hint: 'Dùng "What I mean is..."' },
      { id: 'l5-s5-3', promptVi: 'Mô tả một đồ vật khi quên tên gọi', targetEn: 'It is something you use to measure temperature', hint: 'Dùng "It is something you use to..."' },
    ],
  },
];
