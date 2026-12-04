/**
 * Ngân hàng đề thi thử chuẩn TOEIC (Listening Part 2-3-4 + Reading Part 5-6-7).
 * Hỗ trợ 20 bộ đề (10 Full Mock Tests + 6 Part Mastery + 4 Mini Sprint),
 * chấm điểm thang 990 (Listening 5–495 + Reading 5–495) và phân tích từng Part.
 */

// ─────────── PART 2: QUESTION–RESPONSE (3 đáp án A/B/C) ───────────
const PART2_POOL = [
  {
    audioScript: 'Where is the quarterly budget meeting being held?',
    options: ['In Conference Room B.', 'Next Tuesday morning.', 'Yes, it was approved.'],
    answer: 0,
    explanation: 'Câu hỏi "Where" hỏi địa điểm -> chọn "In Conference Room B."',
  },
  {
    audioScript: 'Who is responsible for updating the client database?',
    options: ['By the end of the week.', 'Ms. Tanaka in Sales.', 'About two hundred records.'],
    answer: 1,
    explanation: 'Câu hỏi "Who" hỏi người phụ trách -> chọn "Ms. Tanaka in Sales."',
  },
  {
    audioScript: 'When does the flight to Singapore depart?',
    options: ['At Gate 14.', 'A round-trip ticket.', 'At 8:45 tomorrow morning.'],
    answer: 2,
    explanation: 'Câu hỏi "When" hỏi thời gian khởi hành -> chọn "At 8:45 tomorrow morning."',
  },
  {
    audioScript: 'Could you send me the revised invoice before noon?',
    options: ['Sure, I will e-mail it shortly.', 'The printer is on the second floor.', 'No, I visited last month.'],
    answer: 0,
    explanation: 'Lời nhờ "Could you..." -> đồng ý tự nhiên "Sure, I will e-mail it shortly."',
  },
  {
    audioScript: 'Why was the product launch postponed until May?',
    options: ['To complete additional quality testing.', 'On the company website.', 'Around five hundred units.'],
    answer: 0,
    explanation: 'Câu hỏi "Why" hỏi lý do -> trả lời bằng cụm mục đích "To complete additional quality testing."',
  },
  {
    audioScript: 'How long did the orientation session last?',
    options: ['In the main auditorium.', 'For nearly two hours.', 'Every new employee.'],
    answer: 1,
    explanation: 'Câu hỏi "How long" hỏi khoảng thời gian -> chọn "For nearly two hours."',
  },
  {
    audioScript: 'Would you prefer a window seat or an aisle seat?',
    options: ['An aisle seat, please.', 'Yes, the flight was smooth.', 'At the check-in counter.'],
    answer: 0,
    explanation: 'Câu hỏi lựa chọn "A or B" -> chọn trực tiếp 1 phương án "An aisle seat, please."',
  },
  {
    audioScript: 'Has the courier delivered the signed contract yet?',
    options: ['No, it should arrive this afternoon.', 'Please sign on the bottom line.', 'At the reception desk.'],
    answer: 0,
    explanation: 'Câu hỏi Yes/No với "yet" -> "No, it should arrive this afternoon."',
  },
  {
    audioScript: 'How often do we back up the office servers?',
    options: ['In the IT department.', 'Every night at midnight.', 'Because of a power outage.'],
    answer: 1,
    explanation: '"How often" hỏi tần suất -> "Every night at midnight."',
  },
  {
    audioScript: 'Didn’t Mr. Park already submit the travel reimbursement form?',
    options: ['No, he is still waiting for a receipt.', 'Next to the elevator.', 'Ten dollars per page.'],
    answer: 0,
    explanation: 'Câu hỏi phủ định "Didn’t..." vẫn trả lời theo sự thật: "No, he is still waiting for a receipt."',
  },
  {
    audioScript: 'Where can I get a replacement security badge?',
    options: ['It expires in December.', 'At the front desk on the first floor.', 'Yes, you need to wear it.'],
    answer: 1,
    explanation: '"Where" hỏi nơi nhận thẻ -> "At the front desk on the first floor."',
  },
  {
    audioScript: 'Why don’t we schedule the workshop for Friday afternoon?',
    options: ['That works well for my team.', 'About thirty participants.', 'In the training manual.'],
    answer: 0,
    explanation: '"Why don’t we..." là lời đề nghị -> hưởng ứng "That works well for my team."',
  },
  {
    audioScript: 'Who ordered the catering for the board dinner?',
    options: ['Vegetarian pasta and salad.', 'David from Operations took care of it.', 'At seven o’clock sharp.'],
    answer: 1,
    explanation: '"Who" hỏi người đặt -> "David from Operations took care of it."',
  },
  {
    audioScript: 'How many copies of the brochure should I print?',
    options: ['In color on glossy paper.', 'Let’s make 300 just to be safe.', 'The copy machine was repaired.'],
    answer: 1,
    explanation: '"How many" hỏi số lượng -> "Let’s make 300 just to be safe."',
  },
  {
    audioScript: 'Is the marketing director joining us for lunch?',
    options: ['She has a dentist appointment at noon.', 'The menu is on the table.', 'Yes, the campaign succeeded.'],
    answer: 0,
    explanation: 'Kiểu trả lời gián tiếp kinh điển của TOEIC Part 2: nêu lý do vắng mặt thay cho "No".',
  },
  {
    audioScript: 'Which software version are you running on your laptop?',
    options: ['On the top shelf.', 'The latest update from last week.', 'Yes, I restarted it twice.'],
    answer: 1,
    explanation: '"Which" hỏi phiên bản nào -> "The latest update from last week."',
  },
  {
    audioScript: 'How did you travel from the airport to the hotel?',
    options: ['I took the express shuttle bus.', 'For three nights.', 'Near the convention center.'],
    answer: 0,
    explanation: '"How" hỏi phương tiện di chuyển -> "I took the express shuttle bus."',
  },
  {
    audioScript: 'The air conditioning in this office feels quite warm.',
    options: ['I’ll call maintenance to check the thermostat.', 'On the fourth floor.', 'It starts at nine.'],
    answer: 0,
    explanation: 'Câu trần thuật nêu vấn đề trong Part 2 -> phản hồi đưa giải pháp "I’ll call maintenance..."',
  },
  {
    audioScript: 'When will the renovation of the lobby be finished?',
    options: ['By the first of next month.', 'It looks very modern.', 'Two local contractors.'],
    answer: 0,
    explanation: '"When" hỏi mốc hoàn thành -> "By the first of next month."',
  },
  {
    audioScript: 'Would you like help carrying those boxes to the storage room?',
    options: ['They weigh twenty kilograms.', 'Thanks, that would be great.', 'Yes, it’s down the hall.'],
    answer: 1,
    explanation: 'Lời đề nghị giúp đỡ "Would you like help..." -> cảm ơn nhận giúp "Thanks, that would be great."',
  },
  {
    audioScript: 'Who should I contact about extending my parking permit?',
    options: ['Ask Ms. Hernandez in Facilities.', 'Outside the main entrance.', 'Every three months.'],
    answer: 0,
    explanation: '"Who" hỏi người liên hệ -> "Ask Ms. Hernandez in Facilities."',
  },
  {
    audioScript: 'Do you know if the train to Boston leaves from Platform 4?',
    options: ['No, I haven’t been to Boston.', 'Let me check the departure board.', 'At eight dollars a ticket.'],
    answer: 1,
    explanation: 'Câu trả lời phổ biến khi không chắc thông tin -> "Let me check the departure board."',
  },
  {
    audioScript: 'How much does the annual maintenance plan cost?',
    options: ['It’s 450 dollars per year.', 'Every twelve months.', 'In the accounting office.'],
    answer: 0,
    explanation: '"How much" hỏi giá -> "It’s 450 dollars per year."',
  },
  {
    audioScript: 'We ran out of toner for the color printer.',
    options: ['There are extra cartridges in the supply closet.', 'Yes, I printed ten pages.', 'By five o’clock today.'],
    answer: 0,
    explanation: 'Phản hồi tự nhiên cho việc hết mực in -> chỉ chỗ lấy mực dự phòng.',
  },
  {
    audioScript: 'Should we review the slide deck now or wait for Elena?',
    options: ['Let’s wait five minutes for her.', 'In Meeting Room 302.', 'Yes, the projector works.'],
    answer: 0,
    explanation: 'Câu hỏi lựa chọn "now or wait" -> "Let’s wait five minutes for her."',
  },
  {
    audioScript: 'Whose umbrella is left by the conference room door?',
    options: ['It’s supposed to rain tomorrow.', 'Probably Kevin’s—he was just in there.', 'Under the desk.'],
    answer: 1,
    explanation: '"Whose" hỏi của ai -> "Probably Kevin’s..."',
  },
  {
    audioScript: 'Have you had a chance to read the new safety policy?',
    options: ['I’ll go over it right after this call.', 'In the human resources office.', 'Yes, it was very safe.'],
    answer: 0,
    explanation: 'Trả lời gián tiếp nghĩa là chưa đọc và sẽ đọc ngay sau cuộc gọi.',
  },
  {
    audioScript: 'Why is the main hallway blocked off this morning?',
    options: ['Workers are waxing the floors.', 'Take the stairs on the left.', 'Around eight-thirty.'],
    answer: 0,
    explanation: '"Why" hỏi nguyên nhân bị chắn lối -> "Workers are waxing the floors."',
  },
  {
    audioScript: 'You attended the trade fair in Frankfurt, didn’t you?',
    options: ['Yes, I met several potential suppliers there.', 'Next October.', 'At the exhibition hall.'],
    answer: 0,
    explanation: 'Câu hỏi đuôi xác nhận đã tham dự -> "Yes, I met several potential suppliers there."',
  },
  {
    audioScript: 'What time does the shuttle bus return to downtown?',
    options: ['About fifteen minutes from now.', 'Across from the main gate.', 'By credit card only.'],
    answer: 0,
    explanation: '"What time" hỏi giờ chạy -> "About fifteen minutes from now."',
  },
  {
    audioScript: 'Can I reserve the boardroom for tomorrow at ten?',
    options: ['Let me check the shared calendar.', 'Sixteen leather chairs.', 'Yes, the board voted yesterday.'],
    answer: 0,
    explanation: 'Hỏi đặt phòng họp -> "Let me check the shared calendar."',
  },
  {
    audioScript: 'Who will be leading the afternoon workshop?',
    options: ['In Auditorium C.', 'Dr. Patel from Research.', 'Until four-thirty.'],
    answer: 1,
    explanation: '"Who" hỏi người chủ trì -> "Dr. Patel from Research."',
  },
  {
    audioScript: 'How soon can the technician repair the copy machine?',
    options: ['She said she would arrive within an hour.', 'On the third shelf.', 'About two hundred pages.'],
    answer: 0,
    explanation: '"How soon" hỏi bao lâu nữa -> "She said she would arrive within an hour."',
  },
  {
    audioScript: 'Did you receive the updated price list I sent yesterday?',
    options: ['Yes, I saved a copy on my desktop.', 'At a twenty percent discount.', 'No, I am going next week.'],
    answer: 0,
    explanation: 'Câu hỏi Yes/No về việc đã nhận bảng giá -> "Yes, I saved a copy on my desktop."',
  },
  {
    audioScript: 'Where should I place the newly delivered stationery?',
    options: ['Next to the printer is fine.', 'It arrived this morning.', 'Ballpoint pens and folders.'],
    answer: 0,
    explanation: '"Where" hỏi vị trí để đồ -> "Next to the printer is fine."',
  },
  {
    audioScript: 'Would you mind turning down the volume a little?',
    options: ['Not at all, sorry about that.', 'It is on channel five.', 'Yes, I bought it online.'],
    answer: 0,
    explanation: '"Would you mind..." -> đồng ý lịch sự bằng "Not at all...".',
  },
  {
    audioScript: 'When is the deadline to submit expense receipts?',
    options: ['To the finance office.', 'No later than the last Friday of the month.', 'About sixty dollars.'],
    answer: 1,
    explanation: '"When" hỏi hạn chót -> "No later than the last Friday of the month."',
  },
  {
    audioScript: 'Why did Mr. Laurent fly to Geneva early?',
    options: ['To prepare for the client pitch.', 'On Swiss Air.', 'For four business days.'],
    answer: 0,
    explanation: '"Why" hỏi lý do -> "To prepare for the client pitch."',
  },
  {
    audioScript: 'Should we order lunch from the Thai place or the bakery?',
    options: ['The bakery delivers much faster.', 'At twelve-fifteen.', 'Yes, I had soup yesterday.'],
    answer: 0,
    explanation: 'Câu hỏi lựa chọn -> đưa ra lý do chọn 1 bên "The bakery delivers much faster."',
  },
  {
    audioScript: 'How was the annual sales conference in Dallas?',
    options: ['It was really informative and well organized.', 'About five hundred attendees.', 'Near the convention center.'],
    answer: 0,
    explanation: '"How was..." hỏi cảm nhận -> "It was really informative and well organized."',
  },
  {
    audioScript: 'Are there any vegetarian dishes on tonight’s banquet menu?',
    options: ['Yes, roasted vegetable risotto is available.', 'In the main dining hall.', 'At seven o’clock.'],
    answer: 0,
    explanation: 'Hỏi có món chay không -> "Yes, roasted vegetable risotto is available."',
  },
  {
    audioScript: 'Whose signature do we need on the purchase order?',
    options: ['The department director must approve it.', 'On the dotted line.', 'Before noon today.'],
    answer: 0,
    explanation: '"Whose signature" hỏi chữ ký của ai -> "The department director must approve it."',
  },
  {
    audioScript: 'Haven’t the new laptops been distributed to the interns yet?',
    options: ['IT is setting them up right now.', 'Ten silver notebooks.', 'In the supply room.'],
    answer: 0,
    explanation: 'Trả lời gián tiếp cho câu hỏi chưa phát máy -> IT đang cài đặt ngay lúc này.',
  },
  {
    audioScript: 'What is the password for the guest Wi-Fi network?',
    options: ['It is printed on the back of your visitor badge.', 'In the lobby.', 'Yes, the connection is fast.'],
    answer: 0,
    explanation: '"What is the password..." -> chỉ nơi xem mật khẩu.',
  },
  {
    audioScript: 'Why don’t you take tomorrow afternoon off after the presentation?',
    options: ['That sounds wonderful, thank you.', 'In Conference Room A.', 'About forty slides.'],
    answer: 0,
    explanation: 'Lời gợi ý nghỉ phép -> đáp lại "That sounds wonderful, thank you."',
  },
  {
    audioScript: 'How far is the train station from our hotel?',
    options: ['Just a five-minute walk down Main Street.', 'Every twenty minutes.', 'Tickets cost twelve euros.'],
    answer: 0,
    explanation: '"How far" hỏi khoảng cách -> "Just a five-minute walk...".',
  },
  {
    audioScript: 'Is this seat taken, or may I sit here?',
    options: ['Go right ahead, nobody is sitting there.', 'Yes, I took the morning train.', 'In the front row.'],
    answer: 0,
    explanation: 'Xin phép ngồi -> "Go right ahead, nobody is sitting there."',
  },
  {
    audioScript: 'Who gave you permission to access the archive room?',
    options: ['Ms. Cho issued me a temporary keycard.', 'On the basement level.', 'Yesterday afternoon.'],
    answer: 0,
    explanation: '"Who" hỏi ai cho phép -> "Ms. Cho issued me a temporary keycard."',
  },
  {
    audioScript: 'I think we should double-check the figures in Table 3.',
    options: ['Good idea—I will open the spreadsheet now.', 'Three tables in the hall.', 'By next Tuesday.'],
    answer: 0,
    explanation: 'Câu đề nghị kiểm tra lại số liệu -> đồng tình "Good idea—I will open the spreadsheet now."',
  },
];

// ─────────── PART 3 & 4: CONVERSATIONS & SHORT TALKS ───────────
const PART34_GROUPS = [
  {
    part: 3,
    label: 'Hội thoại văn phòng (Part 3)',
    audioScript:
      'Woman: Hi Mark, did you hear back from BrightPrint about our brochure order? ' +
      'Man: Yes, they just called. The printing is finished, but their delivery van broke down this morning. ' +
      'Woman: Oh no, we need those brochures for tomorrow’s job fair! Can someone pick them up instead? ' +
      'Man: Actually, I’m driving past their shop on my way back from lunch, so I can stop by at 1:30.',
    questions: [
      {
        prompt: 'What problem does the man mention?',
        options: ['The brochures had a typo.', 'A delivery vehicle is out of order.', 'The print shop closed early.', 'The order cost too much.'],
        answer: 1,
        explanation: 'Người đàn ông nói: "their delivery van broke down this morning".',
      },
      {
        prompt: 'Why do the speakers need the brochures soon?',
        options: ['For a client dinner', 'For a recruiting event tomorrow', 'For a board presentation', 'For a grand opening'],
        answer: 1,
        explanation: '"tomorrow’s job fair" = hội chợ việc làm (recruiting event).',
      },
      {
        prompt: 'What will the man probably do at 1:30?',
        options: ['Call the print shop again', 'Pick up the brochures himself', 'Reschedule the job fair', 'Send a courier'],
        answer: 1,
        explanation: 'Anh ấy nói sẽ ghé qua lấy trên đường ăn trưa về lúc 1:30.',
      },
    ],
  },
  {
    part: 4,
    label: 'Thông báo sân bay / công ty (Part 4)',
    audioScript:
      'Attention all staff. Starting next Monday, our building’s main parking garage will undergo repaving for five days. ' +
      'During this period, please use the temporary parking lot on Oak Street, located two blocks east of the office. ' +
      'A complimentary shuttle will run every ten minutes between the Oak Street lot and our front entrance from 7:30 A.M. to 6:30 P.M.',
    questions: [
      {
        prompt: 'What is the main purpose of the announcement?',
        options: ['To introduce a new shuttle fee', 'To inform staff of temporary parking arrangements', 'To announce an office relocation', 'To promote public transit'],
        answer: 1,
        explanation: 'Thông báo về việc sửa bãi đỗ xe chính và hướng dẫn chỗ đỗ tạm thời.',
      },
      {
        prompt: 'How long will the repaving take?',
        options: ['Two days', 'Five days', 'One week', 'Ten days'],
        answer: 1,
        explanation: 'Thông báo nêu rõ: "undergo repaving for five days".',
      },
      {
        prompt: 'How often will the shuttle operate?',
        options: ['Every 5 minutes', 'Every 10 minutes', 'Every 15 minutes', 'Every 30 minutes'],
        answer: 1,
        explanation: '"A complimentary shuttle will run every ten minutes".',
      },
    ],
  },
  {
    part: 3,
    label: 'Hội thoại đặt lịch & khách hàng (Part 3)',
    audioScript:
      'Man: Good morning, Apex Dental Clinic. How can I help you? ' +
      'Woman: Hi, this is Sarah Lin. I have a cleaning scheduled for Thursday at 2 P.M., but a work meeting just came up. ' +
      'Man: Let me check our calendar. Dr. Patel has an opening on Friday morning at 10:15, or Monday afternoon at 3:00. ' +
      'Woman: Friday at 10:15 works much better. Thank you for fitting me in!',
    questions: [
      {
        prompt: 'Why is the woman calling?',
        options: ['To cancel a payment', 'To reschedule an appointment', 'To ask for directions', 'To confirm her insurance'],
        answer: 1,
        explanation: 'Cô ấy bận họp đột xuất vào thứ Năm nên gọi để đổi lịch hẹn.',
      },
      {
        prompt: 'When is the woman’s new appointment?',
        options: ['Thursday at 2:00 P.M.', 'Friday at 10:15 A.M.', 'Monday at 3:00 P.M.', 'Friday at 2:00 P.M.'],
        answer: 1,
        explanation: 'Cô ấy chọn lịch trống vào sáng thứ Sáu lúc 10:15.',
      },
      {
        prompt: 'Who will the woman see?',
        options: ['Ms. Lin', 'Mr. Apex', 'Dr. Patel', 'A dental hygienist named Sarah'],
        answer: 2,
        explanation: 'Nhân viên phòng khám nhắc tới lịch trống của Dr. Patel.',
      },
    ],
  },
  {
    part: 4,
    label: 'Tin nhắn thoại công việc (Part 4)',
    audioScript:
      'Hello Mr. Gomez, this is Priya from Horizon Electronics customer support. ' +
      'I’m calling regarding the laptop monitor you sent in for warranty repair last week. ' +
      'Our technicians replaced the faulty display cable, and the device passed all diagnostic tests. ' +
      'You can pick it up at our downtown service center any day before 7 P.M., or reply to our email if you prefer home delivery.',
    questions: [
      {
        prompt: 'Why did Priya leave a voicemail?',
        options: ['To ask for a warranty receipt', 'To notify the customer that a repair is complete', 'To offer a replacement laptop', 'To confirm a home address'],
        answer: 1,
        explanation: 'Priya báo laptop đã sửa xong cáp màn hình và vượt qua kiểm tra.',
      },
      {
        prompt: 'What part was replaced?',
        options: ['The battery', 'The keyboard', 'The display cable', 'The cooling fan'],
        answer: 2,
        explanation: '"replaced the faulty display cable".',
      },
      {
        prompt: 'What should Mr. Gomez do if he wants the laptop delivered?',
        options: ['Call before 7 P.M.', 'Visit the downtown center', 'Reply to the company’s email', 'Fill out a paper form'],
        answer: 2,
        explanation: '"reply to our email if you prefer home delivery".',
      },
    ],
  },
  {
    part: 3,
    label: 'Hội thoại hội nghị & khách sạn (Part 3)',
    audioScript:
      'Woman: Excuse me, I’m checking in for the Global Logistics Summit. My reservation is under Hannah Choi. ' +
      'Man: Welcome, Ms. Choi. Let’s see... yes, a single room for three nights. Would you like a voucher for our breakfast buffet? ' +
      'Woman: Actually, my registration badge says breakfast is already included by my company. ' +
      'Man: Oh, you’re right! It’s noted right here on your profile. Your room is 912 on the ninth floor.',
    questions: [
      {
        prompt: 'Where does this conversation take place?',
        options: ['At an airport counter', 'At a hotel reception desk', 'At a restaurant', 'At a travel agency'],
        answer: 1,
        explanation: 'Nhắc tới nhận phòng 3 đêm và số phòng 912 -> quầy lễ tân khách sạn.',
      },
      {
        prompt: 'What does Ms. Choi clarify?',
        options: ['She needs four nights instead of three.', 'Breakfast is already covered in her booking.', 'She wants to upgrade her room.', 'Her company name was misspelled.'],
        answer: 1,
        explanation: 'Cô ấy giải thích bữa sáng đã được công ty bao gồm trong gói đăng ký.',
      },
      {
        prompt: 'Which floor is Ms. Choi staying on?',
        options: ['The third floor', 'The sixth floor', 'The ninth floor', 'The twelfth floor'],
        answer: 2,
        explanation: 'Lễ tân nói: "Your room is 912 on the ninth floor."',
      },
    ],
  },
  {
    part: 4,
    label: 'Giới thiệu sự kiện nội bộ (Part 4)',
    audioScript:
      'Welcome everyone to the annual Design Innovation Awards. Before we announce tonight’s winners, ' +
      'I’d like to thank our sponsor, Nordic Timber, for supporting young architects across the region. ' +
      'After the ceremony, please join us in the Sculpture Garden for refreshments and live jazz music until 10:30.',
    questions: [
      {
        prompt: 'What kind of event is this?',
        options: ['A product safety workshop', 'An awards ceremony', 'A music festival', 'A furniture sale'],
        answer: 1,
        explanation: 'Lễ trao giải thường niên "Design Innovation Awards".',
      },
      {
        prompt: 'Who sponsored the event?',
        options: ['Sculpture Garden', 'Nordic Timber', 'Regional Jazz Club', 'Local Builders'],
        answer: 1,
        explanation: '"thank our sponsor, Nordic Timber".',
      },
      {
        prompt: 'What will happen after the ceremony?',
        options: ['A press interview', 'A reception with food and music', 'A tour of the museum', 'A charity auction'],
        answer: 1,
        explanation: 'Tiệc nhẹ và nhạc jazz tại Sculpture Garden.',
      },
    ],
  },
  {
    part: 3,
    label: 'Hội thoại mua sắm & nhà cung cấp (Part 3)',
    audioScript:
      'Man: Did you review the quotes from the two office furniture suppliers? ' +
      'Woman: Yes. MetroDesks is 15 percent cheaper, but they can’t deliver until the end of next month. ' +
      'Man: Our new interns start in two weeks, so we really can’t wait that long. What about OakLine? ' +
      'Woman: OakLine costs a bit more, yet they guarantee delivery within five business days.',
    questions: [
      {
        prompt: 'Why is MetroDesks not ideal?',
        options: ['Their quality is poor.', 'Their delivery takes too long.', 'They stopped selling desks.', 'They do not accept company checks.'],
        answer: 1,
        explanation: 'MetroDesks giao hàng tận cuối tháng sau trong khi thực tập sinh vào làm sau 2 tuần.',
      },
      {
        prompt: 'What advantage does OakLine offer?',
        options: ['A 15 percent discount', 'Free installation', 'Fast delivery within five business days', 'Extended warranty'],
        answer: 2,
        explanation: '"they guarantee delivery within five business days".',
      },
      {
        prompt: 'Who is the furniture for?',
        options: ['Visiting clients', 'New interns', 'Senior executives', 'Security staff'],
        answer: 1,
        explanation: 'Người đàn ông nhắc: "Our new interns start in two weeks".',
      },
    ],
  },
  {
    part: 4,
    label: 'Hướng dẫn trên tàu / du lịch (Part 4)',
    audioScript:
      'Good afternoon, passengers. This is your conductor speaking on the Express Line to Central Station. ' +
      'Due to track maintenance near Riverside, we will make a brief unscheduled stop at Harbor View in five minutes. ' +
      'Travelers connecting to the Airport Monorail should transfer at Central Station, Platform 2.',
    questions: [
      {
        prompt: 'Who is making the announcement?',
        options: ['A flight attendant', 'A train conductor', 'A tour guide', 'A bus driver'],
        answer: 1,
        explanation: '"This is your conductor speaking on the Express Line..."',
      },
      {
        prompt: 'Why will the train stop at Harbor View?',
        options: ['Because of bad weather', 'Due to track maintenance', 'To pick up extra crew', 'Because of a signal failure at Central Station'],
        answer: 1,
        explanation: '"Due to track maintenance near Riverside".',
      },
      {
        prompt: 'Where should passengers transfer for the Airport Monorail?',
        options: ['Riverside', 'Harbor View', 'Central Station, Platform 2', 'Platform 5'],
        answer: 2,
        explanation: '"transfer at Central Station, Platform 2".',
      },
    ],
  },
  {
    part: 3,
    label: 'Hội thoại bảo trì tòa nhà (Part 3)',
    audioScript:
      'Woman: Hi Ben, did you notice the elevator on the east side isn’t responding today? ' +
      'Man: Yes, building security put an out-of-order sign on it an hour ago. A technician is replacing a worn cable. ' +
      'Woman: That explains the long line at the west elevators. How long will repairs take? ' +
      'Man: Security told me it should be running again by 4 P.M.',
    questions: [
      {
        prompt: 'What is out of service in the building?',
        options: ['The air conditioning', 'The east elevator', 'The lobby turnstile', 'The west staircase'],
        answer: 1,
        explanation: 'Thang máy phía đông đang hỏng và có biển báo ngừng hoạt động.',
      },
      {
        prompt: 'What is causing the delay at the west elevators?',
        options: ['A fire drill', 'Extra passengers using them', 'Cleaning staff', 'A power outage'],
        answer: 1,
        explanation: 'Mọi người dồn sang thang máy phía tây khiến hàng chờ dài.',
      },
      {
        prompt: 'When is the repair expected to finish?',
        options: ['In one hour', 'At 4:00 P.M.', 'Tomorrow morning', 'Next Monday'],
        answer: 1,
        explanation: '"it should be running again by 4 P.M."',
      },
    ],
  },
  {
    part: 4,
    label: 'Thông báo phát thanh nội bộ (Part 4)',
    audioScript:
      'Good morning, shoppers. Welcome to GrandMart Supermarket. ' +
      'For the next thirty minutes only, all freshly baked artisan breads in our bakery section are half price. ' +
      'Also, please visit Aisle 6 to sample our new organic roasted coffee blend, available in whole bean and ground varieties.',
    questions: [
      {
        prompt: 'Where is this announcement being made?',
        options: ['At a coffee factory', 'Inside a supermarket', 'At an airport lounge', 'In an office cafeteria'],
        answer: 1,
        explanation: 'Chào mừng đến với "GrandMart Supermarket".',
      },
      {
        prompt: 'What special promotion is offered for thirty minutes?',
        options: ['Free coffee beans', '50 percent off artisan breads', 'Buy-one-get-one fruit', 'Double loyalty points'],
        answer: 1,
        explanation: '"all freshly baked artisan breads... are half price" (giảm 50%).',
      },
      {
        prompt: 'Where can customers try the new coffee?',
        options: ['At the front entrance', 'In the bakery section', 'In Aisle 6', 'At the checkout counter'],
        answer: 2,
        explanation: '"visit Aisle 6 to sample our new organic roasted coffee blend".',
      },
    ],
  },
  {
    part: 3,
    label: 'Hội thoại tuyển dụng nhân sự (Part 3)',
    audioScript:
      'Man: Have you finished reviewing the applications for the junior accountant role? ' +
      'Woman: Almost. We received forty resumes, and I’ve narrowed the list down to six strong candidates. ' +
      'Man: Great. Should we schedule phone screenings for Thursday? ' +
      'Woman: Actually, I’m out at a tax seminar on Thursday, so let’s hold them on Friday morning instead.',
    questions: [
      {
        prompt: 'What position are the speakers hiring for?',
        options: ['Tax consultant', 'Junior accountant', 'Office manager', 'Sales assistant'],
        answer: 1,
        explanation: '"applications for the junior accountant role".',
      },
      {
        prompt: 'How many candidates did the woman shortlist?',
        options: ['Four', 'Six', 'Fourteen', 'Forty'],
        answer: 1,
        explanation: '"I’ve narrowed the list down to six strong candidates."',
      },
      {
        prompt: 'Why does the woman suggest Friday morning?',
        options: ['Thursday’s schedule is full of interviews.', 'She will attend a seminar on Thursday.', 'The man is traveling on Thursday.', 'The office closes early on Thursday.'],
        answer: 1,
        explanation: '"I’m out at a tax seminar on Thursday".',
      },
    ],
  },
  {
    part: 4,
    label: 'Giới thiệu diễn giả hội thảo (Part 4)',
    audioScript:
      'Before our keynote session begins, I’m delighted to introduce Ms. Claire Dubois, Vice President of Sustainability at BlueWave Energy. ' +
      'Ms. Dubois has spent fifteen years advising European manufacturers on cutting carbon emissions and adopting renewable packaging. ' +
      'Following her talk, there will be a ten-minute question-and-answer period before we break for lunch.',
    questions: [
      {
        prompt: 'Who is Ms. Claire Dubois?',
        options: ['A conference organizer', 'An executive at BlueWave Energy', 'A magazine editor', 'A university student'],
        answer: 1,
        explanation: 'Bà là Phó Chủ tịch phụ trách Phát triển bền vững tại BlueWave Energy.',
      },
      {
        prompt: 'How long has Ms. Dubois advised manufacturers?',
        options: ['5 years', '10 years', '15 years', '20 years'],
        answer: 2,
        explanation: '"has spent fifteen years advising European manufacturers".',
      },
      {
        prompt: 'What will happen immediately after her talk?',
        options: ['Lunch will be served.', 'A Q&A session will take place.', 'A factory tour will start.', 'Awards will be handed out.'],
        answer: 1,
        explanation: '"there will be a ten-minute question-and-answer period before we break for lunch."',
      },
    ],
  },
];

// ─────────── PART 5: INCOMPLETE SENTENCES (Ngữ pháp & Từ vựng TOEIC) ───────────
const PART5_POOL = [
  {
    prompt: 'All reimbursement requests must be submitted _______ the accounting department by Friday.',
    options: ['to', 'at', 'between', 'among'],
    answer: 0,
    explanation: '"submit something to + department/person": nộp cái gì cho bộ phận nào.',
  },
  {
    prompt: 'Ms. Morales was promoted _______ her outstanding performance on the Asian expansion project.',
    options: ['because', 'because of', 'although', 'despite'],
    answer: 1,
    explanation: 'Sau chỗ trống là cụm danh từ "her outstanding performance" -> dùng giới từ "because of".',
  },
  {
    prompt: 'The software update will install _______ once you restart your computer.',
    options: ['automate', 'automatic', 'automatically', 'automation'],
    answer: 2,
    explanation: 'Cần trạng từ bổ nghĩa cho động từ "will install" -> "automatically".',
  },
  {
    prompt: 'Please read the safety guidelines _______ before operating the packaging machinery.',
    options: ['care', 'careful', 'carefully', 'caring'],
    answer: 2,
    explanation: 'Cần trạng từ bổ nghĩa cho động từ "read" -> "carefully".',
  },
  {
    prompt: 'Neither the manager nor the assistant _______ available to sign the delivery receipt.',
    options: ['was', 'were', 'are', 'have been'],
    answer: 0,
    explanation: 'Cấu trúc "Neither A nor B": động từ chia theo danh từ gần nhất B ("the assistant" số ít) -> "was".',
  },
  {
    prompt: 'Our customer service team aims to respond _______ every inquiry within 24 hours.',
    options: ['for', 'to', 'with', 'about'],
    answer: 1,
    explanation: 'Cụm cố định trong TOEIC: "respond to" (phản hồi lại...).',
  },
  {
    prompt: 'Sales of electric bicycles increased _______ during the third quarter.',
    options: ['significance', 'significant', 'significantly', 'signify'],
    answer: 2,
    explanation: 'Cần trạng từ bổ nghĩa cho động từ "increased" -> "significantly".',
  },
  {
    prompt: 'We cannot finalize the catering contract _______ the guest count is confirmed.',
    options: ['until', 'during', 'despite', 'besides'],
    answer: 0,
    explanation: '"not ... until + mệnh đề": không thể làm gì cho đến khi...',
  },
  {
    prompt: 'Employees who wish to attend the seminar should register _______ online or at the HR desk.',
    options: ['both', 'neither', 'either', 'whether'],
    answer: 2,
    explanation: 'Cặp liên từ tương quan "either A or B": hoặc A hoặc B.',
  },
  {
    prompt: 'The revised handbook provides clear _______ on remote-work eligibility.',
    options: ['instruct', 'instructions', 'instructive', 'instructed'],
    answer: 1,
    explanation: 'Sau tính từ "clear" cần danh từ -> "instructions" (hướng dẫn).',
  },
  {
    prompt: 'By the time the inspector arrived, the maintenance crew _______ the broken pipe.',
    options: ['repairs', 'has repaired', 'had repaired', 'will repair'],
    answer: 2,
    explanation: 'Mệnh đề "By the time + quá khứ đơn" -> mệnh đề chính dùng quá khứ hoàn thành "had repaired".',
  },
  {
    prompt: '_______ the heavy rain, over four hundred people attended the outdoor product showcase.',
    options: ['Although', 'Even though', 'Despite', 'Because'],
    answer: 2,
    explanation: 'Trước cụm danh từ "the heavy rain" mang nghĩa nhượng bộ -> dùng giới từ "Despite".',
  },
  {
    prompt: 'Mr. Chen asked his secretary to make _______ arrangements for the Tokyo conference.',
    options: ['travel', 'traveler', 'traveled', 'traveling'],
    answer: 0,
    explanation: 'Danh từ ghép quen thuộc: "travel arrangements" (sắp xếp đi công tác).',
  },
  {
    prompt: 'This discount coupon is _______ only at participating retail locations.',
    options: ['valid', 'validate', 'validity', 'validly'],
    answer: 0,
    explanation: 'Sau động từ "is" cần tính từ -> "valid" (có hiệu lực).',
  },
  {
    prompt: 'If the shipment _______ earlier tomorrow, we can start unpacking right away.',
    options: ['arrive', 'arrives', 'arrived', 'will arrive'],
    answer: 1,
    explanation: 'Câu điều kiện loại 1: mệnh đề If chia hiện tại đơn "arrives".',
  },
  {
    prompt: 'The board praised Ms. Sato for completing the audit _______ budget and ahead of schedule.',
    options: ['under', 'over', 'among', 'across'],
    answer: 0,
    explanation: 'Cụm thành ngữ kinh doanh TOEIC: "under budget" (chi phí thấp hơn ngân sách dự kiến).',
  },
  {
    prompt: 'Applicants must have at least three years of _______ experience in logistics management.',
    options: ['rely', 'relevant', 'relevance', 'relevantly'],
    answer: 1,
    explanation: 'Trước danh từ "experience" cần tính từ -> "relevant experience" (kinh nghiệm liên quan).',
  },
  {
    prompt: 'The newly renovated cafeteria is much more spacious _______ the old one.',
    options: ['as', 'than', 'from', 'like'],
    answer: 1,
    explanation: 'So sánh hơn "more spacious" đi với "than".',
  },
  {
    prompt: 'All visitors are kindly reminded _______ their badges visible while inside the facility.',
    options: ['keep', 'keeping', 'to keep', 'kept'],
    answer: 2,
    explanation: 'Cấu trúc bị động "be reminded to V": được nhắc nhở làm gì.',
  },
  {
    prompt: 'Our flagship store has experienced a steady _______ in weekend foot traffic.',
    options: ['grow', 'growing', 'growth', 'grown'],
    answer: 2,
    explanation: 'Sau mạo từ "a" và tính từ "steady" cần danh từ -> "growth".',
  },
  {
    prompt: 'Before signing the lease agreement, please review every clause _______ with your legal advisor.',
    options: ['thorough', 'thoroughly', 'thoroughness', 'more thorough'],
    answer: 1,
    explanation: 'Bổ nghĩa cho động từ "review" -> trạng từ "thoroughly" (kỹ lưỡng).',
  },
  {
    prompt: 'Dr. Hoffman will remain in her role as chief researcher _______ a successor is appointed.',
    options: ['until', 'since', 'while', 'for'],
    answer: 0,
    explanation: 'Mang nghĩa "cho đến khi người kế nhiệm được bổ nhiệm" -> "until".',
  },
  {
    prompt: 'The warranty covers manufacturing defects, _______ it does not cover accidental damage.',
    options: ['so', 'but', 'or', 'for'],
    answer: 1,
    explanation: 'Hai vế đối lập ("bao gồm lỗi sản xuất" vs "không bao gồm hư hỏng do tai nạn") -> "but".',
  },
  {
    prompt: 'To improve employee _______, the company introduced flexible working hours.',
    options: ['satisfy', 'satisfied', 'satisfactory', 'satisfaction'],
    answer: 3,
    explanation: '"employee satisfaction": sự hài lòng của nhân viên (danh từ ghép).',
  },
  {
    prompt: 'Any package _______ without a valid return address will be held at the mailroom.',
    options: ['send', 'sending', 'sent', 'to send'],
    answer: 2,
    explanation: 'Rút gọn mệnh đề quan hệ bị động ("which is sent") -> quá khứ phân từ "sent".',
  },
  {
    prompt: 'Ms. Kovács offered several practical _______ for reducing warehouse energy costs.',
    options: ['suggest', 'suggestive', 'suggestions', 'suggesting'],
    answer: 2,
    explanation: 'Sau "several practical" cần danh từ số nhiều -> "suggestions".',
  },
  {
    prompt: 'Customers who subscribe to our newsletter receive _______ invitations to seasonal sales.',
    options: ['exclude', 'exclusive', 'exclusively', 'exclusivity'],
    answer: 1,
    explanation: 'Trước danh từ "invitations" cần tính từ -> "exclusive" (độc quyền/riêng).',
  },
  {
    prompt: 'Hotel guests may store their luggage at the concierge desk _______ charge.',
    options: ['free of', 'out of', 'full of', 'short of'],
    answer: 0,
    explanation: 'Cụm cố định: "free of charge" (miễn phí).',
  },
  {
    prompt: 'The marketing report was _______ detailed that no follow-up questions were needed.',
    options: ['such', 'so', 'too', 'very'],
    answer: 1,
    explanation: 'Cấu trúc "so + adj + that": quá chi tiết đến nỗi...',
  },
  {
    prompt: 'Each team member is expected to contribute _______ to the annual charity drive.',
    options: ['active', 'activity', 'actively', 'activate'],
    answer: 2,
    explanation: 'Bổ nghĩa cho động từ "contribute" -> trạng từ "actively".',
  },
  {
    prompt: 'All software licenses must be renewed _______ thirty days of expiration.',
    options: ['within', 'among', 'during', 'between'],
    answer: 0,
    explanation: '"within + khoảng thời gian": trong vòng 30 ngày.',
  },
  {
    prompt: 'The CEO emphasized that customer feedback is _______ to our product roadmap.',
    options: ['essence', 'essential', 'essentially', 'essentials'],
    answer: 1,
    explanation: 'Sau "is" cần tính từ -> "essential to" (thiết yếu đối với).',
  },
  {
    prompt: 'Mr. Ortiz will oversee the warehouse expansion while Ms. Wu _______ in Frankfurt.',
    options: ['is', 'was', 'has', 'being'],
    answer: 0,
    explanation: 'Mệnh đề thời gian "while" phối hợp tương lai đơn "will oversee" -> chia hiện tại đơn "is".',
  },
  {
    prompt: 'Requests for equipment upgrades are reviewed on a _______ basis by the IT committee.',
    options: ['month', 'monthly', 'months', 'month’s'],
    answer: 1,
    explanation: 'Cụm cố định: "on a monthly basis" (định kỳ hàng tháng).',
  },
  {
    prompt: 'Because the printer paper jammed repeatedly, the report could not be _______ on time.',
    options: ['distributing', 'distribution', 'distributed', 'distributes'],
    answer: 2,
    explanation: 'Bị động với động từ khuyết thiếu "could not be + V3/ed" -> "distributed".',
  },
  {
    prompt: 'Our legal counsel advised us _______ the non-disclosure clause before signing.',
    options: ['clarify', 'clarifying', 'to clarify', 'clarification'],
    answer: 2,
    explanation: 'Cấu trúc "advise somebody to V": khuyên ai làm gì.',
  },
  {
    prompt: '_______ passenger wishing to check extra baggage should visit Counter 5.',
    options: ['All', 'Any', 'Few', 'Several'],
    answer: 1,
    explanation: 'Trước danh từ đếm được số ít "passenger" -> dùng "Any".',
  },
  {
    prompt: 'The factory’s output rose sharply _______ the installation of two automated assembly lines.',
    options: ['following', 'instead', 'whereas', 'unless'],
    answer: 0,
    explanation: '"following + cụm danh từ": sau khi lắp đặt...',
  },
  {
    prompt: 'Ms. Jensen is _______ qualified for the regional director position.',
    options: ['exception', 'exceptional', 'exceptionally', 'except'],
    answer: 2,
    explanation: 'Trạng từ bổ nghĩa cho tính từ "qualified" -> "exceptionally qualified".',
  },
  {
    prompt: 'The downtown branch offers extended hours to _______ customers who work late.',
    options: ['accommodate', 'accommodation', 'accommodating', 'accommodates'],
    answer: 0,
    explanation: 'Sau "to" chỉ mục đích -> động từ nguyên mẫu "accommodate" (đáp ứng/phục vụ).',
  },
  {
    prompt: 'Please attach a copy of your receipt; _______, your refund cannot be processed.',
    options: ['moreover', 'otherwise', 'therefore', 'meanwhile'],
    answer: 1,
    explanation: '"otherwise": nếu không thì (hệ quả trái ngược).',
  },
  {
    prompt: 'Construction of the new research wing is scheduled _______ early next spring.',
    options: ['begin', 'beginning', 'to begin', 'began'],
    answer: 2,
    explanation: 'Cụm bị động "be scheduled to V": được lên lịch bắt đầu.',
  },
  {
    prompt: 'Despite strong competition, Apex Apparel maintained its _______ as the market leader.',
    options: ['posit', 'position', 'positional', 'positioning'],
    answer: 1,
    explanation: 'Sau tính từ sở hữu "its" cần danh từ -> "position" (vị thế).',
  },
  {
    prompt: 'The training manual is available _______ in print and as a downloadable PDF.',
    options: ['both', 'neither', 'not only', 'either'],
    answer: 0,
    explanation: 'Cặp liên từ "both ... and ...": vừa bản in vừa file PDF.',
  },
  {
    prompt: 'Once the payment _______ verified, your digital ticket will appear in your inbox.',
    options: ['is', 'are', 'were', 'had'],
    answer: 0,
    explanation: 'Chủ ngữ số ít "the payment", bị động hiện tại đơn -> "is verified".',
  },
  {
    prompt: 'Every applicant must demonstrate strong _______ skills during the group exercise.',
    options: ['collaborate', 'collaborative', 'collaboration', 'collaborator'],
    answer: 1,
    explanation: 'Tính từ bổ nghĩa cho "skills" -> "collaborative skills" (kỹ năng hợp tác).',
  },
  {
    prompt: 'We regret to inform you that the keynote address has been canceled _______ unforeseen circumstances.',
    options: ['due to', 'because', 'even though', 'in order'],
    answer: 0,
    explanation: 'Trước cụm danh từ "unforeseen circumstances" -> "due to" (do hoàn cảnh bất khả kháng).',
  },
  {
    prompt: 'The revised budget allocates _______ funds for cybersecurity training than last year’s plan.',
    options: ['much', 'more', 'most', 'many'],
    answer: 1,
    explanation: 'Có từ "than" ở vế sau -> dùng so sánh hơn "more".',
  },
  {
    prompt: 'Managers are encouraged to give _______ feedback during quarterly performance reviews.',
    options: ['construct', 'constructive', 'constructively', 'construction'],
    answer: 1,
    explanation: 'Trước danh từ "feedback" cần tính từ -> "constructive feedback" (góp ý mang tính xây dựng).',
  },
];

// ─────────── PART 6: TEXT COMPLETION (Đoạn văn điền từ) ───────────
const PART6_PASSAGES = [
  {
    title: 'Memo: Office Printer Upgrade',
    text:
      'To: All Staff\nFrom: IT Support\n\n' +
      'We are pleased to announce that three high-speed printers will be installed on floors 2, 4, and 6 this Thursday. ' +
      'These new models are much more energy (1) _______ than our previous units and support double-sided scanning. ' +
      'During the installation, printing services will be (2) _______ unavailable from 1:00 P.M. to 3:00 P.M. ' +
      'Please send urgent print jobs before noon to avoid (3) _______. ' +
      'Once the setup is complete, an automated email will guide you through connecting your laptop.',
    questions: [
      { prompt: 'Chỗ trống (1): These new models are much more energy (1) _______ than our previous units.', options: ['efficient', 'efficiency', 'efficiently', 'effect'], answer: 0, explanation: 'Cấu trúc "more + adj + than" -> "energy efficient" (tiết kiệm năng lượng).' },
      { prompt: 'Chỗ trống (2): printing services will be (2) _______ unavailable from 1:00 P.M. to 3:00 P.M.', options: ['temporary', 'temporarily', 'temporaryness', 'tempt'], answer: 1, explanation: 'Trước tính từ "unavailable" cần trạng từ -> "temporarily".' },
      { prompt: 'Chỗ trống (3): Please send urgent print jobs before noon to avoid (3) _______.', options: ['delaying', 'delayed', 'delays', 'delayful'], answer: 2, explanation: '"avoid delays": tránh sự chậm trễ (danh từ).' },
    ],
  },
  {
    title: 'Email: Trade Show Booth Confirmation',
    text:
      'Dear Mr. Watanabe,\n\n' +
      'Thank you for reserving Booth #214 at the Pacific Tech Expo. ' +
      'Enclosed is your exhibitor packet, which (1) _______ setup hours, electrical outlet maps, and badge pickup rules. ' +
      'Please note that all display materials must be delivered no later (2) _______ May 10. ' +
      'If you require additional furniture or Wi-Fi bandwidth, simply log in to the exhibitor portal and submit a request. ' +
      'Our event coordinators look forward to (3) _______ your team in Seattle!',
    questions: [
      { prompt: 'Chỗ trống (1): your exhibitor packet, which (1) _______ setup hours...', options: ['outline', 'outlines', 'outlining', 'outlined'], answer: 1, explanation: 'Đại từ "which" thay cho danh từ số ít "packet" ở thì hiện tại -> "outlines".' },
      { prompt: 'Chỗ trống (2): delivered no later (2) _______ May 10.', options: ['then', 'than', 'to', 'for'], answer: 1, explanation: 'Cụm chuẩn TOEIC: "no later than + ngày" (muộn nhất là ngày...).' },
      { prompt: 'Chỗ trống (3): Our event coordinators look forward to (3) _______ your team in Seattle!', options: ['welcome', 'welcomes', 'welcoming', 'welcomed'], answer: 2, explanation: 'Sau cụm "look forward to" là V-ing -> "welcoming".' },
    ],
  },
  {
    title: 'Notice: Fitness Center Membership Renewal',
    text:
      'Attention Lakeside Gym Members:\n\n' +
      'Beginning next month, we are introducing extended weekend hours so you can work out until 10:00 P.M. on Saturdays and Sundays. ' +
      'In (1) _______, our locker rooms have been equipped with digital keypads for greater convenience. ' +
      'Members who renew their annual pass before June 30 will receive a 20 percent (2) _______ on personal training sessions. ' +
      'Visit the front desk today to take advantage of this limited-time (3) _______.',
    questions: [
      { prompt: 'Chỗ trống (1): In (1) _______, our locker rooms have been equipped...', options: ['add', 'addition', 'additional', 'additionally'], answer: 1, explanation: 'Cụm nối chuẩn: "In addition," (Thêm vào đó).' },
      { prompt: 'Chỗ trống (2): will receive a 20 percent (2) _______ on personal training sessions.', options: ['discount', 'price', 'charge', 'refund'], answer: 0, explanation: '"20 percent discount on...": giảm giá 20% cho...' },
      { prompt: 'Chỗ trống (3): take advantage of this limited-time (3) _______.', options: ['offer', 'offering', 'offered', 'offerable'], answer: 0, explanation: 'Sau "this limited-time" cần danh từ -> "offer" (ưu đãi).' },
    ],
  },
  {
    title: 'Customer Letter: Order Shipment Update',
    text:
      'Dear Ms. Alvarez,\n\n' +
      'Thank you for purchasing from GreenLeaf Home Goods. ' +
      'We are writing to inform you that your ceramic dinnerware set has been (1) _______ from our Chicago warehouse today. ' +
      'You can track the delivery progress at any time using the link (2) _______ below. ' +
      'Should any item arrive damaged, please contact our support team within seven days (3) _______ we can send a free replacement immediately.',
    questions: [
      { prompt: 'Chỗ trống (1): your ceramic dinnerware set has been (1) _______ from our Chicago warehouse today.', options: ['ship', 'shipping', 'shipped', 'shipment'], answer: 2, explanation: 'Thì hiện tại hoàn thành bị động "has been + V3/ed" -> "shipped".' },
      { prompt: 'Chỗ trống (2): using the link (2) _______ below.', options: ['provide', 'providing', 'provided', 'provision'], answer: 2, explanation: 'Rút gọn mệnh đề quan hệ bị động "the link (which is) provided below".' },
      { prompt: 'Chỗ trống (3): within seven days (3) _______ we can send a free replacement immediately.', options: ['so that', 'because of', 'even if', 'instead of'], answer: 0, explanation: '"so that + mệnh đề": để chúng tôi có thể gửi hàng thay thế ngay.' },
    ],
  },
  {
    title: 'Memo: Annual Fire Drill Schedule',
    text:
      'To: All Building Occupants\nFrom: Safety Committee\n\n' +
      'Our semi-annual emergency evacuation drill will take place this Wednesday at 10:30 A.M. ' +
      'When the alarm sounds, please leave your workstation (1) _______ and proceed to the nearest stairwell. ' +
      'Do not use the elevators during the exercise. ' +
      'Floor wardens wearing orange vests will (2) _______ everyone to the designated assembly area on Elm Plaza. ' +
      'Normal office operations will (3) _______ once the safety coordinator gives the all-clear signal.',
    questions: [
      { prompt: 'Chỗ trống (1): please leave your workstation (1) _______ and proceed...', options: ['prompt', 'promptly', 'promptness', 'prompted'], answer: 1, explanation: 'Bổ nghĩa cho động từ "leave" -> trạng từ "promptly" (nhanh chóng/ngay lập tức).' },
      { prompt: 'Chỗ trống (2): Floor wardens... will (2) _______ everyone to the designated assembly area.', options: ['guide', 'guides', 'guiding', 'guided'], answer: 0, explanation: 'Sau "will" dùng động từ nguyên mẫu -> "guide".' },
      { prompt: 'Chỗ trống (3): Normal office operations will (3) _______ once the safety coordinator gives the signal.', options: ['resume', 'resumes', 'resuming', 'resumption'], answer: 0, explanation: 'Sau "will" dùng động từ nguyên mẫu -> "resume" (tiếp tục trở lại).' },
    ],
  },
  {
    title: 'Email: Internship Offer Letter',
    text:
      'Dear Daniel,\n\n' +
      'Following your impressive interview last week, we are delighted to (1) _______ you a paid summer internship in our Data Analytics division. ' +
      'Your twelve-week program will begin on June 8 and conclude on August 28. ' +
      'During your first week, you will attend onboarding workshops (2) _______ you will meet your assigned mentor. ' +
      'Please sign and return the attached agreement by May 15 to (3) _______ your placement.',
    questions: [
      { prompt: 'Chỗ trống (1): we are delighted to (1) _______ you a paid summer internship.', options: ['offer', 'offers', 'offering', 'offered'], answer: 0, explanation: 'Cấu trúc "delighted to V" -> "offer".' },
      { prompt: 'Chỗ trống (2): onboarding workshops (2) _______ you will meet your assigned mentor.', options: ['which', 'where', 'whose', 'whom'], answer: 1, explanation: 'Trạng từ quan hệ chỉ nơi diễn ra buổi workshop -> "where".' },
      { prompt: 'Chỗ trống (3): return the attached agreement by May 15 to (3) _______ your placement.', options: ['confirm', 'confirms', 'confirmed', 'confirmation'], answer: 0, explanation: '"to confirm": để xác nhận suất thực tập.' },
    ],
  },
];

// ─────────── PART 7: READING COMPREHENSION (Đoạn văn đọc hiểu) ───────────
const PART7_PASSAGES = [
  {
    title: 'Job Advertisement: Marketing Coordinator',
    text:
      'Verve Media Group is seeking a detail-oriented Marketing Coordinator to join our downtown Chicago office. ' +
      'The successful candidate will manage social media calendars, coordinate press releases, and analyze monthly campaign metrics.\n\n' +
      'Qualifications:\n' +
      '- Bachelor’s degree in Marketing, Communications, or a related field\n' +
      '- At least two years of experience in digital advertising\n' +
      '- Proficiency in spreadsheet software and data visualization tools\n\n' +
      'We offer a competitive salary, comprehensive health coverage, and three weeks of paid vacation per year. ' +
      'To apply, send your resume and a brief cover letter to careers@vervemedia.com by August 18. ' +
      'Only shortlisted candidates will be contacted for an interview.',
    questions: [
      { prompt: 'What is one responsibility of the Marketing Coordinator?', options: ['Designing company logos', 'Analyzing monthly campaign metrics', 'Hiring new interns', 'Approving travel budgets'], answer: 1, explanation: 'Bài đọc ghi: "coordinate press releases, and analyze monthly campaign metrics".' },
      { prompt: 'What is required for the position?', options: ['Five years of management experience', 'Fluency in two languages', 'A university degree in a related field', 'Willingness to travel internationally'], answer: 2, explanation: 'Yêu cầu: "Bachelor’s degree in Marketing, Communications, or a related field".' },
      { prompt: 'How should applicants apply?', options: ['By calling the Chicago office', 'By submitting documents via email', 'By attending a job fair', 'By mailing a paper application'], answer: 1, explanation: '"send your resume and a brief cover letter to careers@vervemedia.com".' },
    ],
  },
  {
    title: 'Notice: Oakwood Public Library Hours',
    text:
      'Effective September 1, the Oakwood Public Library will expand its evening schedule. ' +
      'Monday through Thursday, the main reading room and computer lab will stay open until 9:00 P.M. (previously 7:30 P.M.). ' +
      'Friday and Saturday hours remain 9:00 A.M. to 6:00 P.M., and the library will be closed on Sundays.\n\n' +
      'In addition, patrons may now reserve study rooms online up to seven days in advance using their library card number. ' +
      'Please note that food and open beverages are not permitted inside the computer lab.',
    questions: [
      { prompt: 'What is changing on September 1?', options: ['The library will open on Sundays.', 'Weekday closing hours will be extended.', 'Computer lab access will require a fee.', 'Library cards will be replaced.'], answer: 1, explanation: 'Từ thứ Hai đến thứ Năm mở cửa muộn hơn đến 9:00 P.M. (trước đây là 7:30 P.M.).' },
      { prompt: 'How far in advance can study rooms be booked?', options: ['24 hours', 'Three days', 'One week', 'Two weeks'], answer: 2, explanation: '"up to seven days in advance" = một tuần.' },
      { prompt: 'What is prohibited in the computer lab?', options: ['Group discussions', 'Food and open drinks', 'Laptop chargers', 'Online room reservations'], answer: 1, explanation: '"food and open beverages are not permitted inside the computer lab".' },
    ],
  },
  {
    title: 'Email: Annual Client Appreciation Dinner',
    text:
      'From: Rachel Kim <rkim@northstarbank.com>\n' +
      'To: Corporate Accounts Team\n' +
      'Subject: Catering & Seating Update\n\n' +
      'Hi team,\n\n' +
      'Thank you for confirming your guest lists for next Friday’s Client Appreciation Dinner at the Grand Harbor Hotel. ' +
      'Because attendance has grown from 90 to 125 guests, we have moved the banquet from the Maple Room to the larger Harbor Ballroom on the third floor. ' +
      'Could each account manager verify any dietary restrictions with their clients by Wednesday at noon? ' +
      'Also, please arrive by 5:45 P.M. so we can greet guests at the registration table before doors open at 6:15 P.M.\n\n' +
      'Best,\nRachel',
    questions: [
      { prompt: 'Why was the event venue room changed?', options: ['The Maple Room is under renovation.', 'More guests are attending than originally expected.', 'The hotel offered a free upgrade.', 'Audio equipment failed in the old room.'], answer: 1, explanation: 'Số khách tăng từ 90 lên 125 nên chuyển sang phòng Harbor Ballroom lớn hơn.' },
      { prompt: 'What are account managers asked to do by Wednesday noon?', options: ['Print name badges', 'Check clients’ dietary needs', 'Confirm hotel parking passes', 'Send thank-you cards'], answer: 1, explanation: '"verify any dietary restrictions with their clients by Wednesday at noon".' },
      { prompt: 'When should staff arrive at the hotel?', options: ['At 5:45 P.M.', 'At 6:15 P.M.', 'At 7:00 P.M.', 'At noon'], answer: 0, explanation: '"please arrive by 5:45 P.M."' },
    ],
  },
  {
    title: 'Article: Solar Shuttle Fleet Expansion',
    text:
      'Riverside Transit Authority unveiled twelve new solar-assisted electric buses at City Hall yesterday. ' +
      'The vehicles, manufactured by EcoMove Corp., feature rooftop solar panels that power onboard air conditioning and digital route displays, ' +
      'reducing battery drain by nearly 18 percent on sunny days.\n\n' +
      'According to Transit Director Leo Vance, the new fleet will operate exclusively on Route 4 and Route 9—the city’s busiest commuter corridors—starting November 15. ' +
      'City officials estimate the upgrade will save $140,000 annually in fuel and maintenance expenses.',
    questions: [
      { prompt: 'What do the rooftop solar panels power?', options: ['Only the bus headlights', 'Air conditioning and route screens', 'City Hall streetlights', 'Roadside charging stations'], answer: 1, explanation: '"power onboard air conditioning and digital route displays".' },
      { prompt: 'Which routes will receive the new buses?', options: ['All suburban routes', 'Route 4 and Route 9', 'Airport Express only', 'Routes 1 through 12'], answer: 1, explanation: '"operate exclusively on Route 4 and Route 9".' },
      { prompt: 'What financial benefit is expected?', options: ['Ticket prices will drop by 18 percent.', 'The city will save $140,000 a year.', 'EcoMove will pay for road repairs.', 'Drivers will receive higher bonuses.'], answer: 1, explanation: 'Tiết kiệm ước tính $140,000 mỗi năm chi phí nhiên liệu và bảo trì.' },
    ],
  },
  {
    title: 'Invoice & Delivery Confirmation: BrightOffice Supplies',
    text:
      'Order Number: #BO-8842\n' +
      'Customer: Horizon Legal LLP (Attn: Kevin Tran)\n' +
      'Delivery Date: October 12\n\n' +
      'Items Shipped:\n' +
      '- 10 boxes of A4 Laser Paper ($320)\n' +
      '- 4 Ergonomic Desk Chairs ($960)\n' +
      '- 2 Wireless Presentation Remotes ($90)\n\n' +
      'Subtotal: $1,370 | Shipping: Free (Corporate Member) | Total Paid: $1,370\n' +
      'Note: Two additional whiteboards were back-ordered and will ship separately on October 19 at no extra delivery cost.',
    questions: [
      { prompt: 'Why was shipping free for this order?', options: ['The order exceeded $2,000.', 'Horizon Legal has a corporate membership.', 'It was a first-time promotion.', 'Delivery was delayed by one week.'], answer: 1, explanation: 'Hóa đơn ghi: "Shipping: Free (Corporate Member)".' },
      { prompt: 'Which item cost the most in total?', options: ['Laser Paper', 'Desk Chairs', 'Presentation Remotes', 'Whiteboards'], answer: 1, explanation: '4 ghế công thái học có giá $960, cao nhất trong đơn.' },
      { prompt: 'When will the back-ordered whiteboards ship?', options: ['October 12', 'October 15', 'October 19', 'November 1'], answer: 2, explanation: '"will ship separately on October 19".' },
    ],
  },
  {
    title: 'Press Release: Meridian Hotel Opens Rooftop Lounge',
    text:
      'PORTLAND — Meridian Hotel announced today the opening of Skyview Lounge, a glass-enclosed rooftop restaurant overlooking the Willamette River. ' +
      'Designed by local firm Alder Architecture, the venue seats up to 110 guests and features a menu sourced from Pacific Northwest farms.\n\n' +
      'Skyview Lounge is open Tuesday through Sunday from 5:00 P.M. to 11:30 P.M. ' +
      'Hotel guests receive priority seating, while outside visitors are encouraged to book tables at least 48 hours ahead via the hotel website.',
    questions: [
      { prompt: 'What did Alder Architecture do?', options: ['Supplied farm ingredients', 'Designed the rooftop venue', 'Sponsored the opening night', 'Managed hotel bookings'], answer: 1, explanation: '"Designed by local firm Alder Architecture".' },
      { prompt: 'On which day is Skyview Lounge closed?', options: ['Monday', 'Tuesday', 'Friday', 'Sunday'], answer: 0, explanation: 'Mở cửa từ thứ Ba đến Chủ nhật -> đóng cửa thứ Hai.' },
      { prompt: 'What is recommended for non-hotel guests?', options: ['Arriving before 5:00 P.M.', 'Reserving 48 hours in advance', 'Paying a deposit at reception', 'Joining the loyalty club'], answer: 1, explanation: '"outside visitors are encouraged to book tables at least 48 hours ahead".' },
    ],
  },
];

// ─────────── CATALOG 60 BỘ ĐỀ TOEIC ONLINE ───────────
const FULL_TESTS = Array.from({ length: 30 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const tier = idx < 8 ? 'FREE' : 'PREMIUM';
  const series = idx < 10 ? 'ETS Practice' : idx < 20 ? 'New Economy' : 'Hacker Intensive';
  return {
    id: `toeic-test-${num}`,
    category: 'FULL',
    title: `TOEIC ${series} — Test ${num}`,
    description: `Bộ đề thi thử ${series} #${num} gồm Part 2, Part 3–4 (Audio), Part 5, Part 6 và Part 7. Chấm điểm thang 990 TOEIC ngay.`,
    level: idx < 10 ? '450–650' : idx < 20 ? '650–800' : '800–950+',
    durationMinutes: 40,
    tier,
    p2Count: 10,
    p34Groups: 2, // 6 câu nghe
    p5Count: 12,
    p6Groups: 2, // 6 câu hoàn thành đoạn văn
    p7Groups: 2, // 6 câu đọc hiểu => 40 câu / đề Full
  };
});

const PART_MASTERY_TESTS = [
  ...[1, 2, 3].map((n) => ({
    id: `toeic-part2-${n}`,
    category: 'PART',
    title: `Chuyên đề Part 2: Question–Response — Đề ${n}`,
    description: '25 câu luyện phản xạ nghe hỏi–đáp công sở, lịch trình và du lịch chuẩn TOEIC Part 2.',
    level: 'Part 2',
    durationMinutes: 15,
    tier: n === 1 ? 'FREE' : 'PREMIUM',
    p2Count: 25,
    p34Groups: 0,
    p5Count: 0,
    p6Groups: 0,
    p7Groups: 0,
  })),
  ...[1, 2, 3].map((n) => ({
    id: `toeic-part34-${n}`,
    category: 'PART',
    title: `Chuyên đề Part 3 & 4: Hội thoại & Bài nói — Đề ${n}`,
    description: '8 đoạn hội thoại & thông báo có Audio đọc chuẩn giọng Mỹ kèm 24 câu hỏi trắc nghiệm.',
    level: 'Part 3–4',
    durationMinutes: 20,
    tier: n === 1 ? 'FREE' : 'PREMIUM',
    p2Count: 0,
    p34Groups: 8,
    p5Count: 0,
    p6Groups: 0,
    p7Groups: 0,
  })),
  ...[1, 2, 3, 4, 5, 6].map((n) => ({
    id: `toeic-part5-${n}`,
    category: 'PART',
    title: `Chuyên đề Part 5: Ngữ pháp & Từ vựng — Đề ${n}`,
    description: '30 câu Incomplete Sentences chọn lọc theo bẫy từ loại, thì, giới từ và liên từ TOEIC.',
    level: 'Part 5',
    durationMinutes: 18,
    tier: n <= 2 ? 'FREE' : 'PREMIUM',
    p2Count: 0,
    p34Groups: 0,
    p5Count: 30,
    p6Groups: 0,
    p7Groups: 0,
  })),
  ...[1, 2, 3].map((n) => ({
    id: `toeic-part6-${n}`,
    category: 'PART',
    title: `Chuyên đề Part 6: Hoàn thành đoạn văn — Đề ${n}`,
    description: '6 đoạn Email, Memo và Thông báo doanh nghiệp kèm 18 câu hỏi điền từ vào ngữ cảnh.',
    level: 'Part 6',
    durationMinutes: 16,
    tier: n === 1 ? 'FREE' : 'PREMIUM',
    p2Count: 0,
    p34Groups: 0,
    p5Count: 0,
    p6Groups: 6,
    p7Groups: 0,
  })),
  ...[1, 2, 3].map((n) => ({
    id: `toeic-part7-${n}`,
    category: 'PART',
    title: `Chuyên đề Part 7: Đọc hiểu thương mại — Đề ${n}`,
    description: '6 bài đọc Tuyển dụng, Hóa đơn, Thông cáo báo chí và Email nội bộ kèm 18 câu hỏi đọc hiểu.',
    level: 'Part 7',
    durationMinutes: 22,
    tier: n === 1 ? 'FREE' : 'PREMIUM',
    p2Count: 0,
    p34Groups: 0,
    p5Count: 0,
    p6Groups: 0,
    p7Groups: 6,
  })),
];

const MINI_SPRINT_TESTS = Array.from({ length: 12 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `toeic-mini-${num}`,
    category: 'MINI',
    title: `TOEIC Mini Sprint #${num} (20 câu · 15 phút)`,
    description: 'Đề thi rút gọn siêu tốc kết hợp Nghe & Đọc — luyện tập mỗi ngày chỉ trong 15 phút.',
    level: 'Mini Test',
    durationMinutes: 15,
    tier: idx < 4 ? 'FREE' : 'PREMIUM',
    p2Count: 5,
    p34Groups: 1, // 3 câu
    p5Count: 6,
    p6Groups: 1, // 3 câu
    p7Groups: 1, // 3 câu => 20 câu
  };
});

export const TOEIC_EXAMS = [...FULL_TESTS, ...PART_MASTERY_TESTS, ...MINI_SPRINT_TESTS];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Chọn ngẫu nhiên có lặp hạt giống (deterministic theo examId) để mỗi đề có bộ & thứ tự câu riêng. */
function pickSeeded(arr, count, seedKey) {
  if (!arr.length || count <= 0) return [];
  const copy = [...arr];
  const rand = mulberry32(hashString(seedKey));
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  const res = [];
  for (let i = 0; i < count; i += 1) res.push(copy[i % copy.length]);
  return res;
}

/** Tạo danh sách câu hỏi đầy đủ cho một mã đề TOEIC (deterministic theo examId). */
export function buildToeicQuestions(examId) {
  const exam = TOEIC_EXAMS.find((e) => e.id === examId);
  if (!exam) return null;

  const questions = [];
  let seq = 1;

  // Part 2: Question-Response
  const p2Items = pickSeeded(PART2_POOL, exam.p2Count, `${exam.id}:p2`);
  p2Items.forEach((item, i) => {
    questions.push({
      id: `${exam.id}-p2-${i + 1}`,
      number: seq++,
      part: 2,
      section: 'LISTENING',
      groupLabel: 'Part 2 · Question–Response (Nghe và chọn câu trả lời đúng nhất)',
      prompt: `Nghe câu hỏi/nhận xét số ${i + 1} và chọn phản hồi phù hợp:`,
      audioScript: item.audioScript,
      options: item.options,
      answer: item.answer,
      explanation: item.explanation,
    });
  });

  // Part 3 & 4: Conversations & Short Talks
  const p34Groups = pickSeeded(PART34_GROUPS, exam.p34Groups, `${exam.id}:p34`);
  p34Groups.forEach((grp, gIdx) => {
    const groupId = `${exam.id}-p34-g${gIdx + 1}`;
    grp.questions.forEach((q, qIdx) => {
      questions.push({
        id: `${groupId}-q${qIdx + 1}`,
        number: seq++,
        part: grp.part,
        section: 'LISTENING',
        groupId,
        groupLabel: grp.label,
        audioScript: grp.audioScript,
        prompt: q.prompt,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
      });
    });
  });

  // Part 5: Incomplete Sentences
  const p5Items = pickSeeded(PART5_POOL, exam.p5Count, `${exam.id}:p5`);
  p5Items.forEach((item, i) => {
    questions.push({
      id: `${exam.id}-p5-${i + 1}`,
      number: seq++,
      part: 5,
      section: 'READING',
      groupLabel: 'Part 5 · Incomplete Sentences (Chọn đáp án đúng hoàn thành câu)',
      prompt: item.prompt,
      options: item.options,
      answer: item.answer,
      explanation: item.explanation,
    });
  });

  // Part 6: Text Completion
  const p6Groups = pickSeeded(PART6_PASSAGES, exam.p6Groups, `${exam.id}:p6`);
  p6Groups.forEach((grp, gIdx) => {
    const groupId = `${exam.id}-p6-g${gIdx + 1}`;
    grp.questions.forEach((q, qIdx) => {
      questions.push({
        id: `${groupId}-q${qIdx + 1}`,
        number: seq++,
        part: 6,
        section: 'READING',
        groupId,
        groupLabel: 'Part 6 · Text Completion',
        passageTitle: grp.title,
        passageText: grp.text,
        prompt: q.prompt,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
      });
    });
  });

  // Part 7: Reading Comprehension
  const p7Groups = pickSeeded(PART7_PASSAGES, exam.p7Groups, `${exam.id}:p7`);
  p7Groups.forEach((grp, gIdx) => {
    const groupId = `${exam.id}-p7-g${gIdx + 1}`;
    grp.questions.forEach((q, qIdx) => {
      questions.push({
        id: `${groupId}-q${qIdx + 1}`,
        number: seq++,
        part: 7,
        section: 'READING',
        groupId,
        groupLabel: 'Part 7 · Reading Comprehension',
        passageTitle: grp.title,
        passageText: grp.text,
        prompt: q.prompt,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
      });
    });
  });

  return { exam, questions };
}

/** Quy đổi điểm chuẩn TOEIC bội số của 5 (5 -> 495 cho mỗi kỹ năng). */
export function scaleToeicSection(correct, total) {
  if (!total) return 0;
  const raw = 5 + Math.round(((correct / total) * 490) / 5) * 5;
  return Math.min(495, Math.max(5, raw));
}

export function estimateCefrFromToeic(totalScore) {
  if (totalScore >= 850) return 'C1 (Rất giỏi)';
  if (totalScore >= 700) return 'B2 (Khá–Giỏi)';
  if (totalScore >= 500) return 'B1 (Trung cấp)';
  if (totalScore >= 300) return 'A2 (Cơ bản)';
  return 'A1 (Mới bắt đầu)';
}
