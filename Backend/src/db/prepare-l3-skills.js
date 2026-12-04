// Dữ liệu Nghe (Listening) & Nói (Speaking) trích xuất từ Cambridge Prepare 2e Level 3 (A2 Key for Schools).
// Tất cả 20 bài Nghe đều sử dụng file .mp3 thật trong `Prepare 2e Level 3/12 Tests/` qua `/media/prepare-l3/...`.

const m3pre = (dir, u, n) =>
  `/media/prepare-l3/${encodeURI(dir)}/PRE-UT-U${u}S_ex.5-0${n}.mp3`;

const m3tg = (dir, u, n) =>
  `/media/prepare-l3/${encodeURI(dir)}/TG3-U${String(u).padStart(2, '0')}_0${n}.mp3`;

export const prepareL3Listening = [
  {
    slug: 'prepare-l3-listen-u01-letters-f-q',
    title: 'Listening A2+ Unit 1: Phân biệt âm chữ cái giống F & Q',
    summary: 'Nghe 8 chữ cái trong bảng chữ cái và phân biệt nhóm phát âm giống /e/ (F) hay /uː/ (Q).',
    level: 'A2',
    accessTier: 'FREE',
    order: 41,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 1),
    transcript: `1. L (nhóm F: /el/)
2. M (nhóm F: /em/)
3. N (nhóm F: /en/)
4. S (nhóm F: /es/)
5. U (nhóm Q: /juː/)
6. W (nhóm Q: /ˈdʌb.əl.juː/)
7. X (nhóm F: /eks/)
8. Z (nhóm F: /zed/)`,
    items: [
      { id: 'l3-u1-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Chữ L thuộc nhóm âm giống F hay Q?', options: ['F (/e.../)', 'Q (/juː/)'], answer: 0, explanation: 'L (/el/) cùng nhóm nguyên âm /e/ với F (/ef/).' },
      { id: 'l3-u1-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Chữ M thuộc nhóm âm giống F hay Q?', options: ['F', 'Q'], answer: 0, explanation: 'M (/em/) thuộc nhóm F.' },
      { id: 'l3-u1-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: Chữ N thuộc nhóm âm giống F hay Q?', options: ['F', 'Q'], answer: 0, explanation: 'N (/en/) thuộc nhóm F.' },
      { id: 'l3-u1-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4: Chữ S thuộc nhóm âm giống F hay Q?', options: ['F', 'Q'], answer: 0, explanation: 'S (/es/) thuộc nhóm F.' },
      { id: 'l3-u1-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5: Chữ U thuộc nhóm âm giống F hay Q?', options: ['F', 'Q'], answer: 1, explanation: 'U (/juː/) cùng nhóm /uː/ với Q (/kjuː/).' },
      { id: 'l3-u1-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6: Chữ W thuộc nhóm âm giống F hay Q?', options: ['F', 'Q'], answer: 1, explanation: 'W kết thúc bằng /juː/, cùng nhóm với Q.' },
      { id: 'l3-u1-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7: Chữ X thuộc nhóm âm giống F hay Q?', options: ['F', 'Q'], answer: 0, explanation: 'X (/eks/) thuộc nhóm F.' },
      { id: 'l3-u1-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit1_test_standard', 1, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8: Chữ Z (Anh-Anh /zed/) thuộc nhóm âm giống F hay Q?', options: ['F', 'Q'], answer: 0, explanation: 'Z (/zed/) chứa âm /e/, thuộc nhóm F.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u02-th-sounds',
    title: 'Listening A2+ Unit 2: Phân biệt âm "th" /θ/ (Earth) & /ð/ (weather)',
    summary: 'Nghe 8 từ vựng thông dụng và phân biệt phụ âm vô thanh /θ/ với hữu thanh /ð/.',
    level: 'A2',
    accessTier: 'FREE',
    order: 42,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 1),
    transcript: `1. north (/θ/)
2. other (/ð/)
3. these (/ð/)
4. the (/ð/)
5. think (/θ/)
6. south (/θ/)
7. with (/ð/)
8. thing (/θ/)`,
    items: [
      { id: 'l3-u2-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("north"): Âm th đọc là gì?', options: ['/θ/ (Earth)', '/ð/ (weather)'], answer: 0, explanation: 'north /nɔːθ/ → /θ/.' },
      { id: 'l3-u2-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("other"): Âm th đọc là gì?', options: ['/θ/', '/ð/'], answer: 1, explanation: 'other /ˈʌð.ər/ → /ð/.' },
      { id: 'l3-u2-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("these"): Âm th đọc là gì?', options: ['/θ/', '/ð/'], answer: 1, explanation: 'these /ðiːz/ → /ð/.' },
      { id: 'l3-u2-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("the"): Âm th đọc là gì?', options: ['/θ/', '/ð/'], answer: 1, explanation: 'the /ðə/ → /ð/.' },
      { id: 'l3-u2-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("think"): Âm th đọc là gì?', options: ['/θ/', '/ð/'], answer: 0, explanation: 'think /θɪŋk/ → /θ/.' },
      { id: 'l3-u2-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("south"): Âm th đọc là gì?', options: ['/θ/', '/ð/'], answer: 0, explanation: 'south /saʊθ/ → /θ/.' },
      { id: 'l3-u2-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("with"): Âm th đọc là gì?', options: ['/θ/', '/ð/'], answer: 1, explanation: 'with /wɪð/ → /ð/.' },
      { id: 'l3-u2-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit2_test_standard', 2, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("thing"): Âm th đọc là gì?', options: ['/θ/', '/ð/'], answer: 0, explanation: 'thing /θɪŋ/ → /θ/.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u03-silent-letters',
    title: 'Listening A2+ Unit 3: Chữ cái câm (Silent letters)',
    summary: 'Nghe 8 từ vựng và xác định chữ cái không được phát âm.',
    level: 'A2',
    accessTier: 'FREE',
    order: 43,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 1),
    transcript: `1. build (u câm)
2. climb (b câm)
3. flight (gh câm)
4. knew (k câm)
5. knife (k câm)
6. listen (t câm)
7. school (h câm)
8. write (w câm)`,
    items: [
      { id: 'l3-u3-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("build"): Chữ cái nào bị câm?', options: ['u', 'i', 'd'], answer: 0, explanation: 'build /bɪld/ — chữ u câm.' },
      { id: 'l3-u3-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("climb"): Chữ cái nào bị câm?', options: ['c', 'm', 'b'], answer: 2, explanation: 'climb /klaɪm/ — chữ b cuối câm.' },
      { id: 'l3-u3-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("flight"): Chữ cái nào bị câm?', options: ['l', 'gh', 't'], answer: 1, explanation: 'flight /flaɪt/ — cụm gh câm.' },
      { id: 'l3-u3-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("knew"): Chữ cái nào bị câm?', options: ['k', 'n', 'w'], answer: 0, explanation: 'knew /njuː/ — chữ k trước n luôn câm.' },
      { id: 'l3-u3-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("knife"): Chữ cái nào bị câm?', options: ['k', 'f', 'n'], answer: 0, explanation: 'knife /naɪf/ — chữ k câm.' },
      { id: 'l3-u3-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("listen"): Chữ cái nào bị câm?', options: ['s', 't', 'n'], answer: 1, explanation: 'listen /ˈlɪs.ən/ — chữ t câm.' },
      { id: 'l3-u3-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("school"): Chữ cái nào bị câm?', options: ['c', 'h', 'l'], answer: 1, explanation: 'school /skuːl/ — chữ h không đọc.' },
      { id: 'l3-u3-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit3_test_standard', 3, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("write"): Chữ cái nào bị câm?', options: ['w', 'r', 't'], answer: 0, explanation: 'write /raɪt/ — chữ w trước r câm.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u04-i-ee-minimal-pairs',
    title: 'Listening A2+ Unit 4: Phân biệt cặp âm ngắn /ɪ/ & dài /iː/',
    summary: 'Nghe và chọn đúng từ chứa âm /ɪ/ (fit, hill) hoặc /iː/ (feet, he’ll).',
    level: 'A2',
    accessTier: 'FREE',
    order: 44,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 1),
    transcript: `1. feet (/iː/)
2. hill (/ɪ/)
3. eats (/iː/)
4. heat (/iː/)
5. bit (/ɪ/)
6. his (/ɪ/)
7. seat (/iː/)
8. fill (/ɪ/)`,
    items: [
      { id: 'l3-u4-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Bạn nghe được từ nào?', options: ['fit', 'feet'], answer: 1, explanation: 'Audio đọc "feet" (/fiːt/).' },
      { id: 'l3-u4-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Bạn nghe được từ nào?', options: ['hill', 'he’ll'], answer: 0, explanation: 'Audio đọc "hill" (/hɪl/).' },
      { id: 'l3-u4-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: Bạn nghe được từ nào?', options: ['its', 'eats'], answer: 1, explanation: 'Audio đọc "eats" (/iːts/).' },
      { id: 'l3-u4-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4: Bạn nghe được từ nào?', options: ['hit', 'heat'], answer: 1, explanation: 'Audio đọc "heat" (/hiːt/).' },
      { id: 'l3-u4-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5: Bạn nghe được từ nào?', options: ['beat', 'bit'], answer: 1, explanation: 'Audio đọc "bit" (/bɪt/).' },
      { id: 'l3-u4-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6: Bạn nghe được từ nào?', options: ['he’s', 'his'], answer: 1, explanation: 'Audio đọc "his" (/hɪz/).' },
      { id: 'l3-u4-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7: Bạn nghe được từ nào?', options: ['seat', 'sit'], answer: 0, explanation: 'Audio đọc "seat" (/siːt/).' },
      { id: 'l3-u4-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit4_standard', 4, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8: Bạn nghe được từ nào?', options: ['feel', 'fill'], answer: 1, explanation: 'Audio đọc "fill" (/fɪl/).' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u05-school-word-patterns',
    title: 'Listening A2+ Unit 5: Trọng âm từ vựng Môn học (0o / 0oo / o0oo)',
    summary: 'Nghe 8 từ vựng về trường học và chọn đúng mẫu trọng âm.',
    level: 'A2',
    accessTier: 'FREE',
    order: 45,
    audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 1),
    transcript: `1. favourite (0o)
2. languages (0oo)
3. technology (o0oo)
4. biology (o0oo)
5. geography (o0oo)
6. classroom (0o)
7. history (0o)
8. chemistry (0oo)`,
    items: [
      { id: 'l3-u5-1', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("favourite"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 0, explanation: 'FAV-ourite → 0o (2 âm tiết trong cách đọc tự nhiên).' },
      { id: 'l3-u5-2', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("languages"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 1, explanation: 'LAN-gua-ges → 0oo.' },
      { id: 'l3-u5-3', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("technology"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 2, explanation: 'tech-NO-lo-gy → o0oo.' },
      { id: 'l3-u5-4', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("biology"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 2, explanation: 'bi-O-lo-gy → o0oo.' },
      { id: 'l3-u5-5', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("geography"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 2, explanation: 'ge-O-gra-phy → o0oo.' },
      { id: 'l3-u5-6', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("classroom"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 0, explanation: 'CLASS-room → 0o.' },
      { id: 'l3-u5-7', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("history"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 0, explanation: 'HIS-tory → 0o (2 âm tiết).' },
      { id: 'l3-u5-8', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit5_standard', 5, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("chemistry"): Mẫu trọng âm đúng?', options: ['0o', '0oo', 'o0oo'], answer: 1, explanation: 'CHE-mis-try → 0oo.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u06-weak-forms-of-a',
    title: 'Listening A2+ Unit 6: Âm yếu (Weak forms) của "a" và "of"',
    summary: 'Nghe 8 câu sở hữu ("a friend of mine/hers/ours...") và nhận diện từ đọc lướt dạng yếu.',
    level: 'A2',
    accessTier: 'FREE',
    order: 46,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 1),
    transcript: `1. She’s a friend of mine. (2 weak forms: a, of)
2. He’s a friend of hers. (2 weak forms: a, of)
3. They’re friends of ours. (1 weak form: of)
4. Is he a friend of yours? (2 weak forms: a, of)
5. Are you friends of his? (1 weak form: of)
6. I’m not a friend of theirs. (2 weak forms: a, of)
7. He isn’t a friend of yours. (2 weak forms: a, of)
8. You’re a friend of mine. (2 weak forms: a, of)`,
    items: [
      { id: 'l3-u6-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 1), type: 'FILL_BLANK', prompt: 'Câu 1: Nghe và điền đại từ sở hữu cuối câu: "She’s a friend of ___."', answers: ['mine'], explanation: 'She’s a friend of mine.' },
      { id: 'l3-u6-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 2), type: 'FILL_BLANK', prompt: 'Câu 2: Nghe và điền đại từ sở hữu cuối câu: "He’s a friend of ___."', answers: ['hers'], explanation: 'He’s a friend of hers.' },
      { id: 'l3-u6-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 3), type: 'FILL_BLANK', prompt: 'Câu 3: Nghe và điền đại từ sở hữu cuối câu: "They’re friends of ___."', answers: ['ours'], explanation: 'They’re friends of ours.' },
      { id: 'l3-u6-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 4), type: 'FILL_BLANK', prompt: 'Câu 4: Nghe và điền đại từ sở hữu cuối câu: "Is he a friend of ___?"', answers: ['yours'], explanation: 'Is he a friend of yours?' },
      { id: 'l3-u6-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 5), type: 'FILL_BLANK', prompt: 'Câu 5: Nghe và điền đại từ sở hữu cuối câu: "Are you friends of ___?"', answers: ['his'], explanation: 'Are you friends of his?' },
      { id: 'l3-u6-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 6), type: 'FILL_BLANK', prompt: 'Câu 6: Nghe và điền đại từ sở hữu cuối câu: "I’m not a friend of ___."', answers: ['theirs'], explanation: 'I’m not a friend of theirs.' },
      { id: 'l3-u6-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("He isn’t a friend of yours."): Có mấy từ đọc dạng yếu?', options: ['1 từ (of)', '2 từ (a, of)'], answer: 1, explanation: '"a" (/ə/) và "of" (/əv/) đều đọc lướt dạng yếu.' },
      { id: 'l3-u6-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit6_standard', 6, 8), type: 'FILL_BLANK', prompt: 'Câu 8: Nghe và điền 1 từ: "You’re a ___ of mine."', answers: ['friend'], explanation: 'You’re a friend of mine.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u07-sentence-stress-future',
    title: 'Listening A2+ Unit 7: Trọng âm câu kế hoạch (Adventure holidays)',
    summary: 'Nghe 8 câu Present continuous for future và điền từ mang trọng âm chính.',
    level: 'A2',
    accessTier: 'FREE',
    order: 47,
    audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 1),
    transcript: `1. We AREN’T WALKING up that HILL TODAY.
2. They’re going DIVING in AUSTRALIA this SUMMER.
3. Are you going CAMPING this WEEKEND?
4. She ISN’T going KITE SURFING with us this TIME.
5. Is he JOINING us at the ZIP WIRE?
6. I’m TAKING the FIRST-AID KIT and a TORCH.
7. We’re GETTING BACK from our HOLIDAY on FRIDAY.
8. He’s BUYING some new WALKING BOOTS and a BACKPACK.`,
    items: [
      { id: 'l3-u7-1', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 1), type: 'FILL_BLANK', prompt: 'Câu 1: "We aren’t walking up that ___ today."', answers: ['hill'], explanation: 'We aren’t walking up that hill today.' },
      { id: 'l3-u7-2', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 2), type: 'FILL_BLANK', prompt: 'Câu 2: "They’re going ___ in Australia this summer."', answers: ['diving'], explanation: 'They’re going diving in Australia this summer.' },
      { id: 'l3-u7-3', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 3), type: 'FILL_BLANK', prompt: 'Câu 3: "Are you going ___ this weekend?"', answers: ['camping'], explanation: 'Are you going camping this weekend?' },
      { id: 'l3-u7-4', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 4), type: 'FILL_BLANK', prompt: 'Câu 4: "She isn’t going ___ surfing with us this time."', answers: ['kite'], explanation: 'kite surfing.' },
      { id: 'l3-u7-5', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 5), type: 'FILL_BLANK', prompt: 'Câu 5: "Is he joining us at the zip ___?"', answers: ['wire'], explanation: 'zip wire.' },
      { id: 'l3-u7-6', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 6), type: 'FILL_BLANK', prompt: 'Câu 6: "I’m taking the first-aid kit and a ___."', answers: ['torch'], explanation: 'a torch.' },
      { id: 'l3-u7-7', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 7), type: 'FILL_BLANK', prompt: 'Câu 7: "We’re getting back from our holiday on ___."', answers: ['Friday'], explanation: 'on Friday.' },
      { id: 'l3-u7-8', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit7_standard', 7, 8), type: 'FILL_BLANK', prompt: 'Câu 8: "He’s buying some new walking boots and a ___."', answers: ['backpack'], explanation: 'a backpack.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u08-will-wont-listening',
    title: 'Listening A2+ Unit 8: Nghe phân biệt will / ’ll và won’t',
    summary: 'Nghe 8 câu dự đoán tương lai và chọn đúng câu khẳng định (’ll) hay phủ định (won’t) mà bạn nghe được.',
    level: 'A2',
    accessTier: 'FREE',
    order: 48,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 1),
    transcript: `1. Houses will be smaller.
2. I won’t live in a big house.
3. I won’t walk anywhere.
4. People won’t use door keys.
5. We’ll have more free time.
6. We’ll speak the same language.
7. We won’t be as happy as we are now.
8. We’ll eat lots of fresh vegetables.`,
    items: [
      { id: 'l3-u8-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Bạn nghe được câu nào?', options: ['Houses won’t be smaller.', 'Houses will be smaller.'], answer: 1, explanation: 'Audio đọc: "Houses will be smaller."' },
      { id: 'l3-u8-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Bạn nghe được câu nào?', options: ['I’ll live in a big house.', 'I won’t live in a big house.'], answer: 1, explanation: 'Audio đọc: "I won’t live in a big house."' },
      { id: 'l3-u8-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: Bạn nghe được câu nào?', options: ['I’ll walk everywhere.', 'I won’t walk anywhere.'], answer: 1, explanation: 'Audio đọc: "I won’t walk anywhere."' },
      { id: 'l3-u8-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4: Bạn nghe được câu nào?', options: ['People will use door keys.', 'People won’t use door keys.'], answer: 1, explanation: 'Audio đọc: "People won’t use door keys."' },
      { id: 'l3-u8-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5: Bạn nghe được câu nào?', options: ['We’ll have more free time.', 'We won’t have more free time.'], answer: 0, explanation: 'Audio đọc: "We’ll have more free time."' },
      { id: 'l3-u8-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6: Bạn nghe được câu nào?', options: ['We’ll speak the same language.', 'We won’t speak the same language.'], answer: 0, explanation: 'Audio đọc: "We’ll speak the same language."' },
      { id: 'l3-u8-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7: Bạn nghe được câu nào?', options: ['We’ll be as happy as we are now.', 'We won’t be as happy as we are now.'], answer: 1, explanation: 'Audio đọc: "We won’t be as happy as we are now."' },
      { id: 'l3-u8-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit8_standard', 8, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8: Bạn nghe được câu nào?', options: ['We’ll eat lots of fresh vegetables.', 'We won’t eat lots of fresh vegetables.'], answer: 0, explanation: 'Audio đọc: "We’ll eat lots of fresh vegetables."' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u09-must-mustnt',
    title: 'Listening A2+ Unit 9: Nghe phân biệt must & mustn’t',
    summary: 'Nghe 8 câu quy định và chọn đúng câu dùng "must" hay "mustn’t".',
    level: 'A2',
    accessTier: 'FREE',
    order: 49,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 1),
    transcript: `1. You must listen carefully.
2. You must talk now.
3. You mustn’t forget your trainers.
4. You must learn everything for the exams.
5. You must talk quietly.
6. You mustn’t use your bicycle.
7. You must play tennis with Joanna.
8. You mustn’t look at my homework.`,
    items: [
      { id: 'l3-u9-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Bạn nghe được câu nào?', options: ['You must listen carefully.', 'You mustn’t listen carefully.'], answer: 0, explanation: 'You must listen carefully.' },
      { id: 'l3-u9-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Bạn nghe được câu nào?', options: ['You must talk now.', 'You mustn’t talk now.'], answer: 0, explanation: 'You must talk now.' },
      { id: 'l3-u9-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: Bạn nghe được câu nào?', options: ['You must forget your trainers.', 'You mustn’t forget your trainers.'], answer: 1, explanation: 'You mustn’t forget your trainers.' },
      { id: 'l3-u9-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4: Bạn nghe được câu nào?', options: ['You must learn everything for the exams.', 'You mustn’t learn everything for the exams.'], answer: 0, explanation: 'You must learn everything for the exams.' },
      { id: 'l3-u9-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5: Bạn nghe được câu nào?', options: ['You must talk quietly.', 'You mustn’t talk quietly.'], answer: 0, explanation: 'You must talk quietly.' },
      { id: 'l3-u9-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6: Bạn nghe được câu nào?', options: ['You mustn’t use your bicycle.', 'You must use your bicycle.'], answer: 0, explanation: 'You mustn’t use your bicycle.' },
      { id: 'l3-u9-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7: Bạn nghe được câu nào?', options: ['You must play tennis with Joanna.', 'You mustn’t play tennis with Joanna.'], answer: 0, explanation: 'You must play tennis with Joanna.' },
      { id: 'l3-u9-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit9_standard', 9, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8: Bạn nghe được câu nào?', options: ['You must look at my homework.', 'You mustn’t look at my homework.'], answer: 1, explanation: 'You mustn’t look at my homework.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u10-gh-sounds',
    title: 'Listening A2+ Unit 10: Cách đọc cụm chữ "gh" (/aɪ/, /eɪ/, /ɔː/, /f/)',
    summary: 'Nghe 8 từ chứa "gh" và phân biệt 4 cách phát âm khác nhau.',
    level: 'A2',
    accessTier: 'FREE',
    order: 50,
    audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 1),
    transcript: `1. flight (/aɪ/)
2. straight (/eɪ/)
3. tough (/f/)
4. neighbour (/eɪ/)
5. daughter (/ɔː/ hoặc /eɪ/ - theo AnswerKey U10: /eɪ/ hoặc /ɔː/)
6. enough (/f/)
7. thought (/ɔː/)
8. right (/aɪ/)`,
    items: [
      { id: 'l3-u10-1', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("flight"): Âm chính là gì?', options: ['/aɪ/ (night)', '/eɪ/ (eight)', '/ɔː/ (bought)', '/f/ (rough)'], answer: 0, explanation: 'flight /flaɪt/ → /aɪ/.' },
      { id: 'l3-u10-2', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("straight"): Âm chính là gì?', options: ['/aɪ/', '/eɪ/', '/ɔː/', '/f/'], answer: 1, explanation: 'straight /streɪt/ → /eɪ/.' },
      { id: 'l3-u10-3', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("tough"): Âm cuối là gì?', options: ['/aɪ/', '/eɪ/', '/ɔː/', '/f/'], answer: 3, explanation: 'tough /tʌf/ → gh đọc là /f/.' },
      { id: 'l3-u10-4', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("neighbour"): Âm của -eigh là gì?', options: ['/aɪ/', '/eɪ/', '/ɔː/', '/f/'], answer: 1, explanation: 'neighbour /ˈneɪ.bər/ → /eɪ/.' },
      { id: 'l3-u10-5', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("daughter"): Âm theo giọng đọc trong audio?', options: ['/aɪ/', '/eɪ/', '/ɔː/', '/f/'], answer: 2, explanation: 'daughter /ˈdɔː.tər/ → /ɔː/.' },
      { id: 'l3-u10-6', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("enough"): Âm cuối là gì?', options: ['/aɪ/', '/eɪ/', '/ɔː/', '/f/'], answer: 3, explanation: 'enough /ɪˈnʌf/ → gh đọc là /f/.' },
      { id: 'l3-u10-7', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("thought"): Âm chính là gì?', options: ['/aɪ/', '/eɪ/', '/ɔː/', '/f/'], answer: 2, explanation: 'thought /θɔːt/ → /ɔː/.' },
      { id: 'l3-u10-8', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit10_standard', 10, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("right"): Âm chính là gì?', options: ['/aɪ/', '/eɪ/', '/ɔː/', '/f/'], answer: 0, explanation: 'right /raɪt/ → /aɪ/.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u11-the-pronunciation',
    title: 'Listening A2+ Unit 11: Phát âm "the" (/ðiː/ vs /ðə/)',
    summary: 'Nghe 8 cụm danh từ và phân biệt khi nào "the" đọc là /ðiː/ (trước nguyên âm) hay /ðə/ (trước phụ âm).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 51,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 1),
    transcript: `1. the orange (/ðiː/)
2. the dog (/ðə/)
3. the Earth (/ðiː/)
4. the umbrella (/ðiː/)
5. the apple (/ðiː/)
6. the Indian Ocean (/ðiː/)
7. the River Nile (/ðə/)
8. the Statue of Liberty (/ðə/)`,
    items: [
      { id: 'l3-u11-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("the orange"): "the" đọc là gì?', options: ['/ðiː/ (the oldest)', '/ðə/ (the youngest)'], answer: 0, explanation: 'Trước nguyên âm o → /ðiː/.' },
      { id: 'l3-u11-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("the dog"): "the" đọc là gì?', options: ['/ðiː/', '/ðə/'], answer: 1, explanation: 'Trước phụ âm d → /ðə/.' },
      { id: 'l3-u11-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("the Earth"): "the" đọc là gì?', options: ['/ðiː/', '/ðə/'], answer: 0, explanation: 'Trước nguyên âm /ɜː/ → /ðiː/.' },
      { id: 'l3-u11-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("the umbrella"): "the" đọc là gì?', options: ['/ðiː/', '/ðə/'], answer: 0, explanation: 'Trước nguyên âm /ʌ/ → /ðiː/.' },
      { id: 'l3-u11-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("the apple"): "the" đọc là gì?', options: ['/ðiː/', '/ðə/'], answer: 0, explanation: 'Trước nguyên âm /æ/ → /ðiː/.' },
      { id: 'l3-u11-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("the Indian Ocean"): "the" đọc là gì?', options: ['/ðiː/', '/ðə/'], answer: 0, explanation: 'Trước nguyên âm /ɪ/ → /ðiː/.' },
      { id: 'l3-u11-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("the River Nile"): "the" đọc là gì?', options: ['/ðiː/', '/ðə/'], answer: 1, explanation: 'Trước phụ âm R → /ðə/.' },
      { id: 'l3-u11-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit11_standard', 11, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("the Statue of Liberty"): "the" đọc là gì?', options: ['/ðiː/', '/ðə/'], answer: 1, explanation: 'Trước phụ âm S → /ðə/.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u12-counting-sounds',
    title: 'Listening A2+ Unit 12: Đếm số âm tiết / âm vị trong từ',
    summary: 'Nghe 8 từ vựng và xác định chính xác số lượng âm (phonemes) nghe được.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 52,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 1),
    transcript: `1. children: 7 sounds (/tʃ-ɪ-l-d-r-ə-n/)
2. forest: 6 sounds (/f-ɒ-r-ɪ-s-t/)
3. great: 4 sounds (/ɡ-r-eɪ-t/)
4. hour: 3 sounds (/aʊ-ə/ + r hoặc 3 âm)
5. clothes: 5 sounds (/k-l-əʊ-ð-z/)
6. all: 2 sounds (/ɔː-l/)
7. place: 4 sounds (/p-l-eɪ-s/)
8. phone: 3 sounds (/f-əʊ-n/)`,
    items: [
      { id: 'l3-u12-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("children"): Bạn nghe được mấy âm?', options: ['5 sounds', '7 sounds'], answer: 1, explanation: 'children có 7 âm.' },
      { id: 'l3-u12-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("forest"): Bạn nghe được mấy âm?', options: ['4 sounds', '6 sounds'], answer: 1, explanation: 'forest có 6 âm.' },
      { id: 'l3-u12-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("great"): Bạn nghe được mấy âm?', options: ['4 sounds', '5 sounds'], answer: 0, explanation: 'great /ɡreɪt/ có 4 âm.' },
      { id: 'l3-u12-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("hour"): Bạn nghe được mấy âm?', options: ['2 sounds', '3 sounds'], answer: 1, explanation: 'hour có 3 âm (h câm).' },
      { id: 'l3-u12-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("clothes"): Bạn nghe được mấy âm?', options: ['5 sounds', '6 sounds'], answer: 0, explanation: 'clothes /kləʊðz/ có 5 âm.' },
      { id: 'l3-u12-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("all"): Bạn nghe được mấy âm?', options: ['2 sounds', '3 sounds'], answer: 0, explanation: 'all /ɔːl/ có 2 âm.' },
      { id: 'l3-u12-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("place"): Bạn nghe được mấy âm?', options: ['4 sounds', '5 sounds'], answer: 0, explanation: 'place /pleɪs/ có 4 âm.' },
      { id: 'l3-u12-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit12_standard', 12, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("phone"): Bạn nghe được mấy âm?', options: ['3 sounds', '5 sounds'], answer: 0, explanation: 'phone /fəʊn/ có 3 âm.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u13-past-participle-ed',
    title: 'Listening A2+ Unit 13: Đuôi -ed của Phân từ hai (/ɪd/ vs /d/)',
    summary: 'Nghe 8 phân từ hai và phân biệt khi nào đọc là /ɪd/ hay /d/.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 53,
    audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 1),
    transcript: `1. texted (/ɪd/)
2. played (/d/)
3. hated (/ɪd/)
4. painted (/ɪd/)
5. collected (/ɪd/)
6. climbed (/d/)
7. visited (/ɪd/)
8. opened (/d/)`,
    items: [
      { id: 'l3-u13-1', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("texted"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 0, explanation: 'text tận cùng bằng /t/ → /ɪd/.' },
      { id: 'l3-u13-2', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("played"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 1, explanation: 'play → played /d/.' },
      { id: 'l3-u13-3', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("hated"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 0, explanation: 'hate tận cùng âm /t/ → /ɪd/.' },
      { id: 'l3-u13-4', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("painted"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 0, explanation: 'paint tận cùng /t/ → /ɪd/.' },
      { id: 'l3-u13-5', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("collected"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 0, explanation: 'collect tận cùng /t/ → /ɪd/.' },
      { id: 'l3-u13-6', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("climbed"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 1, explanation: 'climb tận cùng âm /m/ → /d/.' },
      { id: 'l3-u13-7', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("visited"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 0, explanation: 'visit tận cùng /t/ → /ɪd/.' },
      { id: 'l3-u13-8', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit13_standard', 13, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("opened"): Đuôi -ed đọc là gì?', options: ['/ɪd/', '/d/'], answer: 1, explanation: 'open tận cùng /n/ → /d/.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u14-intonation-yet-already',
    title: 'Listening A2+ Unit 14: Ngữ điệu câu hỏi yet & câu trả lời already/just',
    summary: 'Nghe 8 câu Hiện tại hoàn thành và phân biệt ngữ điệu lên (R) hay xuống (F).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 54,
    audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 1),
    transcript: `1. Have you done your homework yet? (R)
2. Yes, I’ve already finished it. (F)
3. Has she eaten lunch yet? (R)
4. Yes, she’s just eaten. (F)
5. Have they been shopping yet? (R)
6. Yes, they’ve just come back. (F)
7. Has he come home yet? (R)
8. Yes, he’s already arrived. (F)`,
    items: [
      { id: 'l3-u14-1', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("Have you done your homework yet?"): Ngữ điệu lên (R) hay xuống (F)?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No lên giọng ở cuối (R).' },
      { id: 'l3-u14-2', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("Yes, I’ve already finished it."): Ngữ điệu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu trả lời trần thuật xuống giọng (F).' },
      { id: 'l3-u14-3', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("Has she eaten lunch yet?"): Ngữ điệu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No → Rising (R).' },
      { id: 'l3-u14-4', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("Yes, she’s just eaten."): Ngữ điệu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu khẳng định → Falling (F).' },
      { id: 'l3-u14-5', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("Have they been shopping yet?"): Ngữ điệu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No → Rising (R).' },
      { id: 'l3-u14-6', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("Yes, they’ve just come back."): Ngữ điệu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu khẳng định → Falling (F).' },
      { id: 'l3-u14-7', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("Has he come home yet?"): Ngữ điệu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 0, explanation: 'Câu hỏi Yes/No → Rising (R).' },
      { id: 'l3-u14-8', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit14_standard', 14, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("Yes, he’s already arrived."): Ngữ điệu?', options: ['Rising (R) ↗', 'Falling (F) ↘'], answer: 1, explanation: 'Câu khẳng định → Falling (F).' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u15-weak-forms-present-perfect',
    title: 'Listening A2+ Unit 15: Từ đọc lướt (Weak forms) trong câu',
    summary: 'Nghe 8 câu Hiện tại hoàn thành với since/for và nhận diện từ chức năng đọc dạng yếu.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 55,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 1),
    transcript: `1. I’ve visited some interesting places. (some)
2. I’ve never been to Canada. (to)
3. I’ve had this since I was three years old. (was)
4. I’ve bought some nice shoes. (some)
5. I’ve known John for five years. (for)
6. I’ve lived here since I was young. (was)
7. I haven’t been to your house since May. (to)
8. I’ve just walked home from school. (from)`,
    items: [
      { id: 'l3-u15-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("I’ve visited some interesting places."): Từ nào đọc yếu?', options: ['visited', 'some', 'places'], answer: 1, explanation: '"some" đọc yếu là /səm/.' },
      { id: 'l3-u15-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("I’ve never been to Canada."): Từ nào đọc yếu?', options: ['never', 'to', 'Canada'], answer: 1, explanation: '"to" đọc yếu là /tə/.' },
      { id: 'l3-u15-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("I’ve had this since I was three years old."): Từ nào đọc yếu?', options: ['had', 'was', 'three'], answer: 1, explanation: '"was" đọc yếu là /wəz/.' },
      { id: 'l3-u15-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("I’ve bought some nice shoes."): Từ nào đọc yếu?', options: ['bought', 'some', 'shoes'], answer: 1, explanation: '"some" đọc yếu là /səm/.' },
      { id: 'l3-u15-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("I’ve known John for five years."): Từ nào đọc yếu?', options: ['known', 'for', 'five'], answer: 1, explanation: '"for" đọc yếu là /fə/.' },
      { id: 'l3-u15-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("I’ve lived here since I was young."): Từ nào đọc yếu?', options: ['lived', 'was', 'young'], answer: 1, explanation: '"was" đọc yếu là /wəz/.' },
      { id: 'l3-u15-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("I haven’t been to your house since May."): Từ nào đọc yếu?', options: ['haven’t', 'to', 'May'], answer: 1, explanation: '"to" đọc yếu là /tə/.' },
      { id: 'l3-u15-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit15_standard', 15, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("I’ve just walked home from school."): Từ nào đọc yếu?', options: ['walked', 'home', 'from'], answer: 2, explanation: '"from" đọc yếu là /frəm/.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u16-numbers-stress',
    title: 'Listening A2+ Unit 16: Trọng âm số -teen & -ty',
    summary: 'Nghe 8 số đếm và phân biệt trọng âm rơi vào âm tiết đầu (-ty) hay âm tiết cuối (-teen).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 56,
    audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 1),
    transcript: `1. thirTEEN
2. EIGHty
3. fourTEEN
4. SIXty
5. SEventy
6. sevenTEEN
7. TWENty
8. NINEty`,
    items: [
      { id: 'l3-u16-1', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("thirteen"): Trọng âm rơi vào âm nào?', options: ['thir-', '-teen'], answer: 1, explanation: 'thir-TEEN — số -teen nhấn âm cuối.' },
      { id: 'l3-u16-2', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("eighty"): Trọng âm rơi vào âm nào?', options: ['eigh-', '-ty'], answer: 0, explanation: 'EIGH-ty — số -ty nhấn âm đầu.' },
      { id: 'l3-u16-3', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("fourteen"): Trọng âm rơi vào âm nào?', options: ['four-', '-teen'], answer: 1, explanation: 'four-TEEN.' },
      { id: 'l3-u16-4', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("sixty"): Trọng âm rơi vào âm nào?', options: ['six-', '-ty'], answer: 0, explanation: 'SIX-ty.' },
      { id: 'l3-u16-5', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("seventy"): Trọng âm rơi vào âm nào?', options: ['sev-', '-ty'], answer: 0, explanation: 'SEV-en-ty.' },
      { id: 'l3-u16-6', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("seventeen"): Trọng âm rơi vào âm nào?', options: ['sev-', '-teen'], answer: 1, explanation: 'sev-en-TEEN.' },
      { id: 'l3-u16-7', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("twenty"): Trọng âm rơi vào âm nào?', options: ['twen-', '-ty'], answer: 0, explanation: 'TWEN-ty.' },
      { id: 'l3-u16-8', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit16_standard', 16, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("ninety"): Trọng âm rơi vào âm nào?', options: ['nine-', '-ty'], answer: 0, explanation: 'NINE-ty.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u17-u-sounds',
    title: 'Listening A2+ Unit 17: Phân biệt âm /uː/ (food) & /ʊ/ (good)',
    summary: 'Nghe 8 từ vựng và phân biệt nguyên âm dài /uː/ với nguyên âm ngắn /ʊ/.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 57,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 1),
    transcript: `1. room (/uː/)
2. could (/ʊ/)
3. sugar (/ʊ/)
4. school (/uː/)
5. shoe (/uː/)
6. woman (/ʊ/)
7. blue (/uː/)
8. put (/ʊ/)`,
    items: [
      { id: 'l3-u17-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("room"): Nguyên âm là gì?', options: ['/uː/ (food)', '/ʊ/ (good)'], answer: 0, explanation: 'room /ruːm/ → /uː/.' },
      { id: 'l3-u17-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("could"): Nguyên âm là gì?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'could /kʊd/ → /ʊ/.' },
      { id: 'l3-u17-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("sugar"): Nguyên âm đầu là gì?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'sugar /ˈʃʊɡ.ər/ → /ʊ/.' },
      { id: 'l3-u17-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("school"): Nguyên âm là gì?', options: ['/uː/', '/ʊ/'], answer: 0, explanation: 'school /skuːl/ → /uː/.' },
      { id: 'l3-u17-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("shoe"): Nguyên âm là gì?', options: ['/uː/', '/ʊ/'], answer: 0, explanation: 'shoe /ʃuː/ → /uː/.' },
      { id: 'l3-u17-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("woman"): Nguyên âm đầu là gì?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'woman /ˈwʊm.ən/ → /ʊ/.' },
      { id: 'l3-u17-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("blue"): Nguyên âm là gì?', options: ['/uː/', '/ʊ/'], answer: 0, explanation: 'blue /bluː/ → /uː/.' },
      { id: 'l3-u17-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit17_standard', 17, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("put"): Nguyên âm là gì?', options: ['/uː/', '/ʊ/'], answer: 1, explanation: 'put /pʊt/ → /ʊ/.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u18-conditional-stress',
    title: 'Listening A2+ Unit 18: Trọng âm câu Điều kiện loại 1',
    summary: 'Nghe 8 câu điều kiện loại 1 và điền từ khóa mang trọng âm chính trong câu.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 58,
    audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 1),
    transcript: `1. We’ll GO if we HAVE TIME after SCHOOL.
2. If you PASS your EXAMS, we’ll GET you a PRESENT.
3. We’ll BRING the DRINK if you BRING the SNACKS.
4. She WON’T MISS the TRAIN if she HURRIES.
5. They’ll COME and VISIT if they GET some FREE TIME.
6. If we HURRY, we’ll GET there before it CLOSES.
7. You’ll GET COLD if you DON’T WEAR a JUMPER.
8. If you PHONE JIM, I’ll CALL PETE.`,
    items: [
      { id: 'l3-u18-1', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 1), type: 'FILL_BLANK', prompt: 'Câu 1: "We’ll go if we have time after ___."', answers: ['school'], explanation: 'after school.' },
      { id: 'l3-u18-2', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 2), type: 'FILL_BLANK', prompt: 'Câu 2: "If you pass your exams, we’ll get you a ___."', answers: ['present'], explanation: 'a present.' },
      { id: 'l3-u18-3', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 3), type: 'FILL_BLANK', prompt: 'Câu 3: "We’ll bring the drink if you bring the ___."', answers: ['snacks'], explanation: 'the snacks.' },
      { id: 'l3-u18-4', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 4), type: 'FILL_BLANK', prompt: 'Câu 4: "She won’t miss the train if she ___."', answers: ['hurries'], explanation: 'if she hurries.' },
      { id: 'l3-u18-5', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 5), type: 'FILL_BLANK', prompt: 'Câu 5: "They’ll come and ___ if they get some free time."', answers: ['visit'], explanation: 'come and visit.' },
      { id: 'l3-u18-6', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 6), type: 'FILL_BLANK', prompt: 'Câu 6: "If we hurry, we’ll get there before it ___."', answers: ['closes'], explanation: 'before it closes.' },
      { id: 'l3-u18-7', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 7), type: 'FILL_BLANK', prompt: 'Câu 7: "You’ll get cold if you don’t wear a ___."', answers: ['jumper'], explanation: 'a jumper.' },
      { id: 'l3-u18-8', audioUrl: m3tg('12 Tests/Prepare_2ed_3_Unit18_standard', 18, 8), type: 'FILL_BLANK', prompt: 'Câu 8: "If you phone Jim, I’ll call ___."', answers: ['Pete'], explanation: 'I’ll call Pete.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u19-ea-sounds',
    title: 'Listening A2+ Unit 19: Phân biệt cụm "ea" (/ɪə/, /e/, /iː/)',
    summary: 'Nghe 8 từ chứa "ea" và phân biệt 3 cách đọc /ɪə/ (ear), /e/ (head) và /iː/ (seat).',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 59,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 1),
    transcript: `1. beach (/iː/)
2. breakfast (/e/)
3. near (/ɪə/)
4. ready (/e/)
5. meal (/iː/ hoặc /ɪə/ — theo đáp án U19: /ɪə/)
6. eat (/iː/)
7. healthy (/e/)
8. teacher (/iː/)`,
    items: [
      { id: 'l3-u19-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1 ("beach"): Cụm ea đọc là gì?', options: ['/ɪə/ (ear)', '/e/ (head)', '/iː/ (seat)'], answer: 2, explanation: 'beach /biːtʃ/ → /iː/.' },
      { id: 'l3-u19-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2 ("breakfast"): Cụm ea đọc là gì?', options: ['/ɪə/', '/e/', '/iː/'], answer: 1, explanation: 'breakfast /ˈbrek.fəst/ → /e/.' },
      { id: 'l3-u19-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3 ("near"): Cụm ea đọc là gì?', options: ['/ɪə/', '/e/', '/iː/'], answer: 0, explanation: 'near /nɪər/ → /ɪə/.' },
      { id: 'l3-u19-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4 ("ready"): Cụm ea đọc là gì?', options: ['/ɪə/', '/e/', '/iː/'], answer: 1, explanation: 'ready /ˈred.i/ → /e/.' },
      { id: 'l3-u19-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5 ("meal"): Cụm ea đọc là gì?', options: ['/ɪə/ (theo audio chuẩn L3)', '/e/', '/iː/'], answer: 0, explanation: 'Theo AnswerKey Unit 19: meal đọc gần /ɪə/ (mɪəl).' },
      { id: 'l3-u19-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6 ("eat"): Cụm ea đọc là gì?', options: ['/ɪə/', '/e/', '/iː/'], answer: 2, explanation: 'eat /iːt/ → /iː/.' },
      { id: 'l3-u19-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7 ("healthy"): Cụm ea đọc là gì?', options: ['/ɪə/', '/e/', '/iː/'], answer: 1, explanation: 'healthy /ˈhel.θi/ → /e/.' },
      { id: 'l3-u19-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit19_standard', 19, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8 ("teacher"): Cụm ea đọc là gì?', options: ['/ɪə/', '/e/', '/iː/'], answer: 2, explanation: 'teacher /ˈtiː.tʃər/ → /iː/.' },
    ],
  },
  {
    slug: 'prepare-l3-listen-u20-homophones-odd-one-out',
    title: 'Listening A2+ Unit 20: Từ đồng âm (Homophones) — Tìm từ đọc khác',
    summary: 'Nghe từng nhóm 3 từ có cách viết gần giống nhau và tìm ra 1 từ phát âm khác.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 60,
    audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 1),
    transcript: `1. own (/əʊn/) ≠ one = won (/wʌn/)
2. or (/ɔː/) ≠ hour = our (/aʊə/)
3. fair (/feə/) ≠ for = four (/fɔː/)
4. they (/ðeɪ/) ≠ their = there (/ðeə/)
5. were (/wɜː/) ≠ wear = where (/weə/)
6. boy (/bɔɪ/) ≠ buy = by (/baɪ/)
7. met (/met/) ≠ meat = meet (/miːt/)
8. now (/naʊ/) ≠ know = no (/nəʊ/)`,
    items: [
      { id: 'l3-u20-1', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 1), type: 'MULTIPLE_CHOICE', prompt: 'Câu 1: Từ nào phát âm KHÁC?', options: ['own', 'one', 'won'], answer: 0, explanation: 'one = won (/wʌn/), còn own (/əʊn/) đọc khác.' },
      { id: 'l3-u20-2', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 2), type: 'MULTIPLE_CHOICE', prompt: 'Câu 2: Từ nào phát âm KHÁC?', options: ['or', 'hour', 'our'], answer: 0, explanation: 'hour = our (/aʊə/), còn or (/ɔː/) đọc khác.' },
      { id: 'l3-u20-3', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 3), type: 'MULTIPLE_CHOICE', prompt: 'Câu 3: Từ nào phát âm KHÁC?', options: ['fair', 'for', 'four'], answer: 0, explanation: 'for = four (/fɔː/), còn fair (/feə/) đọc khác.' },
      { id: 'l3-u20-4', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 4), type: 'MULTIPLE_CHOICE', prompt: 'Câu 4: Từ nào phát âm KHÁC?', options: ['their', 'there', 'they'], answer: 2, explanation: 'their = there (/ðeə/), còn they (/ðeɪ/) đọc khác.' },
      { id: 'l3-u20-5', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 5), type: 'MULTIPLE_CHOICE', prompt: 'Câu 5: Từ nào phát âm KHÁC?', options: ['were', 'wear', 'where'], answer: 0, explanation: 'wear = where (/weə/), còn were (/wɜː/) đọc khác.' },
      { id: 'l3-u20-6', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 6), type: 'MULTIPLE_CHOICE', prompt: 'Câu 6: Từ nào phát âm KHÁC?', options: ['buy', 'boy', 'by'], answer: 1, explanation: 'buy = by (/baɪ/), còn boy (/bɔɪ/) đọc khác.' },
      { id: 'l3-u20-7', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 7), type: 'MULTIPLE_CHOICE', prompt: 'Câu 7: Từ nào phát âm KHÁC?', options: ['meat', 'meet', 'met'], answer: 2, explanation: 'meat = meet (/miːt/), còn met (/met/) đọc khác.' },
      { id: 'l3-u20-8', audioUrl: m3pre('12 Tests/Prepare_2ed_3_Unit20_standard', 20, 8), type: 'MULTIPLE_CHOICE', prompt: 'Câu 8: Từ nào phát âm KHÁC?', options: ['know', 'now', 'no'], answer: 1, explanation: 'know = no (/nəʊ/), còn now (/naʊ/) đọc khác.' },
    ],
  },
];

export const prepareL3Speaking = [
  {
    slug: 'prepare-l3-speak-01-personal-info',
    title: 'Speaking A2+ 1: Giới thiệu thông tin cá nhân (KET Part 1)',
    summary: 'Trả lời câu hỏi về tên, tuổi, quê quán và nơi sống chuẩn A2 Key for Schools Speaking Bank.',
    level: 'A2',
    accessTier: 'FREE',
    order: 41,
    keyLanguage: [
      { group: 'Giới thiệu bản thân', phrases: ['My name is / My name’s …', 'I’m … years old.', 'I come from …', 'I live in …'] },
      { group: 'Mở rộng câu trả lời', phrases: ['I live in Milan with my family.', 'I’m Spanish and I come from Madrid.'] },
    ],
    sampleTitle: 'Bài nói mẫu của Pablo & Lucia (Speaking Bank Audio 01)',
    sampleText: 'Hello. My name’s Pablo and I’m 13 years old. I’m Spanish and I come from Madrid. Hi. My name’s Lucia. I’m Italian and I’m 14 years old. I live in Milan.',
    practiceItems: [
      { id: 'l3-s1-1', promptVi: 'Giới thiệu tên và tuổi của bạn', targetEn: 'My name is Pablo and I am thirteen years old', hint: 'Dùng "My name is ... and I am ... years old"' },
      { id: 'l3-s1-2', promptVi: 'Nói quốc tịch và quê quán của bạn', targetEn: 'I am Spanish and I come from Madrid', hint: 'Dùng "I come from..."' },
      { id: 'l3-s1-3', promptVi: 'Nói thành phố bạn đang sinh sống', targetEn: 'I live in Milan', hint: 'Dùng "I live in..."' },
    ],
  },
  {
    slug: 'prepare-l3-speak-02-habits-likes',
    title: 'Speaking A2+ 2: Thói quen, Sở thích & Không thích',
    summary: 'Dùng trạng từ tần suất (always, usually, often, sometimes, never) và động từ like/love/prefer/enjoy.',
    level: 'A2',
    accessTier: 'FREE',
    order: 42,
    keyLanguage: [
      { group: 'Nói về thói quen', phrases: ['I always get up early on school days.', 'I’m never late for school.', 'I usually do my homework when I get home.', 'I sometimes meet my friends at the weekend.'] },
      { group: 'Sở thích & So sánh', phrases: ['I enjoy listening to music.', 'I prefer football to tennis.', 'Basketball is my favourite sport because it’s very exciting.'] },
    ],
    sampleTitle: 'Bài nói mẫu của Sophie & Sam (Speaking Bank Audio 02–03)',
    sampleText: 'I always get up early on school days, and I’m never late for school. I usually do my homework when I get home from school. I don’t often watch TV. I usually play tennis on Saturdays, and I sometimes meet my friends at the weekend too. Basketball is my favourite sport because it’s very exciting.',
    practiceItems: [
      { id: 'l3-s2-1', promptVi: 'Nói bạn luôn dậy sớm và không bao giờ đi học muộn', targetEn: 'I always get up early on school days and I am never late', hint: 'always đứng trước get up; never đứng sau am' },
      { id: 'l3-s2-2', promptVi: 'Nói bạn thích nghe nhạc nhưng không thích hát', targetEn: 'I enjoy listening to music but I do not like singing', hint: 'enjoy + V-ing' },
      { id: 'l3-s2-3', promptVi: 'Nói bạn thích bóng đá hơn quần vợt', targetEn: 'I prefer football to tennis', hint: 'prefer A to B' },
    ],
  },
  {
    slug: 'prepare-l3-speak-03-opinions-reasons',
    title: 'Speaking A2+ 3: Đưa ra quan điểm & giải thích lý do',
    summary: 'Hỏi ý kiến bạn nói (What do you think?), bày tỏ quan điểm (I don’t think...) và giải thích lý do bằng because.',
    level: 'A2',
    accessTier: 'FREE',
    order: 43,
    keyLanguage: [
      { group: 'Hỏi & Nêu ý kiến', phrases: ['Do you think cycling is fun?', 'What do you think?', 'I think it’s really interesting.', 'I don’t think going to the cinema is fun.'] },
      { group: 'Giải thích lý do', phrases: ['I like travelling because you learn about different countries.', 'I love this computer game because it’s exciting.'] },
    ],
    sampleTitle: 'Hội thoại mẫu về sở thích (Speaking Bank Audio 04–05)',
    sampleText: 'I don’t like swimming because I think it’s boring. But I love going to the cinema. It’s really interesting. What do you think? My favourite activity is cycling. I like travelling because you learn about different countries and meet interesting people.',
    practiceItems: [
      { id: 'l3-s3-1', promptVi: 'Nói bạn thích đi xem phim vì rất thú vị và hỏi lại bạn kia', targetEn: 'I love going to the cinema because it is interesting what do you think', hint: 'Kết thúc bằng "What do you think?"' },
      { id: 'l3-s3-2', promptVi: 'Nói bạn thích du lịch vì học thêm về các nước khác', targetEn: 'I like travelling because you learn about different countries', hint: 'Dùng "because..."' },
      { id: 'l3-s3-3', promptVi: 'Dùng "I don’t think..." để nói việc đọc sách không thú vị', targetEn: 'I do not think reading is interesting', hint: 'Không nói "I think it isn’t..."' },
    ],
  },
  {
    slug: 'prepare-l3-speak-04-agreeing-problems',
    title: 'Speaking A2+ 4: Đồng ý, Không đồng ý & Xử lý khi bí từ',
    summary: 'Mẫu câu đồng tình/phản biện lịch sự và nhờ giám khảo nhắc lại câu hỏi trong phòng thi KET.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 44,
    keyLanguage: [
      { group: 'Đồng ý & Phản biện', phrases: ['Yes, I agree with you.', 'That’s true.', 'I’m not sure about that.', 'Yes, but you can watch lessons online.'] },
      { group: 'Xử lý sự cố khi nói', phrases: ['Could you repeat that, please?', 'Can you repeat the question, please?', 'I’m not sure what the word is, but it’s a kind of…'] },
    ],
    sampleTitle: 'Hội thoại thảo luận học nhạc cụ (Speaking Bank Audio 07–08)',
    sampleText: 'I’m not sure about that. The guitar isn’t very difficult, but it’s important to practise every day. That’s true. I agree with you that it’s important to practise so that you can get better. Could you repeat the question, please?',
    practiceItems: [
      { id: 'l3-s4-1', promptVi: 'Nói bạn không chắc chắn về điều đó', targetEn: 'I am not sure about that', hint: 'Dùng "I am not sure about that."' },
      { id: 'l3-s4-2', promptVi: 'Đồng ý rằng việc luyện tập rất quan trọng', targetEn: 'I agree with you that it is important to practise', hint: 'Dùng "I agree with you that..."' },
      { id: 'l3-s4-3', promptVi: 'Lịch sự nhờ người hỏi nhắc lại câu hỏi', targetEn: 'Could you repeat the question please', hint: 'Dùng "Could you repeat the question, please?"' },
    ],
  },
  {
    slug: 'prepare-l3-speak-05-ket-part2-discussion',
    title: 'Speaking A2+ 5: Thảo luận cặp KET Part 2 (So sánh hoạt động)',
    summary: 'Thảo luận các hoạt động cuối tuần/kỳ nghỉ, chọn hoạt động thích nhất và trả lời câu hỏi mở rộng của giám khảo.',
    level: 'A2',
    accessTier: 'PREMIUM',
    order: 45,
    keyLanguage: [
      { group: 'Thảo luận qua lại', phrases: ['What about taking photos?', 'I agree with you that cycling is fun.', 'I prefer films to books.'] },
      { group: 'Chọn phương án thích nhất', phrases: ['I like cycling the best because I enjoy being active.', 'I prefer going to the beach because it’s more exciting.'] },
    ],
    sampleTitle: 'Bài thi mẫu KET Part 2 (Speaking Bank Audio 14–16)',
    sampleText: 'I like cycling the best because I enjoy being active and I like spending time outside, and I think that cycling keeps you fit and healthy. I prefer going to the beach because in the countryside it’s sometimes a bit boring. At the beach there are lots of people, so it’s more exciting.',
    practiceItems: [
      { id: 'l3-s5-1', promptVi: 'Hỏi ý kiến bạn về việc chụp ảnh', targetEn: 'What about taking photos do you like taking photos', hint: 'Dùng "What about + V-ing?"' },
      { id: 'l3-s5-2', promptVi: 'Nói bạn thích đạp xe nhất vì giúp giữ dáng khỏe mạnh', targetEn: 'I like cycling the best because it keeps you fit and healthy', hint: 'Dùng "keeps you fit and healthy"' },
      { id: 'l3-s5-3', promptVi: 'Giải thích thích đi biển hơn vùng quê vì sôi động hơn', targetEn: 'I prefer going to the beach because it is more exciting', hint: 'Dùng "prefer ... because it is more exciting"' },
    ],
  },
];
