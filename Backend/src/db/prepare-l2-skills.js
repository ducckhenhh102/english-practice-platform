// Dữ liệu Nghe (Listening) & Nói (Speaking) trích xuất từ Cambridge Prepare 2e Level 2 (A2).
// File .mp3 trỏ trực tiếp tới `Prepare 2e Level 2/` qua route `/media/prepare-l2/...`.

const m2 = (dir, prefix, n) =>
  `/media/prepare-l2/${encodeURI(dir)}/${prefix}_ex.5-0${n}.mp3`;

export const prepareL2Listening = [
  {
    slug: 'prepare-a2-listen-u01-ei-ai',
    title: 'Listening A2 Unit 1: Phân biệt âm /eɪ/ (sailing) & /aɪ/ (cycling)',
    summary: 'Nghe 8 từ vựng chủ đề thể thao và phân biệt nguyên âm đôi /eɪ/ và /aɪ/.',
    level: 'A2',
    accessTier: 'FREE',
    order: 21,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 1),
    transcript: `1. baseball (/eɪ/)
2. dry (/aɪ/)
3. bike (/aɪ/)
4. fly (/aɪ/)
5. life (/aɪ/)
6. riding (/aɪ/)
7. skating (/eɪ/)
8. wait (/eɪ/)`,
    items: [
      { id: 'a2-u1-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("baseball"): Âm nào xuất hiện?', options: ['/eɪ/ (như sailing)', '/aɪ/ (như cycling)'], answer: 0, explanation: 'baseball /ˈbeɪs.bɔːl/ chứa âm /eɪ/.' },
      { id: 'a2-u1-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("dry"): Âm nào xuất hiện?', options: ['/eɪ/', '/aɪ/'], answer: 1, explanation: 'dry /draɪ/ chứa âm /aɪ/.' },
      { id: 'a2-u1-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("bike"): Âm nào xuất hiện?', options: ['/eɪ/', '/aɪ/'], answer: 1, explanation: 'bike /baɪk/ chứa âm /aɪ/.' },
      { id: 'a2-u1-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("fly"): Âm nào xuất hiện?', options: ['/eɪ/', '/aɪ/'], answer: 1, explanation: 'fly /flaɪ/ chứa âm /aɪ/.' },
      { id: 'a2-u1-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("life"): Âm nào xuất hiện?', options: ['/eɪ/', '/aɪ/'], answer: 1, explanation: 'life /laɪf/ chứa âm /aɪ/.' },
      { id: 'a2-u1-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("riding"): Âm nào xuất hiện?', options: ['/eɪ/', '/aɪ/'], answer: 1, explanation: 'riding /ˈraɪ.dɪŋ/ chứa âm /aɪ/.' },
      { id: 'a2-u1-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("skating"): Âm nào xuất hiện?', options: ['/eɪ/', '/aɪ/'], answer: 0, explanation: 'skating /ˈskeɪ.tɪŋ/ chứa âm /eɪ/.' },
      { id: 'a2-u1-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit1_test_standard', 'PRE-UT-U1S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("wait"): Âm nào xuất hiện?', options: ['/eɪ/', '/aɪ/'], answer: 0, explanation: 'wait /weɪt/ chứa âm /eɪ/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u02-schwa-food',
    title: 'Listening A2 Unit 2: Âm /ə/ (schwa) trong từ vựng Đồ ăn',
    summary: 'Nghe 8 từ vựng về bữa sáng & đồ ăn và nhận diện vị trí âm /ə/ không nhấn.',
    level: 'A2',
    accessTier: 'FREE',
    order: 22,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 1),
    transcript: `1. breakf[a]st (/ˈbrek.fəst/)
2. choc[o]l[a]te (/ˈtʃɒk.lət/)
3. festiv[a]l (/ˈfes.tɪ.vəl/)
4. lem[o]nade (/ˌlem.əˈneɪd/)
5. past[a] (/ˈpæs.tə/)
6. sal[a]d (/ˈsæl.əd/)
7. t[o]mato (/təˈmɑː.təʊ/)
8. yogh[u]rt (/ˈjɒɡ.ət/)`,
    items: [
      { id: 'a2-u2-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("breakfast"): Âm /ə/ rơi vào phần nào?', options: ['break-', '-fast'], answer: 1, explanation: 'breakfast /ˈbrek.fəst/ → âm /ə/ ở âm tiết thứ 2 (-fast).' },
      { id: 'a2-u2-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("chocolate"): Âm /ə/ rơi vào phần nào?', options: ['choc-', '-late'], answer: 1, explanation: 'chocolate /ˈtʃɒk.lət/ → âm /ə/ ở âm tiết cuối (-late).' },
      { id: 'a2-u2-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("festival"): Âm /ə/ rơi vào chữ cái nào?', options: ['chữ e (fes-)', 'chữ a (-val)'], answer: 1, explanation: 'festival /ˈfes.tɪ.vəl/ → âm /ə/ ở -val.' },
      { id: 'a2-u2-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("lemonade"): Âm /ə/ rơi vào chữ cái nào?', options: ['chữ o (-mon-)', 'chữ a (-nade)'], answer: 0, explanation: 'lemonade /ˌlem.əˈneɪd/ → âm /ə/ ở âm tiết giữa (-mon-).' },
      { id: 'a2-u2-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 5), type: 'FILL_BLANK', prompt: 'Câu 5: Nghe và gõ lại từ chỉ món ăn Ý bạn nghe được: ___', answers: ['pasta'], explanation: 'pasta /ˈpæs.tə/ có âm /ə/ ở cuối.' },
      { id: 'a2-u2-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 6), type: 'FILL_BLANK', prompt: 'Câu 6: Nghe và gõ lại món rau trộn bạn nghe được: ___', answers: ['salad'], explanation: 'salad /ˈsæl.əd/ có âm /ə/ ở -lad.' },
      { id: 'a2-u2-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("tomato"): Âm /ə/ nằm ở đâu?', options: ['Âm tiết đầu (to-)', 'Âm tiết giữa (-ma-)'], answer: 0, explanation: 'tomato /təˈmɑː.təʊ/ → âm /ə/ ở âm tiết đầu to-.' },
      { id: 'a2-u2-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit2_test_standard', 'PRE-UT-U2S', 8), type: 'FILL_BLANK', prompt: 'Câu 8: Nghe và gõ lại món sữa chua bạn nghe được: ___', answers: ['yoghurt', 'yogurt'], explanation: 'yoghurt /ˈjɒɡ.ət/ có âm /ə/ ở âm tiết thứ 2.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u03-spelling-numbers',
    title: 'Listening A2 Unit 3: Nghe đánh vần tên, email & số điện thoại',
    summary: 'Luyện nghe chi tiết cách đánh vần tên riêng, địa chỉ email và số điện thoại chuẩn KET.',
    level: 'A2',
    accessTier: 'FREE',
    order: 23,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 1),
    transcript: `1. My name’s Gemma. That’s G – E – double M – A.
2. For more information about the MAD School, call 020 876 88 44.
3. My English teacher is Mr Bennett. B – E – double N – E – double T.
4. Send me some photos of the Carnival. My email address is poppy5@coolmail.com. That’s P – O – double P – Y – five – at – coolmail – dot – com.
5. Let’s invite Oliver to the party too. His phone number is 077 361 002.
6. In my country, on the 31st October we celebrate Halloween. That’s H – A – double L – O – W – double E – N.
7. Our school has a new email address. It’s info – at – m – a – d – s – c – h – double o – l – dot – com.
8. Come to the open evening at our dance school on Trafford Road. That’s T – R – A – double F – O – R – D Road.`,
    items: [
      { id: 'a2-u3-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: What is the girl’s name?', options: ['Jemma', 'Jenna', 'Gemma'], answer: 2, explanation: 'G – E – double M – A → Gemma.' },
      { id: 'a2-u3-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: What is the MAD School’s phone number?', options: ['020 876 88 44', '020 876 28 24', '020 876 84 84'], answer: 0, explanation: 'Call 020 876 88 44.' },
      { id: 'a2-u3-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: What is the boy’s English teacher called?', options: ['Mr Benett', 'Mr Bennett', 'Mr Bennitt'], answer: 1, explanation: 'B – E – double N – E – double T → Mr Bennett.' },
      { id: 'a2-u3-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4: What is the girl’s email address?', options: ['poppy5@coolmail.com', 'popy5@coolmail.com', 'poppi5@coolmail.com'], answer: 0, explanation: 'P – O – double P – Y – five – at – coolmail – dot – com.' },
      { id: 'a2-u3-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5: What is Oliver’s phone number?', options: ['007 361 002', '077 361 002', '077 361 022'], answer: 1, explanation: 'His phone number is 077 361 002.' },
      { id: 'a2-u3-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6: In the girl’s country, on 31st October they celebrate...', options: ['Haloween', 'Hallowen', 'Halloween'], answer: 2, explanation: 'H – A – double L – O – W – double E – N → Halloween.' },
      { id: 'a2-u3-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7: What is the school’s new email address?', options: ['info@madschool.com', 'infomad@school.com', 'info@mad.school.com'], answer: 0, explanation: 'info@madschool.com.' },
      { id: 'a2-u3-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit3_test_standard', 'PRE-UT-U3S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8: What road is the dance school on?', options: ['Trafford Road', 'Traford Road', 'Tradford Road'], answer: 0, explanation: 'T – R – A – double F – O – R – D Road → Trafford Road.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u04-was-were-strong-weak',
    title: 'Listening A2 Unit 4: Âm mạnh/yếu của was & were',
    summary: 'Phân biệt dạng đọc yếu (Weak) trong câu trần thuật/câu hỏi và dạng đọc mạnh (Strong) trong câu trả lời ngắn & phủ định.',
    level: 'A2',
    accessTier: 'FREE',
    order: 24,
    audioUrl: '',
    transcript: `1. A: How was the big night out? → Weak (/wəz/)
2. B: It was awesome! → Weak (/wəz/)
3. A: Were your parents surprised? → Weak (/wə/)
4. B: A little. They knew we were planning something, but they didn’t know what! → Weak (/wə/)
5. A: Was the play good? → Weak (/wəz/)
6. B: No, it wasn’t. → Strong (/ˈwɒz.ənt/)
7. A: It was terrible, but we just watched the first half and then we left. → Weak (/wəz/)
8. B: I have to admit we weren’t expecting that! → Strong (/wɜːnt/)`,
    items: [
      { id: 'a2-u4-1', audioUrl: null, ttsText: 'How was the big night out?', type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("How was the big night out?"): "was" đọc mạnh (Strong) hay yếu (Weak)?', options: ['Weak (W) /wəz/', 'Strong (S) /wɒz/'], answer: 0, explanation: 'Trong câu hỏi Wh-, "was" không nhấn và đọc yếu /wəz/.' },
      { id: 'a2-u4-2', audioUrl: null, ttsText: 'It was awesome!', type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("It was awesome!"): "was" đọc mạnh hay yếu?', options: ['Weak (W)', 'Strong (S)'], answer: 0, explanation: 'Trọng âm rơi vào "awesome", nên "was" đọc yếu.' },
      { id: 'a2-u4-3', audioUrl: null, ttsText: 'Were your parents surprised?', type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("Were your parents surprised?"): "Were" đọc mạnh hay yếu?', options: ['Weak (W) /wə/', 'Strong (S) /wɜː/'], answer: 0, explanation: 'Đầu câu hỏi Yes/No, "Were" đọc lướt dạng yếu /wə/.' },
      { id: 'a2-u4-4', audioUrl: null, ttsText: 'They knew we were planning something.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("They knew we were planning something."): "were" đọc mạnh hay yếu?', options: ['Weak (W)', 'Strong (S)'], answer: 0, explanation: 'Trong mệnh đề tường thuật, "were" đọc yếu.' },
      { id: 'a2-u4-5', audioUrl: null, ttsText: 'Was the play good?', type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("Was the play good?"): "Was" đọc mạnh hay yếu?', options: ['Weak (W)', 'Strong (S)'], answer: 0, explanation: 'Đầu câu hỏi Yes/No → đọc yếu /wəz/.' },
      { id: 'a2-u4-6', audioUrl: null, ttsText: 'No, it wasn’t.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("No, it wasn’t."): "wasn’t" đọc mạnh hay yếu?', options: ['Weak (W)', 'Strong (S)'], answer: 1, explanation: 'Câu trả lời ngắn và dạng phủ định "wasn’t" luôn đọc mạnh.' },
      { id: 'a2-u4-7', audioUrl: null, ttsText: 'It was terrible.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("It was terrible..."): "was" đọc mạnh hay yếu?', options: ['Weak (W)', 'Strong (S)'], answer: 0, explanation: 'Ở giữa câu khẳng định, "was" đọc yếu.' },
      { id: 'a2-u4-8', audioUrl: null, ttsText: 'I have to admit we weren’t expecting that!', type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("...we weren’t expecting that!"): "weren’t" đọc mạnh hay yếu?', options: ['Weak (W)', 'Strong (S)'], answer: 1, explanation: 'Dạng phủ định "weren’t" luôn đọc dạng mạnh /wɜːnt/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u05-ed-endings',
    title: 'Listening A2 Unit 5: Nghe đuôi -ed (/d/, /t/, /ɪd/)',
    summary: 'Nghe 8 động từ quá khứ đơn và phân loại đúng cách phát âm đuôi -ed.',
    level: 'A2',
    accessTier: 'FREE',
    order: 25,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 1),
    transcript: `1. climbed (/d/)
2. crossed (/t/)
3. joined (/d/)
4. opened (/d/)
5. painted (/ɪd/)
6. played (/d/)
7. recorded (/ɪd/)
8. walked (/t/)`,
    items: [
      { id: 'a2-u5-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("climbed"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 0, explanation: 'climbed kết thúc bằng âm hữu thanh /m/ → /d/.' },
      { id: 'a2-u5-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("crossed"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 1, explanation: 'crossed kết thúc bằng âm vô thanh /s/ → /t/.' },
      { id: 'a2-u5-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("joined"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 0, explanation: 'joined kết thúc bằng /n/ → /d/.' },
      { id: 'a2-u5-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("opened"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 0, explanation: 'opened kết thúc bằng /n/ → /d/.' },
      { id: 'a2-u5-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("painted"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 2, explanation: 'paint kết thúc bằng /t/ → thêm -ed đọc /ɪd/.' },
      { id: 'a2-u5-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("played"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 0, explanation: 'play kết thúc bằng nguyên âm đôi /eɪ/ → /d/.' },
      { id: 'a2-u5-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("recorded"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 2, explanation: 'record kết thúc bằng /d/ → thêm -ed đọc /ɪd/.' },
      { id: 'a2-u5-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit5_standard', 'PRE-UT-U5S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("walked"): Đuôi -ed đọc là gì?', options: ['/d/', '/t/', '/ɪd/'], answer: 1, explanation: 'walk kết thúc bằng âm vô thanh /k/ → /t/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u06-word-stress',
    title: 'Listening A2 Unit 6: Trọng âm từ 3 âm tiết (Công việc)',
    summary: 'Nghe 8 từ 3 âm tiết chủ đề nghề nghiệp & nơi làm việc, chọn mẫu trọng âm đúng (0oo / o0o / oo0).',
    level: 'A2',
    accessTier: 'FREE',
    order: 26,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 1),
    transcript: `1. company (0oo)
2. customer (0oo)
3. engineer (oo0)
4. expensive (o0o)
5. magazine (oo0)
6. mechanic (o0o)
7. museum (o0o)
8. understand (oo0)`,
    items: [
      { id: 'a2-u6-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("company"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 0, explanation: 'COM-pa-ny → 0oo.' },
      { id: 'a2-u6-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("customer"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 0, explanation: 'CUS-to-mer → 0oo.' },
      { id: 'a2-u6-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("engineer"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 2, explanation: 'en-gi-NEER → oo0.' },
      { id: 'a2-u6-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("expensive"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 1, explanation: 'ex-PEN-sive → o0o.' },
      { id: 'a2-u6-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("magazine"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 2, explanation: 'ma-ga-ZINE → oo0.' },
      { id: 'a2-u6-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("mechanic"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 1, explanation: 'me-CHA-nic → o0o.' },
      { id: 'a2-u6-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("museum"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 1, explanation: 'mu-SE-um → o0o.' },
      { id: 'a2-u6-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit6_standard', 'PRE-UT-U6S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("understand"): Trọng âm rơi vào âm tiết nào?', options: ['0oo (âm 1)', 'o0o (âm 2)', 'oo0 (âm 3)'], answer: 2, explanation: 'un-der-STAND → oo0.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u07-vowel-matching',
    title: 'Listening A2 Unit 7: Nghe & ghép từ cùng nguyên âm (Kỳ nghỉ)',
    summary: 'Nghe 8 từ vựng và tìm từ có cùng nguyên âm tương ứng.',
    level: 'A2',
    accessTier: 'FREE',
    order: 27,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 1),
    transcript: `1. beach – sea (/iː/)
2. bike – climb (/aɪ/)
3. bought – caught (/ɔː/)
4. fresh – met (/e/)
5. group – fruit (/uː/)
6. jam – map (/æ/)
7. phone – coach (/əʊ/)
8. take – plane (/eɪ/)`,
    items: [
      { id: 'a2-u7-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("beach"): Từ nào có cùng nguyên âm?', options: ['sea', 'met', 'plane'], answer: 0, explanation: 'beach & sea cùng chứa âm /iː/.' },
      { id: 'a2-u7-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("bike"): Từ nào có cùng nguyên âm?', options: ['fruit', 'climb', 'coach'], answer: 1, explanation: 'bike & climb cùng chứa âm /aɪ/.' },
      { id: 'a2-u7-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("bought"): Từ nào có cùng nguyên âm?', options: ['caught', 'map', 'sea'], answer: 0, explanation: 'bought & caught cùng chứa âm /ɔː/.' },
      { id: 'a2-u7-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("fresh"): Từ nào có cùng nguyên âm?', options: ['fruit', 'met', 'climb'], answer: 1, explanation: 'fresh & met cùng chứa âm /e/.' },
      { id: 'a2-u7-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("group"): Từ nào có cùng nguyên âm?', options: ['fruit', 'coach', 'plane'], answer: 0, explanation: 'group & fruit cùng chứa âm /uː/.' },
      { id: 'a2-u7-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("jam"): Từ nào có cùng nguyên âm?', options: ['sea', 'map', 'caught'], answer: 1, explanation: 'jam & map cùng chứa âm /æ/.' },
      { id: 'a2-u7-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("phone"): Từ nào có cùng nguyên âm?', options: ['coach', 'plane', 'climb'], answer: 0, explanation: 'phone & coach cùng chứa âm /əʊ/.' },
      { id: 'a2-u7-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit7_standard', 'PRE-UT-U7S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("take"): Từ nào có cùng nguyên âm?', options: ['met', 'plane', 'fruit'], answer: 1, explanation: 'take & plane cùng chứa âm /eɪ/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u08-er-or-sounds',
    title: 'Listening A2 Unit 8: Phân biệt âm /ɜː/ (bird) & /ɔː/ (board)',
    summary: 'Nhận diện nguyên âm dài /ɜː/ và /ɔː/ qua 8 từ/cụm từ chủ đề Nhà cửa & Nội thất.',
    level: 'A2',
    accessTier: 'FREE',
    order: 28,
    audioUrl: '',
    transcript: `1. corner (/ɔː/)
2. chest of drawers (/ɔː/)
3. first (/ɜː/)
4. saw (/ɔː/)
5. wall (/ɔː/)
6. warm (/ɔː/)
7. were (/ɜː/)
8. world (/ɜː/)`,
    items: [
      { id: 'a2-u8-1', audioUrl: null, ttsText: 'corner', type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("corner"): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/ (bird)', '/ɔː/ (board)'], answer: 1, explanation: 'corner /ˈkɔː.nər/ chứa âm /ɔː/.' },
      { id: 'a2-u8-2', audioUrl: null, ttsText: 'chest of drawers', type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("chest of drawers"): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/', '/ɔː/'], answer: 1, explanation: 'drawers /drɔːz/ chứa âm /ɔː/.' },
      { id: 'a2-u8-3', audioUrl: null, ttsText: 'first', type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("first"): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/', '/ɔː/'], answer: 0, explanation: 'first /fɜːst/ chứa âm /ɜː/.' },
      { id: 'a2-u8-4', audioUrl: null, ttsText: 'saw', type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("saw"): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/', '/ɔː/'], answer: 1, explanation: 'saw /sɔː/ chứa âm /ɔː/.' },
      { id: 'a2-u8-5', audioUrl: null, ttsText: 'wall', type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("wall"): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/', '/ɔː/'], answer: 1, explanation: 'wall /wɔːl/ chứa âm /ɔː/.' },
      { id: 'a2-u8-6', audioUrl: null, ttsText: 'warm', type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("warm"): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/', '/ɔː/'], answer: 1, explanation: 'warm /wɔːm/ chứa âm /ɔː/.' },
      { id: 'a2-u8-7', audioUrl: null, ttsText: 'were', type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("were" - strong): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/', '/ɔː/'], answer: 0, explanation: 'were /wɜːr/ chứa âm /ɜː/.' },
      { id: 'a2-u8-8', audioUrl: null, ttsText: 'world', type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("world"): Chứa âm /ɜː/ hay /ɔː/?', options: ['/ɜː/', '/ɔː/'], answer: 0, explanation: 'world /wɜːld/ chứa âm /ɜː/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u09-s-sh-ch',
    title: 'Listening A2 Unit 9: Phân biệt /s/, /ʃ/ & /tʃ/',
    summary: 'Nghe 8 từ vựng về Quần áo & Mua sắm và phân biệt 3 phụ âm /s/, /ʃ/, /tʃ/.',
    level: 'A2',
    accessTier: 'FREE',
    order: 29,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 1),
    transcript: `1. change (/tʃ/)
2. cheese (/tʃ/)
3. sea (/s/)
4. chilli (/tʃ/)
5. sister (/s/)
6. shoes (/ʃ/)
7. socks (/s/)
8. shirt (/ʃ/)`,
    items: [
      { id: 'a2-u9-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("change"): Âm đầu là gì?', options: ['/s/ (sick)', '/ʃ/ (shower)', '/tʃ/ (chair)'], answer: 2, explanation: 'change /tʃeɪndʒ/ bắt đầu bằng /tʃ/.' },
      { id: 'a2-u9-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("cheese"): Âm đầu là gì?', options: ['/s/', '/ʃ/', '/tʃ/'], answer: 2, explanation: 'cheese /tʃiːz/ bắt đầu bằng /tʃ/.' },
      { id: 'a2-u9-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("sea"): Âm đầu là gì?', options: ['/s/', '/ʃ/', '/tʃ/'], answer: 0, explanation: 'sea /siː/ bắt đầu bằng /s/.' },
      { id: 'a2-u9-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("chilli"): Âm đầu là gì?', options: ['/s/', '/ʃ/', '/tʃ/'], answer: 2, explanation: 'chilli /ˈtʃɪl.i/ bắt đầu bằng /tʃ/.' },
      { id: 'a2-u9-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("sister"): Âm đầu là gì?', options: ['/s/', '/ʃ/', '/tʃ/'], answer: 0, explanation: 'sister /ˈsɪs.tər/ bắt đầu bằng /s/.' },
      { id: 'a2-u9-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("shoes"): Âm đầu là gì?', options: ['/s/', '/ʃ/', '/tʃ/'], answer: 1, explanation: 'shoes /ʃuːz/ bắt đầu bằng /ʃ/.' },
      { id: 'a2-u9-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("socks"): Âm đầu là gì?', options: ['/s/', '/ʃ/', '/tʃ/'], answer: 0, explanation: 'socks /sɒks/ bắt đầu bằng /s/.' },
      { id: 'a2-u9-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit9_standard', 'PRE-UT-U9S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("shirt"): Âm đầu là gì?', options: ['/s/', '/ʃ/', '/tʃ/'], answer: 1, explanation: 'shirt /ʃɜːt/ bắt đầu bằng /ʃ/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u10-schwa-sentences',
    title: 'Listening A2 Unit 10: Nghe âm /ə/ trong cụm từ chỉ số lượng',
    summary: 'Nhận diện âm /ə/ (a, of) trong các cụm a few, a lot of, a bit of.',
    level: 'A2',
    accessTier: 'FREE',
    order: 30,
    audioUrl: '',
    transcript: `1. He took a few photos. (1 âm /ə/: a)
2. There were a lot of people. (2 âm /ə/: a, of)
3. I want a bit of paper. (3 âm /ə/: a, of, -er)
4. There’s a lot of cake left. (2 âm /ə/: a, of)
5. We’ve got a few eggs. (1 âm /ə/: a)
6. I ate a bit of toast today. (3 âm /ə/: a, of, to-)
7. Mum’s got a lot of receipts here. (2 âm /ə/: a, of)
8. We looked at a few wallets. (1 âm /ə/: a)`,
    items: [
      { id: 'a2-u10-1', audioUrl: null, ttsText: 'He took a few photos.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("He took a few photos."): Từ nào chứa âm /ə/?', options: ['a', 'few', 'took'], answer: 0, explanation: 'Mạo từ "a" đọc lướt là /ə/.' },
      { id: 'a2-u10-2', audioUrl: null, ttsText: 'There were a lot of people.', type: 'FILL_BLANK', prompt: 'Câu 2: Điền 2 từ đọc lướt âm /ə/ (cách nhau dấu cách): "There were ___ lot ___ people."', answers: ['a of'], explanation: '"a" (/ə/) và "of" (/əv/) trong "a lot of".' },
      { id: 'a2-u10-3', audioUrl: null, ttsText: 'I want a bit of paper.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("I want a bit of paper."): Có bao nhiêu âm /ə/?', options: ['1 âm', '2 âm', '3 âm'], answer: 2, explanation: 'Có 3 âm /ə/: "a", "of" và đuôi "-er" của "paper".' },
      { id: 'a2-u10-4', audioUrl: null, ttsText: 'There’s a lot of cake left.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("There’s a lot of cake left."): Có bao nhiêu âm /ə/?', options: ['1 âm', '2 âm', '3 âm'], answer: 1, explanation: '2 âm /ə/ nằm ở "a" và "of".' },
      { id: 'a2-u10-5', audioUrl: null, ttsText: 'We’ve got a few eggs.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("We’ve got a few eggs."): Từ nào chứa âm /ə/?', options: ['got', 'a', 'eggs'], answer: 1, explanation: '"a" đọc là /ə/.' },
      { id: 'a2-u10-6', audioUrl: null, ttsText: 'I ate a bit of toast today.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("I ate a bit of toast today."): Có bao nhiêu âm /ə/?', options: ['2 âm', '3 âm', '4 âm'], answer: 1, explanation: '3 âm /ə/: "a", "of" và "to-" trong "today".' },
      { id: 'a2-u10-7', audioUrl: null, ttsText: 'Mum’s got a lot of receipts here.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("Mum’s got a lot of receipts here."): Có bao nhiêu âm /ə/?', options: ['1 âm', '2 âm', '3 âm'], answer: 1, explanation: '2 âm /ə/ ở "a" và "of".' },
      { id: 'a2-u10-8', audioUrl: null, ttsText: 'We looked at a few wallets.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("We looked at a few wallets."): Từ nào được đánh dấu âm /ə/?', options: ['a', 'few', 'looked'], answer: 0, explanation: 'Mạo từ "a" đọc lướt là /ə/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u11-cup-coffee',
    title: 'Listening A2 Unit 11: Phân biệt âm /ʌ/ (mushroom) & /ɒ/ (coffee)',
    summary: 'Nghe 8 từ vựng và phân biệt nguyên âm ngắn /ʌ/ và /ɒ/.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 31,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 1),
    transcript: `1. cup (/ʌ/)
2. what (/ɒ/)
3. one (/ʌ/ hoặc /ɒ/ - trong đáp án Prepare là /ɒ/ hoặc UK /wʌn/; theo đáp án Unit 11: 1 /ʌ/, 2 /ɒ/, 3 /ɒ/, 4 /ʌ/, 5 /ɒ/, 6 /ɒ/, 7 /ʌ/, 8 /ɒ/)
4. much (/ʌ/)
5. socks (/ɒ/)
6. cross (/ɒ/)
7. curry (/ʌ/)
8. want (/ɒ/)`,
    items: [
      { id: 'a2-u11-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("cup"): Nguyên âm là gì?', options: ['/ʌ/ (mushroom)', '/ɒ/ (coffee)'], answer: 0, explanation: 'cup /kʌp/ chứa âm /ʌ/.' },
      { id: 'a2-u11-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("what"): Nguyên âm là gì?', options: ['/ʌ/', '/ɒ/'], answer: 1, explanation: 'what /wɒt/ chứa âm /ɒ/.' },
      { id: 'a2-u11-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("one" - theo đáp án Unit 11): Nguyên âm là gì?', options: ['/ʌ/', '/ɒ/'], answer: 1, explanation: 'Đáp án Unit 11 Test chọn /ɒ/ (hoặc biến thể giọng).' },
      { id: 'a2-u11-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("much"): Nguyên âm là gì?', options: ['/ʌ/', '/ɒ/'], answer: 0, explanation: 'much /mʌtʃ/ chứa âm /ʌ/.' },
      { id: 'a2-u11-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("socks"): Nguyên âm là gì?', options: ['/ʌ/', '/ɒ/'], answer: 1, explanation: 'socks /sɒks/ chứa âm /ɒ/.' },
      { id: 'a2-u11-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("cross"): Nguyên âm là gì?', options: ['/ʌ/', '/ɒ/'], answer: 1, explanation: 'cross /krɒs/ chứa âm /ɒ/.' },
      { id: 'a2-u11-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("curry"): Nguyên âm là gì?', options: ['/ʌ/', '/ɒ/'], answer: 0, explanation: 'curry /ˈkʌr.i/ chứa âm /ʌ/.' },
      { id: 'a2-u11-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit11_standard', 'PRE-UT-U11S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("want"): Nguyên âm là gì?', options: ['/ʌ/', '/ɒ/'], answer: 1, explanation: 'want /wɒnt/ chứa âm /ɒ/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u12-superlatives-stress',
    title: 'Listening A2 Unit 12: Trọng âm cụm so sánh nhất (Superlatives)',
    summary: 'Nghe 8 cụm so sánh nhất và chọn đúng mẫu nhịp điệu (o0, o0o, o0oo, ooo0o).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 32,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 1),
    transcript: `1. the most exciting (ooo0o)
2. the friendliest (o0oo)
3. the cleverest (o0oo)
4. the worst (o0)
5. the quickest (o0o)
6. the nicest (o0o)
7. the most expensive (ooo0o)
8. the biggest (o0o)`,
    items: [
      { id: 'a2-u12-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("the most exciting"): Mẫu trọng âm đúng?', options: ['o0oo', 'o0o', 'ooo0o'], answer: 2, explanation: 'the most ex-CI-ting → ooo0o.' },
      { id: 'a2-u12-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("the friendliest"): Mẫu trọng âm đúng?', options: ['o0oo', 'o0o', 'ooo0o'], answer: 0, explanation: 'the FRIEND-li-est → o0oo.' },
      { id: 'a2-u12-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("the cleverest"): Mẫu trọng âm đúng?', options: ['o0o', 'o0oo', 'ooo0o'], answer: 1, explanation: 'the CLE-ver-est → o0oo.' },
      { id: 'a2-u12-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("the worst"): Mẫu trọng âm đúng?', options: ['o0', 'o0o', 'o0oo'], answer: 0, explanation: 'the WORST → o0.' },
      { id: 'a2-u12-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("the quickest"): Mẫu trọng âm đúng?', options: ['o0', 'o0o', 'o0oo'], answer: 1, explanation: 'the QUICK-est → o0o.' },
      { id: 'a2-u12-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("the nicest"): Mẫu trọng âm đúng?', options: ['o0', 'o0o', 'o0oo'], answer: 1, explanation: 'the NI-cest → o0o.' },
      { id: 'a2-u12-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("the most expensive"): Mẫu trọng âm đúng?', options: ['o0oo', 'o0o', 'ooo0o'], answer: 2, explanation: 'the most ex-PEN-sive → ooo0o.' },
      { id: 'a2-u12-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit12_standard', 'PRE-UT-U12S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("the biggest"): Mẫu trọng âm đúng?', options: ['o0', 'o0o', 'o0oo'], answer: 1, explanation: 'the BIG-gest → o0o.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u13-silent-consonants',
    title: 'Listening A2 Unit 13: Phụ âm câm (Silent consonants)',
    summary: 'Nghe 8 từ thông dụng và nhận diện chữ cái phụ âm câm không được phát âm.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 33,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 1),
    transcript: `1. should (l câm)
2. half (l câm)
3. listen (t câm)
4. knife (k câm)
5. would (l câm)
6. talk (l câm)
7. walk (l câm)
8. wrong (w câm)`,
    items: [
      { id: 'a2-u13-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("should"): Chữ cái nào bị câm?', options: ['h', 'l', 'd'], answer: 1, explanation: 'should /ʃʊd/ — chữ l không đọc.' },
      { id: 'a2-u13-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("half"): Chữ cái nào bị câm?', options: ['h', 'l', 'f'], answer: 1, explanation: 'half /hɑːf/ — chữ l câm.' },
      { id: 'a2-u13-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("listen"): Chữ cái nào bị câm?', options: ['s', 't', 'n'], answer: 1, explanation: 'listen /ˈlɪs.ən/ — chữ t câm.' },
      { id: 'a2-u13-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("knife"): Chữ cái nào bị câm?', options: ['k', 'n', 'f'], answer: 0, explanation: 'knife /naɪf/ — chữ k đứng trước n luôn câm.' },
      { id: 'a2-u13-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("would"): Chữ cái nào bị câm?', options: ['w', 'l', 'd'], answer: 1, explanation: 'would /wʊd/ — chữ l câm.' },
      { id: 'a2-u13-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("talk"): Chữ cái nào bị câm?', options: ['t', 'l', 'k'], answer: 1, explanation: 'talk /tɔːk/ — chữ l câm.' },
      { id: 'a2-u13-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("walk"): Chữ cái nào bị câm?', options: ['w', 'l', 'k'], answer: 1, explanation: 'walk /wɔːk/ — chữ l câm.' },
      { id: 'a2-u13-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit13_standard', 'PRE-UT-U13S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("wrong"): Chữ cái nào bị câm?', options: ['w', 'r', 'g'], answer: 0, explanation: 'wrong /rɒŋ/ — chữ w đứng trước r bị câm.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u14-compound-nouns-stress',
    title: 'Listening A2 Unit 14: Trọng âm danh từ ghép (Địa điểm trong thành phố)',
    summary: 'Nghe 8 danh từ ghép 2 từ chỉ địa điểm và xác định từ nào mang trọng âm chính.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 34,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 1),
    transcript: `1. BUS station
2. CYCLE tour
3. PETROL station
4. POLICE station
5. POST office
6. SPORTS centre
7. town CENTRE
8. WALKING tour`,
    items: [
      { id: 'a2-u14-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("bus station"): Từ nào được nhấn mạnh?', options: ['bus', 'station'], answer: 0, explanation: 'BUS station — nhấn từ đầu.' },
      { id: 'a2-u14-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("cycle tour"): Từ nào được nhấn mạnh?', options: ['cycle', 'tour'], answer: 0, explanation: 'CYCLE tour — nhấn từ đầu.' },
      { id: 'a2-u14-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("petrol station"): Từ nào được nhấn mạnh?', options: ['petrol', 'station'], answer: 0, explanation: 'PETROL station — nhấn từ đầu.' },
      { id: 'a2-u14-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("police station"): Từ nào được nhấn mạnh?', options: ['police', 'station'], answer: 0, explanation: 'poLICE station — nhấn từ "police".' },
      { id: 'a2-u14-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("post office"): Từ nào được nhấn mạnh?', options: ['post', 'office'], answer: 0, explanation: 'POST office — nhấn từ đầu.' },
      { id: 'a2-u14-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("sports centre"): Từ nào được nhấn mạnh?', options: ['sports', 'centre'], answer: 0, explanation: 'SPORTS centre — nhấn từ đầu.' },
      { id: 'a2-u14-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("town centre"): Từ nào được nhấn mạnh?', options: ['town', 'centre'], answer: 1, explanation: 'town CENtre — ngoại lệ nhấn từ thứ hai!' },
      { id: 'a2-u14-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit14_standard', 'PRE-UT-U14S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("walking tour"): Từ nào được nhấn mạnh?', options: ['walking', 'tour'], answer: 0, explanation: 'WALKING tour — nhấn từ đầu.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u15-rising-falling-intonation',
    title: 'Listening A2 Unit 15: Ngữ điệu lên (Rising) & xuống (Falling)',
    summary: 'Phân biệt ngữ điệu cuối câu trần thuật (Falling) và câu hỏi Yes/No thì Quá khứ tiếp diễn (Rising).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 35,
    audioUrl: '',
    transcript: `1. My sister was watching TV. → Falling (F)
2. Lucy wasn’t playing football. → Falling (F)
3. Was it snowing this morning? → Rising (R)
4. We weren’t playing computer games. → Falling (F)
5. Were they running in the park? → Rising (R)
6. Were you listening to Spotify? → Rising (R)
7. Sasha and Chris were talking. → Falling (F)
8. Was she dancing at the party last night? → Rising (R)`,
    items: [
      { id: 'a2-u15-1', audioUrl: null, ttsText: 'My sister was watching TV.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("My sister was watching TV."): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu khẳng định kết thúc bằng ngữ điệu xuống (F).' },
      { id: 'a2-u15-2', audioUrl: null, ttsText: 'Lucy wasn’t playing football.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("Lucy wasn’t playing football."): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu phủ định kết thúc bằng ngữ điệu xuống (F).' },
      { id: 'a2-u15-3', audioUrl: null, ttsText: 'Was it snowing this morning?', type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("Was it snowing this morning?"): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No luôn lên giọng ở cuối câu (R).' },
      { id: 'a2-u15-4', audioUrl: null, ttsText: 'We weren’t playing computer games.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("We weren’t playing computer games."): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu trần thuật xuống giọng ở cuối (F).' },
      { id: 'a2-u15-5', audioUrl: null, ttsText: 'Were they running in the park?', type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("Were they running in the park?"): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No lên giọng ở cuối (R).' },
      { id: 'a2-u15-6', audioUrl: null, ttsText: 'Were you listening to Spotify?', type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("Were you listening to Spotify?"): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No lên giọng ở cuối (R).' },
      { id: 'a2-u15-7', audioUrl: null, ttsText: 'Sasha and Chris were talking.', type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("Sasha and Chris were talking."): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu trần thuật xuống giọng ở cuối (F).' },
      { id: 'a2-u15-8', audioUrl: null, ttsText: 'Was she dancing at the party last night?', type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("Was she dancing at the party last night?"): Ngữ điệu cuối câu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No lên giọng ở cuối (R).' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u16-oo-sounds',
    title: 'Listening A2 Unit 16: Phân biệt âm /uː/ (boot) & /ʊ/ (look)',
    summary: 'Nghe 8 từ chứa "oo" và phân biệt âm dài /uː/ với âm ngắn /ʊ/.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 36,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 1),
    transcript: `1. book (/ʊ/)
2. cook (/ʊ/)
3. moon (/uː/)
4. good (/ʊ/)
5. foot (/ʊ/)
6. room (/uː/)
7. zoo (/uː/)
8. wood (/ʊ/)`,
    items: [
      { id: 'a2-u16-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("book"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/ (boot)', '/ʊ/ (look)'], answer: 1, explanation: 'book /bʊk/ chứa âm ngắn /ʊ/.' },
      { id: 'a2-u16-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("cook"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'cook /kʊk/ chứa âm ngắn /ʊ/.' },
      { id: 'a2-u16-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("moon"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/', '/ʊ/'], answer: 0, explanation: 'moon /muːn/ chứa âm dài /uː/.' },
      { id: 'a2-u16-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("good"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'good /ɡʊd/ chứa âm ngắn /ʊ/.' },
      { id: 'a2-u16-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("foot"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'foot /fʊt/ chứa âm ngắn /ʊ/.' },
      { id: 'a2-u16-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("room"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/', '/ʊ/'], answer: 0, explanation: 'room /ruːm/ chứa âm dài /uː/.' },
      { id: 'a2-u16-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("zoo"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/', '/ʊ/'], answer: 0, explanation: 'zoo /zuː/ chứa âm dài /uː/.' },
      { id: 'a2-u16-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit16_standard', 'PRE-UT-U16S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("wood"): Chứa âm /uː/ hay /ʊ/?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'wood /wʊd/ chứa âm ngắn /ʊ/.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u17-going-to-stress',
    title: 'Listening A2 Unit 17: Trọng âm câu với "going to"',
    summary: 'Nghe 8 câu dùng "going to" và nhận diện các từ mang trọng âm chính trong câu.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 37,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 1),
    transcript: `1. Are you GOING to GO to the CONCERT? (3)
2. TOM’S GOING to CLEAN his ROOM. (4)
3. They AREN’T GOING to STUDY TONIGHT. (4)
4. Is he GOING to MAKE a CUP of TEA? (4)
5. He’s GOING to PHONE his FRIEND. (3)
6. WHEN are they GOING to COME? (3)
7. We’re GOING to VISIT our GRANDPARENTS. (3)
8. I’m GOING to ASK the TEACHER. (3)`,
    items: [
      { id: 'a2-u17-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 1), type: 'FILL_BLANK', prompt: 'Câu 1: Nghe và điền 1 danh từ cuối câu: "Are you going to go to the ___?"', answers: ['concert'], explanation: 'Từ mang trọng âm cuối là "concert".' },
      { id: 'a2-u17-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 2), type: 'FILL_BLANK', prompt: 'Câu 2: Nghe và điền động từ chính: "Tom’s going to ___ his room."', answers: ['clean'], explanation: 'Tom’s going to clean his room.' },
      { id: 'a2-u17-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 3), type: 'FILL_BLANK', prompt: 'Câu 3: Nghe và điền từ chỉ thời gian: "They aren’t going to study ___."', answers: ['tonight'], explanation: 'They aren’t going to study tonight.' },
      { id: 'a2-u17-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 4), type: 'FILL_BLANK', prompt: 'Câu 4: Nghe và điền đồ uống: "Is he going to make a cup of ___?"', answers: ['tea'], explanation: 'Is he going to make a cup of tea?' },
      { id: 'a2-u17-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 5), type: 'FILL_BLANK', prompt: 'Câu 5: Nghe và điền 1 từ: "He’s going to ___ his friend."', answers: ['phone'], explanation: 'He’s going to phone his friend.' },
      { id: 'a2-u17-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("When are they going to come?"): Có mấy từ được nhấn trọng âm?', options: ['2 từ', '3 từ', '4 từ'], answer: 1, explanation: '3 từ nhấn: WHEN, GOING, COME.' },
      { id: 'a2-u17-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 7), type: 'FILL_BLANK', prompt: 'Câu 7: Nghe và điền từ: "We’re going to visit our ___."', answers: ['grandparents'], explanation: 'We’re going to visit our grandparents.' },
      { id: 'a2-u17-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit17_standard', 'PRE-UT-U17S', 8), type: 'FILL_BLANK', prompt: 'Câu 8: Nghe và điền từ: "I’m going to ask the ___."', answers: ['teacher'], explanation: 'I’m going to ask the teacher.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u18-intonation-reactions',
    title: 'Listening A2 Unit 18: Ngữ điệu đồng ý & từ chối gợi ý',
    summary: 'Nghe 8 câu phản hồi gợi ý và phân biệt ngữ điệu hào hứng (↗) với không đồng ý/chấp nhận nhẹ (↘).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 38,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 1),
    transcript: `1. No, that’s not a good idea. (↘)
2. Great! (↗)
3. Good one! (↗)
4. OK. (↘)
5. You’re right! (↗)
6. No, I don’t think so. (↘)
7. Sounds good! (↗)
8. Cool! (↗)`,
    items: [
      { id: 'a2-u18-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("No, that’s not a good idea."): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗ (hào hứng)', 'Xuống ↘ (không đồng ý)'], answer: 1, explanation: 'Phản đối ý kiến → ngữ điệu đi xuống ↘.' },
      { id: 'a2-u18-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("Great!"): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗', 'Xuống ↘'], answer: 0, explanation: 'Tán thành hào hứng → ngữ điệu đi lên ↗.' },
      { id: 'a2-u18-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("Good one!"): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗', 'Xuống ↘'], answer: 0, explanation: 'Good one! → lên giọng hào hứng ↗.' },
      { id: 'a2-u18-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("OK."): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗', 'Xuống ↘'], answer: 1, explanation: 'OK. (đồng ý bình thường) → xuống giọng ↘.' },
      { id: 'a2-u18-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("You’re right!"): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗', 'Xuống ↘'], answer: 0, explanation: 'You’re right! → lên giọng nhiệt tình ↗.' },
      { id: 'a2-u18-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("No, I don’t think so."): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗', 'Xuống ↘'], answer: 1, explanation: 'Từ chối → xuống giọng ↘.' },
      { id: 'a2-u18-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("Sounds good!"): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗', 'Xuống ↘'], answer: 0, explanation: 'Sounds good! → lên giọng ↗.' },
      { id: 'a2-u18-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit18_standard', 'PRE-UT-U18S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("Cool!"): Ngữ điệu lên (↗) hay xuống (↘)?', options: ['Lên ↗', 'Xuống ↘'], answer: 0, explanation: 'Cool! → lên giọng hào hứng ↗.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u19-have-to-stress',
    title: 'Listening A2 Unit 19: Trọng âm câu với "have to / has to"',
    summary: 'Nghe 8 câu diễn tả nghĩa vụ (have to / has to) và điền từ mang trọng âm chính.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 39,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 1),
    transcript: `1. We HAVE to DO our HOMEWORK. (3)
2. DAD HAS to CLEAN the KITCHEN. (4)
3. DO you HAVE to go SHOPPING TOMORROW? (4)
4. She DOESN’T HAVE to SHARE a BEDROOM. (4)
5. SASHA HAS to GO NOW. (4)
6. DO we HAVE to bring SNACKS? (3)
7. We DON’T HAVE to WRITE a STORY. (4)
8. MATT HAS to PAY TODAY. (4)`,
    items: [
      { id: 'a2-u19-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 1), type: 'FILL_BLANK', prompt: 'Câu 1: Nghe và điền danh từ cuối câu: "We have to do our ___."', answers: ['homework'], explanation: 'We have to do our homework.' },
      { id: 'a2-u19-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 2), type: 'FILL_BLANK', prompt: 'Câu 2: Nghe và điền nơi chốn: "Dad has to clean the ___."', answers: ['kitchen'], explanation: 'Dad has to clean the kitchen.' },
      { id: 'a2-u19-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 3), type: 'FILL_BLANK', prompt: 'Câu 3: Nghe và điền từ chỉ thời gian: "Do you have to go shopping ___?"', answers: ['tomorrow'], explanation: 'Do you have to go shopping tomorrow?' },
      { id: 'a2-u19-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 4), type: 'FILL_BLANK', prompt: 'Câu 4: Nghe và điền 1 từ: "She doesn’t have to share a ___."', answers: ['bedroom'], explanation: 'She doesn’t have to share a bedroom.' },
      { id: 'a2-u19-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 5), type: 'FILL_BLANK', prompt: 'Câu 5: Nghe và điền 1 từ: "Sasha has to go ___."', answers: ['now'], explanation: 'Sasha has to go now.' },
      { id: 'a2-u19-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 6), type: 'FILL_BLANK', prompt: 'Câu 6: Nghe và điền món ăn nhẹ: "Do we have to bring ___?"', answers: ['snacks'], explanation: 'Do we have to bring snacks?' },
      { id: 'a2-u19-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 7), type: 'FILL_BLANK', prompt: 'Câu 7: Nghe và điền 1 từ: "We don’t have to write a ___."', answers: ['story'], explanation: 'We don’t have to write a story.' },
      { id: 'a2-u19-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit19_standard', 'PRE-UT-U19S', 8), type: 'FILL_BLANK', prompt: 'Câu 8: Nghe và điền 1 từ: "Matt has to pay ___."', answers: ['today'], explanation: 'Matt has to pay today.' },
    ],
  },
  {
    slug: 'prepare-a2-listen-u20-i-ai-sounds',
    title: 'Listening A2 Unit 20: Phân biệt âm /ɪ/ (big) & /aɪ/ (white)',
    summary: 'Nghe 8 từ vựng chứa chữ cái "i" và phân biệt âm ngắn /ɪ/ với nguyên âm đôi /aɪ/.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 40,
    audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 1),
    transcript: `1. child (/aɪ/)
2. find (/aɪ/)
3. fit (/ɪ/)
4. kind (/aɪ/)
5. milk (/ɪ/)
6. night (/aɪ/)
7. quite (/aɪ/)
8. sing (/ɪ/)`,
    items: [
      { id: 'a2-u20-1', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("child"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/ (big)', '/aɪ/ (white)'], answer: 1, explanation: 'child /tʃaɪld/ chứa âm /aɪ/.' },
      { id: 'a2-u20-2', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("find"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/', '/aɪ/'], answer: 1, explanation: 'find /faɪnd/ chứa âm /aɪ/.' },
      { id: 'a2-u20-3', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("fit"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/', '/aɪ/'], answer: 0, explanation: 'fit /fɪt/ chứa âm /ɪ/.' },
      { id: 'a2-u20-4', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("kind"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/', '/aɪ/'], answer: 1, explanation: 'kind /kaɪnd/ chứa âm /aɪ/.' },
      { id: 'a2-u20-5', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("milk"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/', '/aɪ/'], answer: 0, explanation: 'milk /mɪlk/ chứa âm /ɪ/.' },
      { id: 'a2-u20-6', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("night"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/', '/aɪ/'], answer: 1, explanation: 'night /naɪt/ chứa âm /aɪ/.' },
      { id: 'a2-u20-7', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("quite"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/', '/aɪ/'], answer: 1, explanation: 'quite /kwaɪt/ chứa âm /aɪ/.' },
      { id: 'a2-u20-8', audioUrl: m2('10 Tests & Test Generator/Prepare_2ed_2_Unit20_standard', 'SRE-UT-U20S', 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("sing"): Chứa âm /ɪ/ hay /aɪ/?', options: ['/ɪ/', '/aɪ/'], answer: 0, explanation: 'sing /sɪŋ/ chứa âm /ɪ/.' },
    ],
  },
];

export const prepareL2Speaking = [
  {
    slug: 'prepare-a2-speak-01-giving-opinions',
    title: 'Speaking A2 1: Nêu ý kiến & sở thích cá nhân',
    summary: 'Luyện nói về sở thích, so sánh lựa chọn với like/love/prefer và giải thích lý do bằng because (Prepare L2 Speaking 1).',
    level: 'A2',
    accessTier: 'FREE',
    order: 21,
    keyLanguage: [
      { group: 'Nói thích & không thích', phrases: ['I like … / I don’t like …', 'I love … / I prefer …', 'I like … best.', 'My favourite (sport / music) is …'] },
      { group: 'Dùng V-ing & So sánh', phrases: ['I like / love / prefer going shopping with friends.', 'I prefer history to geography.', 'I think … is fun / interesting / exciting.'] },
      { group: 'Đưa ra lý do', phrases: ['I love football because it’s very exciting.', 'I don’t like watching TV because it’s boring.'] },
    ],
    sampleTitle: 'Bài nói mẫu của Sara',
    sampleText: 'I like lots of sports. I think tennis is great and I like volleyball. My favourite sport is football because it’s very exciting. In the evening, I don’t like watching TV because it’s boring. I prefer listening to music. I like rock music best. I like going shopping because I love buying new clothes. I prefer going shopping with friends because it’s fun.',
    practiceItems: [
      { id: 'a2-s1-1', promptVi: 'Nói môn thể thao yêu thích nhất và lý do', targetEn: 'My favourite sport is football because it is very exciting', hint: 'Dùng "My favourite sport is ... because ..."' },
      { id: 'a2-s1-2', promptVi: 'Nói bạn thích nghe nhạc hơn xem TV vào buổi tối', targetEn: 'In the evening I do not like watching TV I prefer listening to music', hint: 'Dùng "prefer ... + V-ing"' },
      { id: 'a2-s1-3', promptVi: 'So sánh thích môn Lịch sử hơn Địa lý', targetEn: 'I prefer history to geography because it is interesting', hint: 'Cấu trúc "prefer A to B"' },
      { id: 'a2-s1-4', promptVi: 'Nói bạn thích đi mua sắm cùng bạn bè vì rất vui', targetEn: 'I prefer going shopping with friends because it is fun', hint: 'Dùng "prefer going shopping with friends"' },
    ],
  },
  {
    slug: 'prepare-a2-speak-02-giving-presentation',
    title: 'Speaking A2 2: Thuyết trình về một nhân vật lịch sử',
    summary: 'Giới thiệu bản thân, trình bày tiểu sử nhân vật quá khứ với and/but/however/also/too và kết thúc bài thuyết trình (Prepare L2 Speaking 2).',
    level: 'A2',
    accessTier: 'FREE',
    order: 22,
    keyLanguage: [
      { group: 'Mở đầu bài thuyết trình', phrases: ['Hello. My name’s …', 'Today, I’d like to talk to you about …', 'I want to talk about …'] },
      { group: 'Kể sự kiện quá khứ & nối ý', phrases: ['He was born in South Africa in 1918.', 'At that time, life was difficult.', 'However, people listened to him.', 'He also helped his country.'] },
      { group: 'Kết thúc & mời đặt câu hỏi', phrases: ['Thank you for listening.', 'Are there any questions?'] },
    ],
    sampleTitle: 'Bài thuyết trình mẫu về Nelson Mandela (Jamie)',
    sampleText: 'Hello, my name’s Jamie. Today, I’d like to talk to you about Nelson Mandela. He was born in South Africa in 1918. At that time, life was difficult for black people in South Africa. Mandela wanted to change his country. He spent 27 years in prison. However, people listened to him and started to change their ideas. Mandela came out of prison and in 1994 he became the first black president of the country. Nelson Mandela was important because he changed people’s ideas and he also helped his country to change in a peaceful way. Thank you for listening. Are there any questions?',
    practiceItems: [
      { id: 'a2-s2-1', promptVi: 'Chào khán giả và giới thiệu chủ đề thuyết trình', targetEn: 'Hello my name is Jamie today I would like to talk about Nelson Mandela', hint: 'Dùng "Today, I would like to talk about..."' },
      { id: 'a2-s2-2', promptVi: 'Nói năm sinh và nơi sinh của nhân vật', targetEn: 'He was born in South Africa in 1918', hint: 'Dùng "He was born in..."' },
      { id: 'a2-s2-3', promptVi: 'Dùng "However" để nêu sự thay đổi tích cực', targetEn: 'However people listened to him and started to change their ideas', hint: 'Bắt đầu câu bằng "However,"' },
      { id: 'a2-s2-4', promptVi: 'Cảm ơn người nghe và hỏi xem có câu hỏi nào không', targetEn: 'Thank you for listening are there any questions', hint: 'Dùng "Thank you for listening. Are there any questions?"' },
    ],
  },
  {
    slug: 'prepare-a2-speak-03-telling-a-story',
    title: 'Speaking A2 3: Kể lại một câu chuyện đã xảy ra',
    summary: 'Kể chuyện quá khứ theo trình tự First/Then/Finally kèm từ đệm (Well, Anyway) và câu cảm thán (Prepare L2 Speaking 3).',
    level: 'A2',
    accessTier: 'FREE',
    order: 23,
    keyLanguage: [
      { group: 'Bối cảnh & thời gian', phrases: ['Two years ago, I was in France on holiday.', 'Last Monday / Saturday, …', 'The weather was really hot.'] },
      { group: 'Trình tự sự kiện', phrases: ['First, I walked to the beach.', 'Then, I left my towel and clothes.', 'Finally / In the end, I found my towel.'] },
      { group: 'Tạo sự lôi cuốn', phrases: ['Well, … / Anyway, …', 'Guess what? / Can you believe it?', 'Luckily, … / It was really annoying!'] },
    ],
    sampleTitle: 'Câu chuyện đi biển của Amy',
    sampleText: 'Two years ago, I was in France, on holiday. It was a hot day and I decided to go swimming in the sea. First, I walked to the beach and changed into my swimming costume. Then, I left my towel and clothes on the beach, and ran into the sea. Well, the water was lovely! I swam for about an hour, then I walked back up the beach. Guess what? My clothes and towel weren’t there! I was really angry! Luckily, I found my towel in the end, so I put it round me and went back to my hotel. But I never found my clothes! It was really annoying!',
    practiceItems: [
      { id: 'a2-s3-1', promptVi: 'Mở đầu kể thời gian, địa điểm và thời tiết', targetEn: 'Two years ago I was in France on holiday and it was a hot day', hint: 'Dùng "Two years ago..."' },
      { id: 'a2-s3-2', promptVi: 'Kể bước đầu tiên với "First"', targetEn: 'First I walked to the beach and changed into my swimming costume', hint: 'Bắt đầu với "First,"' },
      { id: 'a2-s3-3', promptVi: 'Tạo bất ngờ bằng câu hỏi "Guess what?"', targetEn: 'Guess what my clothes and towel were not there', hint: 'Dùng "Guess what?"' },
      { id: 'a2-s3-4', promptVi: 'Kết thúc và nêu cảm xúc với "Luckily"', targetEn: 'Luckily I found my towel in the end', hint: 'Dùng "Luckily, ... in the end"' },
    ],
  },
  {
    slug: 'prepare-a2-speak-04-describing-picture',
    title: 'Speaking A2 4: Miêu tả tranh & ngoại hình người',
    summary: 'Miêu tả vị trí (on the left/in the middle), hành động với Hiện tại tiếp diễn và ngoại hình nhân vật (Prepare L2 Speaking 4).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 24,
    keyLanguage: [
      { group: 'Giới thiệu bức tranh & vị trí', phrases: ['The picture shows a boy with his parents in a shoe shop.', 'On the left / On the right / In the middle', 'behind them / next to'] },
      { group: 'Hành động (Hiện tại tiếp diễn)', phrases: ['She’s showing the boy a shoe.', 'He’s holding a different shoe.', 'The mum and dad are both smiling.'] },
      { group: 'Ngoại hình & Phỏng đoán', phrases: ['He’s tall and he’s got short, dark hair.', 'She’s got fair hair.', 'I think maybe the boy is choosing some new shoes.'] },
    ],
    sampleTitle: 'Bài miêu tả bức tranh cửa hàng giày (Eva)',
    sampleText: 'The picture shows a boy with his parents in a shoe shop. I think maybe the boy is choosing some new shoes. On the left I can see the boy’s mum. She’s got fair hair and she’s wearing a top and white trousers. She’s showing the boy a shoe. The boy’s dad is in the middle. He’s tall and he’s got short, dark hair. He’s also holding a shoe. The mum and dad are both smiling. The boy is on the right. He’s holding a different shoe. He’s wearing a white shirt and he isn’t smiling. There’s a shelf on the left with some shoes on and there are lots of different shoes behind them.',
    practiceItems: [
      { id: 'a2-s4-1', promptVi: 'Giới thiệu tổng quan bức tranh chụp ở đâu', targetEn: 'The picture shows a boy with his parents in a shoe shop', hint: 'Dùng "The picture shows..."' },
      { id: 'a2-s4-2', promptVi: 'Miêu tả người mẹ ở bên trái và mái tóc vàng', targetEn: 'On the left I can see his mum she has got fair hair', hint: 'Dùng "On the left..."' },
      { id: 'a2-s4-3', promptVi: 'Miêu tả người bố đứng ở giữa', targetEn: 'His dad is in the middle and he is holding a shoe', hint: 'Dùng "in the middle" + V-ing' },
      { id: 'a2-s4-4', promptVi: 'Phỏng đoán tình huống trong tranh', targetEn: 'I think maybe the boy is choosing some new shoes', hint: 'Dùng "I think maybe..."' },
    ],
  },
  {
    slug: 'prepare-a2-speak-05-ordering-food',
    title: 'Speaking A2 5: Gọi món & hỏi thành phần tại nhà hàng',
    summary: 'Hội thoại gọi món, hỏi món ăn có thịt/hạt không, nói mình ăn chay hoặc bị dị ứng (Prepare L2 Speaking 5).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 25,
    keyLanguage: [
      { group: 'Gọi món ăn & đồ uống', phrases: ['I’d like a / the …, please.', 'I’ll have the meatballs, please.', 'Can I have a side salad, please?', 'Just some water for me, please.'] },
      { group: 'Hỏi thành phần & chế độ ăn', phrases: ['Does the Pizza Romana have meat in it?', 'What does it come with?', 'I’m a vegetarian.', 'I’m allergic to nuts / eggs.'] },
      { group: 'Câu của nhân viên phục vụ', phrases: ['Are you ready to order?', 'What would you like?', 'Would you like anything to drink?'] },
    ],
    sampleTitle: 'Hội thoại tại nhà hàng (Jenna & Tara)',
    sampleText: 'Waitress: Hello. Are you ready to order? Tara: Yes, we are. Waitress: OK. So, what would you like? Jenna: I’ll have the meatballs, please. Waitress: One meatballs. With chips or rice? Jenna: Rice, please, and can I have a side salad? Waitress: Of course. And for you? Tara: Does the Pizza Romana have meat in it? I’m a vegetarian. Waitress: No, it doesn’t have meat in it. Tara: Great. I’d like a Pizza Romana, please. What does it come with? Waitress: It comes with chips or a side salad. Tara: Oh, I’d like a side salad, please. Waitress: Would you like anything to drink? Jenna: I’d like a cola, please. Tara: And just some water for me, please.',
    practiceItems: [
      { id: 'a2-s5-1', promptVi: 'Gọi món thịt viên kèm cơm và salad', targetEn: 'I will have the meatballs with rice and a side salad please', hint: 'Dùng "I will have..."' },
      { id: 'a2-s5-2', promptVi: 'Hỏi xem món pizza có thịt không và nói bạn ăn chay', targetEn: 'Does the pizza have meat in it I am a vegetarian', hint: 'Dùng "Does ... have meat in it?"' },
      { id: 'a2-s5-3', promptVi: 'Hỏi món ăn được phục vụ kèm với gì', targetEn: 'What does it come with', hint: 'Dùng "What does it come with?"' },
      { id: 'a2-s5-4', promptVi: 'Gọi nước lọc cho mình', targetEn: 'Just some water for me please', hint: 'Dùng "Just some water for me, please"' },
    ],
  },
];
