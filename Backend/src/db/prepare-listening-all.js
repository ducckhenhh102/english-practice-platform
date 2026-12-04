// 15 bài Nghe bổ sung (kết hợp cùng U3, U5, U10, U11, U14 thành đủ 20 Unit 1–20).
const m = (dir, n = 1) => `/media/prepare/${encodeURI(dir)}/Activity5_${n}.mp3`;

export const extraListeningLessons = [
  {
    slug: 'prepare-listen-u01-from-strong-weak',
    title: 'Listening Unit 1: Nghe âm mạnh / yếu của "from"',
    summary: 'Nhận diện cách phát âm "from" mạnh (/frɒm/) ở cuối câu hỏi và yếu (/frəm/) ở giữa câu.',
    level: 'A1', accessTier: 'FREE', order: 1,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit1_test_standard', 1),
    transcript: `1. Where are you from? → strong (/frɒm/)
2. He’s from Mexico. → weak (/frəm/)
3. They’re from Greece. → weak (/frəm/)
4. Where is your teacher from? → strong (/frɒm/)
5. My name’s Laura and I’m from Colombia. → weak (/frəm/)`,
    items: [
      { id: 'u1-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit1_test_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("Where are you from?"): từ "from" đọc mạnh hay yếu?', options: ['Strong /frɒm/', 'Weak /frəm/'], answer: 0, explanation: 'Ở cuối câu hỏi, "from" luôn đọc dạng mạnh /frɒm/.' },
      { id: 'u1-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit1_test_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("He’s from Mexico."): từ "from" đọc mạnh hay yếu?', options: ['Strong /frɒm/', 'Weak /frəm/'], answer: 1, explanation: 'Ở giữa câu trần thuật, "from" đọc lướt dạng yếu /frəm/.' },
      { id: 'u1-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit1_test_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("They’re from Greece."): từ "from" đọc mạnh hay yếu?', options: ['Strong /frɒm/', 'Weak /frəm/'], answer: 1, explanation: 'Ở giữa câu, "from" đọc dạng yếu /frəm/.' },
      { id: 'u1-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit1_test_standard', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("Where is your teacher from?"): từ "from" đọc mạnh hay yếu?', options: ['Strong /frɒm/', 'Weak /frəm/'], answer: 0, explanation: 'Đứng cuối câu hỏi → đọc dạng mạnh /frɒm/.' },
      { id: 'u1-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit1_test_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("My name’s Laura and I’m from Colombia."): từ "from" đọc mạnh hay yếu?', options: ['Strong /frɒm/', 'Weak /frəm/'], answer: 1, explanation: 'Ở giữa câu → đọc dạng yếu /frəm/.' },
    ],
  },
  {
    slug: 'prepare-listen-u02-sentence-stress',
    title: 'Listening Unit 2: Nghe trọng âm câu (Gia đình & Cảm xúc)',
    summary: 'Nghe 5 câu ngắn về gia đình và điền từ mang trọng âm chính trong câu.',
    level: 'A1', accessTier: 'FREE', order: 2,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit2_test_standard', 1),
    transcript: `1. They’re husband and wife.
2. This is my mum and dad.
3. Their son and daughter are happy.
4. The students are French and Spanish.
5. It’s nice and hot today.`,
    items: [
      { id: 'u2-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit2_test_standard', 1), type: 'FILL_BLANK', prompt: 'Câu 1: "They’re ___ and wife."', answers: ['husband'], explanation: 'Audio đọc: "They’re husband and wife."' },
      { id: 'u2-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit2_test_standard', 2), type: 'FILL_BLANK', prompt: 'Câu 2: "This is my ___ and dad."', answers: ['mum', 'mom'], explanation: 'Audio đọc: "This is my mum and dad."' },
      { id: 'u2-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit2_test_standard', 3), type: 'FILL_BLANK', prompt: 'Câu 3: "Their son and daughter are ___."', answers: ['happy'], explanation: 'Audio đọc: "Their son and daughter are happy."' },
      { id: 'u2-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit2_test_standard', 4), type: 'FILL_BLANK', prompt: 'Câu 4: "The students are French and ___."', answers: ['Spanish'], explanation: 'Audio đọc: "The students are French and Spanish."' },
      { id: 'u2-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit2_test_standard', 7), type: 'FILL_BLANK', prompt: 'Câu 5: "It’s nice and ___ today."', answers: ['hot'], explanation: 'Audio đọc: "It’s nice and hot today."' },
    ],
  },
  {
    slug: 'prepare-listen-u04-syllables',
    title: 'Listening Unit 4: Nghe đếm số âm tiết (Syllables)',
    summary: 'Nghe từng từ vựng đồ vật và chọn đúng số âm tiết (1, 2 hay 3 âm tiết).',
    level: 'A1', accessTier: 'FREE', order: 4,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit4_standard', 1),
    transcript: `1. banana (3 syllables)
2. coat (1 syllable)
3. computer (3 syllables)
4. drink (1 syllable)
5. football (2 syllables)
6. keys (1 syllable)`,
    items: [
      { id: 'u4-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit4_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("banana") có mấy âm tiết?', options: ['1 âm tiết', '2 âm tiết', '3 âm tiết'], answer: 2, explanation: 'ba-na-na → 3 âm tiết.' },
      { id: 'u4-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit4_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("coat") có mấy âm tiết?', options: ['1 âm tiết', '2 âm tiết', '3 âm tiết'], answer: 0, explanation: 'coat → 1 âm tiết.' },
      { id: 'u4-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit4_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("computer") có mấy âm tiết?', options: ['1 âm tiết', '2 âm tiết', '3 âm tiết'], answer: 2, explanation: 'com-pu-ter → 3 âm tiết.' },
      { id: 'u4-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit4_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("football") có mấy âm tiết?', options: ['1 âm tiết', '2 âm tiết', '3 âm tiết'], answer: 1, explanation: 'foot-ball → 2 âm tiết.' },
      { id: 'u4-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit4_standard', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("keys") có mấy âm tiết?', options: ['1 âm tiết', '2 âm tiết', '3 âm tiết'], answer: 0, explanation: 'keys → 1 âm tiết.' },
    ],
  },
  {
    slug: 'prepare-listen-u06-food-dictation',
    title: 'Listening Unit 6: Nghe điền từ Đồ ăn & Thức uống',
    summary: 'Nghe 6 câu về đồ ăn với "some" và gõ lại đúng từ còn thiếu.',
    level: 'A1', accessTier: 'FREE', order: 6,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit6_standard', 1),
    transcript: `1. We’ve got some eggs.
2. There’s some milk in the kitchen.
3. Can I have some biscuits?
4. Can you make some cakes?
5. There are some bananas in the supermarket.
6. Do you want some cheese?`,
    items: [
      { id: 'u6-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit6_standard', 1), type: 'FILL_BLANK', prompt: 'Câu 1: "We’ve got some ___."', answers: ['eggs'], explanation: 'Audio đọc: "We’ve got some eggs."' },
      { id: 'u6-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit6_standard', 2), type: 'FILL_BLANK', prompt: 'Câu 2: "There’s some ___ in the kitchen."', answers: ['milk'], explanation: 'Audio đọc: "There’s some milk in the kitchen."' },
      { id: 'u6-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit6_standard', 3), type: 'FILL_BLANK', prompt: 'Câu 3: "Can I have some ___?"', answers: ['biscuits'], explanation: 'Audio đọc: "Can I have some biscuits?"' },
      { id: 'u6-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit6_standard', 4), type: 'FILL_BLANK', prompt: 'Câu 4: "Can you make some ___?"', answers: ['cakes'], explanation: 'Audio đọc: "Can you make some cakes?"' },
      { id: 'u6-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit6_standard', 5), type: 'FILL_BLANK', prompt: 'Câu 5: "There are some ___ in the supermarket."', answers: ['bananas'], explanation: 'Audio đọc: "There are some bananas in the supermarket."' },
      { id: 'u6-6', audioUrl: m('08 Tests/Prepare_2ed_1_Unit6_standard', 6), type: 'FILL_BLANK', prompt: 'Câu 6: "Do you want some ___?"', answers: ['cheese'], explanation: 'Audio đọc: "Do you want some cheese?"' },
    ],
  },
  {
    slug: 'prepare-listen-u07-third-person-s',
    title: 'Listening Unit 7: Nghe đuôi -s / -es (Thêm âm tiết)',
    summary: 'Nghe phân biệt động từ ngôi thứ 3 số ít có thêm âm tiết (/ɪz/) hay không.',
    level: 'A1', accessTier: 'FREE', order: 7,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit7_standard', 1),
    transcript: `1. catches (có thêm âm tiết /ɪz/)
2. cooks (không thêm)
3. goes (không thêm)
4. makes (không thêm)
8. washes (có thêm âm tiết /ɪz/)`,
    items: [
      { id: 'u7-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit7_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("catches"): có thêm 1 âm tiết so với "catch" không?', options: ['Có thêm âm tiết (/ɪz/)', 'Không thêm'], answer: 0, explanation: '"catch" (1 âm tiết) → "catches" (2 âm tiết).' },
      { id: 'u7-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit7_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("cooks"): có thêm âm tiết không?', options: ['Có thêm âm tiết', 'Không thêm'], answer: 1, explanation: '"cooks" vẫn là 1 âm tiết.' },
      { id: 'u7-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit7_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("goes"): có thêm âm tiết không?', options: ['Có thêm âm tiết', 'Không thêm'], answer: 1, explanation: '"goes" vẫn là 1 âm tiết.' },
      { id: 'u7-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit7_standard', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("washes"): có thêm âm tiết không?', options: ['Có thêm âm tiết (/ɪz/)', 'Không thêm'], answer: 0, explanation: '"wash" (1 âm tiết) → "washes" (2 âm tiết).' },
    ],
  },
  {
    slug: 'prepare-listen-u08-wh-intonation',
    title: 'Listening Unit 8: Nghe ngữ điệu câu hỏi Wh-',
    summary: 'Nghe và nhận biết câu hỏi Wh- đọc đúng ngữ điệu xuống giọng ở cuối câu.',
    level: 'A1', accessTier: 'FREE', order: 8,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit8_standard', 1),
    transcript: `1. What’s your name? (Xuống giọng - Đúng)
2. Who’s your teacher? (Lên giọng - Chưa chuẩn)
3. Who’s your best friend? (Xuống giọng - Đúng)
4. How often do you have English? (Lên giọng - Chưa chuẩn)
5. What time is it? (Xuống giọng - Đúng)`,
    items: [
      { id: 'u8-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit8_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("What’s your name?"): ngữ điệu cuối câu là đúng (xuống giọng) hay sai (lên giọng)?', options: ['Đúng (xuống giọng)', 'Sai (lên giọng)'], answer: 0, explanation: 'Câu hỏi Wh- chuẩn đọc xuống giọng ở cuối câu.' },
      { id: 'u8-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit8_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("Who’s your teacher?"): ngữ điệu đọc đúng hay sai?', options: ['Đúng (xuống giọng)', 'Sai (lên giọng)'], answer: 1, explanation: 'Audio câu này cố tình lên giọng ở cuối câu.' },
      { id: 'u8-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit8_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("Who’s your best friend?"): ngữ điệu đọc đúng hay sai?', options: ['Đúng (xuống giọng)', 'Sai (lên giọng)'], answer: 0, explanation: 'Audio xuống giọng chuẩn ở cuối câu.' },
      { id: 'u8-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit8_standard', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("How often do you have English?"): ngữ điệu đọc đúng hay sai?', options: ['Đúng (xuống giọng)', 'Sai (lên giọng)'], answer: 1, explanation: 'Audio câu này lên giọng ở cuối câu.' },
      { id: 'u8-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit8_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("What time is it?"): ngữ điệu đọc đúng hay sai?', options: ['Đúng (xuống giọng)', 'Sai (lên giọng)'], answer: 0, explanation: 'Audio xuống giọng chuẩn ở cuối câu.' },
    ],
  },
  {
    slug: 'prepare-listen-u09-word-stress',
    title: 'Listening Unit 9: Nghe nhận diện trọng âm từ',
    summary: 'Nghe từng từ và chọn âm tiết mang trọng âm chính.',
    level: 'A1', accessTier: 'FREE', order: 9,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit9_standard', 1),
    transcript: `1. RUN-ning (âm 1)
2. ba-NA-nas (âm 2)
3. KIT-chen (âm 1)
4. Chi-NESE (âm 2)
5. un-der-WA-ter (âm 3)`,
    items: [
      { id: 'u9-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit9_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("running"): trọng âm rơi vào âm tiết nào?', options: ['RUN-ning (âm 1)', 'run-NING (âm 2)'], answer: 0, explanation: 'Trọng âm rơi vào âm tiết 1: RUN-ning.' },
      { id: 'u9-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit9_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("bananas"): trọng âm rơi vào âm tiết nào?', options: ['BA-na-nas (âm 1)', 'ba-NA-nas (âm 2)', 'ba-na-NAS (âm 3)'], answer: 1, explanation: 'Trọng âm rơi vào âm tiết 2: ba-NA-nas.' },
      { id: 'u9-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit9_standard', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("Chinese"): trọng âm rơi vào âm tiết nào?', options: ['CHI-nese (âm 1)', 'chi-NESE (âm 2)'], answer: 1, explanation: 'Trọng âm rơi vào âm tiết 2: chi-NESE.' },
      { id: 'u9-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit9_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("underwater"): trọng âm chính rơi vào âm tiết nào?', options: ['âm 1 (UN-der-wa-ter)', 'âm 3 (un-der-WA-ter)'], answer: 1, explanation: 'Trọng âm chính rơi vào âm tiết 3: un-der-WA-ter.' },
    ],
  },
  {
    slug: 'prepare-listen-u12-restaurant-dialogues',
    title: 'Listening Unit 12: Nghe hội thoại ngắn tại nhà hàng',
    summary: 'Nghe 5 đoạn đối thoại giữa khách và nhân viên phục vụ rồi điền cụm từ lịch sự.',
    level: 'A1', accessTier: 'PREMIUM', order: 12,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit12_standard', 1),
    transcript: `1. Customer: Can I have a cup of tea, please? — Waiter: Yes, of course.
2. Waiter: Would you like to order something? — Customer: Yes, please.
3. Customer: Can I have a clean fork please? — Waiter: Sure, no problem.
4. Waiter: We don’t have any vegetable soup but we do have tomato soup. — Customer: OK.
5. Waiter: Are you ready to order? — Customer: Yes, please.`,
    items: [
      { id: 'u12-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit12_standard', 1), type: 'FILL_BLANK', prompt: 'Câu 1: Waiter: "Yes, ___." (2 từ)', answers: ['of course'], explanation: 'Waiter đáp: "Yes, of course."' },
      { id: 'u12-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit12_standard', 2), type: 'FILL_BLANK', prompt: 'Câu 2: Customer: "Yes, ___."', answers: ['please'], explanation: 'Customer đáp: "Yes, please."' },
      { id: 'u12-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit12_standard', 3), type: 'FILL_BLANK', prompt: 'Câu 3: Waiter: "___, no problem."', answers: ['Sure'], explanation: 'Waiter đáp: "Sure, no problem."' },
      { id: 'u12-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit12_standard', 4), type: 'FILL_BLANK', prompt: 'Câu 4: Customer: "___."', answers: ['OK', 'okay'], explanation: 'Customer đáp: "OK."' },
      { id: 'u12-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit12_standard', 5), type: 'FILL_BLANK', prompt: 'Câu 5: Customer: "Yes, ___."', answers: ['please'], explanation: 'Customer đáp: "Yes, please."' },
    ],
  },
  {
    slug: 'prepare-listen-u13-c-sounds',
    title: 'Listening Unit 13: Nghe phân biệt chữ "c" (/k/ vs /s/)',
    summary: 'Nghe 6 từ vựng bắt đầu bằng chữ "c" và chọn cách phát âm /k/ hay /s/.',
    level: 'A1', accessTier: 'PREMIUM', order: 13,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit13_standard', 1),
    transcript: `1. camera (/k/)
2. cup (/k/)
3. city (/s/)
4. cook (/k/)
6. cinema (/s/)
10. celebrate (/s/)`,
    items: [
      { id: 'u13-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit13_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("camera"): âm đầu là /k/ hay /s/?', options: ['/k/', '/s/'], answer: 0, explanation: 'camera đọc là /ˈkæmrə/ (/k/).' },
      { id: 'u13-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit13_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("city"): âm đầu là /k/ hay /s/?', options: ['/k/', '/s/'], answer: 1, explanation: 'city đọc là /ˈsɪti/ (/s/).' },
      { id: 'u13-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit13_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("café"): âm đầu là /k/ hay /s/?', options: ['/k/', '/s/'], answer: 0, explanation: 'café đọc là /ˈkæfeɪ/ (/k/).' },
      { id: 'u13-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit13_standard', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("cinema"): âm đầu là /k/ hay /s/?', options: ['/k/', '/s/'], answer: 1, explanation: 'cinema đọc là /ˈsɪnəmə/ (/s/).' },
      { id: 'u13-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit13_standard', 10), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("celebrate"): âm đầu là /k/ hay /s/?', options: ['/k/', '/s/'], answer: 1, explanation: 'celebrate đọc là /ˈselɪbreɪt/ (/s/).' },
    ],
  },
  {
    slug: 'prepare-listen-u15-plural-endings',
    title: 'Listening Unit 15: Nghe đuôi số nhiều (/s/, /z/, /ɪz/)',
    summary: 'Nghe 6 danh từ số nhiều và phân biệt âm cuối /s/, /z/ hay /ɪz/.',
    level: 'A1', accessTier: 'PREMIUM', order: 15,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit15_standard', 1),
    transcript: `1. books (/s/)
2. dresses (/ɪz/)
3. drinks (/s/)
4. houses (/ɪz/)
5. schools (/z/)
7. shoes (/z/)`,
    items: [
      { id: 'u15-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit15_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("books"): đuôi số nhiều đọc là gì?', options: ['/s/', '/z/', '/ɪz/'], answer: 0, explanation: 'books → /bʊks/ (/s/).' },
      { id: 'u15-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit15_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("dresses"): đuôi số nhiều đọc là gì?', options: ['/s/', '/z/', '/ɪz/'], answer: 2, explanation: 'dresses → /ˈdresɪz/ (/ɪz/).' },
      { id: 'u15-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit15_standard', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("houses"): đuôi số nhiều đọc là gì?', options: ['/s/', '/z/', '/ɪz/'], answer: 2, explanation: 'houses → /ˈhaʊzɪz/ (/ɪz/).' },
      { id: 'u15-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit15_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("schools"): đuôi số nhiều đọc là gì?', options: ['/s/', '/z/', '/ɪz/'], answer: 1, explanation: 'schools → /skuːlz/ (/z/).' },
      { id: 'u15-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit15_standard', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("shoes"): đuôi số nhiều đọc là gì?', options: ['/s/', '/z/', '/ɪz/'], answer: 1, explanation: 'shoes → /ʃuːz/ (/z/).' },
    ],
  },
  {
    slug: 'prepare-listen-u16-s-vs-sh',
    title: 'Listening Unit 16: Nghe phân biệt âm /s/ và /ʃ/',
    summary: 'Luyện nghe phân biệt hai âm /s/ (cinema, dress) và /ʃ/ (shopping, shoe, sugar).',
    level: 'A1', accessTier: 'PREMIUM', order: 16,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit16_standard', 1),
    transcript: `1. cinema (/s/)
2. shopping (/ʃ/)
3. sure (/ʃ/)
4. shoe (/ʃ/)
5. dress (/s/)
8. sugar (/ʃ/)`,
    items: [
      { id: 'u16-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit16_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("cinema"): chứa âm /s/ hay /ʃ/?', options: ['/s/', '/ʃ/'], answer: 0, explanation: 'cinema phát âm /s/.' },
      { id: 'u16-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit16_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("shopping"): chứa âm /s/ hay /ʃ/?', options: ['/s/', '/ʃ/'], answer: 1, explanation: 'shopping phát âm /ʃ/.' },
      { id: 'u16-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit16_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("sure"): chứa âm /s/ hay /ʃ/?', options: ['/s/', '/ʃ/'], answer: 1, explanation: 'sure phát âm là /ʃʊə/ (/ʃ/).' },
      { id: 'u16-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit16_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("dress"): chứa âm /s/ hay /ʃ/?', options: ['/s/', '/ʃ/'], answer: 0, explanation: 'dress kết thúc bằng /s/.' },
      { id: 'u16-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit16_standard', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("sugar"): chứa âm /s/ hay /ʃ/?', options: ['/s/', '/ʃ/'], answer: 1, explanation: 'sugar phát âm là /ˈʃʊɡə/ (/ʃ/).' },
    ],
  },
  {
    slug: 'prepare-listen-u17-comparatives',
    title: 'Listening Unit 17: Nghe câu so sánh hơn & Điền từ',
    summary: 'Nghe các câu so sánh hơn về thiên nhiên và điền đúng tính từ so sánh nghe được.',
    level: 'A1', accessTier: 'PREMIUM', order: 17,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit17_standard', 1),
    transcript: `1. My house is older than Ollie’s house.
2. Russia is bigger than Canada.
4. Summer is hotter than winter.
5. I’m taller than my brother.
8. English is easier than Chinese.`,
    items: [
      { id: 'u17-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit17_standard', 1), type: 'FILL_BLANK', prompt: 'Câu 1: "My house is ___ than Ollie’s house."', answers: ['older'], explanation: 'Audio đọc: "My house is older than Ollie’s house."' },
      { id: 'u17-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit17_standard', 2), type: 'FILL_BLANK', prompt: 'Câu 2: "Russia is ___ than Canada."', answers: ['bigger'], explanation: 'Audio đọc: "Russia is bigger than Canada."' },
      { id: 'u17-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit17_standard', 4), type: 'FILL_BLANK', prompt: 'Câu 3: "Summer is ___ than winter."', answers: ['hotter'], explanation: 'Audio đọc: "Summer is hotter than winter."' },
      { id: 'u17-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit17_standard', 5), type: 'FILL_BLANK', prompt: 'Câu 4: "I’m ___ than my brother."', answers: ['taller'], explanation: 'Audio đọc: "I’m taller than my brother."' },
      { id: 'u17-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit17_standard', 8), type: 'FILL_BLANK', prompt: 'Câu 5: "English is ___ than Chinese."', answers: ['easier'], explanation: 'Audio đọc: "English is easier than Chinese."' },
    ],
  },
  {
    slug: 'prepare-listen-u18-vowel-sounds',
    title: 'Listening Unit 18: Nghe phân biệt nguyên âm (Thời tiết & Du lịch)',
    summary: 'Nghe từng từ và chọn từ có cùng âm nguyên âm.',
    level: 'A1', accessTier: 'PREMIUM', order: 18,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit18_standard', 1),
    transcript: `1. bag → cùng nguyên âm /æ/ với dad, cat
2. fun → cùng nguyên âm /ʌ/ với sun, son
3. go → cùng nguyên âm /əʊ/ với old, know
4. day → cùng nguyên âm /eɪ/ với rain, plate
5. need → cùng nguyên âm /iː/ với meet, read`,
    items: [
      { id: 'u18-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit18_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("bag"): cùng nguyên âm với nhóm nào?', options: ['dad, cat (/æ/)', 'sun, son (/ʌ/)', 'old, know (/əʊ/)'], answer: 0, explanation: 'bag, dad, cat đều có âm /æ/.' },
      { id: 'u18-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit18_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("fun"): cùng nguyên âm với nhóm nào?', options: ['meet, read (/iː/)', 'sun, son (/ʌ/)', 'rain, plate (/eɪ/)'], answer: 1, explanation: 'fun, sun, son đều có âm /ʌ/.' },
      { id: 'u18-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit18_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("go"): cùng nguyên âm với nhóm nào?', options: ['old, know (/əʊ/)', 'bread, egg (/e/)', 'cow, mouth (/aʊ/)'], answer: 0, explanation: 'go, old, know đều có âm /əʊ/.' },
      { id: 'u18-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit18_standard', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("day"): cùng nguyên âm với nhóm nào?', options: ['story, draw (/ɔː/)', 'rain, plate (/eɪ/)', 'dad, cat (/æ/)'], answer: 1, explanation: 'day, rain, plate đều có âm /eɪ/.' },
      { id: 'u18-5', audioUrl: m('08 Tests/Prepare_2ed_1_Unit18_standard', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("need"): cùng nguyên âm với nhóm nào?', options: ['meet, read (/iː/)', 'bread, egg (/e/)', 'sun, son (/ʌ/)'], answer: 0, explanation: 'need, meet, read đều có âm /iː/.' },
    ],
  },
  {
    slug: 'prepare-listen-u19-was-strong-weak',
    title: 'Listening Unit 19: Nghe âm mạnh / yếu của "was"',
    summary: 'Nhận diện khi nào "was" đọc yếu (/wəz/) ở giữa câu và mạnh (/wɒz/) ở câu trả lời ngắn.',
    level: 'A1', accessTier: 'PREMIUM', order: 19,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit19_standard', 1),
    transcript: `1. Who was the band at the concert? → weak (/wəz/)
2. It was an American band. → weak (/wəz/)
3. Yes, it was. → strong (/wɒz/)
4. He was very happy. → weak (/wəz/)
5. Who was with you? → weak (/wəz/)`,
    items: [
      { id: 'u19-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit19_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("Who was the band at the concert?"): "was" đọc mạnh hay yếu?', options: ['Strong /wɒz/', 'Weak /wəz/'], answer: 1, explanation: 'Ở giữa câu hỏi, "was" đọc yếu /wəz/.' },
      { id: 'u19-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit19_standard', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("It was an American band."): "was" đọc mạnh hay yếu?', options: ['Strong /wɒz/', 'Weak /wəz/'], answer: 1, explanation: 'Ở giữa câu khẳng định, "was" đọc yếu /wəz/.' },
      { id: 'u19-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit19_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("Yes, it was."): "was" đọc mạnh hay yếu?', options: ['Strong /wɒz/', 'Weak /wəz/'], answer: 0, explanation: 'Ở cuối câu trả lời ngắn, "was" đọc mạnh /wɒz/.' },
      { id: 'u19-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit19_standard', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("He was very happy."): "was" đọc mạnh hay yếu?', options: ['Strong /wɒz/', 'Weak /wəz/'], answer: 1, explanation: 'Ở giữa câu, "was" đọc yếu /wəz/.' },
    ],
  },
  {
    slug: 'prepare-listen-u20-ed-endings',
    title: 'Listening Unit 20: Nghe đuôi quá khứ -ed (Thêm âm tiết /ɪd/)',
    summary: 'Nghe 5 động từ quá khứ và nhận biết từ nào thêm âm tiết /ɪd/ (sau -t, -d).',
    level: 'A1', accessTier: 'PREMIUM', order: 20,
    audioUrl: m('08 Tests/Prepare_2ed_1_Unit20_standard', 1),
    transcript: `1. liked (không thêm âm tiết)
2. washed (không thêm âm tiết)
3. visited (thêm âm tiết /ɪd/)
4. painted (thêm âm tiết /ɪd/)
6. waited (thêm âm tiết /ɪd/)`,
    items: [
      { id: 'u20-1', audioUrl: m('08 Tests/Prepare_2ed_1_Unit20_standard', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("like – liked"): có thêm 1 âm tiết không?', options: ['Có (/ɪd/)', 'Không'], answer: 1, explanation: 'liked đọc là /laɪkt/ — vẫn 1 âm tiết.' },
      { id: 'u20-2', audioUrl: m('08 Tests/Prepare_2ed_1_Unit20_standard', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("visit – visited"): có thêm 1 âm tiết không?', options: ['Có (/ɪd/)', 'Không'], answer: 0, explanation: 'visit kết thúc bằng /t/ → visited đọc thêm /ɪd/.' },
      { id: 'u20-3', audioUrl: m('08 Tests/Prepare_2ed_1_Unit20_standard', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("paint – painted"): có thêm 1 âm tiết không?', options: ['Có (/ɪd/)', 'Không'], answer: 0, explanation: 'paint kết thúc bằng /t/ → painted đọc thêm /ɪd/.' },
      { id: 'u20-4', audioUrl: m('08 Tests/Prepare_2ed_1_Unit20_standard', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("wait – waited"): có thêm 1 âm tiết không?', options: ['Có (/ɪd/)', 'Không'], answer: 0, explanation: 'wait kết thúc bằng /t/ → waited đọc thêm /ɪd/.' },
    ],
  },
];
