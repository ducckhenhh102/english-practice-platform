import { extraByUnit } from './prepare-l1-extra.js';

// Học liệu ĐẦY ĐỦ 20 UNIT trích xuất từ bộ Cambridge Prepare 2nd Edition Level 1 (A1).
// Unit 01 -> Unit 10: FREE | Unit 11 -> Unit 20: PREMIUM (Gói Pro).

const baseTopics = [
  // ────────── UNIT 01 - 10 (FREE) ──────────
  {
    slug: 'prepare-u01-objects-nationalities', name: 'Unit 1: Đồ vật & Quốc tịch', level: 'A1', accessTier: 'FREE', order: 1,
    description: 'Từ vựng đồ dùng cá nhân, người quen và các quốc gia/quốc tịch (Prepare L1 Unit 1).',
    words: [
      ['bag', 'n', 'cái cặp, túi xách', 'You put your school books in your bag.', 'Bạn bỏ sách vở đi học vào cặp.'],
      ['camera', 'n', 'máy ảnh', 'You use a camera to take a photo.', 'Bạn dùng máy ảnh để chụp hình.'],
      ['chair', 'n', 'cái ghế', 'You sit on a chair in class.', 'Bạn ngồi trên ghế trong lớp học.'],
      ['phone', 'n', 'điện thoại', 'You text people on your phone.', 'Bạn nhắn tin cho mọi người bằng điện thoại.'],
      ['photo', 'n', 'bức ảnh', 'This is a photo of my family.', 'Đây là bức ảnh gia đình tôi.'],
      ['table', 'n', 'cái bàn', 'You have your breakfast at the table.', 'Bạn ăn sáng tại bàn ăn.'],
      ['watch', 'n', 'đồng hồ đeo tay', 'You use your watch to tell the time.', 'Bạn dùng đồng hồ để xem giờ.'],
      ['Spanish', 'adj', 'thuộc Tây Ban Nha, người Tây Ban Nha', 'Alejandro is from Spain, so he is Spanish.', 'Alejandro đến từ Tây Ban Nha, bạn ấy là người Tây Ban Nha.'],
      ['Italian', 'adj', 'thuộc Ý, người Ý', 'Francesco is from Italy, so he is Italian.', 'Francesco đến từ Ý, bạn ấy là người Ý.'],
      ['Mexican', 'adj', 'thuộc Mexico, người Mexico', 'Jorge is from Mexico; he is Mexican.', 'Jorge đến từ Mexico; bạn ấy là người Mexico.'],
    ],
  },
  {
    slug: 'prepare-u02-family', name: 'Unit 2: Gia đình & Người thân', level: 'A1', accessTier: 'FREE', order: 2,
    description: 'Các thành viên trong gia đình và đại từ sở hữu (Prepare L1 Unit 2).',
    words: [
      ['mother', 'n', 'mẹ', 'Where is Rafael’s mother from?', 'Mẹ của Rafael đến từ đâu?'],
      ['father', 'n', 'bố, cha', 'Is that your father?', 'Kia có phải bố của bạn không?'],
      ['daughter', 'n', 'con gái', 'His daughter is eleven years old.', 'Con gái của ông ấy 11 tuổi.'],
      ['son', 'n', 'con trai', 'Their son plays football after school.', 'Con trai họ chơi bóng đá sau giờ học.'],
      ['sister', 'n', 'chị / em gái', 'Sara’s sisters are very nice.', 'Các chị em gái của Sara rất tốt bụng.'],
      ['brother', 'n', 'anh / em trai', 'I have got two brothers.', 'Tôi có hai người anh em trai.'],
      ['parents', 'n', 'bố mẹ', 'My parents live in Madrid.', 'Bố mẹ tôi sống ở Madrid.'],
      ['children', 'n', 'con cái, trẻ em', 'These are my children.', 'Đây là các con của tôi.'],
      ['baby', 'n', 'em bé', 'Juanita is her baby.', 'Juanita là em bé của cô ấy.'],
      ['husband', 'n', 'người chồng', 'Her husband is a music teacher.', 'Chồng cô ấy là giáo viên âm nhạc.'],
    ],
  },
  {
    slug: 'prepare-u03-home-rooms', name: 'Unit 3: Nhà cửa & Phòng ốc', level: 'A1', accessTier: 'FREE', order: 3,
    description: 'Tên các phòng trong nhà và đồ dùng nội thất (Prepare L1 Unit 3).',
    words: [
      ['kitchen', 'n', 'nhà bếp', 'There are two windows in my kitchen.', 'Có hai cửa sổ trong nhà bếp của tôi.'],
      ['bathroom', 'n', 'phòng tắm', 'There are two bathrooms in my house.', 'Có hai phòng tắm trong nhà tôi.'],
      ['bedroom', 'n', 'phòng ngủ', 'She has got a computer in her bedroom.', 'Cô ấy có máy tính trong phòng ngủ.'],
      ['hall', 'n', 'hành lang, sảnh', 'There are four doors in the hall.', 'Có bốn cánh cửa ở hành lang.'],
      ['bookcase', 'n', 'tủ sách, giá sách', 'There is a big bookcase in the dining room.', 'Có một tủ sách lớn trong phòng ăn.'],
      ['shower', 'n', 'vòi hoa sen', 'There is a new shower in my house.', 'Có một vòi hoa sen mới trong nhà tôi.'],
      ['toilet', 'n', 'nhà vệ sinh', 'There are two toilets in my flat.', 'Có hai nhà vệ sinh trong căn hộ của tôi.'],
      ['poster', 'n', 'áp phích treo tường', 'There are three posters on the walls.', 'Có ba tấm áp phích trên tường.'],
      ['wall', 'n', 'bức tường', 'My room has got red walls.', 'Phòng tôi có những bức tường màu đỏ.'],
      ['floor', 'n', 'sàn nhà', 'There are clothes on the floor.', 'Có quần áo ở trên sàn nhà.'],
    ],
  },
  {
    slug: 'prepare-u04-school-bag', name: 'Unit 4: Đồ dùng trong cặp & Tính từ', level: 'A1', accessTier: 'FREE', order: 4,
    description: 'Vật dụng cá nhân hằng ngày và cặp tính từ trái nghĩa (Prepare L1 Unit 4).',
    words: [
      ['gloves', 'n', 'đôi găng tay', 'I have got blue gloves.', 'Tôi có đôi găng tay màu xanh dương.'],
      ['scarf', 'n', 'khăn quàng cổ', 'She has got a small red scarf.', 'Cô ấy có chiếc khăn quàng đỏ nhỏ.'],
      ['wallet', 'n', 'ví tiền', 'You have got your phone and wallet.', 'Bạn có điện thoại và ví tiền.'],
      ['bottle', 'n', 'chai nước', 'Have you got your water bottle?', 'Bạn đã mang chai nước chưa?'],
      ['keys', 'n', 'chìa khóa', 'I haven’t got my keys.', 'Tôi không mang theo chìa khóa.'],
      ['dictionary', 'n', 'từ điển', 'They haven’t got their dictionary.', 'Họ không có quyển từ điển.'],
      ['coat', 'n', 'áo khoác', 'She hasn’t got a dirty coat.', 'Cô ấy không mặc áo khoác bẩn.'],
      ['hat', 'n', 'cái mũ', 'I have got my light blue hat.', 'Tôi có chiếc mũ màu xanh nhạt.'],
      ['clean', 'adj', 'sạch sẽ', 'Keep your school desk clean.', 'Hãy giữ bàn học sạch sẽ.'],
      ['dirty', 'adj', 'bẩn, dơ', 'We cleaned the windows because they were dirty.', 'Chúng tôi lau cửa sổ vì chúng bị bẩn.'],
    ],
  },
  {
    slug: 'prepare-u05-skills-activities', name: 'Unit 5: Kỹ năng & Hoạt động', level: 'A1', accessTier: 'FREE', order: 5,
    description: 'Các động từ chỉ năng khiếu, thể thao và nghệ thuật (Prepare L1 Unit 5).',
    words: [
      ['sail', 'v', 'chèo thuyền buồm', 'She can swim, but she cannot sail.', 'Cô ấy biết bơi, nhưng không biết lái thuyền buồm.'],
      ['swim', 'v', 'bơi lội', 'You can swim underwater.', 'Bạn có thể bơi lặn dưới nước.'],
      ['paint', 'v', 'vẽ tranh màu', 'Her brother can paint nice pictures.', 'Anh trai cô ấy có thể vẽ tranh đẹp.'],
      ['guitar', 'n', 'đàn ghi-ta', 'His mum can play the guitar.', 'Mẹ anh ấy chơi được đàn ghi-ta.'],
      ['horse', 'n', 'con ngựa', 'Can you ride a horse, boys?', 'Các cậu có biết cưỡi ngựa không?'],
      ['remember', 'v', 'nhớ', 'I cannot remember her name!', 'Tôi không thể nhớ tên cô ấy!'],
      ['draw', 'v', 'vẽ (bằng bút)', 'Can our sisters draw?', 'Các chị em của chúng ta có biết vẽ không?'],
      ['cook', 'v', 'nấu ăn', 'Can you cook dinner?', 'Bạn có biết nấu bữa tối không?'],
      ['sing', 'v', 'hát', 'He can play music, but he cannot sing.', 'Anh ấy chơi nhạc được nhưng không biết hát.'],
      ['bike', 'n', 'xe đạp', 'They cannot ride a bike.', 'Họ không biết đi xe đạp.'],
    ],
  },
  {
    slug: 'prepare-u06-food-drink', name: 'Unit 6: Đồ ăn & Thức uống', level: 'A1', accessTier: 'FREE', order: 6,
    description: 'Thực phẩm đếm được và không đếm được hằng ngày (Prepare L1 Unit 6).',
    words: [
      ['banana', 'n', 'quả chuối', 'I have got a banana in my bag.', 'Tôi có một quả chuối trong cặp.'],
      ['apple', 'n', 'quả táo', 'Have you got an apple?', 'Bạn có quả táo nào không?'],
      ['orange', 'n', 'quả cam', 'We have got an orange.', 'Chúng tôi có một quả cam.'],
      ['bread', 'n', 'bánh mì', 'We haven’t got any bread.', 'Chúng tôi không còn bánh mì.'],
      ['cheese', 'n', 'phô mai', 'Have they got any cheese?', 'Họ có phô mai không?'],
      ['chicken', 'n', 'thịt gà', 'She has got some chicken.', 'Cô ấy có một ít thịt gà.'],
      ['egg', 'n', 'quả trứng', 'Yes, I have got lots of eggs!', 'Vâng, tôi có rất nhiều trứng!'],
      ['tomato', 'n', 'quả cà chua', 'Have you got some tomatoes?', 'Bạn có ít cà chua nào không?'],
      ['lemonade', 'n', 'nước chanh', 'We haven’t got any lemonade.', 'Chúng tôi không có nước chanh.'],
      ['rice', 'n', 'gạo, cơm', 'Rice is a popular food in Asia.', 'Cơm là món ăn phổ biến ở châu Á.'],
    ],
  },
  {
    slug: 'prepare-u07-daily-routines', name: 'Unit 7: Thói quen hằng ngày & Giờ giấc', level: 'A1', accessTier: 'FREE', order: 7,
    description: 'Các cụm động từ sinh hoạt từ sáng tới tối (Prepare L1 Unit 7).',
    words: [
      ['breakfast', 'n', 'bữa sáng', 'I have breakfast in the morning.', 'Tôi ăn sáng vào buổi sáng.'],
      ['lunch', 'n', 'bữa trưa', 'I have lunch at quarter past one.', 'Tôi ăn trưa lúc 1 giờ 15 phút.'],
      ['walk', 'v', 'đi bộ', 'I walk to school at half past eight.', 'Tôi đi bộ tới trường lúc 8 giờ rưỡi.'],
      ['catch', 'v', 'bắt (xe buýt)', 'He catches a bus to school.', 'Cậu ấy bắt xe buýt đi học.'],
      ['wash', 'v', 'rửa (mặt, tay)', 'You wash your face in the morning.', 'Bạn rửa mặt vào buổi sáng.'],
      ['get up', 'phr', 'thức dậy (ra khỏi giường)', 'We get up at seven o’clock.', 'Chúng tôi thức dậy lúc bảy giờ.'],
      ['homework', 'n', 'bài tập về nhà', 'I always do my homework.', 'Tôi luôn làm bài tập về nhà.'],
      ['morning', 'n', 'buổi sáng', 'She drinks milk every morning.', 'Cô ấy uống sữa mỗi sáng.'],
      ['evening', 'n', 'buổi tối', 'They read books in the evening.', 'Họ đọc sách vào buổi tối.'],
      ['sleep', 'v', 'ngủ', 'Students need eight hours to sleep.', 'Học sinh cần ngủ tám tiếng.'],
    ],
  },
  {
    slug: 'prepare-u08-school-subjects', name: 'Unit 8: Môn học ở trường', level: 'A1', accessTier: 'FREE', order: 8,
    description: 'Tên các môn học và từ vựng lớp học (Prepare L1 Unit 8).',
    words: [
      ['geography', 'n', 'môn Địa lý', 'Do you understand our geography lesson?', 'Bạn có hiểu bài học Địa lý không?'],
      ['history', 'n', 'môn Lịch sử', 'History is an interesting subject.', 'Lịch sử là một môn học thú vị.'],
      ['maths', 'n', 'môn Toán', 'Do you like maths?', 'Bạn có thích môn Toán không?'],
      ['science', 'n', 'môn Khoa học', 'We have science on Thursday.', 'Chúng tôi học Khoa học vào thứ Năm.'],
      ['art', 'n', 'môn Mỹ thuật', 'I want to do art after school.', 'Tôi muốn học vẽ sau giờ học.'],
      ['music', 'n', 'môn Âm nhạc', 'Does she teach music at your school?', 'Cô ấy có dạy Âm nhạc ở trường bạn không?'],
      ['biology', 'n', 'môn Sinh học', 'We learn about animals in biology.', 'Chúng tôi học về động vật trong môn Sinh học.'],
      ['chemistry', 'n', 'môn Hóa học', 'Chemistry is fun in the lab.', 'Môn Hóa học rất vui trong phòng thí nghiệm.'],
      ['physics', 'n', 'môn Vật lý', 'We have physics twice a week.', 'Chúng tôi học Vật lý hai lần mỗi tuần.'],
      ['understand', 'v', 'hiểu', 'Do you understand the question?', 'Bạn có hiểu câu hỏi không?'],
    ],
  },
  {
    slug: 'prepare-u09-sports-activities', name: 'Unit 9: Thể thao & Sở thích', level: 'A1', accessTier: 'FREE', order: 9,
    description: 'Các môn thể thao phổ biến và động từ đi kèm (Prepare L1 Unit 9).',
    words: [
      ['football', 'n', 'bóng đá', 'He doesn’t like football.', 'Anh ấy không thích bóng đá.'],
      ['tennis', 'n', 'quần vợt', 'She likes playing tennis at weekends.', 'Cô ấy thích chơi quần vợt vào cuối tuần.'],
      ['basketball', 'n', 'bóng rổ', 'They play basketball in the gym.', 'Họ chơi bóng rổ trong nhà thi đấu.'],
      ['hockey', 'n', 'khúc côn cầu', 'He isn’t playing hockey today.', 'Hôm nay cậu ấy không chơi khúc côn cầu.'],
      ['athletics', 'n', 'điền kinh', 'You are doing athletics right now.', 'Bạn đang tập điền kinh ngay lúc này.'],
      ['dance', 'v', 'nhảy múa', 'They like dancing at parties.', 'Họ thích nhảy múa ở các bữa tiệc.'],
      ['run', 'v', 'chạy', 'They often run in the park.', 'Họ thường chạy bộ trong công viên.'],
      ['kick', 'v', 'đá (bóng)', 'They aren’t kicking a football.', 'Họ không đang đá bóng.'],
      ['race', 'n', 'cuộc đua', 'I am running a race!', 'Tôi đang chạy đua!'],
      ['team', 'n', 'đội, nhóm', 'Our school team won the match.', 'Đội trường chúng tôi đã thắng trận đấu.'],
    ],
  },
  {
    slug: 'prepare-u10-after-school', name: 'Unit 10: Hoạt động ngoại khóa', level: 'A1', accessTier: 'FREE', order: 10,
    description: 'Câu lạc bộ sau giờ học và các hoạt động sáng tạo (Prepare L1 Unit 10).',
    words: [
      ['club', 'n', 'câu lạc bộ', 'She goes to drama club on Fridays.', 'Cô ấy đến câu lạc bộ kịch vào thứ Sáu.'],
      ['drama', 'n', 'kịch nghệ', 'They are having a drama class.', 'Họ đang học lớp kịch.'],
      ['biscuit', 'n', 'bánh quy', 'We are making biscuits in cooking club.', 'Chúng tôi đang làm bánh quy ở CLB nấu ăn.'],
      ['picture', 'n', 'bức tranh', 'She is drawing a picture.', 'Cô ấy đang vẽ một bức tranh.'],
      ['letter', 'n', 'bức thư', 'We aren’t writing a letter.', 'Chúng tôi không đang viết thư.'],
      ['practice', 'n', 'buổi luyện tập', 'Band practice starts at four.', 'Buổi tập ban nhạc bắt đầu lúc 4 giờ.'],
      ['chess', 'n', 'cờ vua', 'He plays chess with his friends.', 'Cậu ấy chơi cờ vua với bạn bè.'],
      ['bake', 'v', 'nướng bánh', 'We bake cakes on Sunday.', 'Chúng tôi nướng bánh vào Chủ nhật.'],
      ['instrument', 'n', 'nhạc cụ', 'Does he play an instrument?', 'Cậu ấy có chơi nhạc cụ nào không?'],
      ['join', 'v', 'tham gia', 'You can join the photography club.', 'Bạn có thể tham gia câu lạc bộ nhiếp ảnh.'],
    ],
  },

  // ────────── UNIT 11 - 20 (PREMIUM / PRO) ──────────
  {
    slug: 'prepare-u11-entertainment', name: 'Unit 11: Giải trí & Công nghệ', level: 'A1', accessTier: 'PREMIUM', order: 11,
    description: 'Phim ảnh, âm nhạc, đọc báo và sử dụng máy tính (Prepare L1 Unit 11).',
    words: [
      ['concert', 'n', 'buổi hòa nhạc', 'Fans sometimes go to concerts.', 'Người hâm mộ thỉnh thoảng đi xem hòa nhạc.'],
      ['movie', 'n', 'bộ phim', 'You sometimes go to the movies.', 'Bạn thỉnh thoảng đi xem phim.'],
      ['newspaper', 'n', 'tờ báo', 'My brother never reads a newspaper.', 'Anh trai tôi không bao giờ đọc báo giấy.'],
      ['computer', 'n', 'máy vi tính', 'I don’t like computers.', 'Tôi không thích máy vi tính.'],
      ['email', 'n', 'thư điện tử', 'She always sends emails in the morning.', 'Cô ấy luôn gửi email vào buổi sáng.'],
      ['fan', 'n', 'người hâm mộ', 'Pop fans love listening to live songs.', 'Người hâm mộ nhạc pop thích nghe hát trực tiếp.'],
      ['screen', 'n', 'màn hình', 'Look at the big cinema screen.', 'Hãy nhìn màn hình rạp chiếu phim lớn kia.'],
      ['website', 'n', 'trang web', 'I read news on this website.', 'Tôi đọc tin tức trên trang web này.'],
      ['smartphone', 'n', 'điện thoại thông minh', 'Joaquin showed his new smartphone.', 'Joaquin khoe chiếc điện thoại thông minh mới.'],
      ['internet', 'n', 'mạng internet', 'They watched a video on the internet.', 'Họ xem một video trên mạng internet.'],
    ],
  },
  {
    slug: 'prepare-u12-jobs', name: 'Unit 12: Nghề nghiệp', level: 'A1', accessTier: 'PREMIUM', order: 12,
    description: 'Tên các nghề nghiệp phổ biến và nơi làm việc (Prepare L1 Unit 12).',
    words: [
      ['doctor', 'n', 'bác sĩ', 'A doctor helps people feel well.', 'Bác sĩ giúp mọi người khỏe mạnh.'],
      ['footballer', 'n', 'cầu thủ bóng đá', 'A footballer plays matches in stadiums.', 'Cầu thủ bóng đá thi đấu tại các sân vận động.'],
      ['waiter', 'n', 'nhân viên phục vụ bàn', 'The waiter works every night.', 'Người phục vụ làm việc mỗi tối.'],
      ['teacher', 'n', 'giáo viên', 'My teacher is from England.', 'Giáo viên của tôi đến từ nước Anh.'],
      ['nurse', 'n', 'y tá', 'My sister works as a nurse.', 'Chị tôi làm nghề y tá.'],
      ['driver', 'n', 'tài xế', 'The bus driver starts work at six.', 'Tài xế xe buýt bắt đầu làm việc lúc 6 giờ.'],
      ['chef', 'n', 'đầu bếp', 'The chef cooks delicious meals.', 'Đầu bếp nấu những bữa ăn ngon.'],
      ['farmer', 'n', 'nông dân', 'A farmer grows vegetables and fruit.', 'Nông dân trồng rau và trái cây.'],
      ['journalist', 'n', 'nhà báo', 'Today we are writing a news story.', 'Hôm nay chúng tôi đang viết một bài báo.'],
      ['pilot', 'n', 'phi công', 'A pilot flies planes across countries.', 'Phi công lái máy bay qua các quốc gia.'],
    ],
  },
  {
    slug: 'prepare-u13-town-places', name: 'Unit 13: Địa điểm trong thành phố', level: 'A1', accessTier: 'PREMIUM', order: 13,
    description: 'Cơ sở công cộng và chỉ đường trong thị trấn (Prepare L1 Unit 13).',
    words: [
      ['cinema', 'n', 'rạp chiếu phim', 'Are there any cinemas in your town?', 'Trong thị trấn bạn có rạp chiếu phim nào không?'],
      ['university', 'n', 'trường đại học', 'Is there a university near here?', 'Có trường đại học nào gần đây không?'],
      ['museum', 'n', 'bảo tàng', 'Is there a museum in your street?', 'Có bảo tàng nào trên phố của bạn không?'],
      ['supermarket', 'n', 'siêu thị', 'There is a supermarket opposite the bank.', 'Có một siêu thị đối diện ngân hàng.'],
      ['hospital', 'n', 'bệnh viện', 'There is a hospital near the university.', 'Có một bệnh viện gần trường đại học.'],
      ['bank', 'n', 'ngân hàng', 'Is there a bank in this town?', 'Thị trấn này có ngân hàng nào không?'],
      ['park', 'n', 'công viên', 'Are there any parks in your city?', 'Thành phố bạn có công viên nào không?'],
      ['station', 'n', 'nhà ga, trạm xe', 'Are there any cafés in the bus station?', 'Trong bến xe buýt có quán cà phê nào không?'],
      ['café', 'n', 'quán cà phê', 'Let us drink tea at that café.', 'Hãy uống trà ở quán cà phê kia nhé.'],
      ['opposite', 'prep', 'đối diện', 'The library is opposite the park.', 'Thư viện nằm đối diện công viên.'],
    ],
  },
  {
    slug: 'prepare-u14-transport', name: 'Unit 14: Phương tiện giao thông', level: 'A1', accessTier: 'PREMIUM', order: 14,
    description: 'Các phương tiện đi lại và cách rủ bạn đi chơi (Prepare L1 Unit 14).',
    words: [
      ['plane', 'n', 'máy bay', 'Planes are great, but they are expensive.', 'Máy bay rất tuyệt, nhưng đắt đỏ.'],
      ['train', 'n', 'tàu hỏa', 'We travel to London by train.', 'Chúng tôi đi đến London bằng tàu hỏa.'],
      ['bus', 'n', 'xe buýt', 'She takes the bus to work.', 'Cô ấy đi xe buýt đi làm.'],
      ['boat', 'n', 'thuyền, tàu thủy', 'A boat travels on water.', 'Thuyền di chuyển trên mặt nước.'],
      ['underground', 'n', 'tàu điện ngầm', 'People take the underground in big cities.', 'Mọi người đi tàu điện ngầm ở các thành phố lớn.'],
      ['tram', 'n', 'xe điện mặt đất', 'There is an old tram in the city centre.', 'Có một tuyến xe điện cũ ở trung tâm thành phố.'],
      ['car', 'n', 'xe hơi, ô tô', 'They have got a blue car.', 'Họ có một chiếc ô tô màu xanh.'],
      ['taxi', 'n', 'xe taxi', 'Let us take a taxi because it is raining.', 'Hãy bắt taxi vì trời đang mưa.'],
      ['expensive', 'adj', 'đắt tiền', 'Tickets for flights can be expensive.', 'Vé máy bay có thể khá đắt.'],
      ['cheap', 'adj', 'rẻ tiền', 'Riding a bike is cheap and healthy.', 'Đi xe đạp vừa rẻ vừa tốt cho sức khỏe.'],
    ],
  },
  {
    slug: 'prepare-u15-clothes', name: 'Unit 15: Quần áo & Phụ kiện', level: 'A1', accessTier: 'PREMIUM', order: 15,
    description: 'Trang phục hằng ngày và miêu tả ngoại hình (Prepare L1 Unit 15).',
    words: [
      ['dress', 'n', 'váy liền thân', 'She wears red dresses to parties.', 'Cô ấy mặc váy đỏ đi dự tiệc.'],
      ['shoes', 'n', 'đôi giày', 'Can you put some shoes on your feet?', 'Bạn mang giày vào chân được không?'],
      ['jeans', 'n', 'quần bò, quần jean', 'He usually wears blue jeans.', 'Anh ấy thường mặc quần jean xanh.'],
      ['shirt', 'n', 'áo sơ mi', 'His white shirt is very clean.', 'Chiếc áo sơ mi trắng của anh ấy rất sạch.'],
      ['trousers', 'n', 'quần dài', 'My school trousers are dark grey.', 'Quần đồng phục của tôi màu xám đậm.'],
      ['glasses', 'n', 'kính mắt', 'She wears glasses when reading.', 'Cô ấy đeo kính khi đọc sách.'],
      ['hair', 'n', 'mái tóc', 'My sister has got long brown hair.', 'Chị tôi có mái tóc nâu dài.'],
      ['eyes', 'n', 'đôi mắt', 'He has got bright blue eyes.', 'Cậu ấy có đôi mắt xanh biếc.'],
      ['tall', 'adj', 'cao', 'Trees are taller than flowers.', 'Cây cao hơn hoa.'],
      ['young', 'adj', 'trẻ tuổi', 'My sister is younger than me.', 'Em gái tôi trẻ hơn tôi.'],
    ],
  },
  {
    slug: 'prepare-u16-shopping', name: 'Unit 16: Mua sắm & Đồ dùng hằng ngày', level: 'A1', accessTier: 'PREMIUM', order: 16,
    description: 'Đồ dùng cá nhân, quà tặng và nhu cầu mua sắm (Prepare L1 Unit 16).',
    words: [
      ['presents', 'n', 'món quà', 'We buy birthday presents at the shop.', 'Chúng tôi mua quà sinh nhật ở cửa hàng.'],
      ['umbrella', 'n', 'cái ô, cái dù', 'Take an umbrella when it rains.', 'Hãy mang ô khi trời mưa.'],
      ['toothbrush', 'n', 'bàn chải đánh răng', 'I need a new toothbrush.', 'Tôi cần một chiếc bàn chải đánh răng mới.'],
      ['diary', 'n', 'nhật ký, sổ tay', 'She writes in her diary every night.', 'Cô ấy viết nhật ký mỗi tối.'],
      ['scissors', 'n', 'cái kéo', 'Use scissors to cut the paper.', 'Dùng kéo để cắt giấy.'],
      ['stamps', 'n', 'tem thư', 'They need some stamps to send letters.', 'Họ cần vài con tem để gửi thư.'],
      ['rucksack', 'n', 'ba lô', 'He puts his books in a rucksack.', 'Cậu ấy bỏ sách vào chiếc ba lô.'],
      ['perfume', 'n', 'nước hoa', 'This bottle of perfume smells nice.', 'Lọ nước hoa này có mùi rất thơm.'],
      ['sweets', 'n', 'kẹo ngọt', 'Don’t eat too many sweets.', 'Đừng ăn quá nhiều kẹo ngọt.'],
      ['boring', 'adj', 'nhàm chán', 'This film is too boring.', 'Bộ phim này nhàm chán quá.'],
    ],
  },
  {
    slug: 'prepare-u17-natural-world', name: 'Unit 17: Thế giới tự nhiên', level: 'A1', accessTier: 'PREMIUM', order: 17,
    description: 'Cảnh quan thiên nhiên và so sánh địa điểm (Prepare L1 Unit 17).',
    words: [
      ['beach', 'n', 'bãi biển', 'The beach is hotter than the city.', 'Bãi biển nóng hơn thành phố.'],
      ['forest', 'n', 'khu rừng', 'My garden is newer than the forest.', 'Khu vườn của tôi mới hơn khu rừng.'],
      ['river', 'n', 'dòng sông', 'A long river flows through the town.', 'Một dòng sông dài chảy qua thị trấn.'],
      ['mountain', 'n', 'ngọn núi', 'Mountains are higher than hills.', 'Núi cao hơn đồi.'],
      ['sea', 'n', 'biển', 'We love swimming in the blue sea.', 'Chúng tôi thích bơi ở biển xanh.'],
      ['garden', 'n', 'khu vườn', 'There are colorful flowers in the garden.', 'Có nhiều hoa rực rỡ trong vườn.'],
      ['flower', 'n', 'bông hoa', 'Flowers are nicer than grass.', 'Hoa đẹp hơn cỏ.'],
      ['grass', 'n', 'bãi cỏ', 'Children play on the green grass.', 'Trẻ em chơi trên bãi cỏ xanh.'],
      ['tree', 'n', 'cây cối', 'Tall trees give us cool shade.', 'Những tán cây cao cho chúng ta bóng mát.'],
      ['countryside', 'n', 'vùng nông thôn', 'The countryside is quieter than the city.', 'Nông thôn yên tĩnh hơn thành phố.'],
    ],
  },
  {
    slug: 'prepare-u18-weather-seasons', name: 'Unit 18: Thời tiết & Bốn mùa', level: 'A1', accessTier: 'PREMIUM', order: 18,
    description: 'Thời tiết 4 mùa và thời gian biểu (Prepare L1 Unit 18).',
    words: [
      ['spring', 'n', 'mùa xuân', 'I like spring because it is warm and beautiful.', 'Tôi thích mùa xuân vì trời ấm áp và đẹp.'],
      ['summer', 'n', 'mùa hè', 'It is hot in summer.', 'Trời nóng vào mùa hè.'],
      ['autumn', 'n', 'mùa thu', 'Leaves fall in autumn.', 'Lá rụng vào mùa thu.'],
      ['winter', 'n', 'mùa đông', 'It is cold in winter.', 'Trời lạnh vào mùa đông.'],
      ['sunny', 'adj', 'có nắng', 'Let us go out when it is sunny.', 'Hãy ra ngoài khi trời có nắng.'],
      ['cloudy', 'adj', 'nhiều mây', 'It looks cloudy today.', 'Hôm nay trời có vẻ nhiều mây.'],
      ['rain', 'n', 'cơn mưa', 'We stay inside in the rain.', 'Chúng tôi ở trong nhà khi trời mưa.'],
      ['wind', 'n', 'gió', 'A cold wind blows in December.', 'Gió lạnh thổi vào tháng Mười Hai.'],
      ['warm', 'adj', 'ấm áp', 'I love it when it is warm in summer.', 'Tôi thích cảm giác ấm áp vào mùa hè.'],
      ['snow', 'n', 'tuyết', 'It often snows in the mountains.', 'Tuyết thường rơi trên núi.'],
    ],
  },
  {
    slug: 'prepare-u19-feelings-past', name: 'Unit 19: Cảm xúc & Sự kiện đã qua', level: 'A1', accessTier: 'PREMIUM', order: 19,
    description: 'Tính từ miêu tả cảm xúc, mức độ và sự kiện cuối tuần (Prepare L1 Unit 19).',
    words: [
      ['excited', 'adj', 'hào hứng, phấn khích', 'She was excited on her birthday.', 'Cô ấy rất hào hứng vào ngày sinh nhật.'],
      ['difficult', 'adj', 'khó khăn', 'The exam wasn’t difficult. It was easy.', 'Bài kiểm tra không khó. Nó dễ lắm.'],
      ['easy', 'adj', 'dễ dàng', 'This English exercise is easy.', 'Bài tập tiếng Anh này dễ.'],
      ['loud', 'adj', 'ồn ào, to tiếng', 'The pop concert wasn’t very loud.', 'Buổi hòa nhạc pop không quá ồn ào.'],
      ['friendly', 'adj', 'thân thiện', 'Who is that friendly person?', 'Người thân thiện kia là ai vậy?'],
      ['late', 'adj', 'muộn, trễ', 'I was late for school.', 'Tôi đã bị trễ học.'],
      ['yesterday', 'adv', 'hôm qua', 'Were you at home yesterday morning?', 'Sáng hôm qua bạn có ở nhà không?'],
      ['weekend', 'n', 'cuối tuần', 'Where were you last weekend?', 'Cuối tuần trước bạn đã ở đâu?'],
      ['party', 'n', 'bữa tiệc', 'Was she at the party?', 'Cô ấy có ở bữa tiệc không?'],
      ['holiday', 'n', 'kỳ nghỉ', 'We stayed in a hotel on holiday.', 'Chúng tôi ở khách sạn trong kỳ nghỉ.'],
    ],
  },
  {
    slug: 'prepare-u20-animals-nature', name: 'Unit 20: Động vật & Chuyến đi dã ngoại', level: 'A1', accessTier: 'PREMIUM', order: 20,
    description: 'Tên các loài động vật hoang dã và thú cưng (Prepare L1 Unit 20).',
    words: [
      ['elephant', 'n', 'con voi', 'The elephant didn’t like the monkey.', 'Con voi không thích con khỉ.'],
      ['monkey', 'n', 'con khỉ', 'Monkeys climb tall trees quickly.', 'Khỉ trèo cây cao rất nhanh.'],
      ['giraffe', 'n', 'hươu cao cổ', 'The giraffes played with their babies.', 'Những chú hươu cao cổ chơi đùa với con của chúng.'],
      ['lion', 'n', 'con sư tử', 'They watched a video of a lion yesterday.', 'Hôm qua họ xem một đoạn video về sư tử.'],
      ['tiger', 'n', 'con hổ', 'I helped my brother with his homework about tigers.', 'Tôi giúp em trai làm bài tập về loài hổ.'],
      ['bear', 'n', 'con gấu', 'The bears at the safari park were great!', 'Những chú gấu ở công viên hoang dã rất tuyệt!'],
      ['kitten', 'n', 'mèo con', 'Her kitten opened its eyes this morning.', 'Chú mèo con của cô ấy mở mắt sáng nay.'],
      ['dog', 'n', 'con chó', 'The cat didn’t like the dog at first.', 'Lúc đầu con mèo không thích con chó.'],
      ['fish', 'n', 'con cá', 'She has got three fish in her bedroom.', 'Cô ấy nuôi ba con cá trong phòng ngủ.'],
      ['animal', 'n', 'động vật', 'My mum didn’t want an animal in the house.', 'Mẹ tôi không muốn nuôi động vật trong nhà.'],
    ],
  },
];

export const prepareTopics = baseTopics.map((t) => {
  const extras = extraByUnit[t.slug] || [];
  const seen = new Set(t.words.map((w) => w[0].toLowerCase()));
  const merged = [...t.words];
  for (const [term, pos, meaningVi, ipa, example] of extras) {
    if (seen.has(term.toLowerCase())) continue;
    seen.add(term.toLowerCase());
    merged.push([term, pos, meaningVi, example, null, ipa]);
  }
  return { ...t, words: merged };
});

export const prepareLessons = [
  // ────────── UNIT 01 - 10 (FREE) ──────────
  {
    slug: 'prepare-u01-be-possessives', title: 'Unit 1: Động từ "to be" & Tính từ sở hữu (my, your, his, her)', level: 'A1', accessTier: 'FREE', order: 1,
    summary: 'Giới thiệu bản thân, quốc tịch và sở hữu cơ bản (Prepare L1 Unit 1).',
    contentMd: `## 1. Động từ "to be" ở hiện tại
| Chủ ngữ | Khẳng định | Phủ định |
|---|---|---|
| **I** | **am ('m)** | **'m not** |
| **He / She / It** | **is ('s)** | **isn't** |
| **You / We / They** | **are ('re)** | **aren't** |

## 2. Đại từ nhân xưng vs. Tính từ sở hữu
- **I → my** (*I am Italian. **My** name is Roberto.*)
- **you → your** (*What's **your** telephone number?*)
- **he → his** (*That's Dani and that's **his** camera.*)
- **she → her** (*This is Fatima. **Her** number is 34659987.*)

> ⚠️ **Lưu ý**: Đứng trước danh từ (*name, camera, bag, birthday*) phải dùng **tính từ sở hữu** (*my, your, his, her*), không dùng *I, he, she*.`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Hello! ___ name is Hugo. I’m Argentinian.', options: ['I', 'My', 'Me', 'His'], answer: 1 }, explanation: 'Trước danh từ "name" dùng tính từ sở hữu "My".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'This is Fatima. ___ number’s 34659987.', options: ['She', 'He', 'Her', 'His'], answer: 2 }, explanation: 'Fatima là nữ → tính từ sở hữu là "Her".' },
      { type: 'FILL_BLANK', payload: { prompt: 'He ___ Russian. He’s Mexican. (phủ định)', answers: ["isn't", 'is not'] }, explanation: 'Chủ ngữ "He" ở dạng phủ định dùng "isn\'t".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Where ___ you from?', answers: ['are'] }, explanation: 'Chủ ngữ "you" đi với "are".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "That’s Dani and that’s he camera." đúng ngữ pháp.', answer: false }, explanation: 'Trước danh từ "camera" phải dùng "his": "his camera".' },
    ],
  },
  {
    slug: 'prepare-u02-our-their-possessive-s', title: 'Unit 2: Sở hữu cách (\'s) & our / their', level: 'A1', accessTier: 'FREE', order: 2,
    summary: 'Nói về gia đình với sở hữu cách \'s và tính từ sở hữu số nhiều (Prepare L1 Unit 2).',
    contentMd: `## 1. Tính từ sở hữu số nhiều
- **we → our**: ***Our** names are Maria and Denise.*
- **they → their**: ***Their** mum is Mexican.*

## 2. Sở hữu cách ('s)
Thêm **'s** sau tên người hoặc danh từ chỉ người để chỉ sự sở hữu:
- *This is **Ana's** daughter.* (Con gái của Ana)
- *Where is **Rafael's** mother from?* (Mẹ của Rafael đến từ đâu?)`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: '___ names are Maria and Denise.', options: ['We', 'Our', 'Us', 'They'], answer: 1 }, explanation: 'Trước danh từ số nhiều "names" dùng tính từ sở hữu "Our".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: '___ mum is Mexican.', options: ['They', 'Their', 'Them', 'He'], answer: 1 }, explanation: 'Trước danh từ "mum" dùng "Their".' },
      { type: 'FILL_BLANK', payload: { prompt: 'This is ___ (Ana) daughter.', answers: ["Ana's", 'Ana’s'] }, explanation: 'Sở hữu cách sau tên riêng: Ana\'s daughter.' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "Juanita is she baby." đúng ngữ pháp.', answer: false }, explanation: 'Phải dùng tính từ sở hữu "her": "Juanita is her baby."' },
    ],
  },
  {
    slug: 'prepare-u03-there-is-are', title: 'Unit 3: There is / There are & in / on', level: 'A1', accessTier: 'FREE', order: 3,
    summary: 'Mô tả phòng ốc trong nhà với There is / There are và giới từ in, on (Prepare L1 Unit 3).',
    contentMd: `## 1. There is (There's) vs. There are
| Cấu trúc | Danh từ đi kèm | Ví dụ |
|---|---|---|
| **There's (There is)** | Danh từ **số ít** | *There's a big bookcase in the dining room.* |
| **There are** | Danh từ **số nhiều** | *There are two bathrooms in my house.* |

## 2. Giới từ vị trí: in vs. on
- **in**: bên trong phòng/căn hộ (*in my flat, in the bathroom*)
- **on**: trên bề mặt (*on the table, on the walls, on the floor*)`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'There ___ two bathrooms in my house.', options: ["'s (is)", 'are', 'am', 'be'], answer: 1 }, explanation: '"two bathrooms" số nhiều → "There are".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'There ___ a big bookcase in the dining room.', options: ['are', "'s (is)", 'have', 'were'], answer: 1 }, explanation: '"a big bookcase" số ít → "There\'s (is)".' },
      { type: 'FILL_BLANK', payload: { prompt: 'There are three posters ___ the walls.', answers: ['on'] }, explanation: 'Dán trên bề mặt tường → "on the walls".' },
      { type: 'FILL_BLANK', payload: { prompt: 'There are two toilets ___ my flat.', answers: ['in'] }, explanation: 'Ở bên trong căn hộ → "in my flat".' },
    ],
  },
  {
    slug: 'prepare-u04-have-got', title: 'Unit 4: Have got / Has got (Sở hữu)', level: 'A1', accessTier: 'FREE', order: 4,
    summary: 'Nói về đồ vật bạn có hoặc không có với have got / has got (Prepare L1 Unit 4).',
    contentMd: `## 1. Bảng chia Have got / Has got
| Chủ ngữ | Khẳng định | Phủ định | Câu hỏi |
|---|---|---|---|
| **I / You / We / They** | **'ve got** | **haven't got** | **Have** ... got? |
| **He / She / It** | **'s got** | **hasn't got** | **Has** ... got? |

> 💡 **Trả lời ngắn**: *Have you got your phone?* → **Yes, I have.** / **No, I haven't.**`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'She ___ got a small red scarf.', options: ["'ve", "'s", 'are', 'is'], answer: 1 }, explanation: 'Ngôi thứ 3 số ít "She" dùng "\'s got".' },
      { type: 'FILL_BLANK', payload: { prompt: '___ he got his football?', answers: ['Has'] }, explanation: 'Câu hỏi với "he" dùng "Has".' },
      { type: 'FILL_BLANK', payload: { prompt: 'He ___ (not) got a small yellow bag.', answers: ["hasn't", 'has not'] }, explanation: 'Phủ định với "He" dùng "hasn\'t".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp thành câu hỏi đúng', tokens: ['Has', 'she', 'got', 'a', 'dog'], answer: 'Has she got a dog' }, explanation: 'Has + S + got + O?' },
    ],
  },
  {
    slug: 'prepare-u05-can-cant', title: 'Unit 5: Can / Can\'t & Giới từ vị trí', level: 'A1', accessTier: 'FREE', order: 5,
    summary: 'Diễn tả khả năng làm việc gì đó và vị trí in, on, under, behind (Prepare L1 Unit 5).',
    contentMd: `## 1. Động từ khuyết thiếu Can / Can't
- **Can / Can't giữ nguyên cho mọi ngôi**, theo sau bởi **V nguyên mẫu**:
- *We **can** speak Turkish.* / *They **can't** ride a bike.*
- *Can they remember our names?* → *No, they **can't**.*

## 2. Giới từ vị trí
- **in** (trong), **on** (trên), **under** (dưới), **behind** (phía sau).`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'A: ___ they remember our names? — B: No, they can’t.', options: ['Can', 'Are', 'Do', 'Have'], answer: 0 }, explanation: 'Câu trả lời có "can\'t" nên câu hỏi mở đầu bằng "Can".' },
      { type: 'FILL_BLANK', payload: { prompt: 'A: Can her brother paint nice pictures? — B: Yes, he ___.', answers: ['can'] }, explanation: 'Trả lời ngắn khẳng định: Yes, he can.' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "My dad can’t speak Russian." đúng ngữ pháp.', answer: true }, explanation: 'Sau "can\'t" dùng V nguyên mẫu "speak".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp thành câu hỏi đúng', tokens: ['Can', 'you', 'ride', 'a', 'horse'], answer: 'Can you ride a horse' }, explanation: 'Can + S + V nguyên mẫu + O?' },
    ],
  },
  {
    slug: 'prepare-u06-some-any-lots', title: 'Unit 6: Countable/Uncountable & some, any, lots of', level: 'A1', accessTier: 'FREE', order: 6,
    summary: 'Danh từ đếm được / không đếm được và cách dùng some, any, lots of (Prepare L1 Unit 6).',
    contentMd: `## 1. Đếm được (C) vs. Không đếm được (U)
- **Đếm được**: *a banana, an apple, two eggs, three tomatoes*
- **Không đếm được**: *bread, milk, rice, soup, meat, cheese, lemonade*

## 2. Quy tắc some / any / lots of
| Từ | Câu khẳng định (+) | Phủ định (-) & Câu hỏi (?) |
|---|---|---|
| **some** | ✓ (*We've got **some** food.*) | ✗ |
| **any** | ✗ | ✓ (*We haven't got **any** bread.*) |
| **lots of** | ✓ (*I've got **lots of** eggs!*) | Có thể dùng |`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'We have got ___ orange.', options: ['a', 'an', 'any', 'many'], answer: 1 }, explanation: '"Orange" bắt đầu bằng nguyên âm và đếm được số ít → "an".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'We haven’t got ___ bread.', options: ['some', 'a', 'any', 'an'], answer: 2 }, explanation: 'Câu phủ định với danh từ không đếm được → "any".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Have they got ___ cheese?', answers: ['any'] }, explanation: 'Câu hỏi dùng "any" trước danh từ không đếm được.' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Từ "rice" và "soup" là danh từ không đếm được (Uncountable).', answer: true }, explanation: 'Đúng: rice, soup, milk, bread là danh từ không đếm được.' },
    ],
  },
  {
    slug: 'prepare-u07-present-simple-aff-neg', title: 'Unit 7: Thì hiện tại đơn (Khẳng định & Phủ định)', level: 'A1', accessTier: 'FREE', order: 7,
    summary: 'Nói về thói quen hằng ngày với Present Simple (Prepare L1 Unit 7).',
    contentMd: `## 1. Quy tắc chia động từ
- **I / You / We / They**: giữ nguyên động từ (*I **walk** to school. We **get** up at seven.*)
- **He / She / It**: thêm **-s / -es** (*My brother **goes** to the park. He **catches** a bus.*)

## 2. Phủ định
- **I / You / We / They + don't + V**
- **He / She / It + doesn't + V** (động từ không thêm -s!)`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'My brother ___ to the park on Sundays.', options: ['go', 'goes', 'going', 'is go'], answer: 1 }, explanation: '"My brother" ngôi thứ 3 số ít → "goes".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'They ___ a bus to school.', options: ['catches', 'catch', 'catching', 'is catch'], answer: 1 }, explanation: 'Chủ ngữ "They" giữ nguyên động từ "catch".' },
      { type: 'FILL_BLANK', payload: { prompt: 'He ___ (not/work) on Sundays.', answers: ["doesn't work", 'does not work'] }, explanation: 'Ngôi thứ 3 số ít phủ định: doesn\'t + V nguyên mẫu.' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "We gets up at seven o’clock." đúng ngữ pháp.', answer: false }, explanation: 'Với "We", động từ giữ nguyên: "We get up".' },
    ],
  },
  {
    slug: 'prepare-u08-present-simple-questions', title: 'Unit 8: Câu hỏi Hiện tại đơn & Từ để hỏi', level: 'A1', accessTier: 'FREE', order: 8,
    summary: 'Đặt câu hỏi Yes/No (Do/Does) và câu hỏi Wh- (What, When, Where, Who) (Prepare L1 Unit 8).',
    contentMd: `## 1. Câu hỏi Yes/No với Do / Does
- **Do + I/you/we/they + V?** → *Yes, I **do**.* / *No, they **don't**.*
- **Does + he/she/it + V?** → *Yes, she **does**.* / *No, he **doesn't**.*

## 2. Câu hỏi Wh-
**Wh-word (What, Where, When, Who) + do/does + S + V?**
- ***When** do you have science?* · ***Where** does she teach?*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'A: Does she teach music at your school? — B: Yes, she ___.', options: ['do', 'does', 'is', "doesn't"], answer: 1 }, explanation: 'Hỏi "Does she...?" → trả lời khẳng định "Yes, she does."' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'A: Do they have English on Tuesdays? — B: No, they ___.', options: ["don't", "doesn't", "aren't", 'do'], answer: 0 }, explanation: 'Chủ ngữ "they" trả lời phủ định dùng "don\'t".' },
      { type: 'FILL_BLANK', payload: { prompt: '___ he play an instrument? — No, he doesn’t.', answers: ['Does'] }, explanation: 'Câu hỏi Yes/No với "he" dùng "Does".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp thành câu hỏi đúng', tokens: ['Do', 'you', 'understand', 'our', 'geography', 'lesson'], answer: 'Do you understand our geography lesson' }, explanation: 'Do + you + V + O?' },
    ],
  },
  {
    slug: 'prepare-u09-like-ing-pronouns', title: 'Unit 9: Like + V-ing & Đại từ tân ngữ (me, him, her, us, them)', level: 'A1', accessTier: 'FREE', order: 9,
    summary: 'Nói về sở thích với like/don\'t like + V-ing và đại từ tân ngữ (Prepare L1 Unit 9).',
    contentMd: `## 1. Quy tắc thêm -ing sau like / don't like
- Động từ thường: *catch → **catching**, play → **playing***
- Tận cùng bằng **-e** (bỏ e + ing): *dance → **dancing**, ride → **riding***
- 1 nguyên âm + 1 phụ âm (gấp đôi phụ âm): *run → **running**, swim → **swimming***

## 2. Đại từ tân ngữ (Object pronouns)
**I → me · you → you · he → him · she → her · we → us · they → them**
- *I like watching **them**.* · *Come and play with **us**!*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'She likes ___ tennis at weekends.', options: ['play', 'playing', 'plays', 'played'], answer: 1 }, explanation: 'Sau "like" dùng V-ing → "playing".' },
      { type: 'FILL_BLANK', payload: { prompt: 'They love ___ (run) in the park.', answers: ['running'] }, explanation: '"run" gấp đôi chữ "n" khi thêm "-ing" → "running".' },
      { type: 'FILL_BLANK', payload: { prompt: 'I don’t like watching those videos. I hate ___ (they).', answers: ['them'] }, explanation: 'Đại từ tân ngữ đứng sau động từ của "they" là "them".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Dạng V-ing đúng của "dance" là "dancing".', answer: true }, explanation: 'Động từ kết thúc bằng "-e" bỏ "e" rồi thêm "-ing" → "dancing".' },
    ],
  },
  {
    slug: 'prepare-u10-present-continuous', title: 'Unit 10: Thì hiện tại tiếp diễn (Present Continuous)', level: 'A1', accessTier: 'FREE', order: 10,
    summary: 'Diễn tả hành động đang diễn ra ngay lúc nói (Prepare L1 Unit 10).',
    contentMd: `## 1. Công thức Hiện tại tiếp diễn
- **Khẳng định**: **S + am / is / are + V-ing** (*I'm running a race. We're making biscuits.*)
- **Phủ định**: **S + 'm not / isn't / aren't + V-ing** (*You aren't standing on one leg.*)
- **Câu hỏi**: **Am / Is / Are + S + V-ing?** → *Yes, we **are**.* / *No, we **aren't**.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'They ___ having a drama class right now.', options: ["'m", "'s", "'re", 'is'], answer: 2 }, explanation: 'Chủ ngữ "They" đi với "\'re" (are).' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'She ___ drawing a picture.', options: ["'re", "'s", "'m", 'are'], answer: 1 }, explanation: 'Chủ ngữ "She" đi với "\'s" (is).' },
      { type: 'FILL_BLANK', payload: { prompt: 'You ___ (not) standing on one leg.', answers: ["aren't", 'are not'] }, explanation: 'Phủ định với "You" dùng "aren\'t".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp thành câu hoàn chỉnh', tokens: ['We', 'are', 'making', 'biscuits', 'now'], answer: 'We are making biscuits now' }, explanation: 'We + are + V-ing + O.' },
    ],
  },

  // ────────── UNIT 11 - 20 (PREMIUM / PRO) ──────────
  {
    slug: 'prepare-u11-adverbs-frequency', title: 'Unit 11: Trạng từ tần suất (always, often, sometimes, never)', level: 'A1', accessTier: 'PREMIUM', order: 11,
    summary: 'Vị trí trạng từ tần suất trong câu và đặt câu hỏi How often / How much (Prepare L1 Unit 11).',
    contentMd: `## 1. Mức độ & Vị trí của trạng từ tần suất
- **always (100%) → often → sometimes → never (0%)**
- Đứng **TRƯỚC động từ thường**: *Fans **sometimes** go to concerts. My brother **never** reads a newspaper.*
- Đứng **SAU động từ "to be"**: *She is **always** happy.*

> ⚠️ **Lưu ý với "never"**: Đã dùng **never** thì động từ ở dạng khẳng định (*He **never plays** football* — KHÔNG viết *doesn't never*).`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'He doesn’t like football. He ___ plays it.', options: ['always', 'often', 'never', 'usually'], answer: 2 }, explanation: 'Không thích bóng đá nên "never" (không bao giờ) chơi.' },
      { type: 'FILL_BLANK', payload: { prompt: 'I’m good at school and I ___ do my homework.', answers: ['always'] }, explanation: 'Học sinh chăm ngoan thì "always" (luôn luôn) làm bài tập.' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp vị trí đúng của trạng từ "always"', tokens: ['She', 'always', 'sends', 'emails'], answer: 'She always sends emails' }, explanation: 'Trạng từ tần suất đứng trước động từ thường "sends".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Trong câu "We remember always our friends’ birthdays.", vị trí của "always" đã đúng.', answer: false }, explanation: 'Phải đặt trước động từ thường: "We always remember...".' },
    ],
  },
  {
    slug: 'prepare-u12-simple-vs-continuous', title: 'Unit 12: Hiện tại đơn vs. Hiện tại tiếp diễn', level: 'A1', accessTier: 'PREMIUM', order: 12,
    summary: 'Phân biệt thói quen hằng ngày (every day, never) và việc đang làm lúc này (now, today) (Prepare L1 Unit 12).',
    contentMd: `## 1. Đối chiếu trực tiếp (Prepare L1 Unit 12)
| Present Simple (Thói quen) | Present Continuous (Ngay lúc này / Hôm nay) |
|---|---|
| *I **send** emails **every day**.* | *I **am cleaning** the kitchen **at the moment**.* |
| *The waiter **works every night**.* | ***Today** we **are writing** a news story.* |
| *She **goes** to drama club **on Fridays**.* | *She **isn't playing** her guitar **now**.* |`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'The waiter ___ every night.', options: ['works', 'is working', 'work', 'working'], answer: 0 }, explanation: '"Every night" chỉ thói quen lặp lại → Hiện tại đơn "works".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Today we ___ a news story.', options: ['write', 'writes', 'are writing', 'wrote'], answer: 2 }, explanation: '"Today" chỉ hành động đang diễn ra hôm nay → Hiện tại tiếp diễn "are writing".' },
      { type: 'FILL_BLANK', payload: { prompt: 'I ___ (clean) the kitchen at the moment!', answers: ['am cleaning', "'m cleaning"] }, explanation: '"At the moment" → Hiện tại tiếp diễn: am cleaning.' },
      { type: 'FILL_BLANK', payload: { prompt: 'I never ___ (clean) the kitchen!', answers: ['clean'] }, explanation: 'Với "never" (thói quen) dùng Hiện tại đơn: "clean".' },
    ],
  },
  {
    slug: 'prepare-u13-is-are-there-prepositions', title: 'Unit 13: Is there / Are there...? & Giới từ nơi chốn', level: 'A1', accessTier: 'PREMIUM', order: 13,
    summary: 'Hỏi về các địa điểm trong thị trấn với a / any và giới từ opposite, near, inside (Prepare L1 Unit 13).',
    contentMd: `## 1. Hỏi & Trả lời về địa điểm
- Số ít (**a**): ***Is there a** museum in your street?* → *Yes, **there is**.* / *No, **there isn't**.*
- Số nhiều (**any**): ***Are there any** cinemas in your town?* → *Yes, **there are**.* / *No, **there aren't**.*

## 2. Giới từ chỉ vị trí
- **opposite** (đối diện), **near** (gần), **inside** (bên trong), **outside** (bên ngoài).`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Are there ___ cinemas in your town?', options: ['a', 'an', 'any', 'some'], answer: 2 }, explanation: 'Câu hỏi với danh từ số nhiều ("cinemas") dùng "any".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Is there ___ university near here?', options: ['a', 'an', 'any', 'some'], answer: 0 }, explanation: 'Danh từ số ít "university" bắt đầu bằng âm /juː/ → dùng "a".' },
      { type: 'FILL_BLANK', payload: { prompt: 'A: Are there any parks in your city? — B: Yes, ___.', answers: ['there are'] }, explanation: 'Trả lời khẳng định số nhiều: Yes, there are.' },
      { type: 'FILL_BLANK', payload: { prompt: 'A: Is there a bank in this town? — B: No, ___.', answers: ["there isn't", 'there is not'] }, explanation: 'Trả lời phủ định số ít: No, there isn\'t.' },
    ],
  },
  {
    slug: 'prepare-u14-conjunctions-suggestions', title: 'Unit 14: Liên từ (and, but, or, because) & Let\'s / Shall we', level: 'A1', accessTier: 'PREMIUM', order: 14,
    summary: 'Nối câu tự nhiên và rủ bạn đi chơi (Prepare L1 Unit 14).',
    contentMd: `## 1. Liên từ nối câu
- **and** (và), **but** (nhưng), **or** (hoặc), **because** (bởi vì).
- *Planes are great, **but** they're expensive.*

## 2. Đưa ra lời đề nghị
- **Let's + V**: ***Let's** go swimming tomorrow.*
- **Shall we + V?**: ***Shall we** go to the park at two o'clock?*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Planes are great, ___ they’re expensive.', options: ['and', 'but', 'or', 'because'], answer: 1 }, explanation: 'Hai ý tương phản → "but".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: '___ we go to the park at two o’clock?', options: ['Let’s', 'Shall', 'Do', 'Are'], answer: 1 }, explanation: 'Câu hỏi rủ rê → "Shall we...?"' },
      { type: 'FILL_BLANK', payload: { prompt: '___ go swimming tomorrow!', answers: ["Let's", 'Let’s'] }, explanation: 'Câu đề nghị khẳng định dùng "Let\'s".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Shall we meet on Saturday ___ Sunday?', answers: ['or'] }, explanation: 'Đưa ra hai lựa chọn → "or".' },
    ],
  },
  {
    slug: 'prepare-u15-plurals-describing', title: 'Unit 15: Danh từ số nhiều & Miêu tả trang phục', level: 'A1', accessTier: 'PREMIUM', order: 15,
    summary: 'Quy tắc biến đổi danh từ số nhiều (-s, -es, -ies) (Prepare L1 Unit 15).',
    contentMd: `## 1. Quy tắc thành lập danh từ số nhiều
| Kết thúc của danh từ | Quy tắc | Ví dụ (Prepare L1) |
|---|---|---|
| Thông thường | Thêm **-s** | *shoe → **shoes**, cake → **cakes**, museum → **museums*** |
| **-ch, -sh, -s, -x, -o** | Thêm **-es** | *watch → **watches**, box → **boxes**, dress → **dresses*** |
| Phụ âm + **y** | Đổi y → **-ies** | *party → **parties**, factory → **factories*** |

> 💡 Một số từ luôn ở dạng số nhiều: ***jeans**, **trousers**, **glasses*** (không thêm -s nữa!).`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Chọn dạng số nhiều đúng của "watch":', options: ['watchs', 'watches', 'watchss', 'watchies'], answer: 1 }, explanation: 'Kết thúc bằng "-ch" thêm "-es" → "watches".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Chọn dạng số nhiều đúng của "factory":', options: ['factorys', 'factoryes', 'factories', 'factoris'], answer: 2 }, explanation: 'Phụ âm + "y" đổi thành "-ies" → "factories".' },
      { type: 'FILL_BLANK', payload: { prompt: 'There are lots of ___ (party) in December in my town.', answers: ['parties'] }, explanation: 'Số nhiều của "party" là "parties".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Dạng số nhiều đúng của "box" là "boxes".', answer: true }, explanation: 'Kết thúc bằng "-x" thêm "-es" → "boxes".' },
    ],
  },
  {
    slug: 'prepare-u16-need-want-too', title: 'Unit 16: Need / Want (+ to V) & Phó từ "too"', level: 'A1', accessTier: 'PREMIUM', order: 16,
    summary: 'Diễn tả nhu cầu, mong muốn mua sắm và tính chất quá mức với "too" (Prepare L1 Unit 16).',
    contentMd: `## 1. Need / Want
- Theo sau bởi **danh từ**: *I need a new toothbrush. They need some stamps.*
- Theo sau bởi **to + V**: *I **want to do** art. She **needs to buy** food.*

## 2. Phó từ "too" (+ tính từ)
- **too + adj** = quá ... (mang nghĩa tiêu cực, vượt mức): *This coat is **too expensive**. This film is **too boring**.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I want ___ some new clothes.', options: ['buy', 'to buy', 'buying', 'buys'], answer: 1 }, explanation: 'Cấu trúc "want + to + V nguyên mẫu" → "to buy".' },
      { type: 'FILL_BLANK', payload: { prompt: 'This jacket is ___ expensive. I haven’t got enough money.', answers: ['too'] }, explanation: 'Diễn tả mức độ quá đắt → "too expensive".' },
      { type: 'FILL_BLANK', payload: { prompt: 'They ___ some stamps to send letters.', answers: ['need', 'want'] }, explanation: 'Cần / muốn tem để gửi thư: "need" hoặc "want".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp thành câu đúng', tokens: ['She', 'needs', 'to', 'buy', 'food'], answer: 'She needs to buy food' }, explanation: 'She + needs + to + buy + food.' },
    ],
  },
  {
    slug: 'prepare-u17-comparatives', title: 'Unit 17: Tính từ so sánh hơn (Comparatives)', level: 'A1', accessTier: 'PREMIUM', order: 17,
    summary: 'So sánh hơn với tính từ ngắn (-er) và tính từ dài (more ...) (Prepare L1 Unit 17).',
    contentMd: `## 1. Quy tắc so sánh hơn (+ than)
| Loại tính từ | Quy tắc | Ví dụ (Prepare L1) |
|---|---|---|
| Tính từ ngắn | adj-**er** + **than** | *small → **smaller than**, tall → **taller than*** |
| Gấp đôi phụ âm / đổi y→i | **hotter, bigger, happier** | *The beach is **hotter than** the city.* |
| Tính từ dài | **more** + adj + **than** | ***more interesting than**, **more beautiful than*** |`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'The beach is ___ than the city.', options: ['hot', 'hoter', 'hotter', 'more hot'], answer: 2 }, explanation: '"hot" là tính từ ngắn 1 nguyên âm + 1 phụ âm → gấp đôi "t": "hotter".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'Today I am ___ than my brother.', options: ['happy', 'happyer', 'happier', 'more happy'], answer: 2 }, explanation: '"happy" đổi "y" thành "i" + "-er" → "happier".' },
      { type: 'FILL_BLANK', payload: { prompt: 'I think science is ___ (interesting) than history.', answers: ['more interesting'] }, explanation: 'Tính từ dài "interesting" dùng "more interesting".' },
      { type: 'FILL_BLANK', payload: { prompt: 'My father is ___ (old) than my mother.', answers: ['older'] }, explanation: 'Tính từ ngắn "old" → "older".' },
    ],
  },
  {
    slug: 'prepare-u18-it-its-prepositions', title: 'Unit 18: It vs. It\'s & Giới từ thời gian (for, until, with)', level: 'A1', accessTier: 'PREMIUM', order: 18,
    summary: 'Phân biệt It và It\'s khi nói về thời tiết và các giới từ đi kèm (Prepare L1 Unit 18).',
    contentMd: `## 1. Phân biệt It vs. It's
- **It** = đại từ thay cho danh từ sự vật (*Where's my pen? **It**'s here! / I don't play **it**.*)
- **It's (It is)** = chủ ngữ + động từ to be (*I like spring. **It's** warm and beautiful.*)

## 2. Giới từ trong Unit 18
- **for** + khoảng thời gian (*for two weeks*), **until** (cho đến khi), **with** (cùng với).`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I like spring. ___ warm and beautiful.', options: ['It', "It's", 'Its', 'They'], answer: 1 }, explanation: 'Cần chủ ngữ + động từ to be ("It is") → "It\'s".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I love football, but I don’t play ___.', options: ["it's", 'it', 'its', 'them'], answer: 1 }, explanation: 'Tân ngữ sau động từ "play" dùng đại từ "it".' },
      { type: 'FILL_BLANK', payload: { prompt: 'I don’t like the cold. ___ makes me sad.', answers: ['It'] }, explanation: 'Chủ ngữ đứng trước động từ thường "makes" chỉ dùng "It".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "My grandparents have got a computer, but they don’t use it." đúng ngữ pháp.', answer: true }, explanation: 'Dùng "it" làm tân ngữ sau "use" — hoàn toàn chính xác.' },
    ],
  },
  {
    slug: 'prepare-u19-past-be', title: 'Unit 19: Quá khứ của "to be" (was / were)', level: 'A1', accessTier: 'PREMIUM', order: 19,
    summary: 'Chia was / were cho thì quá khứ đơn và đặt câu hỏi Wh- (Prepare L1 Unit 19).',
    contentMd: `## 1. Bảng chia was / were
| Chủ ngữ | Khẳng định | Phủ định | Câu hỏi |
|---|---|---|---|
| **I / He / She / It** | **was** | **wasn't** | **Was** + S...? |
| **You / We / They** | **were** | **weren't** | **Were** + S...? |

- *Where **were** you last weekend?* · *The exam **wasn't** difficult.*`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'They ___ in the park last Sunday. They were at home.', options: ["wasn't", "weren't", "aren't", "didn't"], answer: 1 }, explanation: 'Chủ ngữ "They" ở quá khứ phủ định dùng "weren\'t".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: '___ you at the beach last weekend?', options: ['Was', 'Were', 'Are', 'Did'], answer: 1 }, explanation: 'Chủ ngữ "you" ở quá khứ dùng "Were".' },
      { type: 'FILL_BLANK', payload: { prompt: 'The pop concert ___ (not) very loud.', answers: ["wasn't", 'was not'] }, explanation: '"The pop concert" số ít → quá khứ phủ định "wasn\'t".' },
      { type: 'REORDER', payload: { prompt: 'Sắp xếp thành câu quá khứ đúng', tokens: ['We', 'were', 'at', 'a', 'concert', 'last', 'Saturday'], answer: 'We were at a concert last Saturday' }, explanation: 'We + were + địa điểm + thời gian.' },
    ],
  },
  {
    slug: 'prepare-u20-past-simple-regular', title: 'Unit 20: Thì quá khứ đơn (Động từ có quy tắc & didn\'t)', level: 'A1', accessTier: 'PREMIUM', order: 20,
    summary: 'Chia động từ quá khứ thêm -ed và phủ định với didn\'t + V nguyên mẫu (Prepare L1 Unit 20).',
    contentMd: `## 1. Động từ có quy tắc (Regular verbs)
- Khẳng định: **S + V-ed** (*cleaned, played, watched, opened, showed, enjoyed*).
- Phủ định: **S + didn't + V nguyên mẫu** (*The elephant **didn't like** the monkey. My friends **didn't cook** dinner.*)

> ⚠️ **Lỗi hay gặp**: Sau **didn't** tuyệt đối KHÔNG thêm *-ed* (*didn't study* — KHÔNG viết *didn't studied*).`,
    questions: [
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'I ___ my homework yesterday.', options: ["don't do", "didn't do", "didn't did", "not do"], answer: 1 }, explanation: '"Yesterday" → quá khứ đơn phủ định dùng "didn\'t do".' },
      { type: 'MULTIPLE_CHOICE', payload: { prompt: 'The elephant ___ the monkey.', options: ["didn't liked", "didn't like", "don't like", "wasn't like"], answer: 1 }, explanation: 'Sau "didn\'t" động từ nguyên mẫu "like".' },
      { type: 'FILL_BLANK', payload: { prompt: 'We ___ (play) football in the park yesterday.', answers: ['played'] }, explanation: 'Quá khứ khẳng định của "play" là "played".' },
      { type: 'FILL_BLANK', payload: { prompt: 'Her kitten ___ (open) its eyes for the first time this morning.', answers: ['opened'] }, explanation: 'Quá khứ khẳng định của "open" là "opened".' },
      { type: 'TRUE_FALSE', payload: { prompt: 'Câu "We didn’t studied maths at the weekend." đúng ngữ pháp.', answer: false }, explanation: 'Sau "didn\'t" phải dùng nguyên mẫu: "didn\'t study".' },
    ],
  },
];
