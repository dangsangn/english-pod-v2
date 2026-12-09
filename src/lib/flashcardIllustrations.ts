import { vocabKey } from './vocabKey.ts'
import type { Illustration } from './flashcardIllustrationBucket.ts'

// Share an asset only among explicitly matched senses. A headword can use
// different assets depending on its definition.
const illustrations: (Illustration & { senses: [string, string][] })[] = [
  {
    file: 'get',
    alt: 'Một người nhận lá thư được đưa tới.',
    senses: [['get', 'obtain or receive']],
  },
  {
    file: 'think',
    alt: 'Một người chống cằm suy nghĩ, với bóng đèn tượng trưng cho ý tưởng.',
    senses: [['think', 'have an opinion or idea']],
  },
  {
    file: 'time',
    alt: 'Đồng hồ kim và đồng hồ cát.',
    senses: [['time', 'hours and minutes; the hour']],
  },
  {
    file: 'make',
    alt: 'Một người nặn chiếc bát trên bàn xoay.',
    senses: [['make', 'create or prepare something']],
  },
  {
    file: 'give',
    alt: 'Một người trao món quà cho bạn.',
    senses: [['give', 'hand something to someone']],
  },
  {
    file: 'call',
    alt: 'Một người đang nói chuyện qua điện thoại.',
    senses: [['call', 'phone someone']],
  },
  {
    file: 'help',
    alt: 'Một người đưa tay giúp bạn leo lên bậc đá.',
    senses: [
      ['help', 'make things easier for someone'],
      ['give me a hand', 'help'],
    ],
  },
  {
    file: 'work',
    alt: 'Thợ mộc đang làm việc tại bàn xưởng.',
    senses: [['work', 'do a job for money']],
  },
  {
    file: 'pay',
    alt: 'Khách đưa tiền cho thu ngân.',
    senses: [['pay', 'give money for something']],
  },
  {
    file: 'order',
    alt: 'Phiếu gọi món bên cạnh phần ăn đã chuẩn bị.',
    senses: [['order', 'a request for food or goods']],
  },
  {
    file: 'build',
    alt: 'Hai người đang dựng một căn nhà gỗ nhỏ.',
    senses: [['build', 'make by putting parts together']],
  },
  {
    file: 'choose',
    alt: 'Khách chọn một chiếc áo từ nhiều áo trên giá.',
    senses: [
      ['choose', 'pick from several things'],
      ['go with', 'to choose, pick'],
    ],
  },
  {
    file: 'carry',
    alt: 'Một người ôm giỏ quần áo khi đi bộ.',
    senses: [['carry', 'hold something and take it somewhere']],
  },
  {
    file: 'compare',
    alt: 'Một người quan sát hai chiếc giày để so sánh.',
    senses: [['compare', 'look at how things are alike or different']],
  },
  {
    file: 'cook',
    alt: 'Một người khuấy nồi súp trên bếp.',
    senses: [['cook', 'prepare food by heating']],
  },
  {
    file: 'arrive',
    alt: 'Một hành khách mang vali bước xuống tàu, nơi bạn đang đón.',
    senses: [['arrive', 'reach a place']],
  },
  {
    file: 'traffic',
    alt: 'Nhiều ô tô đang xếp hàng ở đèn giao thông.',
    senses: [['traffic', 'cars and vehicles on the road']],
  },
  {
    file: 'loan',
    alt: 'Nhân viên ngân hàng trao tiền vay cho khách.',
    senses: [['loan', 'money you borrow']],
  },
  {
    file: 'graduate',
    alt: 'Một người mặc áo tốt nghiệp và cầm bằng đại học.',
    senses: [['graduate', 'a person who has finished university']],
  },
  {
    file: 'deliver',
    alt: 'Nhân viên giao hàng trao kiện hàng tại cửa.',
    senses: [['deliver', 'take things to a person or place']],
  },
  {
    file: 'damage',
    alt: 'Thân xe có một vết móp lớn.',
    senses: [['damage', 'physical harm done to something']],
  },
  {
    file: 'temperature',
    alt: 'Nhiệt kế đặt giữa hình mặt trời và bông tuyết.',
    senses: [['temperature', 'how hot or cold something is']],
  },
  {
    file: 'factory',
    alt: 'Nhà máy có ống khói và khu bốc hàng.',
    senses: [['factory', 'a building where goods are made']],
  },
  {
    file: 'vehicle',
    alt: 'Một xe buýt và một ô tô đỗ cạnh nhau.',
    senses: [['vehicle', 'a car, truck, or bus']],
  },
  {
    file: 'interview',
    alt: 'Ứng viên và người phỏng vấn ngồi đối diện qua bàn.',
    senses: [['interview', 'a formal meeting to question someone']],
  },
  {
    file: 'kick',
    alt: 'Một người dùng chân đá bóng.',
    senses: [['kick', 'hit with your foot']],
  },
  {
    file: 'pack',
    alt: 'Đôi tay đặt áo len đã gấp vào vali.',
    senses: [['pack', 'put things into a bag to travel']],
  },
  {
    file: 'crowd',
    alt: 'Nhiều người tụ tập trên quảng trường.',
    senses: [['crowd', 'a large group of people']],
  },
  {
    file: 'flight',
    alt: 'Máy bay chở khách đang cất cánh.',
    senses: [['flight', 'a trip on a plane']],
  },
  {
    file: 'tie',
    alt: 'Đôi tay thắt nút một sợi dây.',
    senses: [['tie', 'fasten with string or rope']],
  },
  {
    file: 'patient',
    alt: 'Bệnh nhân ngồi trên bàn khám và được bác sĩ kiểm tra.',
    senses: [['patient', 'a person getting medical care']],
  },
  {
    file: 'lift',
    alt: 'Một người nâng thùng đồ lên khỏi bàn.',
    senses: [['lift', 'raise something up']],
  },
  {
    file: 'grab',
    alt: 'Đôi tay chộp lấy quả táo đang rơi.',
    senses: [['grab', 'get quickly']],
  },
  {
    file: 'complimentary',
    alt: 'Nhân viên mời món tráng miệng và xua tay khi khách lấy tiền.',
    senses: [['complimentary', 'free']],
  },
  {
    file: 'impatient',
    alt: 'Người đang xếp hàng bồn chồn xem đồng hồ.',
    senses: [['impatient', 'uncomfortable waiting, wanting to go']],
  },
  {
    file: 'fast-food',
    alt: 'Nhân viên quầy đưa phần hamburger và khoai tây chiên cho khách.',
    senses: [['fast food', 'food prepared and served quickly']],
  },
  {
    file: 'waitress',
    alt: 'Nữ phục vụ mang khay đồ uống đến bàn khách.',
    senses: [['waitress', 'female server at a restaurant or bar']],
  },
  {
    file: 'fancy',
    alt: 'Bàn ăn sang trọng dưới đèn chùm pha lê.',
    senses: [['fancy', 'nice, expensive, up-scale']],
  },
  {
    file: 'casual',
    alt: 'Một người mặc áo thun, quần jeans và giày thể thao.',
    senses: [['casual', 'relaxed, not dressy']],
  },
  {
    file: 'calling-in-sick',
    alt: 'Người bị ốm nằm trên giường và gọi điện báo nghỉ làm.',
    senses: [['calling in sick', 'report that you will not go to work because you are sick']],
  },
  {
    file: 'symptom',
    alt: 'Một người đang ho vào khuỷu tay.',
    senses: [['symptom', 'a sign, indication']],
  },
  {
    file: 'check-in',
    alt: 'Khách đưa giấy tờ và nhận thẻ phòng tại quầy lễ tân.',
    senses: [['check in', 'register at a hotel or airport']],
  },
  {
    file: 'reservation',
    alt: 'Nhân viên nhà hàng kiểm tra danh sách bàn đã đặt.',
    senses: [
      ['reservation', 'booking'],
      ['booking', 'reservation'],
    ],
  },
  {
    file: 'overbooked',
    alt: 'Khách xếp hàng tại quầy lễ tân khi phòng đã kín.',
    senses: [['overbooked', 'full']],
  },
  {
    file: 'receipt',
    alt: 'Thu ngân đưa biên lai thanh toán cho khách.',
    senses: [['receipt', 'paper showing payment details']],
  },
  {
    file: 'recruit',
    alt: 'Người tuyển dụng bắt tay ứng viên được chọn.',
    senses: [['recruit', 'hire']],
  },
  {
    file: 'charge-fee',
    alt: 'Nhân viên đưa hóa đơn dịch vụ và nhận tiền từ khách.',
    senses: [
      ['charge', 'money asked for a service'],
      ['charge', 'the amount of money you need to pay'],
      ['charge', 'amount of money to be paid'],
    ],
  },
  {
    file: 'charge-crime',
    alt: 'Cảnh sát đưa giấy buộc tội có biểu tượng cán cân công lý.',
    senses: [['charge', 'formally accuse someone of a crime']],
  },
  {
    file: 'would-recommend',
    alt: 'Nhân viên phục vụ gợi ý món mì Ý cho khách.',
    senses: [['would recommend', 'suggest']],
  },
  {
    file: 'still-working-on',
    alt: 'Một người vẫn đang hoàn thành bức tranh ghép.',
    senses: [['still working on', 'not yet completed, need more time']],
  },
  {
    file: 'was-hoping',
    alt: 'Một nhân viên hy vọng được nghỉ và chỉ vào lịch trước mặt quản lý.',
    senses: [['was hoping', 'to kindly expect']],
  },
  {
    file: 'coming-down',
    alt: 'Người làm việc bắt đầu thấy đau họng và lấy khăn giấy.',
    senses: [['coming down', 'getting, acquiring']],
  },
  {
    file: 'quite-ill',
    alt: 'Người bị sốt nằm nghỉ trên giường.',
    senses: [
      ['quite ill', 'very sick'],
      ['sick day', "day off because you're sick"],
    ],
  },
  {
    file: 'how-may-i-help',
    alt: 'Nhân viên hỗ trợ khách qua điện thoại với cử chỉ chào hỏi.',
    senses: [['how may I help you?', 'Polite offer to help']],
  },
  {
    file: 'impolite',
    alt: 'Một người nói điện thoại ồn ào làm phiền mọi người trong bữa tối.',
    senses: [['impolite', 'rude']],
  },
  {
    file: 'permission',
    alt: 'Quản lý giơ ngón tay cái đồng ý với yêu cầu nghỉ của nhân viên.',
    senses: [['permission', 'allow']],
  },
  {
    file: 'make-it-into-work',
    alt: 'Người mệt mỏi xỏ giày và chuẩn bị đi làm.',
    senses: [['make it into work', 'go to work']],
  },
  {
    file: 'under-the-name',
    alt: 'Khách đưa giấy tờ để lễ tân đối chiếu tên người đặt phòng.',
    senses: [['under the name', 'name used for the reservation']],
  },
  {
    file: 'confirmation',
    alt: 'Dấu kiểm xác nhận hiện trên điện thoại tại quầy lễ tân.',
    senses: [['confirmation', 'an approval, verification']],
  },
  {
    file: 'mix-up',
    alt: 'Hai khách ngạc nhiên vì nhận nhầm vali của nhau.',
    senses: [['mix-up', 'confusion']],
  },
  {
    file: 'complimentary-upgrade',
    alt: 'Lễ tân trao thẻ phòng tốt hơn và từ chối nhận tiền của khách.',
    senses: [['complimentary upgrade', 'free improvement of quality']],
  },
  {
    file: 'check-out',
    alt: 'Khách thanh toán và kéo vali rời quầy lễ tân.',
    senses: [['check out', 'pay and leave a hotel']],
  },
  {
    file: 'concierge',
    alt: 'Nhân viên hỗ trợ khách chỉ về chiếc taxi đang đợi ngoài sảnh.',
    senses: [['concierge', 'hotel employee that helps guests']],
  },
  {
    file: 'deluxe-room',
    alt: 'Phòng khách sạn rộng có giường lớn và cửa sổ nhìn ra biển.',
    senses: [['deluxe room', 'hotel room, better than standard']],
  },
  {
    file: 'financial-resources',
    alt: 'Quản lý lo lắng nhìn hộp tiền công ty gần cạn.',
    senses: [['resources', 'money']],
  },
  {
    file: 'understaffed',
    alt: 'Chỉ một nhân viên thu ngân phục vụ hàng dài còn các quầy khác trống.',
    senses: [
      ['understaffed', 'not enough people to do the job'],
      ['short staffed', 'not enough people to do the job'],
    ],
  },
  {
    file: 'the-timing-is-not-right',
    alt: 'Quản lý từ chối ngày đề xuất khi công việc đang dồn dập.',
    senses: [['the timing is just not right', 'it is not a good time now']],
  },
  {
    file: 'weight-off-my-shoulders',
    alt: 'Đồng nghiệp đỡ chồng thùng nặng giúp một người nhẹ nhõm.',
    senses: [['weight off my shoulders', 'remove pressure or stress']],
  },
  {
    file: 'sounds-reasonable',
    alt: 'Hai đồng nghiệp gật đầu đồng ý với kế hoạch.',
    senses: [['that sounds reasonable', 'is OK']],
  },
  {
    file: 'overworked',
    alt: 'Nhân viên kiệt sức làm việc đêm giữa chồng hồ sơ.',
    senses: [['overworked', 'working too much']],
  },
  {
    file: 'cut-costs',
    alt: 'Quản lý cắt đôi hóa đơn dài để tượng trưng cho việc giảm chi phí.',
    senses: [['cut costs', 'reduce spending']],
  },
  {
    file: 'overstaffed',
    alt: 'Nhiều nhân viên đứng chờ trong khi cửa hàng chỉ có một khách.',
    senses: [['overstaffed', 'having too many employees']],
  },
  {
    file: 'unbelievable',
    alt: 'Người phụ nữ kinh ngạc nhìn hàng người dài bất ngờ.',
    senses: [['unbelievable', 'incredible, amazing']],
  },
  {
    file: 'calm-down',
    alt: 'Một người hạ vai và thở chậm khi bạn giúp họ bình tĩnh.',
    senses: [['relax', 'calm down']],
  },
  {
    file: 'a-mile-long',
    alt: 'Hàng người kéo dài qua nhiều dãy phố.',
    senses: [['be a mile long', 'is very long']],
  },
  {
    file: 'cut-in-line',
    alt: 'Một người lách lên trước trong hàng và khiến người khác phản ứng.',
    senses: [
      ['cut in line', 'move in front of someone waiting in line'],
      ['jump the queue', 'cut in line ( Br E)'],
    ],
  },
  {
    file: 'theres-no-way',
    alt: 'Một người xua tay từ chối chờ hàng dài.',
    senses: [["there's no way", "it's impossible"]],
  },
  {
    file: 'a-few-hours-from-now',
    alt: 'Hai mặt đồng hồ chỉ cách nhau vài giờ khi khách chờ xe.',
    senses: [['a few hours from now', 'soon, in a couple of hours']],
  },
  {
    file: 'form-a-queue',
    alt: 'Mọi người xếp thành hàng trước lối vào.',
    senses: [
      ['form a queue', 'to get in line'],
      ['line up', 'form a line'],
    ],
  },
  {
    file: 'stand-in-line',
    alt: 'Khách đứng xếp hàng chờ mua vé.',
    senses: [['stand in line', 'wait in line']],
  },
  {
    file: 'traffic',
    alt: 'Những xe ô tô đứng sát nhau ở đèn giao thông.',
    senses: [['traffic jam', 'many cars not moving on the road']],
  },
  {
    file: 'all-ready-to-go',
    alt: 'Cả nhà đã chất hành lý lên xe và sẵn sàng khởi hành.',
    senses: [
      ['all ready to go', 'prepared, ready to leave'],
      ['all set', 'ready'],
      ['all set', 'ready, prepared'],
    ],
  },
  {
    file: 'packed-car',
    alt: 'Khoang sau ô tô đã đầy hành lý.',
    senses: [['packed', 'full, everything is inside']],
  },
  {
    file: 'munchies',
    alt: 'Một bàn tay lấy bánh que và hạt trong các bát đồ ăn vặt.',
    senses: [['munchies', 'snacks, food']],
  },
  {
    file: 'fill-up-the-tank',
    alt: 'Tài xế dùng vòi bơm để đổ xăng vào xe.',
    senses: [['fill up the tank', 'put gas in the car']],
  },
  {
    file: 'all-bases-covered',
    alt: 'Khách kiểm tra bản đồ, chìa khóa, hành lý và vé đã chuẩn bị.',
    senses: [['got all the bases covered', 'have everything ready']],
  },
  {
    file: 'get-going',
    alt: 'Chiếc xe bắt đầu rời sân nhà khi tài xế vẫy chào.',
    senses: [['get going', 'start, leave, depart']],
  },
  {
    file: 'road-trip',
    alt: 'Xe chở hành lý chạy trên con đường dài xuyên núi.',
    senses: [['road trip', 'long car trip']],
  },
  {
    file: 'pit-stop',
    alt: 'Gia đình ghé nhanh một trạm xăng có quầy ăn nhẹ.',
    senses: [['pit stop', 'quick stop for food or gas']],
  },
  {
    file: 'car-trunk',
    alt: 'Cốp xe mở ra, bên trong có một chiếc vali.',
    senses: [['trunk', 'the luggage area of a car']],
  },
  {
    file: 'car-passenger',
    alt: 'Một hành khách ngồi ở ghế sau trong khi người khác lái.',
    senses: [['passenger', 'person in a car, not the driver']],
  },
  {
    file: 'freeway',
    alt: 'Đường cao tốc nhiều làn có cầu vượt.',
    senses: [['freeway', 'highway']],
  },
  {
    file: 'rental-car',
    alt: 'Nhân viên quầy cho thuê xe trao chìa khóa cho khách.',
    senses: [['rental car', 'a car you rent, a car you pay to borrow']],
  },
  {
    file: 'highway-toll',
    alt: 'Tài xế trả phí tại trạm thu phí đường cao tốc.',
    senses: [['highway toll', 'fee paid for using the highway']],
  },
  {
    file: 'computer-freeze',
    alt: 'Người dùng thử chuột và bàn phím khi máy tính bị treo.',
    senses: [['freeze', 'to stop working properly']],
  },
  {
    file: 'take-a-look',
    alt: 'Đồng nghiệp cúi xuống xem màn hình máy tính.',
    senses: [['take a look', 'see, revise']],
  },
  {
    file: 'computer-acting-up',
    alt: 'Máy tính liên tục báo lỗi khiến người dùng khó chịu.',
    senses: [['act up', 'not working properly']],
  },
  {
    file: 'be-right-up',
    alt: 'Một người vẫy tay với bạn ở tầng trên và bắt đầu bước lên cầu thang.',
    senses: [['be right up', 'go upstairs soon']],
  },
  {
    file: 'pick-up-virus',
    alt: 'Một biểu tượng mã độc từ lượt tải xuống đi vào máy tính.',
    senses: [['pick up', 'get, acquire']],
  },
  {
    file: 'browse-web',
    alt: 'Người dùng xem nhiều trang web trên màn hình.',
    senses: [
      ['browse', 'look, search'],
      ['web browser', 'computer program that allows you to go on the internet'],
    ],
  },
  {
    file: 'up-to-date',
    alt: 'Màn hình báo đã cập nhật xong bằng mũi tên và dấu kiểm.',
    senses: [['up to date', 'having all the most recent information']],
  },
  {
    file: 'computer-monitor',
    alt: 'Màn hình máy tính để bàn đặt cạnh chuột và bàn phím.',
    senses: [['monitor', 'computer screen']],
  },
  {
    file: 'computer-tech',
    alt: 'Kỹ thuật viên dùng dụng cụ kiểm tra một máy tính đang mở.',
    senses: [['computer tech', 'person in a company who fixes computers']],
  },
  {
    file: 'corrupt-file',
    alt: 'Màn hình hiển thị biểu tượng tệp nứt và dấu cảnh báo.',
    senses: [['corrupt file', "damaged or broken computer file that can't be opened"]],
  },
  {
    file: 'surf-the-net',
    alt: 'Người dùng chuyển qua nhiều trang web trên laptop.',
    senses: [['surf the net', 'look for information on the internet']],
  },
  {
    file: 'slip-my-mind',
    alt: 'Một người ngượng ngùng hỏi lại khi quên tên người vừa gặp.',
    senses: [['slip my mind', 'been forgotten']],
  },
  {
    file: 'acquaintance',
    alt: 'Hai người quen xã giao bắt tay.',
    senses: [['acquaintance', 'someone you know, but who is not a close friend']],
  },
  {
    file: 'recognize-a-person',
    alt: 'Một người mỉm cười khi nhận ra gương mặt quen trong đám đông.',
    senses: [['to recognize', 'to know and remember someone or something you have seen before']],
  },
  {
    file: 'embarrassed',
    alt: 'Một người đỏ mặt và cúi nhìn vì ngượng.',
    senses: [['embarrassed', 'the feeling of being uncomfortable']],
  },
  {
    file: 'forget-a-name',
    alt: 'Một người cố nhớ nhưng hình ảnh tấm thẻ tên đã mờ đi.',
    senses: [
      ['forget', 'not remember something'],
      ['forgetful', 'forgetting things easily'],
      ['terrible with', 'bad at'],
    ],
  },
  {
    file: 'hows-it-going',
    alt: 'Hai người quen vui vẻ vẫy tay chào nhau.',
    senses: [["how's it going", 'how are you']],
  },
  {
    file: 'around-here',
    alt: 'Người dân chỉ về các ngôi nhà ngay quanh vị trí đang đứng.',
    senses: [['around here', 'close to here']],
  },
  {
    file: 'around-the-corner',
    alt: 'Quán cà phê nằm ngay sau góc phố.',
    senses: [['around the corner', 'on the next street']],
  },
  {
    file: 'in-a-rush',
    alt: 'Một người vội đi và nhìn đồng hồ.',
    senses: [['in bit of a hurry', 'moving quickly, having no time']],
  },
  {
    file: 'contact-details',
    alt: 'Thẻ liên hệ có biểu tượng điện thoại và email.',
    senses: [
      [
        'contact details',
        'information required to contact someone, i.e. telephone number, email address',
      ],
    ],
  },
  {
    file: 'around-there',
    alt: 'Một người chỉ khu vực quanh điểm ở xa trên bản đồ.',
    senses: [['around there', 'close to there']],
  },
  {
    file: 'rushing-to-go',
    alt: 'Một người lo lắng vội rời đi khi thời gian đã muộn.',
    senses: [['in a rush', 'move quickly, not have much time']],
  },
  {
    file: 'inconsiderate',
    alt: 'Hành khách để túi chiếm ghế dù người khác đang đứng.',
    senses: [['inconsiderate', 'not thinking of the feelings of other people; not thoughtful']],
  },
  {
    file: 'not-a-big-deal',
    alt: 'Người bạn trấn an khi cốc nước đổ một ít.',
    senses: [['not such a big deal', 'not a big problem']],
  },
  {
    file: 'cant-hear',
    alt: 'Người nghe chụm tay sau tai giữa tiếng ồn lớn.',
    senses: [["can't hear a thing", 'unable to hear']],
  },
  {
    file: 'keep-it-down',
    alt: 'Một người ra hiệu cho nhóm nói nhỏ lại.',
    senses: [['keep it down', 'be quiet']],
  },
  {
    file: 'switch-off',
    alt: 'Một bàn tay tắt công tắc đèn bàn.',
    senses: [['switch off', 'turn off']],
  },
  {
    file: 'do-you-mind',
    alt: 'Một người lịch sự nhờ bạn đóng cửa sổ.',
    senses: [['do you mind', 'could you please']],
  },
  {
    file: 'noisy',
    alt: 'Người trong nhà bị hàng xóm mở nhạc lớn làm phiền.',
    senses: [['noisy', 'very loud']],
  },
  {
    file: 'rude',
    alt: 'Người nói điện thoại to trong rạp làm phiền khán giả.',
    senses: [['rude', 'impolite']],
  },
  {
    file: 'disturb',
    alt: 'Một người gõ cửa làm đồng nghiệp đang đọc mất tập trung.',
    senses: [['to disturb', 'to interrupt, bother, or upset']],
  },
  {
    file: 'interrupt',
    alt: 'Người khác chen lời khi bạn đang nói.',
    senses: [['to interrupt', 'to speak or make noise when someone else is speaking']],
  },
  {
    file: 'whisper',
    alt: 'Một người ghé tai bạn nói thật khẽ.',
    senses: [['to whisper', 'to speak very softly']],
  },
  {
    file: 'concrete-solutions',
    alt: 'Nhân viên sửa nguyên nhân nước rò bằng cờ lê.',
    senses: [['concrete solutions', 'a real or specific solution to a problem']],
  },
  {
    file: 'drive-sales',
    alt: 'Nhân viên cửa hàng bán nhiều sản phẩm hơn.',
    senses: [['drive sales', 'increase sales']],
  },
  {
    file: 'in-the-market',
    alt: 'Nhiều cửa hàng cùng bán một loại sản phẩm.',
    senses: [['in the market', 'in the industry']],
  },
  {
    file: 'match-competitors',
    alt: 'Hai cửa hàng cạnh tranh với ưu đãi tương đương.',
    senses: [
      [
        'to match the competitors',
        'be the as good as or better than others companies in the same industry',
      ],
    ],
  },
  {
    file: 'will-never-fly',
    alt: 'Quản lý bác bỏ đề xuất trong cuộc họp.',
    senses: [['will never fly', 'will not work, will not be approved']],
  },
  {
    file: 'sales-promotion',
    alt: 'Cửa hàng giới thiệu sản phẩm ở quầy quảng bá.',
    senses: [['promotion', 'something done to make people aware of a product']],
  },
  {
    file: 'be-here-any-minute',
    alt: 'Người chờ nhìn cửa khi khách gần đến.',
    senses: [['be here any minute', 'will arrive very soon']],
  },
  {
    file: 'consider-option',
    alt: 'Một người cân nhắc hai lựa chọn trước khi quyết định.',
    senses: [['to consider', 'thinking about']],
  },
  {
    file: 'brilliant-idea',
    alt: 'Nhóm đồng nghiệp vui mừng vì một ý tưởng xuất sắc.',
    senses: [['brilliant', 'excellent']],
  },
  {
    file: 'competitive-offer',
    alt: 'Hai cửa hàng cạnh tranh bằng ưu đãi tương đương.',
    senses: [['competitive', 'as good as or better than others of the same type']],
  },
  {
    file: 'win-sales',
    alt: 'Nhân viên chốt đơn bằng cái bắt tay với khách.',
    senses: [['win sales', 'make sales sucessfully']],
  },
  {
    file: 'sales-strategy',
    alt: 'Nhóm bán hàng lên kế hoạch tiếp cận khách.',
    senses: [['sales strategy', "plans for a company's sales activities"]],
  },
  {
    file: 'sales-cycle',
    alt: 'Khách lần lượt tìm hiểu, so sánh rồi thanh toán.',
    senses: [['sales cycle', 'the process a customer goes though when deciding to buy a product']],
  },
  {
    file: 'outsell',
    alt: 'Một quầy bán được nhiều hàng hơn quầy bên cạnh.',
    senses: [['to outsell', 'to sell more than others']],
  },
  {
    file: 'customer-loyalty',
    alt: 'Khách quen quay lại mua cùng một nhãn hàng.',
    senses: [['customer loyalty', 'when a customer buys the same brand over and over']],
  },
  {
    file: 'introduce-news',
    alt: 'Người nói nghiêng người báo tin mới cho bạn.',
    senses: [["I don't know if you heard", 'phrase used to introduce a piece of information']],
  },
  {
    file: 'fill-me-in',
    alt: 'Một người nhờ bạn kể lại thông tin mình bỏ lỡ.',
    senses: [['fill me in', 'tell me about it']],
  },
  {
    file: 'bad-feeling',
    alt: 'Người đi đường linh cảm bất an trước ngôi nhà tối.',
    senses: [['a bad feeling', 'a sense or feeling that something bad is going to happen']],
  },
  {
    file: 'weird-behavior',
    alt: 'Một người mặc đồ kỳ quặc đi ngược dòng người.',
    senses: [['weird', 'strange, unusual']],
  },
  {
    file: 'kick-out',
    alt: 'Chủ nhà chỉ cửa, yêu cầu vị khách rời đi.',
    senses: [['kick out', "make or force someone leave when they don't want to"]],
  },
  {
    file: 'creep-me-out',
    alt: 'Một người rùng mình trước con búp bê cũ.',
    senses: [['creep me out', 'make me feel uncomfortable and a bit scared']],
  },
  {
    file: 'youll-never-guess',
    alt: 'Một người hào hứng chuẩn bị tiết lộ chuyện bất ngờ.',
    senses: [["you'll never guess", 'phrase used to introduce a piece of news']],
  },
  {
    file: 'scare-the-heck-out',
    alt: 'Một người giật mình khi bạn bất ngờ xuất hiện.',
    senses: [['scare the heck out of me', 'cause someone to feel a lot of fear']],
  },
  {
    file: 'bizarre',
    alt: 'Người xem ngạc nhiên trước một cảnh tượng quái dị.',
    senses: [['bizarre', 'strange or unusual']],
  },
  {
    file: 'creepy-hallway',
    alt: 'Hành lang tối vắng vẻ làm người đi qua bất an.',
    senses: [['creepy', 'strange or scary, causing people to feel nervous and afraid']],
  },
  {
    file: 'vampire',
    alt: 'Ma cà rồng hư cấu mặc áo choàng, có răng nanh.',
    senses: [['vampire', 'a dead person who drinks the blood of living people']],
  },
  {
    file: 'have-you-heard',
    alt: 'Một người ghé lại báo tin đồn cho bạn.',
    senses: [['have you heard', 'phrase used to introduce a piece of gossip']],
  },
  {
    file: 'guess-what',
    alt: 'Một người háo hức sắp kể chuyện thú vị.',
    senses: [
      ['guess what', 'phrase used to introduce an interesting or surprising piece of information'],
    ],
  },
  {
    file: 'such-a-mess',
    alt: 'Quần áo và đồ vật nằm bừa bộn khắp phòng.',
    senses: [['such a mess', 'very dirty, disordered']],
  },
  {
    file: 'tidy-up',
    alt: 'Một người xếp đồ về đúng chỗ trong phòng.',
    senses: [['tidy up', 'put things in place, organize']],
  },
  {
    file: 'spotless',
    alt: 'Phòng sạch bóng, không thấy bụi bẩn.',
    senses: [['spotless', 'perfectly clean']],
  },
  {
    file: 'in-the-middle-of-something',
    alt: 'Một người đang dở tay nhào bột khi điện thoại reo.',
    senses: [['in the middle of something', 'busy doing something at the moment']],
  },
  {
    file: 'chores',
    alt: 'Một gia đình chia nhau quét nhà và rửa bát.',
    senses: [['chores', 'common house tasks']],
  },
  {
    file: 'groceries',
    alt: 'Túi đồ đi chợ có rau, bánh mì và sữa.',
    senses: [['groceries', 'food that you buy at a store']],
  },
  {
    file: 'spring-cleaning',
    alt: 'Cả nhà tổng vệ sinh khi ngoài cửa sổ cây đang nở hoa.',
    senses: [
      [
        'spring cleaning',
        'careful, thorough house cleaning usually done in the spring/ spring cleaning',
      ],
    ],
  },
  {
    file: 'immaculate',
    alt: 'Một căn bếp sạch bóng với mọi đồ đạc ngay ngắn.',
    senses: [['immaculate', 'perfectly clean, having no dirt at all']],
  },
  {
    file: 'do-the-laundry',
    alt: 'Một người cho quần áo bẩn vào máy giặt.',
    senses: [['do the laundry', 'wash the dirty clothes']],
  },
  {
    file: 'dish-detergent',
    alt: 'Một người đổ nước rửa chén lên miếng bọt biển.',
    senses: [['dish detergent', 'soap used to wash the plates, knives, forks, bowls, etc.']],
  },
  {
    file: 'trash',
    alt: 'Rác sinh hoạt nằm trong giỏ rác.',
    senses: [['trash', 'garbage (AmE)']],
  },
  {
    file: 'rubbish',
    alt: 'Một túi rác và giấy vụn trong thùng rác.',
    senses: [['rubbish', 'garbage (BrE)']],
  },
  {
    file: 'go-over',
    alt: 'Một người đọc lại báo cáo và đánh dấu chỗ cần kiểm tra.',
    senses: [['go over', 'revise, check']],
  },
  {
    file: 'through-the-roof',
    alt: 'Mũi tên tăng vọt xuyên qua mái nhà.',
    senses: [['through the roof', 'suddenly very high']],
  },
  {
    file: 'off-the-charts',
    alt: 'Cột cuối cùng vượt xa mép trên của biểu đồ.',
    senses: [['off the charts', 'very high']],
  },
  {
    file: 'expenditures',
    alt: 'Tiền chảy ra từ ví để trả các hóa đơn.',
    senses: [['expenditures', 'amount of money spent on something']],
  },
  {
    file: 'out-of-control',
    alt: 'Giấy tờ và đồ đạc đổ ào khỏi xe đẩy đang lao dốc.',
    senses: [['out of control', 'not in control']],
  },
  {
    file: 'look-into',
    alt: 'Một người xem xét tài liệu bằng kính lúp.',
    senses: [['look into', 'investigate, try to get information about something']],
  },
  {
    file: 'go-on-and-on',
    alt: 'Một người nói không ngừng trong khi người nghe nhìn đồng hồ.',
    senses: [['go on and on', 'continues']],
  },
  {
    file: 'take-care-of-problem',
    alt: 'Một người xử lý bóng đèn hỏng bằng cách thay bóng mới.',
    senses: [['take care of', 'do something about']],
  },
  {
    file: 'revenue',
    alt: 'Tiền hàng từ nhiều khách đi vào quầy thu ngân.',
    senses: [['revenue', 'amount of money paid to a business']],
  },
  {
    file: 'cash-flow',
    alt: 'Mũi tên hai chiều cho thấy tiền vào và ra khỏi doanh nghiệp.',
    senses: [['cash flow', 'the movement of money into and out of a business']],
  },
  {
    file: 'bottom-line',
    alt: 'Một người tính khoản còn lại sau khi trừ chi phí.',
    senses: [
      ['the bottom line', 'the net profit; the amount of money a business makes after expenses'],
    ],
  },
  {
    file: 'finances',
    alt: 'Một người sắp xếp tiền tiết kiệm, hóa đơn và ngân sách.',
    senses: [['finances', 'the amount of money you have and how well it is organized']],
  },
  {
    file: 'income',
    alt: 'Một nhân viên nhận tiền sau khi làm việc.',
    senses: [['income', 'the amount of money a person or a company makes']],
  },
  {
    file: 'assets',
    alt: 'Nhà xưởng, máy móc và xe thuộc sở hữu doanh nghiệp.',
    senses: [['assets', 'things of value that are owned by a company']],
  },
  {
    file: 'trouble-someone',
    alt: 'Một người muốn hỏi dù đồng nghiệp đang bận.',
    senses: [['trouble', 'disturb or bother']],
  },
  {
    file: 'recession',
    alt: 'Cửa hàng đóng cửa trong lúc biểu đồ kinh tế đi xuống.',
    senses: [['recession', 'a period of time when the economy of a country is bad']],
  },
  {
    file: 'hit-me-hard',
    alt: 'Một người buồn bã trước thông báo tài chính xấu.',
    senses: [['hit me pretty hard', 'had a strong, negative affect on me']],
  },
  {
    file: 'debt',
    alt: 'Chồng hóa đơn chưa trả bên cạnh một chiếc ví mỏng.',
    senses: [['debt', 'the amount of money you owe to a person, bank, company, etc.']],
  },
  {
    file: 'on-top-of-all-that',
    alt: 'Một hóa đơn mới được đặt lên chồng hóa đơn có sẵn.',
    senses: [['on top of all that', 'besides that, in addition to']],
  },
  {
    file: 'broke',
    alt: 'Một người lật ví và thấy bên trong trống rỗng.',
    senses: [['broke', 'not have any money']],
  },
  {
    file: 'borrow',
    alt: 'Một người nhận tiền tạm thời từ bạn và hẹn trả lại.',
    senses: [
      ['borrow', 'take and use some money, and return the equal amount of money at a later time'],
    ],
  },
  {
    file: 'pay-back',
    alt: 'Một người hoàn trả tiền đã vay cho bạn.',
    senses: [['pay back', 'return the money you borrowed']],
  },
  {
    file: 'a-loan',
    alt: 'Nhân viên ngân hàng trao tiền vay cho khách.',
    senses: [['a loan', 'amount of money borrowed']],
  },
  {
    file: 'take-out-a-loan',
    alt: 'Khách ký giấy vay tiền tại ngân hàng.',
    senses: [['take out a loan', 'borrow money']],
  },
  {
    file: 'unemployed',
    alt: 'Một người đang tìm việc và xem các tin tuyển dụng.',
    senses: [['unemployed', 'having no job']],
  },
  {
    file: 'economic-downturn',
    alt: 'Việc buôn bán suy giảm và biểu đồ đi xuống.',
    senses: [['downturn', 'a time when the economy is worse than usual']],
  },
  {
    file: 'feel-terrible',
    alt: 'Một người có vẻ hối hận khi xin lỗi bạn.',
    senses: [['feel terrible', 'sorry']],
  },
  {
    file: 'mean-to',
    alt: 'Một người định gọi điện và cầm sẵn điện thoại.',
    senses: [['mean', 'intend, plan']],
  },
  {
    file: 'explode',
    alt: 'Quả bóng đột ngột nổ tung.',
    senses: [['explode', 'suddenly break apart']],
  },
  {
    file: 'sense-212-accident',
    alt: 'sự cố ngoài ý muốn',
    senses: [['accident', 'an event that is not planed or intended']],
  },
  {
    file: 'sense-213-familiar',
    alt: 'quen quen',
    senses: [['familiar', 'probably known, but not clearly remembered']],
  },
  {
    file: 'sense-214-place',
    alt: 'nhà, chỗ ở',
    senses: [['place', 'house']],
  },
  {
    file: 'sense-215-coincidence',
    alt: 'sự trùng hợp',
    senses: [
      [
        'coincidence',
        'situation when two or more things happen at the same time in an unplanned way',
      ],
    ],
  },
  {
    file: 'sense-216-knock-over',
    alt: 'làm đổ',
    senses: [['knock over', 'make something fall over']],
  },
  {
    file: 'sense-217-regret',
    alt: 'hối tiếc',
    senses: [['regret', 'feel sad or sorry about something']],
  },
  {
    file: 'sense-218-apologetic',
    alt: 'tỏ vẻ hối lỗi',
    senses: [['apologetic', 'feeling or showing regret, showing an apology']],
  },
  {
    file: 'sense-219-feel-guilty',
    alt: 'thấy có lỗi',
    senses: [['feel guilty', 'feel responsible for doing something bad']],
  },
  {
    file: 'sense-220-unfamiliar',
    alt: 'xa lạ',
    senses: [['unfamiliar', 'not familiar']],
  },
  {
    file: 'sense-221-love-at-first-sight',
    alt: 'yêu từ cái nhìn đầu tiên',
    senses: [['love at first sight', 'falling in love the first time you see someone']],
  },
  {
    file: 'sense-222-hurry-up',
    alt: 'nhanh lên',
    senses: [['hurry up', 'move faster']],
  },
  {
    file: 'sense-223-make-a-left',
    alt: 'rẽ trái',
    senses: [['make a left', 'turn left']],
  },
  {
    file: 'sense-224-step-on-it',
    alt: 'đạp ga lên',
    senses: [['step on it', 'drive a lot faster']],
  },
  {
    file: 'sense-225-nuts',
    alt: 'khùng',
    senses: [['nuts', 'crazy']],
  },
  {
    file: 'sense-226-speed-up',
    alt: 'tăng tốc',
    senses: [['speed up', 'go faster']],
  },
  {
    file: 'sense-227-have-a-fit',
    alt: 'nổi đóa',
    senses: [['have a fit', 'get very angry']],
  },
  {
    file: 'sense-228-cut-through',
    alt: 'cắt ngang qua',
    senses: [['cut through', 'quickly go past or though something that blocks you']],
  },
  {
    file: 'sense-229-packed',
    alt: 'chật cứng xe',
    senses: [['packed', 'full, having lots of cars']],
  },
  {
    file: 'sense-230-road-rage',
    alt: 'cơn giận khi lái xe',
    senses: [['road rage', 'be very angry at other drivers while driving']],
  },
  {
    file: 'sense-231-back-street',
    alt: 'đường hẻm',
    senses: [['back street', 'small street that is away from the main streets']],
  },
  {
    file: 'sense-232-u-turn',
    alt: 'quay đầu xe',
    senses: [['u-turn', 'a 180 degree turn in the car']],
  },
  {
    file: 'sense-233-to-back-up',
    alt: 'lùi xe',
    senses: [['to back up', 'to move backwards, the opposite of go forwards']],
  },
  {
    file: 'sense-234-to-pass',
    alt: 'vượt xe',
    senses: [['to pass', 'to drive past another car on the road to pass a car on the road']],
  },
  {
    file: 'sense-235-to-park',
    alt: 'đỗ xe',
    senses: [['to park', 'to stop the car and turn off the engine']],
  },
  {
    file: 'sense-236-married',
    alt: 'đã kết hôn',
    senses: [['married', 'joined in marriage']],
  },
  {
    file: 'sense-237-it-s-about-time',
    alt: 'cũng đến lúc rồi',
    senses: [["it's about time", 'finally']],
  },
  {
    file: 'sense-238-bridesmaid',
    alt: 'phù dâu',
    senses: [['bridesmaid', 'female friends or relatives who helps the bride at a wedding']],
  },
  {
    file: 'sense-239-aisle',
    alt: 'lối đi giữa hai hàng ghế',
    senses: [['aisle', 'a passage between sections of seats']],
  },
  {
    file: 'sense-240-flower-girl',
    alt: 'bé gái rải hoa',
    senses: [['flower girl', 'a girl at a wedding that throws flower petals down the aisle']],
  },
  {
    file: 'sense-241-ring-bearer',
    alt: 'bé trai bưng nhẫn',
    senses: [['ring bearer', 'a boy at a wedding that holds the wedding rings']],
  },
  {
    file: 'sense-242-reception',
    alt: 'tiệc chiêu đãi',
    senses: [['reception', 'party held to celebrate something or to welcome people']],
  },
  {
    file: 'sense-243-groom',
    alt: 'chú rể',
    senses: [['groom', 'a man who is about to be married']],
  },
  {
    file: 'sense-244-bride',
    alt: 'cô dâu',
    senses: [['bride', 'female who is about to get married']],
  },
  {
    file: 'sense-245-gorgeous',
    alt: 'lộng lẫy',
    senses: [['gorgeous', 'very beautiful or attractive']],
  },
  {
    file: 'sense-246-groomsman',
    alt: 'phù rể',
    senses: [['groomsman', 'male friend or relative who helps the groom on the wedding day']],
  },
  {
    file: 'sense-247-maid-of-honor',
    alt: 'phù dâu chính',
    senses: [['maid of honor', 'female fiend or relative who acts as a witness at the wedding']],
  },
  {
    file: 'sense-248-best-man',
    alt: 'phù rể chính',
    senses: [['best man', 'male friend or relative who acts as a witness at the wedding']],
  },
  {
    file: 'sense-249-ushers',
    alt: 'người hướng dẫn chỗ ngồi',
    senses: [['ushers', 'men who help guest find their seats']],
  },
  {
    file: 'sense-250-vows',
    alt: 'lời thề hôn ước',
    senses: [
      ['vows', 'promises that the bride and groom make to each other during the wedding ceremony'],
    ],
  },
  {
    file: 'sense-251-protest',
    alt: 'cuộc biểu tình',
    senses: [['protest', 'an event where people gather together to show disapproval of something']],
  },
  {
    file: 'sense-252-break-out',
    alt: 'bùng phát',
    senses: [['break out', 'start suddenly']],
  },
  {
    file: 'sense-253-bailout',
    alt: 'gói giải cứu',
    senses: [['bailout', 'the act of saving a company form money problems']],
  },
  {
    file: 'sense-254-injustice',
    alt: 'sự bất công',
    senses: [['injustice', 'an unfair situation']],
  },
  {
    file: 'sense-255-outrage',
    alt: 'điều gây phẫn nộ',
    senses: [['outrage', 'something that is morally wrong']],
  },
  {
    file: 'sense-256-mismanage',
    alt: 'quản lý yếu kém',
    senses: [['mismanage', 'manage badly']],
  },
  {
    file: 'sense-257-have-the-nerve',
    alt: 'cả gan',
    senses: [['have the nerve', 'dare to']],
  },
  {
    file: 'sense-258-placard',
    alt: 'biểu ngữ cầm tay',
    senses: [['placard', 'sign people hold at protests, usually a piece of cardboard on a stick']],
  },
  {
    file: 'sense-259-rally',
    alt: 'cuộc tuần hành',
    senses: [['rally', 'public meeting in support or opposition of something']],
  },
  {
    file: 'sense-260-demonstration',
    alt: 'cuộc tuần hành thị uy',
    senses: [
      [
        'demonstration',
        'event where people gather together to show that they support or oppose something',
      ],
    ],
  },
  {
    file: 'sense-261-demonstrators',
    alt: 'người tham gia biểu tình',
    senses: [['demonstrators', 'people who go to a demonstration or protest']],
  },
  {
    file: 'sense-262-opponent',
    alt: 'người phản đối',
    senses: [['opponent', 'a person who opposes something or someone']],
  },
  {
    file: 'sense-263-proponent',
    alt: 'người ủng hộ',
    senses: [['proponent', 'person who supports someone or something']],
  },
  {
    file: 'sense-264-get-a-load-of',
    alt: 'nhìn kìa',
    senses: [['get a load of', 'look at (informal)']],
  },
  {
    file: 'sense-265-license',
    alt: 'bằng lái xe',
    senses: [['license', 'official document that shows you have permission to drive a car']],
  },
  {
    file: 'sense-266-eggnog',
    alt: 'rượu trứng Giáng sinh',
    senses: [['eggnog', 'traditional Christmas drink containing eggs, cream, sugar and rum']],
  },
  {
    file: 'sense-267-vehicle',
    alt: 'phương tiện',
    senses: [['vehicle', 'machine use to carry people, i.e. a car or truck']],
  },
  {
    file: 'sense-268-step-out',
    alt: 'bước ra ngoài',
    senses: [['step out', 'briefly go out of a place']],
  },
  {
    file: 'sense-269-take-that-tone',
    alt: 'nói cái giọng đó',
    senses: [['take that tone', 'speak in that tone of voice']],
  },
  {
    file: 'sense-270-invoice',
    alt: 'hóa đơn',
    senses: [['invoice', 'official document that shows you have paid for something you bought']],
  },
  {
    file: 'sense-271-arrest',
    alt: 'sự bắt giữ',
    senses: [['arrest', 'the act of legally taking someone to jail']],
  },
  {
    file: 'sense-272-pout',
    alt: 'bĩu môi',
    senses: [['pout', 'push out your lips to show that you are unhappy']],
  },
  {
    file: 'sense-273-sleigh',
    alt: 'xe trượt tuyết',
    senses: [['sleigh', 'large, open vehicle that is pulled by horses over snow or ice']],
  },
  {
    file: 'sense-274-handcuffs',
    alt: 'còng tay',
    senses: [
      [
        'handcuffs',
        'a set of two metal rings that are used to join a persons hands together, esp. by police',
      ],
    ],
  },
  {
    file: 'sense-275-prison',
    alt: 'nhà tù',
    senses: [['prison', 'a building where criminals are kept as punishment']],
  },
  {
    file: 'sense-276-read-someone-s-rights',
    alt: 'đọc quyền cho người bị bắt',
    senses: [
      ["read someone's rights", 'tell someone their legal rights, usually when they are arrested'],
    ],
  },
  {
    file: 'sense-277-dui',
    alt: 'lái xe khi say',
    senses: [['DUI', 'driving under the influence of alcohol or drugs']],
  },
  {
    file: 'sense-278-speeding-ticket',
    alt: 'vé phạt chạy quá tốc độ',
    senses: [['speeding ticket', 'a piece of paper the police give if you are diving too fast']],
  },
  {
    file: 'sense-279-seem-to-be',
    alt: 'có vẻ như',
    senses: [['seem to be', 'appears or is']],
  },
  {
    file: 'sense-280-struggle',
    alt: 'vật lộn',
    senses: [['struggle', 'try very hard']],
  },
  {
    file: 'sense-281-20-20-vision',
    alt: 'thị lực hoàn hảo',
    senses: [['20/20 vision', 'perfect eyesight']],
  },
  {
    file: 'sense-282-make-out',
    alt: 'nhìn ra',
    senses: [['make out', 'see']],
  },
  {
    file: 'sense-283-far-sighted',
    alt: 'viễn thị',
    senses: [['far sighted', 'see far-away things more clearly than things nearby']],
  },
  {
    file: 'sense-284-as-blind-as-a-bat',
    alt: 'mù dở',
    senses: [['as blind as a bat', 'have really poor vision']],
  },
  {
    file: 'sense-285-vision',
    alt: 'thị lực',
    senses: [['vision', 'ability to see things']],
  },
  {
    file: 'sense-286-blurry',
    alt: 'mờ nhòe',
    senses: [['blurry', 'not clear']],
  },
  {
    file: 'sense-287-pick-out',
    alt: 'chọn ra',
    senses: [['pick out', 'choose']],
  },
  {
    file: 'sense-288-prescription',
    alt: 'đơn thuốc',
    senses: [
      ['prescription', 'a message written by a doctor that tells people what medicine to take'],
    ],
  },
  {
    file: 'sense-289-check-up',
    alt: 'khám định kỳ',
    senses: [['check-up', 'regular examination by a doctor to make sure a person is healthy']],
  },
  {
    file: 'sense-290-short-sighted',
    alt: 'cận thị',
    senses: [['short sighted', 'unable to see things far away (AmE)']],
  },
  {
    file: 'sense-291-nearsighted',
    alt: 'cận thị',
    senses: [['nearsighted', 'unable to see things far away (BrE)']],
  },
  {
    file: 'sense-292-contacts',
    alt: 'kính áp tròng',
    senses: [['contacts', 'lenses you wear directly on your eyes to help you see']],
  },
  {
    file: 'sense-293-optometrist',
    alt: 'bác sĩ nhãn khoa',
    senses: [['optometrist', 'eye doctor']],
  },
  {
    file: 'sense-294-prescribe',
    alt: 'kê đơn',
    senses: [['prescribe', 'officially tell someone to use a medicine or treatment']],
  },
  {
    file: 'sense-295-lenses',
    alt: 'tròng kính',
    senses: [['lenses', 'clear, curved piece of glass that helps people see better']],
  },
  {
    file: 'sense-296-go-on-about',
    alt: 'nói mãi về',
    senses: [['go on about', 'talk about something a lot']],
  },
  {
    file: 'sense-297-fortune-500',
    alt: 'Fortune 500',
    senses: [['Fortune 500', 'top 500 companies, rated by revenue']],
  },
  {
    file: 'sense-298-implement',
    alt: 'triển khai',
    senses: [['implement', 'begin to do something, put into action']],
  },
  {
    file: 'sense-299-responsible',
    alt: 'chịu trách nhiệm',
    senses: [['responsible', 'have the duty or job of taking care of something']],
  },
  {
    file: 'sense-300-nationwide',
    alt: 'trên toàn quốc',
    senses: [['nationwide', 'in the whole country']],
  },
  {
    file: 'sense-301-look-after',
    alt: 'trông coi',
    senses: [['look after', 'take care of']],
  },
  {
    file: 'sense-302-oversee',
    alt: 'giám sát',
    senses: [['oversee', 'watch and direct to make sure a job is done correctly']],
  },
  {
    file: 'sense-303-quality-control',
    alt: 'kiểm soát chất lượng',
    senses: [['quality control', 'checking goods to make sure that they are good enough to sell']],
  },
  {
    file: 'sense-304-under-me',
    alt: 'dưới quyền tôi',
    senses: [['under me', 'working for me']],
  },
  {
    file: 'sense-305-develop-relationships',
    alt: 'xây dựng quan hệ',
    senses: [['develop relationships', 'make good relationships']],
  },
  {
    file: 'sense-306-handle-complaints',
    alt: 'xử lý khiếu nại',
    senses: [['handle complaints', 'look after or take care of complaints']],
  },
  {
    file: 'sense-307-draft',
    alt: 'soạn thảo',
    senses: [['draft', '/ write official documents']],
  },
  {
    file: 'sense-308-coordinate',
    alt: 'điều phối',
    senses: [['coordinate', 'make arrangements or plans with a group of people']],
  },
  {
    file: 'sense-309-monitor',
    alt: 'theo dõi',
    senses: [['monitor', 'watch and check']],
  },
  {
    file: 'sense-310-supervise',
    alt: 'quản lý, giám sát',
    senses: [['supervise', 'be in charge of something , watch and direct']],
  },
  {
    file: 'sense-311-ensure',
    alt: 'bảo đảm',
    senses: [['ensure', 'make sure']],
  },
  {
    file: 'sense-312-take-someone-to-jail',
    alt: 'áp giải vào tù',
    senses: [
      [
        'take someone to jail',
        'take someone who is arrested to a place where other criminals are kept',
      ],
    ],
  },
  {
    file: 'sense-313-book',
    alt: 'còng đầu',
    senses: [['book', 'arrest (informal)']],
  },
  {
    file: 'sense-314-claim',
    alt: 'khẳng định',
    senses: [['claim', 'say something is true when some people say it may not be true']],
  },
  {
    file: 'sense-315-stocking',
    alt: 'tất Giáng sinh',
    senses: [
      [
        'stocking',
        'large sock; traditionally, Christmas gifts are put inside on the Christmas Eve',
      ],
    ],
  },
  {
    file: 'sense-316-speed',
    alt: 'chạy quá tốc độ',
    senses: [['speed', 'drive faster than legal speed limit']],
  },
  {
    file: 'sense-317-impound',
    alt: 'bị tạm giữ',
    senses: [['impound', 'held by the police']],
  },
  {
    file: 'sense-318-ruined',
    alt: 'hỏng bét',
    senses: [['ruined', 'damaged or destroyed']],
  },
  {
    file: 'sense-319-reindeer',
    alt: 'tuần lộc',
    senses: [['reindeer', 'large deer that lives in the north part of the globe']],
  },
  {
    file: 'sense-320-elf',
    alt: 'yêu tinh nhỏ',
    senses: [['elf', 'small creature (in stories) that have pointed ears and magic powers']],
  },
  {
    file: 'sense-321-candy-cane',
    alt: 'kẹo gậy',
    senses: [['candy cane', 'a stick-shaped candy with red and white curves on the top']],
  },
  {
    file: 'sense-322-under-heavy',
    alt: 'đang bị tấn công dữ dội',
    senses: [['under heavy', 'being attacked or hurt']],
  },
  {
    file: 'sense-323-backup',
    alt: 'chi viện',
    senses: [['backup', 'help']],
  },
  {
    file: 'sense-324-pull-someone-over',
    alt: 'chặn xe lại',
    senses: [['pull someone over', 'make a moving car move to the side of the road']],
  },
  {
    file: 'sense-325-ambush',
    alt: 'cuộc phục kích',
    senses: [['ambush', 'a sudden attack']],
  },
  {
    file: 'sense-326-stocking-stuffer',
    alt: 'quà nhỏ nhét tất',
    senses: [['stocking stuffer', 'small gifts that are put in the Christmas stocking']],
  },
  {
    file: 'sense-327-christmas-ornament',
    alt: 'đồ trang trí cây thông',
    senses: [
      ['Christmas ornament', 'decoration that is used to make the Christmas tree beautiful'],
    ],
  },
  {
    file: 'sense-328-arrange',
    alt: 'sắp xếp, thu xếp',
    senses: [['arrange', 'to arrange']],
  },
  {
    file: 'sense-329-appointment',
    alt: 'cuộc hẹn',
    senses: [['appointment', 'an agreement to meet someone at a particular time']],
  },
  {
    file: 'sense-330-available',
    alt: 'rảnh, tiếp được',
    senses: [['available', 'not busy, willing to talk to someone']],
  },
  {
    file: 'sense-331-double-check',
    alt: 'kiểm tra lại',
    senses: [['double check', 'check again']],
  },
  {
    file: 'sense-332-booked-solid',
    alt: 'kín lịch',
    senses: [['booked solid', 'having no available place or time']],
  },
  {
    file: 'sense-333-work-for-you',
    alt: 'anh/chị thấy tiện không',
    senses: [['work for you', 'be okay with you']],
  },
  {
    file: 'sense-334-scheduled',
    alt: 'đã lên lịch',
    senses: [['scheduled', 'planned at a specific time']],
  },
  {
    file: 'sense-335-no-good',
    alt: 'không ổn',
    senses: [['no good', 'not okay']],
  },
  {
    file: 'sense-336-fully-booked',
    alt: 'kín chỗ hoàn toàn',
    senses: [['fully booked', 'booked solid; having no space or time available']],
  },
  {
    file: 'sense-337-fit-you-in',
    alt: 'xếp chen cho bạn',
    senses: [['fit you in', 'find time to see someone in a busy schedule']],
  },
  {
    file: 'sense-338-unavailable',
    alt: 'không tiếp được',
    senses: [['unavailable', 'not available']],
  },
  {
    file: 'sense-339-occupied',
    alt: 'đang bận',
    senses: [['occupied', 'busy doing something']],
  },
  {
    file: 'sense-340-check-out',
    alt: 'ngắm thử',
    senses: [['check out', 'look at something that is attractive']],
  },
  {
    file: 'sense-341-fantastic',
    alt: 'tuyệt cú mèo',
    senses: [['fantastic', 'extremely good']],
  },
  {
    file: 'sense-342-d-cor',
    alt: 'cách bài trí',
    senses: [['décor', 'decoration']],
  },
  {
    file: 'sense-343-in-the-mood-for',
    alt: 'đang thèm',
    senses: [['in the mood for', 'have a desire for something or to do something']],
  },
  {
    file: 'sense-344-light',
    alt: 'nhẹ bụng',
    senses: [['light', 'not heavy on stomach, easy to digest']],
  },
  {
    file: 'sense-345-bistro',
    alt: 'quán ăn nhỏ kiểu Âu',
    senses: [['bistro', 'small, trendy restaurant or bar']],
  },
  {
    file: 'sense-346-tasty',
    alt: 'ngon miệng',
    senses: [['tasty', 'delicious, tasting good']],
  },
  {
    file: 'sense-347-outstanding',
    alt: 'xuất sắc',
    senses: [['outstanding', 'excellent']],
  },
  {
    file: 'sense-348-allergic-to',
    alt: 'bị dị ứng với',
    senses: [['allergic to', 'have allergy towards something (usually food)']],
  },
  {
    file: 'sense-349-a-hole-in-the-wall',
    alt: 'quán cóc',
    senses: [['a hole in the wall', 'a very small, usually cheap restaurant or bar']],
  },
  {
    file: 'sense-350-food-poisoning',
    alt: 'ngộ độc thực phẩm',
    senses: [['food poisoning', 'becoming sick because of bacteria in food']],
  },
  {
    file: 'sense-351-yummy',
    alt: 'ngon quá',
    senses: [['yummy', 'tasting good']],
  },
  {
    file: 'sense-352-crazy-about',
    alt: 'mê tít',
    senses: [['crazy about', 'like very much']],
  },
  {
    file: 'sense-353-not-fond-of',
    alt: 'không khoái lắm',
    senses: [['not fond of', "don't like (polite)"]],
  },
  {
    file: 'sense-354-enjoyable',
    alt: 'ăn thấy khoái',
    senses: [['enjoyable', 'tasting good']],
  },
  {
    file: 'sense-355-yum',
    alt: 'ngon quá đi',
    senses: [['yum', "expression you use when you're enjoying food or drink"]],
  },
  {
    file: 'garden-145-telephone-banking',
    alt: 'ngân hàng qua điện thoại',
    senses: [['telephone banking', 'a service that allows people to do transactions by phone']],
  },
  {
    file: 'garden-146-cheque-book',
    alt: 'sổ chi phiếu',
    senses: [['cheque book', 'a book of cheques for use with a chequing account']],
  },
  {
    file: 'garden-147-terms-and-conditions',
    alt: 'điều khoản và điều kiện',
    senses: [
      [
        'terms and conditions',
        'an outline of the rules and company policies of a particular product or service',
      ],
    ],
  },
  {
    file: 'garden-148-high-interest-account',
    alt: 'tài khoản lãi cao',
    senses: [
      ['high interest account', 'a savings account that offers higher than usual interest rate'],
    ],
  },
  {
    file: 'garden-149-teller',
    alt: 'giao dịch viên',
    senses: [['teller', 'a person working in a bank, who helps customers with daily transactions']],
  },
  {
    file: 'garden-150-foul',
    alt: 'lỗi',
    senses: [['foul', 'an act in sports that is against the rules']],
  },
  {
    file: 'garden-151-referee',
    alt: 'trọng tài',
    senses: [
      [
        'referee',
        'person who makes sure that players act according to the rules in a game or sport (informal)',
      ],
    ],
  },
  {
    file: 'garden-152-screw-up',
    alt: 'làm hỏng bét',
    senses: [['screw up', 'make a mistake']],
  },
  {
    file: 'garden-153-free-throw',
    alt: 'ném phạt',
    senses: [['free throw', 'a chance to shoot the ball due to a foul made by the opponent']],
  },
  {
    file: 'garden-154-make-the-shot',
    alt: 'ném vào rổ',
    senses: [['make the shot', 'successfully throw a ball toward a goal (sports)']],
  },
  {
    file: 'garden-155-three-pointer',
    alt: 'cú ba điểm',
    senses: [['three pointer', 'a shot that scores three points in a game']],
  },
  {
    file: 'garden-156-travel',
    alt: 'lỗi chạy bước',
    senses: [['travel', 'take more steps with the basketball than the rule allows']],
  },
  {
    file: 'garden-157-beer-run',
    alt: 'chạy đi mua bia',
    senses: [['beer run', 'the act of quickly going to get beer']],
  },
  {
    file: 'garden-158-court',
    alt: 'sân bóng rổ',
    senses: [['court', 'place where basketball is played']],
  },
  {
    file: 'garden-159-assist',
    alt: 'đường kiến tạo',
    senses: [['assist', 'an action where the ball is passed that helps score a goal']],
  },
  {
    file: 'garden-160-block',
    alt: 'chắn bóng',
    senses: [['block', 'put your body between an opposing player and the ball']],
  },
  {
    file: 'garden-73-take-a-leave-of-absence',
    alt: 'xin nghỉ dài hạn',
    senses: [
      [
        'take a leave of absence',
        'stay away from work for a long period of time, without getting paid',
      ],
    ],
  },
  {
    file: 'garden-74-sick-leave',
    alt: 'nghỉ bệnh',
    senses: [['sick leave', 'time away from work when sick']],
  },
  {
    file: 'garden-75-personal-leave',
    alt: 'nghỉ việc riêng',
    senses: [
      [
        'personal leave',
        "time away from work for personal reasons (i.e. doctor's appointment, etc.)",
      ],
    ],
  },
  {
    file: 'garden-76-maternity-leave',
    alt: 'nghỉ thai sản',
    senses: [['maternity leave', 'time away from work for a mother to care for a new baby']],
  },
  {
    file: 'garden-77-bank-holiday',
    alt: 'ngày lễ chính thức',
    senses: [['bank holiday', 'public holiday recognized by law (BrE)']],
  },
  {
    file: 'garden-78-relieved',
    alt: 'nhẹ cả người',
    senses: [['relieved', 'relaxed and happy that something difficult has been stopped']],
  },
  {
    file: 'garden-79-make-it-up',
    alt: 'bù đắp',
    senses: [['make it up', 'do something good as a balance to a bad or hurtful action']],
  },
  {
    file: 'garden-80-my-treat',
    alt: 'tôi mời',
    senses: [['my treat', 'I will pay']],
  },
  {
    file: 'garden-81-pick-up',
    alt: 'đi đón, đi lấy',
    senses: [['pick up', 'go somewhere in order to get someone or something']],
  },
  {
    file: 'garden-82-ordinary',
    alt: 'bình thường',
    senses: [['ordinary', 'normal']],
  },
  {
    file: 'garden-83-twist-of-fate',
    alt: 'bước ngoặt số phận',
    senses: [['twist of fate', 'unplanned events that has a big impact on the future']],
  },
  {
    file: 'garden-84-crash',
    alt: 'đâm, va chạm',
    senses: [['crash', 'hit something causing serious damage']],
  },
  {
    file: 'garden-85-fall-in-love',
    alt: 'phải lòng',
    senses: [['fall in love', 'start being in love']],
  },
  {
    file: 'garden-86-go-on-a-date',
    alt: 'đi hẹn hò',
    senses: [['go on a date', 'go to an event or activity with a boyfriend or girlfriend']],
  },
  {
    file: 'garden-87-ask-you-out',
    alt: 'mời đi hẹn hò',
    senses: [['ask you out', 'invite or ask someone to go on a date (informal)']],
  },
  {
    file: 'garden-88-take-you-out',
    alt: 'dẫn đi chơi',
    senses: [['take you out', 'invite someone to go and do something']],
  },
  {
    file: 'garden-89-turn-down',
    alt: 'từ chối',
    senses: [['turn down', 'decline an invitation']],
  },
  {
    file: 'garden-90-look-forward-to',
    alt: 'mong lắm',
    senses: [['look forward to', 'an expression to show excitement about something']],
  },
  {
    file: 'garden-91-see-someone',
    alt: 'đang qua lại với ai',
    senses: [['see someone', 'be in a relationship with someone']],
  },
  {
    file: 'garden-92-flirt',
    alt: 'tán tỉnh',
    senses: [['flirt', 'behave in a way that expresses a sexual attraction for someone']],
  },
  {
    file: 'garden-93-inevitable',
    alt: 'tất yếu',
    senses: [['inevitable', 'unavoidable']],
  },
  {
    file: 'garden-94-nest-egg',
    alt: 'khoản để dành',
    senses: [
      [
        'nest egg',
        'money that is saved to pay for something in the future, usually a house, or retirement',
      ],
    ],
  },
  {
    file: 'garden-95-turmoil',
    alt: 'sự rối loạn',
    senses: [['turmoil', 'a state of confusion, disorder, disturbance']],
  },
  {
    file: 'garden-96-stimulus-package',
    alt: 'gói kích thích kinh tế',
    senses: [['stimulus package', 'amount of money the government uses to improve the economy']],
  },
  {
    file: 'garden-97-instability',
    alt: 'sự bất ổn',
    senses: [['instability', 'state of not being stable, being likely to change']],
  },
  {
    file: 'garden-98-emerging-market',
    alt: 'thị trường mới nổi',
    senses: [['emerging market', 'nations undergoing quick industrialization']],
  },
  {
    file: 'garden-99-aggregate',
    alt: 'gộp chung, tổng hợp',
    senses: [['aggregate', 'combined']],
  },
  {
    file: 'garden-100-devalue',
    alt: 'phá giá, mất giá',
    senses: [['devalue', 'reduced in value']],
  },
  {
    file: 'garden-101-hit-up',
    alt: 'hỏi vay tiền',
    senses: [['hit up', 'ask for money']],
  },
  {
    file: 'garden-102-depreciation',
    alt: 'sự giảm giá trị',
    senses: [['depreciation', 'an decrease in the value of something']],
  },
  {
    file: 'garden-103-appreciation',
    alt: 'sự tăng giá trị',
    senses: [['appreciation', 'an increase in the value of something']],
  },
  {
    file: 'garden-104-inflation',
    alt: 'lạm phát',
    senses: [['inflation', 'an continual increase in price']],
  },
  {
    file: 'garden-105-developing-economy',
    alt: 'nền kinh tế đang phát triển',
    senses: [['developing economy', 'growing economy']],
  },
  {
    file: 'garden-106-rapidly-developing-country',
    alt: 'nước phát triển nhanh',
    senses: [['rapidly developing country', 'countries undergoing quick industrialization']],
  },
  {
    file: 'garden-107-industrialized-nation',
    alt: 'nước công nghiệp',
    senses: [['industrialized nation', 'nations that have developed factories and businesses']],
  },
  {
    file: 'garden-108-thoughtful',
    alt: 'chu đáo',
    senses: [['thoughtful', 'showing concern for the needs and feelings of other people']],
  },
  {
    file: 'garden-161-jump-shot',
    alt: 'cú nhảy ném',
    senses: [['jump shot', 'jump in the air and shoot the ball while']],
  },
  {
    file: 'garden-162-rebound',
    alt: 'bắt bóng bật bảng',
    senses: [['rebound', 'grab and control the ball after the other team missed a shot']],
  },
  {
    file: 'garden-163-steal',
    alt: 'cắt bóng',
    senses: [['steal', 'intercept a pass between two players of the opposite team']],
  },
  {
    file: 'garden-164-deliver',
    alt: 'đọc, phát biểu',
    senses: [['deliver', 'give information by speaking; say something officially']],
  },
  {
    file: 'garden-165-swear-in',
    alt: 'làm lễ tuyên thệ',
    senses: [
      [
        'swear in',
        'place someone in a new position by holding an official ceremony where he promises to do the job well',
      ],
    ],
  },
  {
    file: 'garden-166-oath',
    alt: 'lời thề',
    senses: [['oath', 'official, serious promise']],
  },
  {
    file: 'garden-167-who-s-who',
    alt: 'toàn nhân vật tên tuổi',
    senses: [["who's who", 'important and famous people in a particular industry']],
  },
  {
    file: 'garden-168-dignitary',
    alt: 'quan chức cấp cao',
    senses: [
      ['dignitary', 'person with a high rank or position, especially in government or religion'],
    ],
  },
  {
    file: 'garden-169-palpable',
    alt: 'cảm nhận rõ rệt',
    senses: [['palpable', 'so strong you can feel it, obvious']],
  },
  {
    file: 'garden-170-in-a-word',
    alt: 'nói gọn một chữ',
    senses: [['in a word', 'to describe something in one word']],
  },
  {
    file: 'garden-171-fellow',
    alt: 'đồng bào, cùng hội',
    senses: [['fellow', 'used to describe people of the same group']],
  },
  {
    file: 'garden-172-go-down-in-history',
    alt: 'đi vào lịch sử',
    senses: [['go down in history', 'be remembered']],
  },
  {
    file: 'garden-173-ceremony',
    alt: 'buổi lễ',
    senses: [
      [
        'ceremony',
        'activity or action that are the official part of a formal official state or social occasion',
      ],
    ],
  },
  {
    file: 'garden-174-festivities',
    alt: 'không khí lễ hội',
    senses: [['festivities', 'celebration, enjoyment, and happiness']],
  },
  {
    file: 'garden-175-president-elect',
    alt: 'tổng thống đắc cử',
    senses: [
      [
        'president-elect',
        'a person who has been voted president, but not yet officially made president',
      ],
    ],
  },
  {
    file: 'garden-176-parade',
    alt: 'cuộc diễu hành',
    senses: [
      [
        'parade',
        'a public celebration of an event where many people move down a street in groups or on vehicles; usually involves a marching band',
      ],
    ],
  },
  {
    file: 'garden-177-term',
    alt: 'nhiệm kỳ',
    senses: [
      [
        'term',
        'time allowed for one person to remain President after one election; in America a presidential term is four years',
      ],
    ],
  },
  {
    file: 'garden-178-affirmation',
    alt: 'sự khẳng định',
    senses: [['affirmation', 'a show of agreement or dedication']],
  },
  {
    file: 'garden-179-inaugural-luncheon',
    alt: 'tiệc trưa nhậm chức',
    senses: [['inaugural luncheon', 'formal lunch celebrating the inauguration']],
  },
  {
    file: 'garden-180-concern',
    alt: 'điều lo ngại',
    senses: [['concern', 'worry']],
  },
  {
    file: 'garden-37-order-of-business',
    alt: 'việc cần bàn',
    senses: [['order of business', 'an issue that must be discussed']],
  },
  {
    file: 'garden-38-bird-flu',
    alt: 'cúm gia cầm',
    senses: [['bird flu', 'flu originated from birds that carry virus']],
  },
  {
    file: 'garden-39-contingency-plan',
    alt: 'kế hoạch dự phòng',
    senses: [
      ['contingency plan', 'a plan that prepares for a situation where things can go wrong'],
    ],
  },
  {
    file: 'garden-40-critical',
    alt: 'hệ trọng',
    senses: [['critical', 'extremely important']],
  },
  {
    file: 'garden-41-pandemic',
    alt: 'đại dịch',
    senses: [
      [
        'pandemic',
        'a situation where a disease is spread out very quickly, and affects many people in many countries',
      ],
    ],
  },
  {
    file: 'garden-42-draft',
    alt: 'soạn thảo',
    senses: [['draft', 'make a first version of something']],
  },
  {
    file: 'garden-43-impact',
    alt: 'tác động',
    senses: [['impact', 'major influence or effect on something']],
  },
  {
    file: 'garden-44-outbreak',
    alt: 'đợt bùng phát',
    senses: [['outbreak', 'a sudden start of disease affecting many people']],
  },
  {
    file: 'garden-45-head-up',
    alt: 'đứng đầu',
    senses: [['head up', 'lead and be responsible for']],
  },
  {
    file: 'garden-46-forecast',
    alt: 'dự báo',
    senses: [['forecast', 'predict what is going to happen based on available information']],
  },
  {
    file: 'garden-47-vaccine',
    alt: 'vắc-xin',
    senses: [['vaccine', 'medical substance that protect people or animal against diseases']],
  },
  {
    file: 'garden-48-epidemic',
    alt: 'dịch bệnh',
    senses: [
      [
        'epidemic',
        'event where a disease spreads really quickly and affects a large number of people',
      ],
    ],
  },
  {
    file: 'garden-49-backup-plan',
    alt: 'phương án dự phòng',
    senses: [['backup plan', 'a plan made in case events go badly']],
  },
  {
    file: 'garden-50-pandemic-preparedness-plan',
    alt: 'kế hoạch ứng phó đại dịch',
    senses: [
      ['pandemic preparedness plan', 'a plan to prepare for the possible outbreak of a pandemic'],
    ],
  },
  {
    file: 'garden-51-transmit-disease',
    alt: 'lây truyền bệnh',
    senses: [['transmit disease', 'pass disease from one individual to another']],
  },
  {
    file: 'garden-52-avian-influenza',
    alt: 'cúm gia cầm',
    senses: [['avian influenza', 'bird flu']],
  },
  {
    file: 'garden-53-influenza',
    alt: 'bệnh cúm',
    senses: [['influenza', 'flu; illness caused by a virus']],
  },
  {
    file: 'garden-54-diet',
    alt: 'chế độ ăn kiêng',
    senses: [['diet', 'eating plan to help you lose weight']],
  },
  {
    file: 'garden-55-transform',
    alt: 'biến đổi',
    senses: [['transform', 'change']],
  },
  {
    file: 'garden-56-cut-out',
    alt: 'cắt bỏ',
    senses: [['cut out', 'remove, eliminate']],
  },
  {
    file: 'garden-57-eating-habits',
    alt: 'thói quen ăn uống',
    senses: [['eating habits', 'usual ways of behaving']],
  },
  {
    file: 'garden-58-stick-to',
    alt: 'kiên trì với',
    senses: [['stick to', 'continue doing something']],
  },
  {
    file: 'garden-59-wait-and-see',
    alt: 'cứ chờ xem',
    senses: [
      [
        'wait and see',
        'remain in a state in which you expect something to happen, and see if it does',
      ],
    ],
  },
  {
    file: 'garden-60-stuffed',
    alt: 'no căng',
    senses: [['stuffed', 'filled with food; no longer hungry']],
  },
  {
    file: 'garden-61-calorie',
    alt: 'ca-lo',
    senses: [['calorie', 'unit of energy in food']],
  },
  {
    file: 'garden-62-vegetarian',
    alt: 'người ăn chay',
    senses: [['vegetarian', 'person who does not eat meat']],
  },
  {
    file: 'garden-63-fast-food',
    alt: 'đồ ăn nhanh',
    senses: [
      [
        'fast food',
        "food that is prepared and served quickly (i.e. McDonald's, KFC, Burger King, etc.)",
      ],
    ],
  },
  {
    file: 'garden-64-work-out',
    alt: 'tập gym',
    senses: [['work out', 'exercise at a gym']],
  },
  {
    file: 'garden-65-lifestyle-change',
    alt: 'thay đổi lối sống',
    senses: [['lifestyle change', 'change the way you live']],
  },
  {
    file: 'garden-66-have-a-second',
    alt: 'rảnh một phút',
    senses: [['have a second', 'have some time, not busy']],
  },
  {
    file: 'garden-67-use-up',
    alt: 'dùng hết',
    senses: [['use up', 'take all of something']],
  },
  {
    file: 'garden-68-overseas',
    alt: 'ở nước ngoài',
    senses: [['overseas', 'in an other country, across the ocean']],
  },
  {
    file: 'garden-69-take-some-time-off',
    alt: 'nghỉ phép ít bữa',
    senses: [['take some time off', 'stop working for a short time']],
  },
  {
    file: 'garden-70-notice',
    alt: 'thông báo trước',
    senses: [['notice', 'information that tells you about something or warns about something']],
  },
  {
    file: 'garden-71-be-okay-with-that',
    alt: 'đồng ý vậy cũng được',
    senses: [['be okay with that', 'agree']],
  },
  {
    file: 'garden-72-unpaid-leave',
    alt: 'nghỉ không lương',
    senses: [['unpaid leave', 'time away from work that is not paid']],
  },
  {
    file: 'garden-181-bottom-line',
    alt: 'điều cốt lõi',
    senses: [['bottom line', 'most important point']],
  },
  {
    file: 'garden-182-overall',
    alt: 'nhìn chung',
    senses: [['overall', 'general']],
  },
  {
    file: 'garden-183-performance',
    alt: 'hiệu suất làm việc',
    senses: [['performance', 'how well someone does their job']],
  },
  {
    file: 'garden-184-unreliable',
    alt: 'không đáng tin',
    senses: [['unreliable', 'not able to be trusted']],
  },
  {
    file: 'garden-185-productive',
    alt: 'năng suất cao',
    senses: [['productive', 'doing a lot in a short amount of time']],
  },
  {
    file: 'garden-186-perfectly-good',
    alt: 'vẫn tốt chán',
    senses: [['perfectly good', 'having no problems, just fine']],
  },
  {
    file: 'garden-187-work-ethic',
    alt: 'tinh thần làm việc',
    senses: [['work ethic', 'attitude to work']],
  },
  {
    file: 'garden-188-coach',
    alt: 'kèm cặp',
    senses: [['coach', 'teach and train someone new skills']],
  },
  {
    file: 'garden-189-poor-judgment',
    alt: 'phán đoán kém',
    senses: [['poor judgment', 'regularly makes bad decisions']],
  },
  {
    file: 'garden-190-poor-work-ethic',
    alt: 'thái độ làm việc tệ',
    senses: [['poor work ethic', 'bad attitude to work']],
  },
  {
    file: 'garden-191-dependable',
    alt: 'đáng tin cậy',
    senses: [['dependable', 'able to be trusted and relied upon']],
  },
  {
    file: 'garden-192-a-bad-apple',
    alt: 'con sâu làm rầu nồi canh',
    senses: [['a bad apple', 'a bad member of a group who makes things more difficult for others']],
  },
  {
    file: 'garden-193-unproductive',
    alt: 'năng suất kém',
    senses: [['unproductive', 'not productive, not doing a lot']],
  },
  {
    file: 'garden-194-get-hold-of',
    alt: 'liên lạc được',
    senses: [['get hold of', 'find or contact someone']],
  },
  {
    file: 'garden-195-decency',
    alt: 'sự đứng đắn',
    senses: [['decency', 'polite or moral behavior']],
  },
  {
    file: 'garden-196-do-you-have-any-idea',
    alt: 'anh có biết không',
    senses: [['do you have any idea', 'do you know']],
  },
  {
    file: 'garden-197-stand-someone-up',
    alt: 'cho leo cây',
    senses: [['stand (someone) up', 'fail to keep the appointment to meet someone']],
  },
  {
    file: 'garden-198-get-your-priorities-straight',
    alt: 'xem lại cái gì quan trọng hơn',
    senses: [['get your priorities straight', 'realize what is more important']],
  },
  {
    file: 'garden-199-head',
    alt: 'đi về hướng',
    senses: [['head', 'go towards a specified direction or place']],
  },
  {
    file: 'garden-200-break-up',
    alt: 'chia tay',
    senses: [['break up', 'end a relationship']],
  },
  {
    file: 'garden-201-cheat-on-someone',
    alt: 'ngoại tình',
    senses: [
      [
        'cheat on (someone)',
        'kiss or have sex with someone who is not your boyfriend, girlfriend, wife or husband',
      ],
    ],
  },
  {
    file: 'garden-202-get-back-together',
    alt: 'quay lại với nhau',
    senses: [['get back together', 'restart a relationship that ended']],
  },
  {
    file: 'garden-203-ex-boyfriend',
    alt: 'bạn trai cũ',
    senses: [['ex-boyfriend', 'person who used to be your boyfriend']],
  },
  {
    file: 'garden-204-ex-girlfriend',
    alt: 'bạn gái cũ',
    senses: [['ex-girlfriend', 'ex-girlfriend']],
  },
  {
    file: 'garden-205-excited',
    alt: 'háo hức',
    senses: [['excited', 'very happy about something']],
  },
  {
    file: 'garden-206-dumpling',
    alt: 'bánh bao, sủi cảo',
    senses: [
      [
        'dumpling',
        'small lump of dough that is steamed or boiled, traditional Chinese New Year food',
      ],
    ],
  },
  {
    file: 'garden-207-firecracker',
    alt: 'pháo',
    senses: [
      [
        'firecracker',
        'a cylinder filled with explosive substance that makes loud noise when it explodes',
      ],
    ],
  },
  {
    file: 'garden-208-look-forward-to',
    alt: 'trông đợi',
    senses: [
      ['look forward to', 'excited and happy about something that will happen in the future'],
    ],
  },
  {
    file: 'garden-209-can-t-wait',
    alt: 'không chờ được nữa',
    senses: [["can't wait", 'eager or excited about doing something or for something to begin']],
  },
  {
    file: 'garden-210-set-off',
    alt: 'đốt, cho nổ',
    senses: [['set off', 'cause something to explode']],
  },
  {
    file: 'garden-211-lunar-new-year',
    alt: 'Tết Nguyên đán',
    senses: [['Lunar New Year', 'Chinese New Year, based on the cycles of the moon']],
  },
  {
    file: 'garden-212-spring-festival',
    alt: 'Tết Xuân',
    senses: [['Spring Festival', 'Chinese New Year']],
  },
  {
    file: 'garden-213-lunar-calendar',
    alt: 'âm lịch',
    senses: [['lunar calendar', 'a calendar based on the cycles and phases of the moon']],
  },
  {
    file: 'garden-214-can-hardly-wait',
    alt: 'nóng lòng lắm rồi',
    senses: [['can hardly wait', 'very excited about something that will happen in the future']],
  },
  {
    file: 'garden-215-impatient',
    alt: 'nôn nóng',
    senses: [['impatient', 'not happy or willing to wait for something']],
  },
  {
    file: 'garden-216-browse',
    alt: 'xem loanh quanh',
    senses: [['browse', 'look around to see if anything is interesting']],
  },
  {
    file: 'garden-217-sedan',
    alt: 'xe sedan',
    senses: [['sedan', 'a car with four doors']],
  },
  {
    file: 'garden-218-gas-mileage',
    alt: 'mức tiêu thụ xăng',
    senses: [['gas mileage', 'the amount of gas used per mile']],
  },
  {
    file: 'garden-219-dual-airbags',
    alt: 'hai túi khí',
    senses: [['dual airbags', 'two airbags, one for the driver and one for the passenger']],
  },
  {
    file: 'garden-220-brake',
    alt: 'phanh',
    senses: [['brake', 'a device that slows down or stops something']],
  },
  {
    file: 'garden-221-vehicle',
    alt: 'xe cộ',
    senses: [['vehicle', 'something that carries people from one place to another']],
  },
  {
    file: 'garden-222-reinforce',
    alt: 'gia cố',
    senses: [['reinforce', 'strengthen, make something stronger']],
  },
  {
    file: 'garden-223-sleep-on-it',
    alt: 'để mai tính',
    senses: [['sleep on it', 'think about something further and make a decision later (informal)']],
  },
  {
    file: 'garden-224-minivan',
    alt: 'xe van nhỏ',
    senses: [
      ['minivan', 'a vehile that is larger than a car, has four doors and is shaped like a box'],
    ],
  },
  {
    file: 'garden-225-suv',
    alt: 'xe SUV',
    senses: [['SUV', 'a large vehicle that is suitable to run on rough surfaces']],
  },
  {
    file: 'garden-226-sale',
    alt: 'đợt giảm giá',
    senses: [['sale', 'an event where goods or services are sold at a price lower than usual']],
  },
  {
    file: 'garden-227-promotion',
    alt: 'chương trình khuyến mãi',
    senses: [['promotion', 'something (usually advertising) that is done to increase sales']],
  },
  {
    file: 'garden-228-discount',
    alt: 'mức giảm giá',
    senses: [['discount', 'the amount of reduction in price']],
  },
  {
    file: 'garden-229-bargain',
    alt: 'món mua được giá',
    senses: [['bargain', 'something bought or sold at a price lower than its actual value']],
  },
  {
    file: 'garden-230-hear',
    alt: 'nghe nói',
    senses: [['hear', 'get the information from someone']],
  },
  {
    file: 'garden-231-juicy-detail',
    alt: 'chi tiết ly kỳ',
    senses: [['juicy detail', 'exciting pieces of information']],
  },
  {
    file: 'garden-232-fill-me-in',
    alt: 'kể tôi nghe với',
    senses: [['fill me in', 'give me more information']],
  },
  {
    file: 'garden-233-good-looking',
    alt: 'ưa nhìn',
    senses: [['good looking', 'handsome']],
  },
  {
    file: 'garden-234-hot',
    alt: 'nóng bỏng',
    senses: [['hot', 'attractive']],
  },
  {
    file: 'garden-235-career-path',
    alt: 'lộ trình sự nghiệp',
    senses: [
      [
        'career path',
        'a planned, logical progression of jobs within a profession throughout working life',
      ],
    ],
  },
  {
    file: 'garden-236-attractive',
    alt: 'hấp dẫn',
    senses: [['attractive', 'have a pleasing appearance']],
  },
  {
    file: 'garden-237-sexy',
    alt: 'quyến rũ',
    senses: [['sexy', 'attractive, exciting and appealing']],
  },
  {
    file: 'garden-238-tender',
    alt: 'dịu dàng',
    senses: [['tender', 'very loving and gentle']],
  },
  {
    file: 'garden-239-handsome',
    alt: 'đẹp trai',
    senses: [['handsome', 'good looking']],
  },
  {
    file: 'garden-240-bother',
    alt: 'làm phiền',
    senses: [['bother', 'annoy or disturb someone']],
  },
  {
    file: 'garden-241-can-i-ask-you-a-favor',
    alt: 'nhờ anh/chị việc này được không',
    senses: [['can I ask you a favor', 'ask someone to do a kind and helpful thing']],
  },
  {
    file: 'garden-242-on-board',
    alt: 'vào công ty',
    senses: [['on board', 'to the company']],
  },
  {
    file: 'garden-243-can-i-bother-you',
    alt: 'làm phiền anh/chị một chút',
    senses: [['can I bother you', 'polite way of asking if you can interrupt someone']],
  },
  {
    file: 'garden-244-instead',
    alt: 'thay vì thế',
    senses: [['instead', 'in the place of']],
  },
  {
    file: 'garden-245-sorry-to-interrupt',
    alt: 'xin lỗi vì ngắt lời',
    senses: [
      [
        'sorry to interrupt',
        'phrase used to begin speaking to someone when they are busy doing or saying something',
      ],
    ],
  },
  {
    file: 'garden-246-do-me-a-quick-favor',
    alt: 'giúp tôi một việc nhỏ',
    senses: [['do me a quick favor', "do a small, helpful thing that won't take a long time"]],
  },
  {
    file: 'garden-247-help-me-out',
    alt: 'giúp tôi với',
    senses: [['help me out', 'help me']],
  },
  {
    file: 'garden-248-give-me-a-hand',
    alt: 'phụ tôi một tay',
    senses: [['give me a hand', 'help me with something']],
  },
  {
    file: 'garden-249-annoy',
    alt: 'làm bực mình',
    senses: [['annoy', 'cause someone to feel slightly angry']],
  },
  {
    file: 'garden-250-bug',
    alt: 'làm rầy',
    senses: [['bug', 'bother or annoy someone (informal)']],
  },
  {
    file: 'garden-251-disrupt',
    alt: 'làm gián đoạn',
    senses: [['disrupt', 'stop someone from working, or doing something']],
  },
  {
    file: 'garden-252-possess',
    alt: 'sở hữu',
    senses: [['possess', 'have or own']],
  },
  {
    file: 'garden-109-appetite',
    alt: 'cảm giác thèm ăn',
    senses: [['appetite', 'a physical desire of food']],
  },
  {
    file: 'garden-110-give-the-creeps',
    alt: 'làm rợn người',
    senses: [['give the creeps', 'make someone to feel scared and uncomfortable']],
  },
  {
    file: 'garden-111-get-to-know',
    alt: 'làm quen',
    senses: [['get to know', 'start to know, become familiar with someone']],
  },
  {
    file: 'garden-112-why-on-earth',
    alt: 'sao lại thế được',
    senses: [['why on earth', '(expression to emphasize surprise or frustration)']],
  },
  {
    file: 'garden-113-decline',
    alt: 'từ chối',
    senses: [['decline', 'say you will not or cannot do something']],
  },
  {
    file: 'garden-114-rope-into',
    alt: 'lôi vào việc',
    senses: [['rope into', 'convince someone to do something']],
  },
  {
    file: 'garden-115-make-yourself-at-home',
    alt: 'cứ tự nhiên nhé',
    senses: [['make yourself at home', 'polite way to ask guests to make themselves comfortable']],
  },
  {
    file: 'garden-116-hospitable',
    alt: 'hiếu khách',
    senses: [['hospitable', 'being a friendly and caring host to the guests']],
  },
  {
    file: 'garden-117-potluck',
    alt: 'tiệc góp món',
    senses: [['potluck', 'a party that requires everybody to bring food']],
  },
  {
    file: 'garden-118-housewaming',
    alt: 'tiệc tân gia',
    senses: [['housewaming', 'a party to celebrate moving into a new home']],
  },
  {
    file: 'garden-119-what-s-up',
    alt: 'có chuyện gì thế',
    senses: [["what's up", 'what is the matter']],
  },
  {
    file: 'garden-120-reschedule',
    alt: 'hẹn lại',
    senses: [['reschedule', 'schedule something for a different time']],
  },
  {
    file: 'garden-121-inconvenience',
    alt: 'gây bất tiện',
    senses: [['inconvenience', 'cause problem or trouble']],
  },
  {
    file: 'garden-122-come-up',
    alt: 'phát sinh',
    senses: [['come up', 'occur in an unexpected way']],
  },
  {
    file: 'garden-123-make-it',
    alt: 'đến được',
    senses: [['make it', 'come']],
  },
  {
    file: 'garden-124-postpone',
    alt: 'hoãn lại',
    senses: [['postpone', 'decide to do something at a later time']],
  },
  {
    file: 'garden-125-no-wonder',
    alt: 'chẳng lạ gì',
    senses: [['no wonder', 'not surprisingly']],
  },
  {
    file: 'garden-126-scheduling-conflict',
    alt: 'trùng lịch',
    senses: [['scheduling conflict', 'two or more appointments scheduled at the same time']],
  },
  {
    file: 'garden-127-call-off',
    alt: 'hủy',
    senses: [['call off', 'cancel']],
  },
  {
    file: 'garden-128-double-book',
    alt: 'đặt trùng hai hẹn',
    senses: [['double-book', 'have two appointments or meetings at the same time']],
  },
  {
    file: 'garden-129-push-back',
    alt: 'đẩy lùi lại',
    senses: [['push back', 'move a meeting or appointment to a later time']],
  },
  {
    file: 'garden-130-rain-check',
    alt: 'hẹn dịp khác',
    senses: [
      [
        'rain check',
        'a promise or offer to do something in the future that is not possible to do now',
      ],
    ],
  },
  {
    file: 'garden-131-feature',
    alt: 'tính năng',
    senses: [['feature', 'interesting or important quality']],
  },
  {
    file: 'garden-132-chequing-account',
    alt: 'tài khoản thanh toán',
    senses: [['chequing account', 'a regular account for daily transations']],
  },
  {
    file: 'garden-133-transaction',
    alt: 'giao dịch',
    senses: [
      [
        'transaction',
        'an occurrence in which money is transfered from one person, or one account, to another',
      ],
    ],
  },
  {
    file: 'garden-134-savings-account',
    alt: 'tài khoản tiết kiệm',
    senses: [
      [
        'savings account',
        'an account for people to keep their money, usually offers a higher interest rate',
      ],
    ],
  },
  {
    file: 'garden-135-balance',
    alt: 'số dư',
    senses: [['balance', 'the amount of money in a bank account']],
  },
  {
    file: 'garden-136-access',
    alt: 'cách truy cập',
    senses: [['access', 'a way to get to something']],
  },
  {
    file: 'garden-137-debit-card',
    alt: 'thẻ ghi nợ',
    senses: [['debit card', 'a card for you to take money out of your bank account']],
  },
  {
    file: 'garden-138-overdraft',
    alt: 'thấu chi',
    senses: [['overdraft', 'taking out more money than what is available in the account']],
  },
  {
    file: 'garden-139-i-ll-get-you',
    alt: 'nhờ anh/chị làm giúp',
    senses: [["I'll get you", '(a way to ask people to do things)']],
  },
  {
    file: 'garden-140-i-ll-need-your',
    alt: 'tôi cần anh/chị cho...',
    senses: [["I'll need your", '(a way to request people to provide something)']],
  },
  {
    file: 'garden-141-if-you-could-just',
    alt: 'anh/chị làm giúp...',
    senses: [['If you could just', '(a polite way of asking people to do things)']],
  },
  {
    file: 'garden-142-deposit',
    alt: 'tiền gửi',
    senses: [['deposit', 'an amount of money that is put in a bank account']],
  },
  {
    file: 'garden-143-credit-card',
    alt: 'thẻ tín dụng',
    senses: [['credit card', 'a card to buy things and pay for them later']],
  },
  {
    file: 'garden-144-online-banking',
    alt: 'ngân hàng trực tuyến',
    senses: [['online banking', 'a service that allows people to do transactions online']],
  },
  {
    file: 'garden-253-survival',
    alt: 'sự sống còn',
    senses: [['survival', 'the state of living and being alive']],
  },
  {
    file: 'garden-254-defend',
    alt: 'bảo vệ',
    senses: [['defend', 'fight in order to keep something or someone safe']],
  },
  {
    file: 'garden-255-rough',
    alt: 'gian nan, dữ dội',
    senses: [['rough', 'be tough,difficult, violent']],
  },
  {
    file: 'garden-256-no-matter-what',
    alt: 'dù thế nào',
    senses: [['no matter what', "even if it's difficult"]],
  },
  {
    file: 'garden-257-get-down',
    alt: 'nằm xuống, cúi xuống',
    senses: [['get down', 'lower your body, not standing']],
  },
  {
    file: 'garden-258-stand-in-someone-s-way',
    alt: 'cản đường ai',
    senses: [["stand in someone's way", 'prevent a person from doing something']],
  },
  {
    file: 'garden-259-at-all-costs',
    alt: 'bằng mọi giá',
    senses: [['at all costs', "regardless of the cost involved, even if it's difficult"]],
  },
  {
    file: 'garden-260-horror-film',
    alt: 'phim kinh dị',
    senses: [['horror film', 'a very scary movie']],
  },
  {
    file: 'garden-261-comedy',
    alt: 'phim hài',
    senses: [['comedy', 'a funny movie']],
  },
  {
    file: 'garden-262-romantic-comedy',
    alt: 'phim hài lãng mạn',
    senses: [['romantic comedy', 'a funny movie where two people fall in love']],
  },
  {
    file: 'garden-263-animated-film',
    alt: 'phim hoạt hình',
    senses: [['animated film', 'a movie made with a series of drawings; not with live people']],
  },
  {
    file: 'garden-264-thriller',
    alt: 'phim gay cấn',
    senses: [['thriller', 'a very exciting film']],
  },
  {
    file: 'garden-265-drama',
    alt: 'phim chính kịch',
    senses: [['drama', 'a movie about a serious subject']],
  },
  {
    file: 'garden-266-press-kit',
    alt: 'bộ tài liệu báo chí',
    senses: [
      [
        'press kit',
        'group of photos, documents, articles, and information about a company given to reporters, newspapers, magazines, etc.',
      ],
    ],
  },
  {
    file: 'garden-267-i-ve-been-meaning-to',
    alt: 'tôi vẫn định...',
    senses: [["I've been meaning to", 'intend, plan to do something']],
  },
  {
    file: 'garden-268-extension',
    alt: 'gia hạn',
    senses: [['extension', 'make a deadline longer, extra time to do something']],
  },
  {
    file: 'garden-269-deadline',
    alt: 'hạn chót',
    senses: [['deadline', 'the date when something must be finished']],
  },
  {
    file: 'garden-270-finalize',
    alt: 'chốt lại',
    senses: [['finalize', 'finish, decide on all the details']],
  },
  {
    file: 'garden-271-delay',
    alt: 'trễ, chậm',
    senses: [['delay', 'late']],
  },
  {
    file: 'garden-272-run-into',
    alt: 'gặp phải',
    senses: [['run into', 'meet or encounter']],
  },
  {
    file: 'garden-273-beyond-someone-s-control',
    alt: 'ngoài tầm kiểm soát',
    senses: [["beyond someone's control", 'not able to control something']],
  },
  {
    file: 'garden-274-put-something-off',
    alt: 'hoãn lại',
    senses: [['put (something) off', 'plan to do something later']],
  },
  {
    file: 'garden-275-due',
    alt: 'đến hạn',
    senses: [['due', 'the date when something must be finished or happen']],
  },
  {
    file: 'garden-276-procrastinate',
    alt: 'chần chừ',
    senses: [
      [
        'procrastinate',
        'not do something now that should be done; do something later procrastinate',
      ],
    ],
  },
  {
    file: 'garden-277-behind',
    alt: 'trễ tiến độ',
    senses: [['behind', 'late with a project or things you have to do']],
  },
  {
    file: 'garden-278-hold-up',
    alt: 'làm chậm lại',
    senses: [['hold up', 'delay or slow something']],
  },
  {
    file: 'garden-279-tight-deadline',
    alt: 'hạn gấp',
    senses: [['tight deadline', 'a deadline that is really difficult to meet']],
  },
  {
    file: 'garden-280-remain',
    alt: 'ở lại',
    senses: [['remain', 'stay']],
  },
  {
    file: 'garden-281-approximately',
    alt: 'khoảng chừng',
    senses: [['approximately', 'an amount that is almost, but not exact']],
  },
  {
    file: 'garden-282-sponsor',
    alt: 'người bảo lãnh',
    senses: [['sponsor', 'someone who takes the responsibility for a person applying for a visa']],
  },
  {
    file: 'garden-283-invitation-letter',
    alt: 'thư mời',
    senses: [['invitation letter', 'a formal letter asking a person to come to a place']],
  },
  {
    file: 'garden-284-tie',
    alt: 'ràng buộc',
    senses: [['tie', 'responsibility that links a person to a place or a thing']],
  },
  {
    file: 'garden-285-evidence',
    alt: 'bằng chứng',
    senses: [['evidence', 'something that shows the thing is true']],
  },
  {
    file: 'garden-286-financially-independent',
    alt: 'tự lo được tài chính',
    senses: [
      ['financially independent', 'have enough money to live alone; do not need help with money'],
    ],
  },
  {
    file: 'garden-287-assets',
    alt: 'tài sản',
    senses: [['assets', 'things that are worth money that you own']],
  },
  {
    file: 'garden-288-grant',
    alt: 'cấp cho',
    senses: [['grant', 'let you have something']],
  },
  {
    file: 'garden-289-visa-officer',
    alt: 'viên chức xét visa',
    senses: [['visa officer', "a person who's job is to interview people for visas"]],
  },
  {
    file: 'garden-290-resident-permit',
    alt: 'giấy phép cư trú',
    senses: [['resident permit', 'an official document that allows you to live in a country']],
  },
  {
    file: 'garden-291-embassy',
    alt: 'đại sứ quán',
    senses: [
      [
        'embassy',
        'the group of people who represent your country in another country, located in the capital city',
      ],
    ],
  },
  {
    file: 'garden-292-application-form',
    alt: 'đơn xin, mẫu khai',
    senses: [
      [
        'application form',
        'a piece of paper you have to put information on to make a formal request',
      ],
    ],
  },
  {
    file: 'garden-293-consulate',
    alt: 'lãnh sự quán',
    senses: [
      [
        'consulate',
        'government building representing your country in another country; not located in a capital city',
      ],
    ],
  },
  {
    file: 'garden-294-it-sure-is',
    alt: 'đúng thế thật',
    senses: [['It sure is', 'Affirmation or confirmation of something']],
  },
  {
    file: 'garden-295-barely-even',
    alt: 'gần như không',
    senses: [['barely even', 'hardly, could almost not']],
  },
  {
    file: 'garden-296-catch',
    alt: 'nghe kịp, nghe rõ',
    senses: [['catch', 'hear, listen to']],
  },
  {
    file: 'garden-297-did-you-happen-to',
    alt: 'anh/chị có tình cờ...',
    senses: [['Did you happen to', 'By chance or casualty someone did something']],
  },
  {
    file: 'garden-298-by-the-way',
    alt: 'à mà này',
    senses: [['By the way', 'phrased used to interject another topic in a conversation']],
  },
  {
    file: 'garden-299-take-the-stairs',
    alt: 'đi thang bộ',
    senses: [['take the stairs', 'go up the stairs, use the stairs']],
  },
  {
    file: 'garden-300-small-talk',
    alt: 'chuyện xã giao',
    senses: [['small talk', 'short, firendly conversation about things that are not important']],
  },
  {
    file: 'garden-301-chat',
    alt: 'tán gẫu',
    senses: [['chat', 'talk (informal)']],
  },
  {
    file: 'garden-302-network',
    alt: 'kết nối quan hệ',
    senses: [['network', 'talk with people to form business connections']],
  },
  {
    file: 'garden-303-awkward',
    alt: 'khó xử',
    senses: [['awkward', 'difficult to deal with']],
  },
  {
    file: 'garden-304-uncomfortable',
    alt: 'không thoải mái',
    senses: [['uncomfortable', 'a feeling of being embarrassed or uneasy']],
  },
  {
    file: 'garden-305-seeing-someone',
    alt: 'đang hẹn hò',
    senses: [['seeing someone', 'dating or going out with someone']],
  },
  {
    file: 'garden-306-cheat-on-someone',
    alt: 'cắm sừng, ngoại tình',
    senses: [['cheat on (someone)', 'having a romantic relationship with someone else']],
  },
  {
    file: 'garden-307-on-a-break',
    alt: 'đang tạm xa nhau',
    senses: [['on a break', 'a relationship that is temporarily on hold']],
  },
  {
    file: 'garden-308-pull-yourself-together',
    alt: 'bình tĩnh lại',
    senses: [['pull yourself together', 'calm down, relax, organize your thoughts']],
  },
  {
    file: 'garden-309-immature',
    alt: 'trẻ con, non nớt',
    senses: [['immature', 'acting in a childish way']],
  },
  {
    file: 'garden-310-selfish',
    alt: 'ích kỷ',
    senses: [
      [
        'selfish',
        'having or showing concern only for yourself and not for the needs or feelings of other people',
      ],
    ],
  },
  {
    file: 'garden-311-ruin',
    alt: 'phá hỏng',
    senses: [['ruin', 'damage, destroy something']],
  },
  {
    file: 'garden-312-dump-someone',
    alt: 'bỏ rơi, đá',
    senses: [
      ['dump (someone)', 'end a relationship when the other person does not want to (informal)'],
    ],
  },
  {
    file: 'garden-313-partner',
    alt: 'người bạn đời',
    senses: [['partner', 'serious, long-term boyfriend of girlfriend']],
  },
  {
    file: 'garden-314-ex',
    alt: 'người cũ',
    senses: [['ex', 'former boyfriend, girlfriend, husband, or wife (informal)']],
  },
  {
    file: 'garden-315-love-life',
    alt: 'chuyện tình cảm',
    senses: [['love life', 'romantic social life']],
  },
  {
    file: 'garden-316-it-s-not-the-end-of-the-world',
    alt: 'chưa đến mức tận thế',
    senses: [["it's not the end of the world", "don't worry, it is not so serious"]],
  },
  {
    file: 'garden-317-intensive-care',
    alt: 'khoa hồi sức tích cực',
    senses: [['intensive care', 'place in the hospital where very ill patients are treated']],
  },
  {
    file: 'garden-318-critical-condition',
    alt: 'tình trạng nguy kịch',
    senses: [
      [
        'critical condition',
        'state where a person is very sick or injured, and has a risk of dying',
      ],
    ],
  },
  {
    file: 'garden-319-out-of-the-woods',
    alt: 'qua cơn nguy',
    senses: [['out of the woods', 'out trouble or danger,']],
  },
  {
    file: 'garden-320-stabilize',
    alt: 'làm ổn định',
    senses: [['stabilize', 'stop a patient from getting worse']],
  },
  {
    file: 'garden-321-intubate',
    alt: 'đặt nội khí quản',
    senses: [['intubate', 'place a plastic tube in a persons mouth to facilitate breathing']],
  },
  {
    file: 'garden-322-acute-respiratory-failure',
    alt: 'suy hô hấp cấp',
    senses: [['acute respiratory failure', 'condition in which a person stops breathing']],
  },
  {
    file: 'garden-323-defibrillator',
    alt: 'máy sốc điện tim',
    senses: [
      ['defibrillator', 'electric machine that shocks the heart and makes it start working again'],
    ],
  },
  {
    file: 'garden-324-bp',
    alt: 'huyết áp',
    senses: [['BP', 'blood pressure']],
  },
  {
    file: 'garden-325-flatline',
    alt: 'ngừng tim',
    senses: [['flatline', 'condition where the heart stops working']],
  },
  {
    file: 'garden-326-pulse',
    alt: 'mạch',
    senses: [['pulse', 'the number of times your heart beats per minute']],
  },
  {
    file: 'garden-327-hold-still',
    alt: 'giữ yên',
    senses: [['hold still', 'not move']],
  },
  {
    file: 'garden-328-hook-up',
    alt: 'gắn máy vào',
    senses: [['hook up', 'connect someone or something to a machine']],
  },
  {
    file: 'garden-329-cpr',
    alt: 'hồi sức tim phổi',
    senses: [
      ['CPR', 'procedure in which air is blown into another persons lungs though their mouth'],
    ],
  },
  {
    file: 'garden-330-chest-compressions',
    alt: 'ép tim ngoài lồng ngực',
    senses: [['chest compressions', "act of pushing on someone's chest to restart their heart"]],
  },
  {
    file: 'garden-331-resuscitate',
    alt: 'hồi sinh',
    senses: [['resuscitate', 'make someone who stopped breathing start breathing again']],
  },
  {
    file: 'garden-332-defibrillator',
    alt: 'máy khử rung tim',
    senses: [['defibrillator', 'machine that uses electricity to shock and restart the heart']],
  },
  {
    file: 'garden-333-er',
    alt: 'phòng cấp cứu',
    senses: [
      [
        'ER',
        'Emergency Room; place in the hospital where you bring sick or injured people in an emergency',
      ],
    ],
  },
  {
    file: 'garden-334-icu',
    alt: 'khoa chăm sóc đặc biệt',
    senses: [
      [
        'ICU',
        'Intensive Care Unit; place in the hospital where very sick or severely injured people are taken care of',
      ],
    ],
  },
  {
    file: 'garden-335-obligate',
    alt: 'buộc phải làm',
    senses: [['obligate', 'make a person do something because it is the right thing to do']],
  },
  {
    file: 'garden-336-cost-efficient',
    alt: 'tiết kiệm chi phí',
    senses: [['cost efficient', 'cheap, not expensive']],
  },
  {
    file: 'garden-337-redundancy',
    alt: 'sự cắt giảm nhân sự',
    senses: [['redundancy', "layoff, the ending of workers' employment"]],
  },
  {
    file: 'garden-338-implement',
    alt: 'triển khai',
    senses: [['implement', 'put a plan into action']],
  },
  {
    file: 'garden-339-lead-time',
    alt: 'thời gian hoàn thành',
    senses: [['lead time', 'the time between the beginning of a process and its end']],
  },
  {
    file: 'garden-340-efficiency',
    alt: 'hiệu suất',
    senses: [['efficiency', 'the ability to produce something more quickly']],
  },
  {
    file: 'garden-341-work-station',
    alt: 'vị trí làm việc',
    senses: [['work station', 'an area where a person works and does his job']],
  },
  {
    file: 'garden-342-given',
    alt: 'nhất định, cụ thể',
    senses: [['given', 'used to refer to a specific time, place or thing']],
  },
  {
    file: 'garden-343-defective',
    alt: 'bị lỗi',
    senses: [['defective', 'having a mistake or error that makes something not perfect']],
  },
  {
    file: 'garden-344-defect',
    alt: 'khuyết điểm, lỗi',
    senses: [['defect', 'a mistake or error that makes something not perfect']],
  },
  {
    file: 'garden-345-inventory',
    alt: 'hàng tồn kho',
    senses: [['inventory', 'supply of goods stored in a place']],
  },
  {
    file: 'garden-346-carrying-cost',
    alt: 'chi phí lưu kho',
    senses: [['carrying cost', 'the cost of holding inventory']],
  },
  {
    file: 'garden-347-warehouse',
    alt: 'nhà kho',
    senses: [['warehouse', 'large building where products or goods are stored']],
  },
  {
    file: 'garden-348-stock',
    alt: 'lượng hàng có sẵn',
    senses: [['stock', 'the supply of goods for sale, or available']],
  },
  {
    file: 'garden-349-bottleneck',
    alt: 'điểm nghẽn',
    senses: [['bottleneck', 'something that slows a process down']],
  },
  {
    file: 'garden-350-prestigious',
    alt: 'danh giá',
    senses: [['prestigious', 'being respected and admired for being successful or important']],
  },
  {
    file: 'garden-351-ticket-scalper',
    alt: 'dân bán vé chợ đen',
    senses: [['ticket scalper', 'person that buys and re-sales tickets at a higher price']],
  },
  {
    file: 'garden-352-once-in-a-lifetime',
    alt: 'cả đời có một lần',
    senses: [['once in a lifetime', 'something that happens very rarely, not common']],
  },
  {
    file: 'garden-353-float',
    alt: 'xe hoa',
    senses: [['float', 'a vehicle with a platform used to carry an exhibit in a parade']],
  },
  {
    file: 'garden-354-good-thing',
    alt: 'may mà',
    senses: [['good thing', 'it is good that something happened']],
  },
  {
    file: 'garden-355-stadium',
    alt: 'sân vận động',
    senses: [['stadium', 'a large structure where sport events are held']],
  },
  {
    file: 'garden-356-festival',
    alt: 'lễ hội',
    senses: [['festival', 'a special time or event when people gather to celebrate something']],
  },
  {
    file: 'garden-357-brasilia',
    alt: 'Brasília',
    senses: [['Brasilia', 'the capital of Brazil']],
  },
  {
    file: 'garden-358-take-a-chance',
    alt: 'thử liều xem',
    senses: [['take a chance', 'take a risk, do something that you would not usually do']],
  },
  {
    file: 'garden-359-ditch',
    alt: 'bỏ mặc, cắt đuôi',
    senses: [['ditch', 'leave someone on purpose (informal)']],
  },
  {
    file: 'garden-360-by-the-way',
    alt: 'nhân đây thì',
    senses: [['by the way', 'used to change the topic of a conversation']],
  },
  {
    file: 'garden-361-wonder',
    alt: 'không biết là...',
    senses: [['wonder', 'think about if something is possible']],
  },
  {
    file: 'garden-362-concert',
    alt: 'buổi hòa nhạc',
    senses: [['concert', 'a public performance of music']],
  },
  {
    file: 'garden-363-pick-up',
    alt: 'đi lấy, đi mua',
    senses: [['pick up', 'go and get']],
  },
  {
    file: 'garden-364-popular',
    alt: 'được yêu thích',
    senses: [['popular', 'very well known and well liked']],
  },
  {
    file: 'garden-365-bucks',
    alt: 'đô',
    senses: [['bucks', 'informal word for dollars']],
  },
  {
    file: 'garden-366-unfair',
    alt: 'không công bằng',
    senses: [['unfair', 'not fair, not just']],
  },
  {
    file: 'garden-367-suit',
    alt: 'bộ đồ vest',
    senses: [
      [
        'suit',
        'a set of clothes that usually consists of a jacket and a skirt or pair of pants that are made out of the same material',
      ],
    ],
  },
  {
    file: 'garden-368-play',
    alt: 'kịch',
    senses: [
      [
        'play',
        'a piece of writing that tells a story through the actions and words of characters and that is performed on a stage',
      ],
    ],
  },
  {
    file: 'garden-369-drop-off',
    alt: 'chở đến rồi để lại',
    senses: [['drop off', 'to go and leave someone at a certain place']],
  },
  {
    file: 'garden-370-no-way',
    alt: 'không được đâu',
    senses: [['no way', 'I cannot do it, it is not possible']],
  },
  {
    file: 'garden-371-lend',
    alt: 'cho mượn',
    senses: [
      [
        'lend',
        'to give (something) to (someone) to be used for a period of time and then returned',
      ],
    ],
  },
  {
    file: 'garden-372-flavor',
    alt: 'vị',
    senses: [['flavor', 'the way something tastes']],
  },
  {
    file: 'garden-373-aroma',
    alt: 'hương thơm',
    senses: [['aroma', 'the way something smells']],
  },
  {
    file: 'garden-374-pointer',
    alt: 'mẹo, lời chỉ dẫn',
    senses: [['pointer', 'tips, advice, hints']],
  },
  {
    file: 'garden-375-make-yourselves-at-home',
    alt: 'mọi người cứ tự nhiên',
    senses: [['make yourselves at home', 'get comfortable and feel like you are in your own home']],
  },
  {
    file: 'garden-376-good-taste',
    alt: 'khiếu thẩm mỹ tốt',
    senses: [['good taste', 'refers to liking nice things']],
  },
  {
    file: 'garden-377-bitter',
    alt: 'đắng',
    senses: [['bitter', 'opposite of sweet']],
  },
  {
    file: 'garden-378-pass-out',
    alt: 'ngất xỉu',
    senses: [['pass out', 'faint, loss consciousness']],
  },
  {
    file: 'garden-379-sweet',
    alt: 'ngọt',
    senses: [['sweet', 'containing a lot of sugar']],
  },
  {
    file: 'garden-380-have-a-seat',
    alt: 'mời ngồi',
    senses: [['have a seat', 'sit down, take a seat']],
  },
  {
    file: 'garden-381-spike',
    alt: 'pha thêm rượu hoặc thuốc',
    senses: [['spike', 'to add alcohol or drugs to (food or drink)']],
  },
  {
    file: 'garden-382-sour',
    alt: 'chua',
    senses: [['sour', 'having an acid taste that is like the taste of a lemon']],
  },
  {
    file: 'garden-383-exclusive',
    alt: 'kén khách, dành cho giới thượng lưu',
    senses: [['exclusive', 'only allowing in people from a high social class']],
  },
  {
    file: 'garden-384-bargain',
    alt: 'món hời',
    senses: [['bargain', 'a good deal, a cheap price']],
  },
  {
    file: 'garden-385-shop-around',
    alt: 'đi khảo giá',
    senses: [['shop around', 'look in many stores and try to find the best price']],
  },
  {
    file: 'garden-386-discount',
    alt: 'giảm giá',
    senses: [['discount', 'a lowering of the price of something']],
  },
  {
    file: 'garden-387-exclusive',
    alt: 'độc quyền, hàng hiếm',
    senses: [['exclusive', 'not common, unique']],
  },
  {
    file: 'garden-388-out-of-my-price-range',
    alt: 'quá tầm giá của tôi',
    senses: [['out of my price range', "too expensive, can't afford it"]],
  },
  {
    file: 'garden-389-offer',
    alt: 'ưu đãi',
    senses: [['offer', 'an opportunity to buy something at a low price']],
  },
  {
    file: 'garden-390-pricey',
    alt: 'đắt đỏ',
    senses: [['pricey', 'expensive']],
  },
  {
    file: 'garden-391-deal',
    alt: 'thỏa thuận mua',
    senses: [['deal', 'agreement to buy something']],
  },
  {
    file: 'garden-392-promotion',
    alt: 'khuyến mãi',
    senses: [['promotion', 'a special discount or offer on goods and services']],
  },
  {
    file: 'garden-393-cash',
    alt: 'tiền mặt',
    senses: [['cash', 'money in the form of coins and bills']],
  },
  {
    file: 'garden-394-credit-card',
    alt: 'thẻ tín dụng',
    senses: [['credit card', 'card that is used to buy things and pay at a later time']],
  },
  {
    file: 'garden-395-negotiate',
    alt: 'mặc cả',
    senses: [['negotiate', 'to discuss and fight for a better price']],
  },
  {
    file: 'garden-396-freebie',
    alt: 'quà tặng kèm',
    senses: [['freebie', 'a free item that is usually given to promote a product']],
  },
  {
    file: 'garden-397-medium',
    alt: 'cỡ vừa',
    senses: [['medium', 'an average size, not too big or small']],
  },
  {
    file: 'garden-398-total',
    alt: 'tổng tiền',
    senses: [['total', 'complete amount you must pay']],
  },
  {
    file: 'garden-399-instead',
    alt: 'thay vào đó',
    senses: [['instead', 'in replacement of']],
  },
  {
    file: 'garden-400-sounds-good',
    alt: 'nghe được đấy',
    senses: [['sounds good', 'seems or appears to be okay, I agree']],
  },
  {
    file: 'garden-401-pepperoni',
    alt: 'xúc xích pepperoni',
    senses: [['pepperoni', 'a spicy sausage usually on pizza']],
  },
  {
    file: 'garden-402-olive',
    alt: 'quả ô-liu',
    senses: [
      ['olive', 'a small, egg-shaped black or green fruit that is used as food or for making oil'],
    ],
  },
  {
    file: 'garden-403-crust',
    alt: 'viền bánh, vỏ bánh',
    senses: [['crust', 'the border of a pizza, or bread']],
  },
  {
    file: 'garden-404-two-for-one',
    alt: 'mua một tặng một',
    senses: [['two-for-one', 'pay for one and get another one free']],
  },
  {
    file: 'garden-405-total',
    alt: 'tổng cộng',
    senses: [['total', 'sum of everything']],
  },
  {
    file: 'garden-406-fast-food',
    alt: 'đồ ăn nhanh',
    senses: [['fast food', 'food that is quickly made and convenient if you are in a hurry']],
  },
  {
    file: 'garden-407-delivery',
    alt: 'giao hàng',
    senses: [['delivery', 'transported or taken to your house']],
  },
  {
    file: 'garden-408-dough',
    alt: 'bột nhào',
    senses: [['dough', 'a mix of flour and water that is used to make the base of a pizza']],
  },
  {
    file: 'garden-409-take-out',
    alt: 'đồ mang về',
    senses: [['take-out', 'food you take away from the restaurant to eat (AmE)']],
  },
  {
    file: 'garden-410-butter',
    alt: 'phết bơ',
    senses: [['butter', 'put butter on something']],
  },
  {
    file: 'garden-411-butcher',
    alt: 'xẻ thịt',
    senses: [['butcher', 'cut meat into pieces taking out bones and organs']],
  },
  {
    file: 'garden-412-right-away',
    alt: 'ngay lập tức',
    senses: [['Right away', 'quickly, as soon as possible']],
  },
  {
    file: 'garden-413-in-the-weeds',
    alt: 'ngập đầu ngập cổ',
    senses: [['in the weeds', 'in a difficult situation']],
  },
  {
    file: 'garden-414-sous-chef',
    alt: 'phó bếp',
    senses: [['sous chef', 'chef that helps and assists the head chef']],
  },
  {
    file: 'garden-415-peel',
    alt: 'gọt vỏ',
    senses: [['peel', 'remove the outter skin of a fruit or vegetable']],
  },
  {
    file: 'garden-416-chop',
    alt: 'băm, chặt',
    senses: [['chop', 'cut into small pieces']],
  },
  {
    file: 'garden-417-running-low-on',
    alt: 'gần hết',
    senses: [['running low on', 'to not have so much, having not enough']],
  },
  {
    file: 'garden-418-stir',
    alt: 'khuấy',
    senses: [['stir', 'move or mix something; usually with a spoon']],
  },
  {
    file: 'garden-419-bake',
    alt: 'nướng lò',
    senses: [['bake', 'to cook food at very high and dry heat']],
  },
  {
    file: 'garden-420-pan',
    alt: 'chảo',
    senses: [
      [
        'pan',
        'a usually shallow and open metal container that has a handle and that is used for cooking or baking',
      ],
    ],
  },
  {
    file: 'garden-421-pot',
    alt: 'nồi',
    senses: [['pot', 'a deep, round container that is used for cooking']],
  },
  {
    file: 'garden-422-dice',
    alt: 'cắt hạt lựu',
    senses: [['dice', 'to cut something into small cubes']],
  },
  {
    file: 'garden-423-stove',
    alt: 'bếp lò',
    senses: [['stove', 'a flat piece of kitchen equipment for cooking with fire']],
  },
  {
    file: 'garden-424-accurate',
    alt: 'chính xác',
    senses: [['accurate', 'having no mistakes or errors']],
  },
  {
    file: 'garden-425-conceived',
    alt: 'được thụ thai',
    senses: [['conceived', 'be created']],
  },
  {
    file: 'garden-426-due-date',
    alt: 'ngày dự sinh',
    senses: [['due date', 'date when the doctor thinks the baby will be born']],
  },
  {
    file: 'garden-427-everything-seems-to-be-in-order',
    alt: 'mọi thứ đều ổn cả',
    senses: [['everything seems to be in order', 'everything is okay, everything is normal']],
  },
  {
    file: 'garden-428-first-thing-in-the-morning',
    alt: 'sáng sớm, việc đầu tiên trong ngày',
    senses: [['first thing in the morning', 'early in the morning']],
  },
  {
    file: 'garden-429-break',
    alt: 'thời gian tạm xa nhau',
    senses: [['break', 'temporary stop in a romantic relationship']],
  },
  {
    file: 'garden-430-in-the-middle-of-nowhere',
    alt: 'giữa nơi đồng không mông quạnh',
    senses: [['in the middle of nowhere', 'far from a city or town']],
  },
  {
    file: 'garden-431-blaze',
    alt: 'đám cháy lớn',
    senses: [['blaze', 'a large, strong, dangerous fire']],
  },
  {
    file: 'garden-432-firefighter',
    alt: 'lính cứu hỏa',
    senses: [['firefighter', 'a person whose job is to put out fires (male or female)']],
  },
  {
    file: 'garden-433-the-boonies',
    alt: 'vùng khỉ ho cò gáy',
    senses: [['the boonies', 'a place far from cities or towns (informal)']],
  },
  {
    file: 'garden-434-first-thing-in-the-afternoon',
    alt: 'đầu giờ chiều',
    senses: [['first thing in the afternoon', 'early in the afternoon, before anything else']],
  },
  {
    file: 'garden-435-pregnancy-test',
    alt: 'que thử thai',
    senses: [['pregnancy test', 'a medical test done to see if a woman is pregnant']],
  },
  {
    file: 'garden-436-check-up',
    alt: 'buổi kiểm tra sức khỏe',
    senses: [['check-up', 'an appointment to see the doctor to make sure the person is healthy']],
  },
  {
    file: 'garden-437-goalie',
    alt: 'thủ môn',
    senses: [
      ['goalie', 'position in hockey; person who tries to stop the puck from going in the net'],
    ],
  },
  {
    file: 'garden-438-breakaway',
    alt: 'cú thoát ly',
    senses: [
      ['breakaway', 'state of becoming separated from a large group (especially in sports)'],
    ],
  },
  {
    file: 'garden-439-save',
    alt: 'cú cản phá',
    senses: [['save', 'the act of preventing a ball or puck from going in the net']],
  },
  {
    file: 'garden-440-puck',
    alt: 'đĩa côn cầu',
    senses: [['puck', 'small, round, black object that is used to play hockey']],
  },
  {
    file: 'garden-441-win-possession',
    alt: 'giành được bóng',
    senses: [['win possession', 'get control']],
  },
  {
    file: 'garden-442-check',
    alt: 'húc chắn',
    senses: [['check', 'use your body to push someone in hockey']],
  },
  {
    file: 'garden-443-ref',
    alt: 'trọng tài',
    senses: [['ref', 'person who makes sure the players follow the rules in a game']],
  },
  {
    file: 'garden-444-face-off',
    alt: 'pha tranh đĩa mở đầu',
    senses: [['face-off', 'a way of beginning a game by dropping the puck between two players']],
  },
  {
    file: 'garden-445-key',
    alt: 'then chốt',
    senses: [['key', 'very important']],
  },
  {
    file: 'garden-446-finals',
    alt: 'vòng chung kết',
    senses: [['finals', 'last game or series of games in a tournament or championship']],
  },
  {
    file: 'garden-447-hockey-stick',
    alt: 'gậy côn cầu',
    senses: [['hockey stick', 'long wooden stick shaped like an L; used for playing hockey']],
  },
  {
    file: 'garden-448-arena',
    alt: 'nhà thi đấu',
    senses: [['arena', 'large building where sports are played']],
  },
  {
    file: 'garden-449-rink',
    alt: 'sân băng',
    senses: [['rink', 'ice surface used to play hockey or skate on']],
  },
  {
    file: 'garden-450-nhl',
    alt: 'giải NHL',
    senses: [
      [
        'NHL',
        'National Hockey League; group of professional hockey teams that play in Canada and the US',
      ],
    ],
  },
  {
    file: 'garden-451-league',
    alt: 'giải đấu',
    senses: [['league', 'a group of sports teams that play against each other']],
  },
  {
    file: 'garden-452-screw-up',
    alt: 'làm hỏng việc',
    senses: [['screw up', 'mess up, make a mistake, fail']],
  },
  {
    file: 'garden-453-map-out',
    alt: 'vạch ra',
    senses: [['map out', 'planned, thought of']],
  },
  {
    file: 'garden-454-patch-someone-through',
    alt: 'nối máy',
    senses: [['patch (someone) through', 'connect or communicate over the telephone']],
  },
  {
    file: 'garden-455-tap',
    alt: 'gài máy nghe lén',
    senses: [['tap', 'attach a device to a phone line to listen secretly']],
  },
  {
    file: 'garden-456-greedy',
    alt: 'tham lam',
    senses: [['greedy', 'want too much; always wanting more']],
  },
  {
    file: 'garden-457-loose-someone-s-cool',
    alt: 'mất bình tĩnh',
    senses: [["loose (someone's) cool", 'to not control your feeling or emotions']],
  },
  {
    file: 'garden-458-clever',
    alt: 'khôn, lanh lợi',
    senses: [['clever', 'smart, intelligent']],
  },
  {
    file: 'garden-459-replica',
    alt: 'bản sao',
    senses: [['replica', 'a reproduction or copy of a product']],
  },
  {
    file: 'garden-460-heist',
    alt: 'vụ cướp',
    senses: [['heist', 'the act of stealing something from a shop or a bank (AmE, Informal)']],
  },
  {
    file: 'garden-461-bust',
    alt: 'vụ bắt quả tang',
    senses: [['bust', 'an event where the police catch people doing a crime']],
  },
  {
    file: 'garden-462-bandit',
    alt: 'cướp đường',
    senses: [['bandit', 'criminal who attacks and steals from people who travel']],
  },
  {
    file: 'garden-463-burglary',
    alt: 'vụ đột nhập trộm',
    senses: [['burglary', 'illegally entering a house or building to steal']],
  },
  {
    file: 'garden-464-escape-route',
    alt: 'đường tẩu thoát',
    senses: [['escape route', 'a planned way of going from one place to another and escaping']],
  },
  {
    file: 'garden-465-asap',
    alt: 'càng sớm càng tốt',
    senses: [['ASAP', 'as soon as possible']],
  },
  {
    file: 'garden-466-tech',
    alt: 'bên kỹ thuật',
    senses: [['tech', 'technology']],
  },
  {
    file: 'garden-467-toner',
    alt: 'mực in',
    senses: [['toner', 'ink used in a printer or photocopier']],
  },
  {
    file: 'garden-468-on-someone-s-way',
    alt: 'đang trên đường',
    senses: [["on (someone's) way", 'while moving from one place to another']],
  },
  {
    file: 'garden-469-break-down',
    alt: 'hỏng hóc',
    senses: [['break down', 'suddenly stop working']],
  },
  {
    file: 'garden-470-never-mind',
    alt: 'thôi bỏ đi',
    senses: [['never mind', "forget the last thing I said; don't worry about it"]],
  },
  {
    file: 'garden-471-practical-joke',
    alt: 'cú chơi khăm',
    senses: [['practical joke', 'a joke where something is done, rather than said']],
  },
  {
    file: 'garden-472-ridiculous',
    alt: 'vô lý hết sức',
    senses: [['ridiculous', 'very unreasonable or silly']],
  },
  {
    file: 'garden-473-malfunction',
    alt: 'sự cố hỏng hóc',
    senses: [['malfunction', 'a problem causing a thing to stop working properly']],
  },
  {
    file: 'garden-474-bug',
    alt: 'lỗi kỹ thuật',
    senses: [['bug', 'a technical problem that causes a computer or system to not work properly']],
  },
  {
    file: 'garden-475-office-equipment',
    alt: 'thiết bị văn phòng',
    senses: [['office equipment', 'tools used in an office']],
  },
  {
    file: 'garden-476-paper-jam',
    alt: 'kẹt giấy',
    senses: [['paper jam', 'paper getting stuck in a photocopier, fax machine, or printer']],
  },
  {
    file: 'garden-477-damage',
    alt: 'làm hư hại',
    senses: [
      ['damage', 'break or harm something, make something not work properly, or not look perfect'],
    ],
  },
  {
    file: 'garden-478-power-surge',
    alt: 'xung điện tăng vọt',
    senses: [
      ['power surge', 'an increase in electrical current that can damage electric equipment'],
    ],
  },
  {
    file: 'garden-479-breakdown',
    alt: 'sự hỏng máy',
    senses: [['breakdown', 'the act of a machine suddenly not working properly']],
  },
  {
    file: 'garden-480-turbulence',
    alt: 'nhiễu động không khí',
    senses: [
      [
        'turbulence',
        'sudden, strong movement of air especially that causes a plane to move up and down in the air',
      ],
    ],
  },
  {
    file: 'garden-481-rough',
    alt: 'xóc, dằn',
    senses: [['rough', 'having or causing sudden violent movements']],
  },
  {
    file: 'garden-482-patch',
    alt: 'vùng nhỏ',
    senses: [['patch', 'small area']],
  },
  {
    file: 'garden-483-bumpy',
    alt: 'gập ghềnh, xóc nảy',
    senses: [['bumpy', 'having sudden up and down movements']],
  },
  {
    file: 'garden-484-fasten',
    alt: 'cài, thắt',
    senses: [['fasten', 'to fasten']],
  },
  {
    file: 'garden-485-cabin-baggage',
    alt: 'hành lý mang lên khoang',
    senses: [
      ['cabin baggage', 'suitcases and luggage that travels inside the plane with the passengers'],
    ],
  },
  {
    file: 'garden-486-stow',
    alt: 'xếp gọn',
    senses: [['stow', 'stowed']],
  },
  {
    file: 'garden-487-suspend',
    alt: 'tạm ngừng',
    senses: [['suspend', 'will be suspending']],
  },
  {
    file: 'garden-488-refrain',
    alt: 'xin đừng, kiềm chế',
    senses: [['refrain', 'avoid doing']],
  },
  {
    file: 'garden-489-lavatory',
    alt: 'nhà vệ sinh',
    senses: [['lavatory', 'room with a sink and toilet, chiefly on an airplane or train']],
  },
  {
    file: 'garden-490-overhead-bin',
    alt: 'khoang hành lý phía trên',
    senses: [['overhead bin', 'place above the seat in an airplane where you can store luggage']],
  },
  {
    file: 'garden-491-carry-on',
    alt: 'hành lý xách tay',
    senses: [['carry-on', 'a suit case that you bring onto the plane']],
  },
  {
    file: 'garden-492-table-tray',
    alt: 'bàn gấp',
    senses: [
      ['table tray', 'a table that folds down from the seat in front of you on a an airplane'],
    ],
  },
  {
    file: 'garden-493-life-jacket',
    alt: 'áo phao',
    senses: [
      ['life jacket', 'piece of clothing that you ware to stay floating in water /life jacket'],
    ],
  },
  {
    file: 'garden-494-oxygen-mask',
    alt: 'mặt nạ ô-xy',
    senses: [['oxygen mask', 'a mask worn over your mouth and nose so you can breathe']],
  },
  {
    file: 'garden-495-crm',
    alt: 'quản trị quan hệ khách hàng',
    senses: [
      ['CRM', 'processes, services, technology, and people used to attract and keep customers'],
    ],
  },
  {
    file: 'garden-496-custom',
    alt: 'làm theo yêu cầu riêng',
    senses: [['custom', 'specially made to fit the needs of a person or organization']],
  },
  {
    file: 'garden-497-core-values',
    alt: 'giá trị cốt lõi',
    senses: [['core values', 'most important beliefs']],
  },
  {
    file: 'garden-498-growth-opportunity',
    alt: 'cơ hội phát triển',
    senses: [['growth opportunity', 'chance to gain new skills']],
  },
  {
    file: 'garden-499-industry-leader',
    alt: 'dẫn đầu ngành',
    senses: [['industry leader', 'being the best in that particular field or industry']],
  },
  {
    file: 'garden-500-undisputed',
    alt: 'không ai bàn cãi',
    senses: [['undisputed', 'definitely true, not doubted']],
  },
  {
    file: 'garden-501-read-up',
    alt: 'đọc tìm hiểu',
    senses: [['read up', 'read to gain the most recent information on a subject']],
  },
  {
    file: 'garden-502-unleash',
    alt: 'giải phóng, tung ra',
    senses: [['unleash', 'release; allow something to happen']],
  },
  {
    file: 'garden-503-resonate',
    alt: 'gây đồng cảm',
    senses: [['resonate', 'have a special meaning or importance for someone']],
  },
  {
    file: 'garden-504-integrated-solutions',
    alt: 'giải pháp tích hợp',
    senses: [
      [
        'integrated solutions',
        'combine things to find a plan or a way to deal with a problem (esp. in business)',
      ],
    ],
  },
  {
    file: 'garden-505-competitive-advantage',
    alt: 'lợi thế cạnh tranh',
    senses: [['competitive advantage', 'something that places a company above the competition']],
  },
  {
    file: 'garden-506-optimize',
    alt: 'tối ưu hóa',
    senses: [['optimize', 'make something as effective as possible']],
  },
  {
    file: 'garden-507-align',
    alt: 'đồng hành, gắn kết',
    senses: [['align', 'join a group in supporting something']],
  },
  {
    file: 'garden-508-platform',
    alt: 'nền tảng',
    senses: [['platform', 'a program that tells a computer how to work']],
  },
  {
    file: 'garden-509-fall-for-it',
    alt: 'tin sập bẫy',
    senses: [['fall for it', 'believe a lie']],
  },
  {
    file: 'garden-510-tie-up',
    alt: 'buộc lại, trói',
    senses: [['tie up', 'to attach someone or something with a rope or string']],
  },
  {
    file: 'garden-511-drag',
    alt: 'kéo, lôi',
    senses: [['drag', 'move something usually heavy']],
  },
  {
    file: 'garden-512-the-cat-s-out-of-the-bag',
    alt: 'lộ hết rồi',
    senses: [["the cat's out of the bag", 'the truth is revealed,']],
  },
  {
    file: 'garden-513-gullible',
    alt: 'dễ tin người',
    senses: [['gullible', 'easily believing something that is not true, easily fooled']],
  },
  {
    file: 'garden-514-frank',
    alt: 'thẳng thắn',
    senses: [
      ['frank', 'used to say that someone is speaking or writing in a very direct and honest way'],
    ],
  },
  {
    file: 'garden-515-compulsive-liar',
    alt: 'kẻ nói dối như bệnh',
    senses: [['compulsive liar', "person that can't tell the truth, lies about anything"]],
  },
  {
    file: 'garden-516-disoriented',
    alt: 'mất phương hướng',
    senses: [['disoriented', 'state of not knowing where you are, confused']],
  },
  {
    file: 'garden-517-spill-the-beans',
    alt: 'nói hết ra',
    senses: [
      ['spill the beans', "tell the truth when you don't really want to; tell someone everything"],
    ],
  },
  {
    file: 'garden-518-wizard',
    alt: 'pháp sư',
    senses: [['wizard', 'the male form of a witch; man that practices magic']],
  },
  {
    file: 'garden-519-sail',
    alt: 'đi thuyền buồm',
    senses: [['sail', 'travel in a boat that is powered by wind']],
  },
  {
    file: 'garden-520-for-a-little-while',
    alt: 'một lát',
    senses: [['for a little while', 'for a short amount of time']],
  },
  {
    file: 'garden-521-a-dip',
    alt: 'ngụp một cái',
    senses: [['a dip', 'a swim']],
  },
  {
    file: 'garden-522-doggy-paddle',
    alt: 'kiểu bơi cún',
    senses: [['doggy-paddle', 'swim like a dog']],
  },
  {
    file: 'garden-523-breast-stroke',
    alt: 'bơi ếch',
    senses: [
      [
        'breast stroke',
        'way of swimming where the person moves the arms and legs in a half-circle in front of them; like a frog',
      ],
    ],
  },
  {
    file: 'garden-524-backstroke',
    alt: 'bơi ngửa',
    senses: [['backstroke', 'swim on your back with arms moving up and down in a circle']],
  },
  {
    file: 'garden-525-straight-towards',
    alt: 'nhắm thẳng tới',
    senses: [['straight towards', 'directly in the direction of something']],
  },
  {
    file: 'garden-526-swim-suit',
    alt: 'áo tắm',
    senses: [['swim suit', 'clothes you wear when you go swimming (AmE)']],
  },
  {
    file: 'garden-527-swimming-costume',
    alt: 'đồ bơi',
    senses: [['swimming costume', 'clothes you wear when you go swimming (BrE)']],
  },
  {
    file: 'garden-528-towel',
    alt: 'khăn tắm',
    senses: [['towel', 'piece of soft cloth you use to dry yourself after swimming or bathing']],
  },
  {
    file: 'garden-529-tan',
    alt: 'tắm nắng cho da rám',
    senses: [['tan', 'lie in the sun and try to make your skin more brown']],
  },
  {
    file: 'garden-530-dive',
    alt: 'lao đầu xuống nước',
    senses: [['dive', 'jump into the water with your head first']],
  },
  {
    file: 'garden-531-educational-background',
    alt: 'quá trình học vấn',
    senses: [['educational background', "the history of the education you've had"]],
  },
  {
    file: 'garden-532-with-honors',
    alt: 'tốt nghiệp loại ưu',
    senses: [['with honors', 'with special recognition for receiving very high marks']],
  },
  {
    file: 'garden-533-major',
    alt: 'chuyên ngành chính',
    senses: [['major', 'the main field of study in an undergraduate degree']],
  },
  {
    file: 'garden-534-specialization',
    alt: 'chuyên môn hẹp',
    senses: [['specialization', 'a limited area of study']],
  },
  {
    file: 'garden-535-minor',
    alt: 'học ngành phụ',
    senses: [['minor', 'to have a secondary area of study in an undergraduate program']],
  },
  {
    file: 'garden-536-course-of-study',
    alt: 'chương trình học',
    senses: [['course of study', 'the combination of courses taken in a degree program']],
  },
  {
    file: 'garden-537-track',
    alt: 'hướng học',
    senses: [['track', 'course of study']],
  },
  {
    file: 'garden-538-postgraduate',
    alt: 'sau đại học',
    senses: [['postgraduate', "masters or Ph.D; education above the bachelor's degree level"]],
  },
  {
    file: 'garden-539-hence',
    alt: 'do vậy',
    senses: [['hence', 'for that reason']],
  },
  {
    file: 'garden-540-pursue',
    alt: 'theo đuổi',
    senses: [['pursue', 'try to do something over a longer period of time']],
  },
  {
    file: 'garden-541-strive',
    alt: 'nỗ lực',
    senses: [['strive', 'try hard to do something']],
  },
  {
    file: 'garden-542-breadth',
    alt: 'độ rộng, tầm bao quát',
    senses: [['breadth', 'a wide range or scope of something']],
  },
  {
    file: 'garden-543-significant',
    alt: 'đáng kể',
    senses: [['significant', 'important and large enough to have a noticeable effect']],
  },
  {
    file: 'garden-544-contribution',
    alt: 'sự đóng góp',
    senses: [['contribution', 'adding or giving something']],
  },
  {
    file: 'garden-545-tertiary-education',
    alt: 'giáo dục bậc cao',
    senses: [['tertiary education', 'university education']],
  },
  {
    file: 'garden-546-take-initiative',
    alt: 'chủ động ra tay',
    senses: [['take initiative', 'take the chance to do something before others do']],
  },
  {
    file: 'garden-547-distinguish',
    alt: 'tạo nét riêng',
    senses: [['distinguish', 'make something different in a special way']],
  },
  {
    file: 'garden-548-attribute',
    alt: 'phẩm chất',
    senses: [['attribute', 'a good quality or feature that someone has']],
  },
  {
    file: 'garden-549-scrutinize',
    alt: 'xem xét kỹ lưỡng',
    senses: [['scrutinize', 'examine something in a careful and critical way']],
  },
  {
    file: 'garden-550-certainly',
    alt: 'chắc chắn rồi',
    senses: [['certainly', 'with out doubt; of course']],
  },
  {
    file: 'garden-551-may-i-take-your-name',
    alt: 'cho tôi xin tên anh/chị',
    senses: [['may I take your name', "polite way to ask for someone's name"]],
  },
  {
    file: 'garden-552-let-someone-know',
    alt: 'cho ai hay',
    senses: [['let (someone) know', 'tell someone']],
  },
  {
    file: 'garden-553-momentarily',
    alt: 'trong chốc lát',
    senses: [['momentarily', 'in a very short time']],
  },
  {
    file: 'garden-554-be-ready-for-you',
    alt: 'sẵn sàng gặp anh/chị',
    senses: [['be ready for you', 'is prepared to meet with you']],
  },
  {
    file: 'garden-555-show-someone-to',
    alt: 'dẫn ai tới',
    senses: [['show (someone) to', 'show a person the way to a place']],
  },
  {
    file: 'garden-556-right-this-way',
    alt: 'mời đi lối này',
    senses: [['right this way', 'phrase you use to show someone the direction to walk']],
  },
  {
    file: 'garden-557-administrative-assistant',
    alt: 'trợ lý hành chính',
    senses: [['administrative assistant', 'secretary']],
  },
  {
    file: 'garden-558-lobby',
    alt: 'tiền sảnh',
    senses: [['lobby', 'the waiting area of a building']],
  },
  {
    file: 'garden-559-front-desk',
    alt: 'quầy tiếp tân',
    senses: [['front desk', 'the desk at the entrance of a building where the receptionist sits']],
  },
  {
    file: 'garden-560-field-calls',
    alt: 'tiếp và chuyển cuộc gọi',
    senses: [['field calls', 'receive and direct phone calls']],
  },
  {
    file: 'garden-561-switchboard',
    alt: 'tổng đài',
    senses: [
      [
        'switchboard',
        'a system used to connect phone calls to many different phone lines within a building',
      ],
    ],
  },
  {
    file: 'garden-562-ruin',
    alt: 'phá tan',
    senses: [['ruin', 'destroy']],
  },
  {
    file: 'garden-563-bastard',
    alt: 'thằng tồi',
    senses: [['bastard', 'an cruel or unkind person']],
  },
  {
    file: 'garden-564-jealousy',
    alt: 'sự ghen tức',
    senses: [
      ['jealousy', 'a feeling of being supplanted; apprehensive of losing affection or position.'],
    ],
  },
  {
    file: 'garden-565-insane',
    alt: 'điên rồ',
    senses: [['insane', 'very crazy']],
  },
  {
    file: 'garden-566-overwhelmed',
    alt: 'choáng ngợp',
    senses: [['overwhelmed', 'state of being affected deeply in mind or emotion']],
  },
  {
    file: 'garden-567-bun-in-the-oven',
    alt: 'có tin vui',
    senses: [['bun in the oven', 'informal way of saying: pregnant']],
  },
  {
    file: 'garden-568-confess',
    alt: 'thừa nhận',
    senses: [['confess', 'to admit (a fault or crime)']],
  },
  {
    file: 'garden-569-ridiculous',
    alt: 'vô lý',
    senses: [['ridiculous', 'absurd, not logical']],
  },
  {
    file: 'garden-570-eavesdrop',
    alt: 'nghe lén',
    senses: [['eavesdrop', "listen to another person's conversation"]],
  },
  {
    file: 'garden-571-split-up-with',
    alt: 'chia tay với',
    senses: [['split up with', 'end a relationship with']],
  },
  {
    file: 'garden-572-deceit',
    alt: 'sự dối trá',
    senses: [['deceit', 'dishonest behavior']],
  },
  {
    file: 'garden-573-a-homewrecker',
    alt: 'kẻ phá hoại gia đình',
    senses: [
      ['a homewrecker', 'a person who has a relationship with a married man or a married woman'],
    ],
  },
  {
    file: 'garden-574-a-fraud',
    alt: 'kẻ giả tạo',
    senses: [['a fraud', 'a person who is not who they seem; a person who lies']],
  },
  {
    file: 'garden-575-unfaithful',
    alt: 'không chung thủy',
    senses: [
      [
        'unfaithful',
        'to have a sexual relationship with someone who is not your husband, wife, boyfriend, or girlfriend',
      ],
    ],
  },
  {
    file: 'garden-576-a-perfect-fit',
    alt: 'người quá phù hợp',
    senses: [['a perfect fit', 'the right person for the job']],
  },
  {
    file: 'garden-577-acumen',
    alt: 'sự nhạy sắc',
    senses: [['acumen', 'the ability to think clearly and make good decisions']],
  },
  {
    file: 'garden-578-excel',
    alt: 'xuất sắc',
    senses: [['excel', 'be superior to, among the best']],
  },
  {
    file: 'garden-579-head',
    alt: 'đứng đầu',
    senses: [['head', 'to be the leader of something']],
  },
  {
    file: 'garden-580-implement',
    alt: 'thực thi',
    senses: [['implement', 'to make something active or effective']],
  },
  {
    file: 'garden-581-training-session',
    alt: 'buổi tập huấn',
    senses: [
      ['training session', 'a meeting where people acquire skills and knowledge about a subject'],
    ],
  },
  {
    file: 'garden-582-struggle',
    alt: 'gặp khó, chật vật',
    senses: [['struggle', 'have a difficult time']],
  },
  {
    file: 'garden-583-punctuality',
    alt: 'sự đúng giờ',
    senses: [['punctuality', 'arriving or doing something at the expected or planned time']],
  },
  {
    file: 'garden-584-address',
    alt: 'xử lý, đề cập',
    senses: [['address', 'to deal with (a matter, issue, problem, etc.)']],
  },
  {
    file: 'garden-585-short-list',
    alt: 'lọc danh sách ngắn',
    senses: [
      ['short list', 'to select a few candidates in order to make a final selection or decision'],
    ],
  },
  {
    file: 'garden-586-prospect',
    alt: 'ứng viên tiềm năng',
    senses: [['prospect', 'someone or something that is likely to succeed or to be chosen']],
  },
  {
    file: 'garden-587-cv',
    alt: 'sơ yếu lý lịch',
    senses: [
      [
        'CV',
        'curriculum vitae; a short document that describes your education, work experience, etc.',
      ],
    ],
  },
  {
    file: 'garden-588-shortcoming',
    alt: 'điểm yếu',
    senses: [['shortcoming', 'a weakness that someone has']],
  },
  {
    file: 'garden-589-asset',
    alt: 'thế mạnh',
    senses: [['asset', 'a valuable or beneficial thing or ability that a person has']],
  },
  {
    file: 'garden-590-triumph',
    alt: 'thắng lợi lớn',
    senses: [['triumph', 'a great success or achievement a person has/ triumph']],
  },
  {
    file: 'garden-591-wingman',
    alt: 'người trợ giúp bên cạnh',
    senses: [['wingman', 'a person who provides help, support, or protection']],
  },
  {
    file: 'garden-592-on-the-brink',
    alt: 'bên bờ, sát ngưỡng',
    senses: [['on the brink', 'at a critical point']],
  },
  {
    file: 'garden-593-tied',
    alt: 'hòa điểm',
    senses: [['tied', 'having the same score']],
  },
  {
    file: 'garden-594-kick-off',
    alt: 'cú phát bóng khai cuộc',
    senses: [['kick off', 'the first movement or kick of the ball to begin the game']],
  },
  {
    file: 'garden-595-throw-in',
    alt: 'quả ném biên',
    senses: [
      [
        'throw in',
        'action of throwing the ball onto the field with your hands to restart the game',
      ],
    ],
  },
  {
    file: 'garden-596-no-question-about-it',
    alt: 'không phải nghi ngờ gì',
    senses: [['no question about it', 'there is no doubt, it is correct']],
  },
  {
    file: 'garden-597-by-a-mile',
    alt: 'hơn hẳn một trời một vực',
    senses: [['by a mile', 'a lot']],
  },
  {
    file: 'garden-598-foul',
    alt: 'lỗi phạm',
    senses: [['foul', 'illegal action committed against a player']],
  },
  {
    file: 'garden-599-penalty-kick',
    alt: 'quả phạt đền',
    senses: [['penalty kick', 'a kick against only the goalkeeper as a reward for a foul']],
  },
  {
    file: 'garden-600-goal-kick',
    alt: 'quả phát bóng lên',
    senses: [['goal kick', 'when the goalie kicks the ball to re-start play']],
  },
  {
    file: 'garden-601-corner-kick',
    alt: 'quả phạt góc',
    senses: [['corner kick', 'when a player kicks the ball from a corner after a penalty']],
  },
  {
    file: 'garden-602-out-of-bounds',
    alt: 'ra ngoài biên',
    senses: [['out of bounds', 'outside the area that is allowed for play']],
  },
  {
    file: 'garden-603-offside',
    alt: 'việt vị',
    senses: [
      [
        'offside',
        "a position on the opponent's part of the field where your are not allowed to be",
      ],
    ],
  },
  {
    file: 'garden-604-goalkeeper',
    alt: 'thủ môn',
    senses: [['goalkeeper', 'person who prevents the ball from going into the net (BrE)']],
  },
  {
    file: 'garden-605-defender',
    alt: 'hậu vệ',
    senses: [['defender', 'person who prevents the other team from getting near the net']],
  },
  {
    file: 'garden-606-match',
    alt: 'trận đấu',
    senses: [['match', 'game (BrE)']],
  },
  {
    file: 'garden-607-pitch',
    alt: 'sân bóng',
    senses: [['pitch', 'soccer field (BrE)']],
  },
  {
    file: 'garden-608-championship',
    alt: 'trận tranh vô địch',
    senses: [['championship', 'final game in a series that determines the overall winner']],
  },
  {
    file: 'garden-609-definitive-conclusion',
    alt: 'kết luận dứt khoát',
    senses: [
      ['definitive conclusion', 'a final judgment that is not able to be changed; that is final'],
    ],
  },
  {
    file: 'garden-610-single-handedly',
    alt: 'một tay làm nên',
    senses: [['single-handedly', 'do something on your own, without help']],
  },
  {
    file: 'garden-611-investigative-approach',
    alt: 'cách tiếp cận điều tra',
    senses: [['investigative approach', 'way of looking for information']],
  },
  {
    file: 'garden-612-flawed',
    alt: 'có sai sót',
    senses: [['flawed', 'having errors or mistake']],
  },
  {
    file: 'bench-garden-2001-get-cold-feet',
    alt: 'chùn chân',
    senses: [['get cold feet', 'become nervous and reconsider a decision about an']],
  },
  {
    file: 'bench-garden-2002-freak-out',
    alt: 'mất bình tĩnh',
    senses: [['freak out', "lose one's nerve"]],
  },
  {
    file: 'bench-garden-2003-soul-searching',
    alt: 'tự vấn lòng mình',
    senses: [['soul-searching', "long and careful examination of one's thoughts and"]],
  },
  {
    file: 'bench-garden-2004-slap-some-sense-into',
    alt: 'tát cho tỉnh ra',
    senses: [['slap some sense into', 'remind someone to stay calm']],
  },
  {
    file: 'bench-garden-2005-fiance-fiancee',
    alt: 'vị hôn phu, hôn thê',
    senses: [['fiance/fiancee', 'male/female who is engaged to be married']],
  },
  {
    file: 'bench-garden-2006-bridesgroom',
    alt: 'chú rể',
    senses: [['bridesgroom', 'groom']],
  },
  {
    file: 'bench-garden-2007-betrothal',
    alt: 'lễ hứa hôn',
    senses: [['betrothal', 'engagement']],
  },
  {
    file: 'bench-garden-2008-unfaithful',
    alt: 'không chung thủy',
    senses: [['unfaithful', 'not sexually faithful to a spouse or lover']],
  },
  {
    file: 'bench-garden-2009-don-t-see-eye-to-eye',
    alt: 'không đồng quan điểm',
    senses: [["don't see eye to eye", 'have differences of opinion']],
  },
  {
    file: 'bench-garden-2010-point-and-shoot',
    alt: 'máy ảnh compact',
    senses: [
      [
        'point-and-shoot',
        'Any compact non-SLR camera with non-interchangeable lenses, using automatic settings and simplified controls. Generally desired by novices and casual users.',
      ],
    ],
  },
  {
    file: 'bench-garden-2011-interest-someone-in',
    alt: 'giới thiệu cho ai',
    senses: [['interest someone in', 'try to persuade someone to buy, do, or eat something']],
  },
  {
    file: 'bench-garden-2012-lens',
    alt: 'thấu kính, ống kính',
    senses: [
      [
        'lens',
        'a transparent optical device used to converge or diverge transmitted light and to form images',
      ],
    ],
  },
  {
    file: 'bench-garden-2013-polarizing-filter',
    alt: 'kính lọc phân cực',
    senses: [
      [
        'polarizing filter',
        'a camera lens filter used to control the plane of polarization of light entering the lens.',
      ],
    ],
  },
  {
    file: 'bench-garden-2014-entry-level',
    alt: 'dành cho người mới',
    senses: [['entry-level', 'simple and appropriate to an inexperienced person']],
  },
  {
    file: 'bench-garden-2015-tripod',
    alt: 'chân máy ba càng',
    senses: [['tripod', 'a three-legged stand for a camera']],
  },
  {
    file: 'bench-garden-2016-filter',
    alt: 'kính lọc',
    senses: [
      [
        'filter',
        'a lens screen of dyed gelatin or glass for controlling color or for diminishing the intensity of light',
      ],
    ],
  },
  {
    file: 'bench-garden-2017-exposure',
    alt: 'độ phơi sáng',
    senses: [
      [
        'exposure',
        'the process of light hitting a photosensitive surface, such as film or a digital image sensor',
      ],
    ],
  },
  {
    file: 'bench-garden-2018-shutter',
    alt: 'màn trập',
    senses: [
      [
        'shutter',
        'a mechanical device for opening and closing the aperture of a camera lens to expose film',
      ],
    ],
  },
  {
    file: 'bench-garden-2019-wide-angle-lens',
    alt: 'ống kính góc rộng',
    senses: [
      [
        'wide-angle lens',
        'a lens which has a wide coverage angle so it can take in a great deal of scene, usually any lens shorter than 42mm',
      ],
    ],
  },
  {
    file: 'bench-garden-2020-dry-clean',
    alt: 'giặt khô',
    senses: [['dry clean', 'way to clean clothes without water using chemicals']],
  },
  {
    file: 'bench-garden-2021-spill',
    alt: 'làm đổ',
    senses: [['spill', 'to allow something to fall from the container']],
  },
  {
    file: 'bench-garden-2022-stained',
    alt: 'bị vết bẩn',
    senses: [['stained', 'marked or dyed or discolored with foreign matter']],
  },
  {
    file: 'bench-garden-2023-starch',
    alt: 'hồ cứng',
    senses: [['starch', 'stiffen (clothes, etc) with starch']],
  },
  {
    file: 'bench-garden-2024-iron',
    alt: 'ủi',
    senses: [['iron', 'to smooth clothes with a heated iron']],
  },
  {
    file: 'bench-garden-2025-delicate',
    alt: 'dễ hư',
    senses: [['delicate', 'easily damaged']],
  },
  {
    file: 'bench-garden-2026-fabric',
    alt: 'vải',
    senses: [['fabric', 'cloth']],
  },
  {
    file: 'bench-garden-2027-neighborhood',
    alt: 'khu quanh đây',
    senses: [['neighborhood', 'the surrounding area']],
  },
  {
    file: 'bench-garden-2028-to-press',
    alt: 'ép ủi',
    senses: [['to press', 'to iron']],
  },
  {
    file: 'bench-garden-2029-hanger',
    alt: 'móc áo',
    senses: [
      [
        'hanger',
        'a shoulder-shaped frame with a hook at the top for draping and hanging a piece of clothing when not in use',
      ],
    ],
  },
  {
    file: 'bench-garden-2030-skyrocket',
    alt: 'tăng vọt',
    senses: [['skyrocket', 'rise rapidly, as in price']],
  },
  {
    file: 'bench-garden-2031-out-of-control',
    alt: 'vượt kiểm soát',
    senses: [['out of control', 'beyond the ability to direct the actions of something']],
  },
  {
    file: 'bench-garden-2032-budget',
    alt: 'lập ngân sách',
    senses: [['budget', 'plan the way to spend money in order to save more']],
  },
  {
    file: 'bench-garden-2033-allocate',
    alt: 'phân bổ',
    senses: [['allocate', 'assign']],
  },
  {
    file: 'bench-garden-2034-frankly-speaking',
    alt: 'nói thẳng ra',
    senses: [['frankly speaking', 'to be honest, to say it directly']],
  },
  {
    file: 'bench-garden-2035-capital',
    alt: 'vốn',
    senses: [['capital', 'the wealth in money or property one owns']],
  },
  {
    file: 'bench-garden-2036-finances',
    alt: 'tình hình tài chính',
    senses: [['finances', "one's monetary resources"]],
  },
  {
    file: 'bench-garden-2037-to-bring-in-the-dough',
    alt: 'kiếm ra tiền',
    senses: [['to bring in the dough', 'to make money']],
  },
  {
    file: 'bench-garden-2038-breadwinner',
    alt: 'trụ cột kinh tế',
    senses: [
      ['breadwinner', "one whose earnings are the primary source of support for one's dependents"],
    ],
  },
  {
    file: 'bench-garden-2039-to-itemize',
    alt: 'liệt kê từng mục',
    senses: [['to itemize', 'to place or include on a list of items']],
  },
  {
    file: 'bench-garden-2040-get-someone-s-nails-done',
    alt: 'đi làm nail',
    senses: [["get someone's nails done", 'have a manicure']],
  },
  {
    file: 'bench-garden-2041-pamper',
    alt: 'chăm chuốt cho sướng',
    senses: [['pamper', 'treat with excessive indulgence']],
  },
  {
    file: 'bench-garden-2042-file',
    alt: 'dũa',
    senses: [['file', 'smooth with a file']],
  },
  {
    file: 'bench-garden-2043-coat',
    alt: 'phủ một lớp',
    senses: [['coat', 'cover, surface']],
  },
  {
    file: 'bench-garden-2044-apply',
    alt: 'thoa lên',
    senses: [['apply', 'to place in contact with; to lay or spread on']],
  },
  {
    file: 'bench-garden-2045-french-manicure',
    alt: 'móng kiểu Pháp',
    senses: [
      [
        'French Manicure',
        'a special way of painting the nails so that it mimics the color of natural nails, with a clear, beige or soft pink polish on most of the nail and a white finish at the tips',
      ],
    ],
  },
  {
    file: 'bench-garden-2046-nail-clipper',
    alt: 'kìm bấm móng',
    senses: [['nail clipper', 'a mechanical device used to trim fingernails and toenails']],
  },
  {
    file: 'bench-garden-2047-nail-polish-remover',
    alt: 'nước tẩy sơn móng',
    senses: [
      [
        'nail polish remover',
        'a solution made of acetone or ethyl acetate used to remove nail polish',
      ],
    ],
  },
  {
    file: 'bench-garden-2048-acrylic-nails',
    alt: 'móng bột acrylic',
    senses: [
      [
        'acrylic nails',
        'fake nails made of acrylic: liquid acrylic is applied to a real nail and then hardened',
      ],
    ],
  },
  {
    file: 'bench-garden-2049-gel-nails',
    alt: 'móng gel',
    senses: [
      ['gel nails', 'fake nails made of a gel: gel is applied to a real nail and then hardened'],
    ],
  },
  {
    file: 'bench-garden-2050-new-year-s-resolution',
    alt: 'quyết tâm đầu năm',
    senses: [["new year's resolution", "new year's decision or plan"]],
  },
  {
    file: 'bench-garden-2051-on-the-go',
    alt: 'tất bật',
    senses: [['on the go', 'very busy and active']],
  },
  {
    file: 'bench-garden-2052-point',
    alt: 'ý muốn nói',
    senses: [['point', 'idea you try to make people understand']],
  },
  {
    file: 'bench-garden-2053-resolve',
    alt: 'giải quyết dứt',
    senses: [['resolve', 'bring to an end']],
  },
  {
    file: 'bench-garden-2054-brand-new',
    alt: 'mới cứng',
    senses: [['brand new', 'completely new']],
  },
  {
    file: 'bench-garden-2055-to-make-a-commitment',
    alt: 'cam kết',
    senses: [['to make a commitment', 'to make a pledge to do something']],
  },
  {
    file: 'bench-garden-2056-clean-slate',
    alt: 'làm lại từ đầu',
    senses: [['clean slate', 'a new start by clearing the record']],
  },
  {
    file: 'bench-garden-2057-to-implement',
    alt: 'triển khai',
    senses: [['to implement', 'to put into effect by means of a definite plan']],
  },
  {
    file: 'bench-garden-2058-to-reform',
    alt: 'cải thiện',
    senses: [['to reform', 'to change for the better']],
  },
  {
    file: 'bench-garden-2059-lifestyle-change',
    alt: 'thay đổi lối sống',
    senses: [['lifestyle change', 'a change in the way a person lives']],
  },
  {
    file: 'bench-garden-2060-run-up',
    alt: 'làm đội hóa đơn',
    senses: [['run up', 'acquire bills or debts']],
  },
  {
    file: 'bench-garden-2061-turn-up',
    alt: 'tăng lên',
    senses: [['turn up', 'increase the intensity of a device']],
  },
  {
    file: 'bench-garden-2062-catch-a-cold',
    alt: 'bị cảm',
    senses: [['catch a cold', 'become infected with a cold']],
  },
  {
    file: 'bench-garden-2063-grateful',
    alt: 'biết ơn',
    senses: [['grateful', 'thankful']],
  },
  {
    file: 'bench-garden-2064-wood-stove',
    alt: 'bếp lò củi',
    senses: [
      ['wood stove', 'a metal closed fire chamber that burns wood fuel for heating and cooking'],
    ],
  },
  {
    file: 'garden-613-preposterous',
    alt: 'nghe mà buồn cười',
    senses: [['preposterous', 'crazy, foolish, or silly']],
  },
  {
    file: 'garden-614-oblivious-to',
    alt: 'không hay biết',
    senses: [['oblivious to', "unaware or don't know"]],
  },
  {
    file: 'garden-615-extensive-research',
    alt: 'nghiên cứu sâu rộng',
    senses: [['extensive research', 'very full and complete study to find information']],
  },
  {
    file: 'garden-616-systematic',
    alt: 'có hệ thống',
    senses: [['systematic', 'using a careful system or method']],
  },
  {
    file: 'garden-617-irrefutable',
    alt: 'không thể phản bác',
    senses: [['irrefutable', 'correct; not able to be proved wrong']],
  },
  {
    file: 'garden-618-associated-with',
    alt: 'liên quan tới',
    senses: [['associated with', 'linked or connected with']],
  },
  {
    file: 'garden-619-circumstantial-evidence',
    alt: 'chứng cứ gián tiếp',
    senses: [
      [
        'circumstantial evidence',
        'a collection of facts that implies or suggests something to be true, but does not prove it',
      ],
    ],
  },
  {
    file: 'garden-620-indicate',
    alt: 'cho thấy',
    senses: [['indicate', 'show something to be true']],
  },
  {
    file: 'garden-621-a-compelling-case',
    alt: 'lập luận thuyết phục',
    senses: [
      [
        'a compelling case',
        'an argument that is capable of making people believe that point of view',
      ],
    ],
  },
  {
    file: 'garden-622-determine',
    alt: 'xác định',
    senses: [['determine', 'find out if something is true']],
  },
  {
    file: 'garden-623-bake',
    alt: 'nướng lò',
    senses: [['bake', 'cook in the oven']],
  },
  {
    file: 'garden-624-muffin',
    alt: 'bánh muffin',
    senses: [['muffin', 'a small break or cake people usually eat for breakfast']],
  },
  {
    file: 'garden-625-sunny-side-up',
    alt: 'ốp la một mặt',
    senses: [['sunny-side up', 'with egg fried on only one side']],
  },
  {
    file: 'garden-626-eggs-and-soldiers',
    alt: 'trứng luộc lòng đào với bánh mì que',
    senses: [
      [
        'eggs and soldiers',
        'soft-boiled eggs with strips of buttered toast on it which people usually eat for breakfast',
      ],
    ],
  },
  {
    file: 'garden-627-scrambled-eggs',
    alt: 'trứng bác',
    senses: [['scrambled eggs', 'a way of cooking eggs by mixing them in a pan']],
  },
  {
    file: 'garden-628-soft-boiled-egg',
    alt: 'trứng luộc lòng đào',
    senses: [
      ['soft boiled egg', 'eggs cooked in the shell so the yellow part is still soft and wet'],
    ],
  },
  {
    file: 'garden-629-hard-boiled-egg',
    alt: 'trứng luộc chín kỹ',
    senses: [['hard boiled egg', 'egg cooked in the shell until the inside becomes solid']],
  },
  {
    file: 'garden-630-picky',
    alt: 'kén chọn',
    senses: [['picky', 'too careful at selecting things and usually hard to please']],
  },
  {
    file: 'garden-631-egg',
    alt: 'quả trứng',
    senses: [
      ['egg', 'the egg of a bird (especially a chicken or a duck) people usually eat as food'],
    ],
  },
  {
    file: 'garden-632-hen',
    alt: 'gà mái',
    senses: [['hen', 'female chicken']],
  },
  {
    file: 'garden-633-over-easy',
    alt: 'ốp la hai mặt lòng đào',
    senses: [['over-easy', 'an egg friend on both sides; cooked so the yolk is still soft']],
  },
  {
    file: 'garden-634-omelette',
    alt: 'trứng ốp lết',
    senses: [['omelette', 'eggs mixed, then cooked, and then folded in half;']],
  },
  {
    file: 'garden-635-yolk',
    alt: 'lòng đỏ',
    senses: [['yolk', 'the yellow part of the egg']],
  },
  {
    file: 'garden-636-egg-white',
    alt: 'lòng trắng',
    senses: [['egg white', 'the white part of the egg']],
  },
  {
    file: 'garden-637-frying-pan',
    alt: 'chảo chiên',
    senses: [['frying pan', 'a large, flat pot used for cooking eggs and other things']],
  },
  {
    file: 'garden-638-mortifying',
    alt: 'nhục hết chỗ nói',
    senses: [['mortifying', 'extremely embarassing']],
  },
  {
    file: 'garden-639-boy-shorts',
    alt: 'quần lót đùi',
    senses: [['boy shorts', "women's underwear that looks like little, tight shorts"]],
  },
  {
    file: 'garden-640-bikini-briefs',
    alt: 'quần lót bikini',
    senses: [['bikini briefs', "women's underwear worn on the lower part of the body"]],
  },
  {
    file: 'garden-641-undies',
    alt: 'đồ lót',
    senses: [['undies', 'informal way of saying underwear']],
  },
  {
    file: 'garden-642-push-up-bra',
    alt: 'áo ngực đệm nâng',
    senses: [
      [
        'push-up bra',
        'a bra that raises the breasts so as to offer additional size through padding',
      ],
    ],
  },
  {
    file: 'garden-643-nighties',
    alt: 'váy ngủ',
    senses: [['nighties', 'a night dress, night gown']],
  },
  {
    file: 'garden-644-get-out-of-here',
    alt: 'ra khỏi đây đi',
    senses: [['get out of here', 'leave this place']],
  },
  {
    file: 'garden-645-sleepwear',
    alt: 'đồ ngủ',
    senses: [['sleepwear', 'clothes you use for sleeping']],
  },
  {
    file: 'garden-646-lingerie',
    alt: 'nội y nữ',
    senses: [['lingerie', "women's underwear"]],
  },
  {
    file: 'garden-647-panties',
    alt: 'quần lót nữ',
    senses: [['panties', "women's underwear"]],
  },
  {
    file: 'garden-648-bra',
    alt: 'áo ngực',
    senses: [['bra', 'clothes a women wears to support her breasts']],
  },
  {
    file: 'garden-649-going-commando',
    alt: 'không mặc đồ lót',
    senses: [
      ['going commando', 'term used to describe when a person is not wearing any underwear'],
    ],
  },
  {
    file: 'garden-650-briefs',
    alt: 'quần lót nam ôm',
    senses: [
      [
        'briefs',
        'normal or traditional underwear for men, similar to the shape and size of panties',
      ],
    ],
  },
  {
    file: 'garden-651-boxer-shorts',
    alt: 'quần lót đùi nam',
    senses: [['boxer shorts', 'type of underwear that men use which are similar to shorts']],
  },
  {
    file: 'garden-652-corset',
    alt: 'áo nịt định hình',
    senses: [
      [
        'corset',
        'a garment worn under the clothing used to mold and shape the torso into a desired shape for aesthetic or medical purposes',
      ],
    ],
  },
  {
    file: 'garden-653-knickers',
    alt: 'quần lót nữ',
    senses: [['knickers', 'BrE. same as panties']],
  },
  {
    file: 'garden-654-buck',
    alt: 'đô',
    senses: [['buck', 'dollar (informal)']],
  },
  {
    file: 'garden-655-mozzarella-sticks',
    alt: 'que phô mai chiên',
    senses: [['mozzarella sticks', 'fried Italian cheese']],
  },
  {
    file: 'garden-656-nachos',
    alt: 'món nachos',
    senses: [['nachos', 'a dish with tortilla chips and melted cheese cooked together']],
  },
  {
    file: 'garden-657-appetizer',
    alt: 'món khai vị',
    senses: [['appetizer', 'a small dish served before meal']],
  },
  {
    file: 'garden-658-pint',
    alt: 'pint',
    senses: [['pint', 'a measuring unit which is equal to 0.473 litres']],
  },
  {
    file: 'garden-659-special',
    alt: 'món đặc giá',
    senses: [['special', 'a sale; a special price']],
  },
  {
    file: 'garden-660-happy-hour',
    alt: 'giờ vàng giảm giá',
    senses: [['happy hour', 'a period of time at a bar when drinks are sold cheaper than usual']],
  },
  {
    file: 'garden-661-two-for-one',
    alt: 'mua một tặng một',
    senses: [['two-for-one', 'buy one and take one free']],
  },
  {
    file: 'garden-662-on-tap',
    alt: 'bia tươi rót vòi',
    senses: [['on tap', 'beer served from a barrel; not in a bottle or can']],
  },
  {
    file: 'garden-663-drinks-list',
    alt: 'danh mục đồ uống',
    senses: [['drinks list', 'a menu or list of drinks served in a restaurant or bar']],
  },
  {
    file: 'garden-664-pub',
    alt: 'quán bia',
    senses: [['pub', 'a relaxed, casual bar where beer is served']],
  },
  {
    file: 'garden-665-cocktail',
    alt: 'cocktail',
    senses: [['cocktail', 'alcoholic drink made from one or more liqueur and other ingredients']],
  },
  {
    file: 'garden-666-liqueur',
    alt: 'rượu mạnh',
    senses: [['liqueur', 'strong alcohol drink such as gin, rum, vodka, etc']],
  },
  {
    file: 'garden-667-bar-stool',
    alt: 'ghế cao quầy bar',
    senses: [['bar stool', 'a chair with no back used for sitting on at a bar']],
  },
  {
    file: 'garden-668-preoccupied',
    alt: 'tâm trí để đâu',
    senses: [['preoccupied', 'worried; thinking about something else']],
  },
  {
    file: 'garden-669-direct',
    alt: 'trực tiếp',
    senses: [['direct', 'connected to, related to']],
  },
  {
    file: 'garden-670-impact',
    alt: 'tác động mạnh',
    senses: [['impact', 'strong influence or effect']],
  },
  {
    file: 'garden-671-beat-around-the-bush',
    alt: 'nói vòng vo',
    senses: [['beat around the bush', 'avoid saying something by talking about other things']],
  },
  {
    file: 'garden-672-come-out-with-it',
    alt: 'nói thẳng ra đi',
    senses: [['come out with it', 'say something directly']],
  },
  {
    file: 'garden-673-let-someone-go',
    alt: 'cho thôi việc',
    senses: [['let (someone) go', 'have someone fired or dismissed']],
  },
  {
    file: 'garden-674-to-he-honest',
    alt: 'nói thật lòng',
    senses: [['to he honest', 'used to say something directly']],
  },
  {
    file: 'garden-675-resent',
    alt: 'thấy bị xúc phạm',
    senses: [['resent', 'find something very insulting']],
  },
  {
    file: 'garden-676-call-in-sick',
    alt: 'gọi xin nghỉ bệnh',
    senses: [['call in sick', "call the office to say you can't come to work because you're sick"]],
  },
  {
    file: 'garden-677-severance-package',
    alt: 'trợ cấp thôi việc',
    senses: [['severance package', 'money or benefits you give someone when they are fired']],
  },
  {
    file: 'garden-678-lay-off',
    alt: 'cắt giảm nhân sự',
    senses: [['lay off', 'end an employment because of business reasons, not performance']],
  },
  {
    file: 'garden-679-layoffs',
    alt: 'đợt sa thải',
    senses: [['layoffs', 'the action of ending employment because of business reasons']],
  },
  {
    file: 'garden-680-dismissal-letter',
    alt: 'thư sa thải',
    senses: [['dismissal letter', 'a letter written to tell an employee his is fired']],
  },
  {
    file: 'garden-681-terminate',
    alt: 'chấm dứt hợp đồng',
    senses: [['terminate', 'end the employment of a person; fire']],
  },
  {
    file: 'garden-682-bless',
    alt: 'chúc phúc',
    senses: [['bless', 'give good wishes to something or someone']],
  },
  {
    file: 'garden-683-abide',
    alt: 'ở, trú',
    senses: [['abide', 'live']],
  },
  {
    file: 'garden-684-thee',
    alt: 'chàng, nàng, ngươi',
    senses: [['thee', 'you (old use or formal use )']],
  },
  {
    file: 'garden-3201-sharp',
    alt: 'bảnh bao',
    senses: [['sharp', 'stylish or fashionable']],
  },
  {
    file: 'garden-3202-broad',
    alt: 'rộng, nhiều',
    senses: [['broad', 'wide;a lot']],
  },
  {
    file: 'garden-3203-preferably',
    alt: 'tốt nhất là',
    senses: [['preferably', 'most wanted or preferred']],
  },
  {
    file: 'garden-3204-accompany',
    alt: 'đi kèm với',
    senses: [['accompany', 'to go together with']],
  },
  {
    file: 'garden-3205-collar',
    alt: 'cổ áo',
    senses: [['Collar', 'the cloth around the neckline of a shirt, that is folded over']],
  },
  {
    file: 'garden-3206-impression',
    alt: 'ấn tượng',
    senses: [['Impression', 'the first feeling you give when you encounter/meet someone']],
  },
  {
    file: 'garden-3207-custom-made',
    alt: 'đặt riêng',
    senses: [['Custom-made', 'made according to your own specifications']],
  },
  {
    file: 'garden-3208-alteration',
    alt: 'việc sửa đồ',
    senses: [['Alteration', 'a change (in length, width, fit) made to an item of clothing']],
  },
  {
    file: 'garden-3209-dry-clean',
    alt: 'giặt khô',
    senses: [['Dry-Clean', 'A cleaning process that uses chemicals to clean clothes']],
  },
  {
    file: 'garden-3210-herringbone',
    alt: 'họa tiết xương cá',
    senses: [
      ['Herringbone', 'A type of pattern, common on suits, that resembles thin, "saw-like" lines'],
    ],
  },
  {
    file: 'garden-3211-garment',
    alt: 'món quần áo',
    senses: [['Garment', 'an article of clothing']],
  },
  {
    file: 'garden-3212-strength',
    alt: 'điểm mạnh',
    senses: [['strength', 'a quality or feature that makes someone or somethi']],
  },
  {
    file: 'garden-3213-first-of-all',
    alt: 'trước hết',
    senses: [
      ['first of all', 'phrase used to introduce a series of ideas, starting with the first one'],
    ],
  },
  {
    file: 'garden-3214-go-on',
    alt: 'tiếp tục',
    senses: [['go on', 'continue, go forward']],
  },
  {
    file: 'garden-3215-finally',
    alt: 'cuối cùng',
    senses: [['Finally', 'at last']],
  },
  {
    file: 'garden-3216-launch',
    alt: 'khởi động, ra mắt',
    senses: [['launch', 'to begin']],
  },
  {
    file: 'garden-3217-overview',
    alt: 'phần tổng quan',
    senses: [['overview', 'a general explanation']],
  },
  {
    file: 'garden-3218-strength-to-strength',
    alt: 'càng lúc càng mạnh',
    senses: [['strength to strength', 'more and more successful']],
  },
  {
    file: 'garden-3219-powerpoint-presentation',
    alt: 'bài trình chiếu PowerPoint',
    senses: [
      ['Powerpoint Presentation', 'A presentation using a computer program called powerpoint'],
    ],
  },
  {
    file: 'garden-3220-projector',
    alt: 'máy chiếu',
    senses: [
      ['Projector', 'a machine used to project a large digital image onto a plain white surface'],
    ],
  },
  {
    file: 'garden-3221-podium',
    alt: 'bục nói',
    senses: [
      ['Podium', 'a small usually wooden table used to hold a microphone for use of a speaker'],
    ],
  },
  {
    file: 'garden-3222-speech',
    alt: 'bài phát biểu',
    senses: [['Speech', 'a public discourse']],
  },
  {
    file: 'garden-3223-graph',
    alt: 'đồ thị',
    senses: [['Graph', 'A graphic image that represents variations and numbers']],
  },
  {
    file: 'garden-3224-exhausted',
    alt: 'kiệt sức',
    senses: [['exhausted', 'very tired']],
  },
  {
    file: 'garden-3225-hire',
    alt: 'thuê người',
    senses: [['hire', 'to give work']],
  },
  {
    file: 'garden-3226-nanny',
    alt: 'bảo mẫu',
    senses: [['nanny', 'a woman who is paid to care for a young child']],
  },
  {
    file: 'garden-3227-chore',
    alt: 'việc nhà',
    senses: [['chore', 'a small job that is done regularly']],
  },
  {
    file: 'garden-3228-errand',
    alt: 'việc chạy ra ngoài',
    senses: [['errand', 'short journey that you take to do or get something']],
  },
  {
    file: 'garden-3229-juggle',
    alt: 'xoay xở nhiều việc',
    senses: [['juggle', 'to do several things at the same time']],
  },
  {
    file: 'garden-3230-refer',
    alt: 'giới thiệu chuyển tới',
    senses: [['refer', 'to send someone to a person or place for treatment']],
  },
  {
    file: 'garden-3231-babysitter',
    alt: 'người trông trẻ',
    senses: [['Babysitter', 'A person that looks after kids when their parents are not home']],
  },
  {
    file: 'garden-3232-domestic-help',
    alt: 'người giúp việc nhà',
    senses: [['Domestic Help', 'Any person that is hired to work at a residence']],
  },
  {
    file: 'garden-3233-minimum-wage',
    alt: 'lương tối thiểu',
    senses: [['Minimum Wage', 'The lowest legal wage a person can earn either hourly or monthly']],
  },
  {
    file: 'garden-3234-maid',
    alt: 'người giúp việc nữ',
    senses: [['Maid', 'A woman that helps with the household chores such as cleaning and cooking']],
  },
  {
    file: 'garden-3235-butler',
    alt: 'quản gia',
    senses: [['Butler', 'A man that helps with the household chores such as cleaning and cooking']],
  },
  {
    file: 'garden-3236-horoscope',
    alt: 'lá số tử vi',
    senses: [['horoscope', "future predictions based on person's birth"]],
  },
  {
    file: 'garden-3237-outlook',
    alt: 'vận hạn, cách nhìn',
    senses: [['outlook', 'forecast; the way that a person thinks about things']],
  },
  {
    file: 'garden-3238-fling',
    alt: 'cuộc tình chóng vánh',
    senses: [['fling', 'short romantic relationship, a romantic encounter']],
  },
  {
    file: 'garden-3239-aries',
    alt: 'cung Bạch Dương',
    senses: [['Aries', 'the first sign of the zodiac']],
  },
  {
    file: 'garden-3240-capricorn',
    alt: 'cung Ma Kết',
    senses: [['Capricorn', 'the 10th sign of the zodiac']],
  },
  {
    file: 'garden-3241-zodiac',
    alt: 'vòng hoàng đạo',
    senses: [['zodiac', '12 imaginary areas in the sky']],
  },
  {
    file: 'garden-3242-astrology',
    alt: 'chiêm tinh học',
    senses: [['astrology', 'the study of how the positions of the stars affect our being']],
  },
  {
    file: 'garden-3243-psychic',
    alt: 'nhà ngoại cảm',
    senses: [
      [
        'Psychic',
        'a person who professes an ability to perceive information hidden from the normal senses through extrasensory perception',
      ],
    ],
  },
  {
    file: 'garden-3244-tarot',
    alt: 'bộ Tarot',
    senses: [
      [
        'Tarot',
        'Any of a set of cards depicting vices, virtues, and elemental forces, used in fortunetelling.',
      ],
    ],
  },
  {
    file: 'garden-3245-fortune-teller',
    alt: 'người xem quẻ',
    senses: [
      [
        'Fortune Teller',
        'A person that is able to predict your future by reading cards or your hands',
      ],
    ],
  },
  {
    file: 'garden-3246-voodoo',
    alt: 'tín ngưỡng Voodoo',
    senses: [
      ['Voodoo', 'a religious tradition originating in West Africa, also called black magic'],
    ],
  },
  {
    file: 'garden-3247-oracle',
    alt: 'bậc tiên tri',
    senses: [
      [
        'Oracle',
        'a person or agency considered to be a source of wise counsel or prophetic opinion',
      ],
    ],
  },
  {
    file: 'garden-3248-amount-to',
    alt: 'lên tới',
    senses: [['amount to', 'to turn out to be']],
  },
  {
    file: 'garden-3249-dramatically',
    alt: 'đột biến rõ rệt',
    senses: [['dramatically', 'in a sudden and extreme way']],
  },
  {
    file: 'garden-3250-stand',
    alt: 'tượng trưng cho',
    senses: [['stand', 'represent']],
  },
  {
    file: 'garden-3251-reap',
    alt: 'thu về',
    senses: [['reap', 'to get something as a result of something']],
  },
  {
    file: 'garden-3252-cut-throat',
    alt: 'cạnh tranh khốc liệt',
    senses: [['cut-throat', 'situation in which people compete in an unpleasant way']],
  },
  {
    file: 'garden-3253-pie-chart',
    alt: 'biểu đồ tròn',
    senses: [['pie chart', 'a circular chart divided into sectors, illustrating proportion']],
  },
  {
    file: 'garden-3254-bar-graph',
    alt: 'biểu đồ cột',
    senses: [
      [
        'bar graph',
        'a chart with rectangular bars with lengths proportional to the values that they represent.',
      ],
    ],
  },
  {
    file: 'garden-3255-line-chart',
    alt: 'biểu đồ đường',
    senses: [
      [
        'line chart',
        'a two-dimensional scatterplot of ordered observations where the observations are connected following their order.',
      ],
    ],
  },
  {
    file: 'garden-3256-market-share',
    alt: 'thị phần',
    senses: [
      [
        'market share',
        'the proportion of industry sales of a good or service that is controlled by a company.',
      ],
    ],
  },
  {
    file: 'garden-3257-sales-forecast',
    alt: 'dự báo doanh số',
    senses: [['sales forecast', 'the estimate of upcoming or future sales']],
  },
  {
    file: 'garden-3258-blender',
    alt: 'máy xay sinh tố',
    senses: [['blender', 'a machine used for cutting food and ice and mixing']],
  },
  {
    file: 'garden-3259-juicer',
    alt: 'máy ép trái cây',
    senses: [['juicer', 'a machine used for making juice']],
  },
  {
    file: 'garden-3260-mixer',
    alt: 'máy trộn',
    senses: [['mixer', 'a machine used for mixing things']],
  },
  {
    file: 'garden-3261-toaster',
    alt: 'máy nướng bánh mì',
    senses: [['toaster', 'a machine used for toasting bread']],
  },
  {
    file: 'garden-3262-dishwasher',
    alt: 'máy rửa bát',
    senses: [['dishwasher', 'the machine used for washing dishes']],
  },
  {
    file: 'garden-3263-microwave-oven',
    alt: 'lò vi sóng',
    senses: [['microwave oven', 'an oven that uses waves to heat food']],
  },
  {
    file: 'garden-3264-sandwich-maker',
    alt: 'máy kẹp bánh',
    senses: [['sandwich maker', 'small appliance used to press and heat bread to make sandwiches']],
  },
  {
    file: 'garden-2129-scarf',
    alt: 'khăn quàng cổ',
    senses: [['scarf', 'a long narrow piece of cloth worn around the neck']],
  },
  {
    file: 'garden-2130-ear-muff',
    alt: 'bao tai giữ ấm',
    senses: [['ear muff', 'a warm tubular covering for the ears']],
  },
  {
    file: 'garden-2131-honey',
    alt: 'mình ơi',
    senses: [['honey', 'name you call someone you love']],
  },
  {
    file: 'garden-2132-hat',
    alt: 'cái mũ',
    senses: [['hat', 'head covering']],
  },
  {
    file: 'garden-2133-snowsuit',
    alt: 'bộ đồ tuyết',
    senses: [
      [
        'snowsuit',
        'a one- or two-piece outer garment for cold weather, often consisting of heavily lined pants and jacket',
      ],
    ],
  },
  {
    file: 'garden-2134-gloves',
    alt: 'bao tay có ngón',
    senses: [['gloves', 'hand covering separating all fingers and thumb']],
  },
  {
    file: 'garden-2135-coat',
    alt: 'áo khoác',
    senses: [
      ['coat', 'an outer garment with sleeves, covering at least the upper part of the body'],
    ],
  },
  {
    file: 'garden-2136-mitts',
    alt: 'bao tay',
    senses: [['mitts', 'short for mittens']],
  },
  {
    file: 'garden-2137-boots',
    alt: 'bốt',
    senses: [
      [
        'boots',
        'a covering of leather, rubber, or the like, for the foot and all or part of the leg',
      ],
    ],
  },
  {
    file: 'garden-2138-turn-over-a-new-leaf',
    alt: 'sang trang mới',
    senses: [['turn over a new leaf', 'start anew']],
  },
  {
    file: 'garden-2139-wipe-the-slate-clean',
    alt: 'xóa sạch làm lại',
    senses: [['wipe the slate clean', 'start over']],
  },
  {
    file: 'garden-2140-opportunity',
    alt: 'cơ hội',
    senses: [['opportunity', 'chance']],
  },
  {
    file: 'garden-2141-take-up',
    alt: 'bắt đầu học',
    senses: [['take up', 'start, adopt the study']],
  },
  {
    file: 'garden-2142-pinch-pennies',
    alt: 'thắt lưng buộc bụng',
    senses: [['pinch pennies', 'to be thrifty']],
  },
  {
    file: 'garden-2143-with-you',
    alt: 'ủng hộ bạn',
    senses: [['with you', 'support you']],
  },
  {
    file: 'garden-2144-come-out-of-the-closet',
    alt: 'công khai giới tính',
    senses: [['come out of the closet', "to state openly or publicly one's homosexuality"]],
  },
  {
    file: 'garden-2145-endless',
    alt: 'vô tận',
    senses: [['endless', 'having or seeming to have no end']],
  },
  {
    file: 'garden-2146-significant',
    alt: 'có ý nghĩa',
    senses: [['significant', 'important, meaningful']],
  },
  {
    file: 'garden-2147-to-start-anew-to-begin-anew',
    alt: 'bắt đầu lại',
    senses: [['to start anew/ to begin anew', 'to start again as if from the beginning']],
  },
  {
    file: 'garden-2148-to-quit',
    alt: 'bỏ, cai',
    senses: [['to quit', 'to stop doing something']],
  },
  {
    file: 'garden-2149-to-get-into-shape',
    alt: 'tập cho vào phom',
    senses: [['to get into shape', 'to become physically fit']],
  },
  {
    file: 'garden-2150-country',
    alt: 'vùng nông thôn',
    senses: [['country', 'rural areas']],
  },
  {
    file: 'garden-2151-graze',
    alt: 'gặm cỏ',
    senses: [['graze', 'to feed in a meadow or pasture']],
  },
  {
    file: 'garden-2152-milk',
    alt: 'vắt sữa',
    senses: [['milk', 'get the milk from a cow']],
  },
  {
    file: 'garden-2153-don-t-know-the-first-thing-about',
    alt: 'không biết một mảy',
    senses: [["don't know the first thing about", 'know little about']],
  },
  {
    file: 'garden-2154-hack-it',
    alt: 'kham được',
    senses: [['hack it', 'be able to manage or manage successfully']],
  },
  {
    file: 'garden-2155-stall',
    alt: 'ô chuồng',
    senses: [['stall', 'a compartment for one domestic animal in a barn or shed']],
  },
  {
    file: 'garden-2156-pig-sty',
    alt: 'chuồng heo',
    senses: [['pig sty', 'a pen or enclosure for pigs; pigpen']],
  },
  {
    file: 'garden-2157-pen',
    alt: 'ràn, ô rào',
    senses: [['pen', 'a small enclosure for domestic animals']],
  },
  {
    file: 'garden-2158-chicken-coop',
    alt: 'chuồng gà',
    senses: [['chicken coop', 'an enclosure or cage for chickens']],
  },
  {
    file: 'garden-2159-herd',
    alt: 'đàn gia súc',
    senses: [
      ['herd', 'a group of cattle or other domestic animals of a single kind kept together'],
    ],
  },
  {
    file: 'garden-2160-legal-structure',
    alt: 'loại hình pháp lý',
    senses: [['legal structure', 'organization of the business']],
  },
  {
    file: 'garden-2161-to-execute',
    alt: 'thực thi',
    senses: [['to execute', 'to put into effect; carry out']],
  },
  {
    file: 'garden-2162-financial-analysis',
    alt: 'phân tích tài chính',
    senses: [['financial analysis', 'report on financial stability and profitability']],
  },
  {
    file: 'garden-2163-return-on-one-s-investment',
    alt: 'lợi nhuận trên vốn',
    senses: [["return on one's investment", "profit made from one's investment"]],
  },
  {
    file: 'garden-2164-hassle',
    alt: 'phiền toái',
    senses: [['hassle', 'a great deal of trouble; difficulty; nuisance']],
  },
  {
    file: 'garden-2165-entrepreneur',
    alt: 'doanh nhân khởi nghiệp',
    senses: [
      [
        'entrepreneur',
        'person who organizes, operates, and assumes the risk for a business venture',
      ],
    ],
  },
  {
    file: 'garden-2166-credentials',
    alt: 'giấy tờ chứng minh năng lực',
    senses: [['credentials', 'evidence of authority, status, rights']],
  },
  {
    file: 'garden-2167-vision-statement',
    alt: 'tuyên bố tầm nhìn',
    senses: [
      ['vision statement', 'statement describing what you ultimately envision your business to be'],
    ],
  },
  {
    file: 'garden-2168-prospects',
    alt: 'triển vọng',
    senses: [['prospects', 'an apparent probability of advancement, success, profit, etc.']],
  },
  {
    file: 'garden-2169-feasibility',
    alt: 'tính khả thi',
    senses: [['feasibility', 'capable of being done, effected, or accomplished']],
  },
  {
    file: 'garden-2170-starve',
    alt: 'đói ngấu',
    senses: [['starve', 'to be very hungry']],
  },
  {
    file: 'garden-2171-love-handles',
    alt: 'ngấn mỡ hai bên hông',
    senses: [['love handles', 'folds of excess fat on either side of the waist']],
  },
  {
    file: 'garden-2172-calorie',
    alt: 'ca-lo',
    senses: [['calorie', 'a unit of heat']],
  },
  {
    file: 'garden-2173-intake',
    alt: 'lượng nạp vào',
    senses: [['intake', 'a quantity take in']],
  },
  {
    file: 'garden-2174-do-not-count-on',
    alt: 'đừng trông vào',
    senses: [['do not count on', 'do not rely on, depend on']],
  },
  {
    file: 'garden-2175-to-diet',
    alt: 'ăn theo chế độ',
    senses: [['to diet', 'to change what you eat in order to lose weight']],
  },
  {
    file: 'garden-2176-atkins-diet',
    alt: 'chế độ Atkins',
    senses: [['Atkins diet', 'a diet high in protein and low in carbohydrates']],
  },
  {
    file: 'garden-2177-anorexia',
    alt: 'chứng chán ăn',
    senses: [['anorexia', 'diesase in which people starve themselves to be thin']],
  },
  {
    file: 'garden-2178-obese',
    alt: 'béo phì',
    senses: [['obese', 'extremely fat']],
  },
  {
    file: 'garden-2179-low-carb',
    alt: 'ít tinh bột',
    senses: [['low-carb', 'not containing many carbohydrates']],
  },
  {
    file: 'garden-2180-beat-around-the-bush',
    alt: 'nói vòng vo',
    senses: [['beat around the bush', 'avoid the subject by talking about something else']],
  },
  {
    file: 'garden-2181-raise',
    alt: 'tăng lương',
    senses: [['raise', 'increase in salary']],
  },
  {
    file: 'garden-2182-take-into-consideration',
    alt: 'cân nhắc đến',
    senses: [['take into consideration', 'to think about something before making a decision']],
  },
  {
    file: 'garden-2183-offer',
    alt: 'đưa ra đề nghị',
    senses: [['offer', 'give with the choice of accepting or rejecting']],
  },
  {
    file: 'garden-2184-loyalty',
    alt: 'sự trung thành',
    senses: [['loyalty', 'the quality of being loyal']],
  },
  {
    file: 'garden-2185-to-demand',
    alt: 'yêu cầu dứt khoát',
    senses: [['to demand', 'to request forcefully']],
  },
  {
    file: 'garden-2186-to-move-up-the-ladder',
    alt: 'leo lên bậc cao hơn',
    senses: [['to move up the ladder', 'to receive a promotion at work']],
  },
  {
    file: 'garden-2187-promotion',
    alt: 'sự thăng chức',
    senses: [['promotion', 'an offer of a better position at the same company']],
  },
  {
    file: 'garden-2188-demotion',
    alt: 'sự giáng chức',
    senses: [['demotion', 'being asked to do a less important job at the same company']],
  },
  {
    file: 'garden-2189-initiative',
    alt: 'tính chủ động',
    senses: [['initiative', "deciding to take the first step; making a decision on one's own"]],
  },
  {
    file: 'garden-2190-accidentally',
    alt: 'vô tình',
    senses: [['accidentally', 'by accident']],
  },
  {
    file: 'garden-2191-lead',
    alt: 'tiên phong',
    senses: [['lead', 'advanced;fashionable']],
  },
  {
    file: 'garden-2192-application',
    alt: 'ứng dụng',
    senses: [['application', 'software program']],
  },
  {
    file: 'garden-3265-fryer',
    alt: 'nồi chiên',
    senses: [['fryer', 'machine that can heat up cooking oil to fry food']],
  },
  {
    file: 'garden-3266-slow-cooker',
    alt: 'nồi hầm chậm',
    senses: [['slow cooker', 'a pot that uses low continuous heat to cook food']],
  },
  {
    file: 'garden-3267-to-activate',
    alt: 'kích hoạt',
    senses: [['to activate', 'to cause a device to start working']],
  },
  {
    file: 'garden-3268-surcharge',
    alt: 'phụ phí',
    senses: [['surcharge', 'money that be paid in addition to the regular']],
  },
  {
    file: 'garden-3269-ringtone',
    alt: 'nhạc chuông',
    senses: [['ringtone', 'the sound made by a cell phone when it receives a call']],
  },
  {
    file: 'garden-3270-smartphone',
    alt: 'điện thoại thông minh',
    senses: [
      [
        'smartphone',
        'a phone that has more features than a traditional cell phone, including web browser, in-phone cameras, and different applications',
      ],
    ],
  },
  {
    file: 'garden-3271-headset',
    alt: 'tai nghe có mic',
    senses: [
      ['headset', 'worn on the head to help you speak and listen while not holding your phone'],
    ],
  },
  {
    file: 'garden-3272-rebate',
    alt: 'khoản hoàn lại',
    senses: [['rebate', 'a partial refund, a discount']],
  },
  {
    file: 'garden-3273-contract',
    alt: 'hợp đồng',
    senses: [['contract', 'an agreement between two or more sides that has specific terms']],
  },
  {
    file: 'garden-3274-hands-free',
    alt: 'rảnh tay',
    senses: [['hands-free', 'something that makes you able to use it without hands']],
  },
  {
    file: 'garden-3275-a-cut-above',
    alt: 'nhất bậc, trên một tầm',
    senses: [['a cut above', 'better than']],
  },
  {
    file: 'garden-3276-crystal-clear',
    alt: 'rõ như ban ngày',
    senses: [['crystal-clear', 'perfectly clear']],
  },
  {
    file: 'garden-3277-bear-in-mind',
    alt: 'xin nhớ cho',
    senses: [['bear in mind', 'remember']],
  },
  {
    file: 'garden-3278-differentiate',
    alt: 'tạo khác biệt',
    senses: [['differentiate', 'recognize or show the difference']],
  },
  {
    file: 'garden-3279-in-other-words',
    alt: 'nói cách khác',
    senses: [['in other words', 'take another way to say']],
  },
  {
    file: 'garden-3280-stand-out',
    alt: 'nổi bật',
    senses: [['stand out', 'very noticeable']],
  },
  {
    file: 'garden-3281-in-a-league-of-its-own',
    alt: 'một mình một cõi',
    senses: [['in a league of its own', 'the best;have no competitor']],
  },
  {
    file: 'garden-3282-revenue',
    alt: 'doanh thu',
    senses: [['revenue', 'the amount of sales, in dollars (or other currency)']],
  },
  {
    file: 'garden-3283-market-share',
    alt: 'thị phần',
    senses: [['market share', 'how much of the market is occupied by sales of a certain product']],
  },
  {
    file: 'garden-3284-breakthrough',
    alt: 'bước đột phá',
    senses: [['breakthrough', 'creative, innovative technology']],
  },
  {
    file: 'garden-3285-generate',
    alt: 'tạo ra',
    senses: [['generate', 'to come up with']],
  },
  {
    file: 'garden-3286-trade-in',
    alt: 'xe đổi cũ lấy mới',
    senses: [['trade in', 'something that you sell as part of payment for new']],
  },
  {
    file: 'garden-3287-miles',
    alt: 'số dặm',
    senses: [['miles', 'unit measuring distance']],
  },
  {
    file: 'garden-3288-fuel',
    alt: 'nhiên liệu',
    senses: [['fuel', 'something that can be turned into energy']],
  },
  {
    file: 'garden-3289-down-payment',
    alt: 'tiền trả trước',
    senses: [['down payment', 'first payment that you pay when buy something']],
  },
  {
    file: 'garden-3290-interest',
    alt: 'tiền lãi',
    senses: [['interest', 'money paid by a borrower for the borrowed money']],
  },
  {
    file: 'garden-3291-lemon',
    alt: 'hàng dở bán ra',
    senses: [
      [
        'lemon',
        'something that is sold, that seems like a good deal but actually does not work the way it should',
      ],
    ],
  },
  {
    file: 'garden-3292-warranty',
    alt: 'bảo hành',
    senses: [
      [
        'warranty',
        'a guarantee on something sold, that would pay for a certain amount of damage to the product',
      ],
    ],
  },
  {
    file: 'garden-3293-limited-time-offer',
    alt: 'ưu đãi có hạn',
    senses: [
      ['limited-time offer', 'a promotion that is only available for a certain amount of time'],
    ],
  },
  {
    file: 'garden-3294-rip-off',
    alt: 'chặt giá ai',
    senses: [['rip off', 'to give someone a bad deal']],
  },
  {
    file: 'garden-3295-ripoff',
    alt: 'vụ hớ nặng',
    senses: [['ripoff', 'a bad deal']],
  },
  {
    file: 'garden-3296-weed',
    alt: 'cỏ, cần sa',
    senses: [['weed', 'a drug,Marijuana']],
  },
  {
    file: 'garden-3297-come-on',
    alt: 'thôi nào',
    senses: [['come on', 'to ask someone to do something (informal)']],
  },
  {
    file: 'garden-3298-connection',
    alt: 'đầu mối quan hệ',
    senses: [
      [
        'connection',
        'A person, especially one of influence or importance, with whom one is associated',
      ],
    ],
  },
  {
    file: 'garden-3299-under-arrest',
    alt: 'bị bắt giữ',
    senses: [['under arrest', 'the act of legally taking someone to jail']],
  },
  {
    file: 'garden-3300-illicit',
    alt: 'trái phép',
    senses: [['illicit', 'illegal, not authorized']],
  },
  {
    file: 'garden-3301-undercover',
    alt: 'chìm, nằm vùng',
    senses: [['undercover', 'to work under the disguise of someone else']],
  },
  {
    file: 'garden-3302-rehab',
    alt: 'trung tâm cai',
    senses: [['rehab', 'a place to recover from addicition']],
  },
  {
    file: 'garden-3303-withdrawal',
    alt: 'hội chứng cai',
    senses: [
      ['withdrawal', 'to stop using something; the feeling you get when you stop using drugs'],
    ],
  },
  {
    file: 'garden-3304-craving',
    alt: 'cơn thèm',
    senses: [['craving', 'a desire to do something (eat, do drugs, smoke, etc.)']],
  },
  {
    file: 'garden-3305-high',
    alt: 'cảm giác phê',
    senses: [['high', 'a feeling you get when you are on drugs']],
  },
  {
    file: 'garden-3306-hallucinate',
    alt: 'bị ảo giác',
    senses: [
      [
        'hallucinate',
        'to have hallucinations, where your brain imagines things that are not there',
      ],
    ],
  },
  {
    file: 'garden-3307-cutting-edge',
    alt: 'tiên phong nhất',
    senses: [['cutting-edge', 'the newest and most advanced']],
  },
  {
    file: 'garden-3308-catch',
    alt: 'điểm gài ngầm',
    senses: [['catch', 'hidden problem that makes something complicated']],
  },
  {
    file: 'garden-3309-aim',
    alt: 'nhắm tới',
    senses: [['aim', 'to direct (something) at a particular goal']],
  },
  {
    file: 'garden-3310-differentiate',
    alt: 'làm cho khác biệt',
    senses: [['differentiate', 'to make different in some way']],
  },
  {
    file: 'garden-3311-highlight',
    alt: 'làm nổi bật',
    senses: [['highlight', 'to make or try to make people notice']],
  },
  {
    file: 'garden-3312-enviable',
    alt: 'đáng thèm muốn',
    senses: [['enviable', 'causing envy ; very desirable']],
  },
  {
    file: 'garden-3313-foremost',
    alt: 'hàng đầu',
    senses: [['foremost', 'most important']],
  },
  {
    file: 'garden-3314-high-end',
    alt: 'cao cấp',
    senses: [
      [
        'high-end',
        'at the top level of consumer purchases, aimed at luxury and high-quality markets',
      ],
    ],
  },
  {
    file: 'garden-3315-outsource',
    alt: 'thuê ngoài',
    senses: [['outsource', 'to send a job somewhere else, often overseas']],
  },
  {
    file: 'garden-3316-hotline',
    alt: 'đường dây nóng',
    senses: [['hotline', 'a phone number people can call to get help any time of day']],
  },
  {
    file: 'garden-3317-motto',
    alt: 'phương châm',
    senses: [['motto', 'an expression that is the guiding principle of a person or organization']],
  },
  {
    file: 'garden-3318-trademark',
    alt: 'thương hiệu',
    senses: [
      [
        'trademark',
        "something (symbol, logo,phrase, etc.) that distinguishes one company's product from its competitors",
      ],
    ],
  },
  {
    file: 'garden-3319-break-up',
    alt: 'chia tay',
    senses: [['break up', 'end a romantic relationship']],
  },
  {
    file: 'garden-3320-talk-about',
    alt: 'nói về',
    senses: [['talk about', 'to deliver or express in speech']],
  },
  {
    file: 'garden-3321-figure-things-out',
    alt: 'nghĩ cho ra chuyện',
    senses: [['figure things out', 'think about something until understand']],
  },
  {
    file: 'garden-3322-cliche',
    alt: 'câu sáo cũ',
    senses: [['cliché', 'a saying or idea that is overused']],
  },
  {
    file: 'garden-3323-hit-a-rough-patch',
    alt: 'gặp đoạn khó',
    senses: [['hit a rough patch', 'go through a difficult time']],
  },
  {
    file: 'garden-3324-get-dumped',
    alt: 'bị bỏ',
    senses: [['get dumped', 'to have someone break up with you']],
  },
  {
    file: 'garden-3325-honeymoon-period',
    alt: 'giai đoạn mật ngọt',
    senses: [
      [
        'honeymoon period',
        'the time at the beginning of a relationship when everything is going well',
      ],
    ],
  },
  {
    file: 'garden-3326-long-distance-relationship',
    alt: 'yêu xa',
    senses: [
      [
        'long-distance relationship',
        'when two people live far away from each other but are in a relationship',
      ],
    ],
  },
  {
    file: 'garden-3327-blind-date',
    alt: 'buổi hẹn xem mắt',
    senses: [
      ['blind date', 'when someone is set up to go on a date with a person he/she does not know'],
    ],
  },
  {
    file: 'garden-3328-commitment',
    alt: 'sự cam kết',
    senses: [['commitment', 'responsibility and sincerity in a relationship']],
  },
  {
    file: 'garden-821-mohawk',
    alt: 'tóc mào Mohawk',
    senses: [
      [
        'Mohawk',
        'a hairstyle which consists of shaving both sides of the head, leaving a strip of noticeably longer hair on top',
      ],
    ],
  },
  {
    file: 'garden-822-flat-top',
    alt: 'tóc dựng mặt phẳng',
    senses: [
      [
        'flat top',
        'a type of hairstyle where the hair on top is left a bit long and styled upwards, resulting in square looking haircut',
      ],
    ],
  },
  {
    file: 'garden-823-pony-tail',
    alt: 'tóc đuôi ngựa',
    senses: [
      [
        'pony tail',
        'in which most or all of the hair on the head is pulled away from the face, gathered and secured at the back of the head with a hair tie or clip and allowed to hang freely from that point',
      ],
    ],
  },
  {
    file: 'garden-824-braid',
    alt: 'bím tóc',
    senses: [
      [
        'braid',
        'formed by intertwining three or more strands of hair so that the result is similar to a woven textile.',
      ],
    ],
  },
  {
    file: 'garden-825-heck',
    alt: 'quái, gì thế',
    senses: [['heck', 'hell in a more polite form']],
  },
  {
    file: 'garden-826-make-it-out',
    alt: 'thoát ra được',
    senses: [['make it out', 'able to escape or flee']],
  },
  {
    file: 'garden-827-creature',
    alt: 'sinh vật',
    senses: [['creature', 'a living thing']],
  },
  {
    file: 'garden-828-break-free',
    alt: 'vùng thoát',
    senses: [['break free', 'get out of something']],
  },
  {
    file: 'garden-829-lemme',
    alt: 'để tôi',
    senses: [['lemme', 'let me']],
  },
  {
    file: 'garden-830-suspect',
    alt: 'nghi là',
    senses: [['suspect', 'regard someone as a criminal or to be guilty']],
  },
  {
    file: 'garden-831-kidnapper',
    alt: 'kẻ bắt cóc',
    senses: [
      ['kidnapper', 'the kind of criminal that catches someone and asks the family for money'],
    ],
  },
  {
    file: 'garden-832-rapist',
    alt: 'kẻ cưỡng hiếp',
    senses: [['rapist', 'the kind of criminal who forces someone to have sex']],
  },
  {
    file: 'garden-833-larceny',
    alt: 'tội trộm cắp',
    senses: [['larceny', 'act of stealing something']],
  },
  {
    file: 'garden-834-homicide',
    alt: 'tội giết người',
    senses: [['homicide', 'the act of killing another person']],
  },
  {
    file: 'garden-835-wanna',
    alt: 'muốn',
    senses: [['wanna', 'want to']],
  },
  {
    file: 'garden-836-gonna',
    alt: 'sẽ',
    senses: [['gonna', 'going to']],
  },
  {
    file: 'garden-837-dui',
    alt: 'lái xe khi có men',
    senses: [
      ['DUI', 'abbreviation for Driving Under the Influence. To drive while being intoxicated'],
    ],
  },
  {
    file: 'garden-838-atm',
    alt: 'máy ATM',
    senses: [['ATM', 'a machine outside a bank which people use to get money from their account']],
  },
  {
    file: 'garden-839-insert',
    alt: 'đưa vào',
    senses: [['insert', 'put something into something']],
  },
  {
    file: 'garden-840-slot',
    alt: 'khe',
    senses: [['slot', 'a narrow place to put in a card or paper']],
  },
  {
    file: 'garden-841-pin',
    alt: 'mã PIN',
    senses: [['PIN', 'personal identity number']],
  },
  {
    file: 'garden-842-pound-key',
    alt: 'nút thăng',
    senses: [['pound key', 'the pushbotton marked with #']],
  },
  {
    file: 'garden-843-withdrawal',
    alt: 'việc rút tiền',
    senses: [['withdrawal', 'the action of getting money from account']],
  },
  {
    file: 'garden-844-withdraw',
    alt: 'rút tiền',
    senses: [['withdraw', 'get money from account']],
  },
  {
    file: 'garden-845-transfer',
    alt: 'chuyển tiền',
    senses: [['transfer', "to move money from your account into others'"]],
  },
  {
    file: 'garden-846-authority',
    alt: 'cơ quan chức năng',
    senses: [['authority', 'government organization which keeps the order of certain place']],
  },
  {
    file: 'garden-847-deposit',
    alt: 'nạp tiền',
    senses: [['deposit', 'to put money into a bank account']],
  },
  {
    file: 'garden-848-fund',
    alt: 'quỹ tiền',
    senses: [['fund', 'an amount of money that is used for a special purpose']],
  },
  {
    file: 'garden-849-safe',
    alt: 'tủ sắt, két',
    senses: [
      ['safe', 'a strong metal box with a lock that is used to store money or valuable things'],
    ],
  },
  {
    file: 'garden-850-balance',
    alt: 'số dư',
    senses: [['balance', 'the amount of money that is left in your bank account']],
  },
  {
    file: 'garden-851-inquiry',
    alt: 'yêu cầu tra thông tin',
    senses: [['inquiry', 'a request for information']],
  },
  {
    file: 'garden-852-prescription',
    alt: 'đơn thuốc',
    senses: [['prescription', 'a list of drugs written by doctor']],
  },
  {
    file: 'garden-853-milligram',
    alt: 'mi-li-gam',
    senses: [['milligram', 'a unit for measuring weight']],
  },
  {
    file: 'garden-854-capsule',
    alt: 'viên nhộng',
    senses: [['capsule', '(drug) contained in a plastic container']],
  },
  {
    file: 'garden-855-tablet',
    alt: 'viên nén',
    senses: [['tablet', '(drug) formed in round hard shape']],
  },
  {
    file: 'garden-856-overdose',
    alt: 'dùng quá liều',
    senses: [['overdose', 'take more drugs than suggested']],
  },
  {
    file: 'garden-857-eye-drop',
    alt: 'thuốc nhỏ mắt',
    senses: [['eye drop', 'liquid used to drop into eyes to treat eye diseases']],
  },
  {
    file: 'garden-858-hang-on',
    alt: 'chờ chút',
    senses: [['hang on', 'hold on']],
  },
  {
    file: 'garden-859-get-a-price-check',
    alt: 'kiểm tra giá',
    senses: [['get a price check', "type in the number of something to check it's price"]],
  },
  {
    file: 'garden-860-syringe',
    alt: 'ống tiêm',
    senses: [
      [
        'syringe',
        'a device made of a hollow tube and a needle that is used to force fluids into or take fluids out of the body',
      ],
    ],
  },
  {
    file: 'garden-861-cough-syrup',
    alt: 'siro ho',
    senses: [
      [
        'cough syrup',
        'a usually sweet liquid that contains medicine used to stop coughing —called also cough medicine',
      ],
    ],
  },
  {
    file: 'garden-862-bandage',
    alt: 'băng gạc',
    senses: [
      [
        'bandage',
        'a covering (such as a strip of cloth) that protects or supports part of the body that has been hurt',
      ],
    ],
  },
  {
    file: 'garden-863-hydrogen-peroxide',
    alt: 'ô-xy già',
    senses: [
      [
        'hydrogen peroxide',
        'a liquid that is used to make things lighter in color or to kill bacteria',
      ],
    ],
  },
  {
    file: 'garden-864-ointment',
    alt: 'thuốc mỡ',
    senses: [
      [
        'ointment',
        'a smooth substance that is rubbed on the skin to help heal a wound or to reduce pain or discomfort',
      ],
    ],
  },
  {
    file: 'garden-865-world-class',
    alt: 'đẳng cấp thế giới',
    senses: [['world class', 'ranking with the best in the whole world']],
  },
  {
    file: 'garden-866-national-anthem',
    alt: 'quốc ca',
    senses: [['national anthem', 'the song that represents a country and is played in ceremonies']],
  },
  {
    file: 'garden-867-umpire',
    alt: 'trọng tài bóng chày',
    senses: [['umpire', 'a person who controls and judges a baseball game']],
  },
  {
    file: 'garden-868-up-at-bat',
    alt: 'vào lượt đánh',
    senses: [['up at bat', 'get ready to hit the ball']],
  },
  {
    file: 'garden-869-wind-up',
    alt: 'lấy đà ném',
    senses: [['wind up', 'get the energy to throw the ball']],
  },
  {
    file: 'garden-870-curve-ball',
    alt: 'đường bóng xoáy',
    senses: [['curve ball', 'a ball thrown on a curve (i.e. not straight) that is hard to hit']],
  },
  {
    file: 'garden-871-pitcher',
    alt: 'người ném bóng',
    senses: [['pitcher', 'the player who throws the ball to the batter']],
  },
  {
    file: 'garden-872-catcher',
    alt: 'người bắt bóng',
    senses: [['catcher', 'the player behind home plate who catches the ball without being hit']],
  },
  {
    file: 'garden-873-line-drive',
    alt: 'cú đánh sệt',
    senses: [['line drive', 'a hit that travels low along the baseline']],
  },
  {
    file: 'garden-874-scramble',
    alt: 'nhào lộn xoay xở',
    senses: [['scramble', 'do something quickly and in a disorganized way']],
  },
  {
    file: 'garden-875-outfielder',
    alt: 'cầu thủ sân ngoài',
    senses: [
      ['outfielder', 'a player who plays in the area that is relatively far from the pitch'],
    ],
  },
  {
    file: 'garden-876-safe',
    alt: 'đến chốt an toàn',
    senses: [['safe', 'successfully gets to the base']],
  },
  {
    file: 'garden-877-home-run',
    alt: 'cú home run',
    senses: [['home run', 'a hit that strikes the ball out of the field']],
  },
  {
    file: 'garden-878-inning',
    alt: 'lượt chơi',
    senses: [
      ['inning', 'a set of baseball containing a turn at bat and a turn in field for each side'],
    ],
  },
  {
    file: 'garden-879-up-to-bat',
    alt: 'tới lượt mình',
    senses: [['up to bat', 'the next in line to do something']],
  },
  {
    file: 'garden-880-ballpark-figure',
    alt: 'số ước chừng',
    senses: [['ballpark figure', 'an approximate number']],
  },
  {
    file: 'garden-881-hit-it-out-of-the-park',
    alt: 'làm quá xuất sắc',
    senses: [['hit it out of the park', 'to do something very well, or very successfully']],
  },
  {
    file: 'garden-882-off-the-bat',
    alt: 'ngay tức thì',
    senses: [['off the bat', 'immediately, with out delay']],
  },
  {
    file: 'garden-883-screwball',
    alt: 'kẻ quái chiêu',
    senses: [['screwball', 'an unusual, crazy, or eccentric person']],
  },
  {
    file: 'garden-884-come-on-in',
    alt: 'vào đi',
    senses: [['come on in', 'please come in']],
  },
  {
    file: 'garden-4241-immature',
    alt: 'non nớt',
    senses: [['immature', 'characteristic of a lack of maturity']],
  },
  {
    file: 'garden-4242-needy',
    alt: 'bám dính đòi hỏi',
    senses: [
      ['needy', 'demanding or needing attention, affection, or reassurance to an excessive degree'],
    ],
  },
  {
    file: 'garden-4243-ad',
    alt: 'mẩu quảng cáo',
    senses: [['ad', 'and advertisement or advert']],
  },
  {
    file: 'garden-4244-maid',
    alt: 'người giúp việc',
    senses: [['maid', "a female who's job is to clean and cook"]],
  },
  {
    file: 'garden-4245-cleaning-lady',
    alt: 'chị lao công',
    senses: [['cleaning lady', 'a person that is hired to clean, a maid']],
  },
  {
    file: 'garden-4246-domestic-help',
    alt: 'người giúp việc nhà',
    senses: [['domestic help', 'a servant who is paid to perform tasks around the']],
  },
  {
    file: 'garden-4247-hourly',
    alt: 'theo giờ',
    senses: [['hourly', 'per hour']],
  },
  {
    file: 'garden-4248-going-rate',
    alt: 'giá thị trường',
    senses: [['going rate', 'the current price or fee of something']],
  },
  {
    file: 'garden-4249-negotiate',
    alt: 'thương lượng',
    senses: [['negotiate', 'discuss and reach a mutual deal']],
  },
  {
    file: 'garden-4250-minimum-wage',
    alt: 'lương tối thiểu',
    senses: [['minimum wage', 'the lowest legal salary a person can earn']],
  },
  {
    file: 'garden-4251-servant',
    alt: 'người hầu',
    senses: [['servant', 'One who is privately employed to perform domestic services.']],
  },
  {
    file: 'garden-4252-cook',
    alt: 'người nấu bếp',
    senses: [['cook', 'A person who prepares food for eating.']],
  },
  {
    file: 'garden-4253-gardener',
    alt: 'người làm vườn',
    senses: [['gardener', 'One who works in or tends a garden for pleasure or hire.']],
  },
  {
    file: 'garden-4254-plumber',
    alt: 'thợ ống nước',
    senses: [['plumber', 'One that installs and repairs pipes and plumbing.']],
  },
  {
    file: 'garden-4255-electrician',
    alt: 'thợ điện',
    senses: [
      [
        'electrician',
        'a person whose occupation is the installation, maintenance, and repair of electrical devices',
      ],
    ],
  },
  {
    file: 'garden-4256-mess',
    alt: 'bừa bộn',
    senses: [['mess', 'disorder']],
  },
  {
    file: 'garden-4257-grounded',
    alt: 'bị phạt cấm túc',
    senses: [['grounded', 'to be punished and not allowed to go outside']],
  },
  {
    file: 'garden-4258-sweep',
    alt: 'quét nhà',
    senses: [['sweep', 'to clean the floor with a broom or brush']],
  },
  {
    file: 'garden-4259-pull-your-weight',
    alt: 'gánh phần việc của mình',
    senses: [['pull your weight', 'to help or collaborate in the household']],
  },
  {
    file: 'garden-4260-dust',
    alt: 'lau bụi',
    senses: [['dust', 'to remove dust and dirt']],
  },
  {
    file: 'garden-4261-mop',
    alt: 'lau sàn',
    senses: [['mop', 'to clean the floor with water and a mop']],
  },
  {
    file: 'garden-4262-vacuum',
    alt: 'hút bụi',
    senses: [['vacuum', 'to use an electric device to suction dust and dirt']],
  },
  {
    file: 'garden-4263-wax',
    alt: 'đánh xi',
    senses: [['wax', 'to put a greasy substance on a surface to make it shiny']],
  },
  {
    file: 'garden-4264-polish',
    alt: 'đánh bóng',
    senses: [['polish', 'To make smooth and shiny by rubbing or chemical action.']],
  },
  {
    file: 'garden-4265-take-out-the-trash',
    alt: 'đem rác ra ngoài',
    senses: [['take out the trash', 'action of taking the trash outside to be collected']],
  },
  {
    file: 'garden-4266-do-the-dishes',
    alt: 'rửa chén',
    senses: [['do the dishes', 'to wash the dishes']],
  },
  {
    file: 'garden-4267-iron',
    alt: 'ủi đồ',
    senses: [['iron', 'action of using a hot flat surface to remove wrinkles from clothes']],
  },
  {
    file: 'garden-4268-like',
    alt: 'thích',
    senses: [['like', 'enjoy or find pleasant']],
  },
  {
    file: 'garden-4269-well',
    alt: 'à, ừm, thì',
    senses: [['well', 'used to pause or start speaking']],
  },
  {
    file: 'garden-4270-just',
    alt: 'chỉ, chỉ là',
    senses: [['just', 'only; simply']],
  },
  {
    file: 'garden-4271-take',
    alt: 'lấy, cầm, nhận',
    senses: [['take', 'get hold of, or accept and have']],
  },
  {
    file: 'garden-4272-look',
    alt: 'nhìn, xem',
    senses: [['look', 'turn your eyes to see']],
  },
  {
    file: 'garden-4273-also',
    alt: 'cũng, ngoài ra',
    senses: [['also', 'in addition; too']],
  },
  {
    file: 'garden-4274-then',
    alt: 'vậy thì, thế thì',
    senses: [['then', 'in that case; so']],
  },
  {
    file: 'garden-4275-really',
    alt: 'thật sự, thật đấy',
    senses: [['really', 'truly; very much']],
  },
  {
    file: 'garden-4276-right',
    alt: 'đúng',
    senses: [['right', 'correct or true']],
  },
  {
    file: 'garden-3329-casual-dating',
    alt: 'hẹn hò thoải mái',
    senses: [['casual dating', 'not dating to get married, just having fun, nothing serious']],
  },
  {
    file: 'garden-3330-encompass',
    alt: 'bao trùm',
    senses: [['encompass', 'to include (something) as a part']],
  },
  {
    file: 'garden-3331-conceptual',
    alt: 'mang tính khái niệm',
    senses: [['conceptual', 'based on or relating to ideas or concepts']],
  },
  {
    file: 'garden-3332-grasp',
    alt: 'sự nắm bắt',
    senses: [['grasp', 'an understanding of something']],
  },
  {
    file: 'garden-3333-black-hole',
    alt: 'lỗ đen',
    senses: [['black hole', 'an invisible area in outer space']],
  },
  {
    file: 'garden-3334-quantum-mechanics',
    alt: 'cơ học lượng tử',
    senses: [
      [
        'quantum mechanics',
        'the branch of physics that deals with energy and matter on an atomic level',
      ],
    ],
  },
  {
    file: 'garden-3335-hypothetical',
    alt: 'mang tính giả thuyết',
    senses: [['hypothetical', 'involving or based on a suggested idea or theory']],
  },
  {
    file: 'garden-3336-thermodynamics',
    alt: 'nhiệt động lực học',
    senses: [['thermodynamics', 'a science that deals with the action of heat']],
  },
  {
    file: 'garden-3337-electromagnetism',
    alt: 'điện từ học',
    senses: [['electromagnetism', 'a magnetic field that is produced by a current of electricity']],
  },
  {
    file: 'garden-3338-nuclear-physics',
    alt: 'vật lý hạt nhân',
    senses: [['nuclear physics', 'the area of physics which deals with nuclei']],
  },
  {
    file: 'garden-3339-academia',
    alt: 'giới học thuật',
    senses: [['academia', 'the various interests of a university and those who teach there']],
  },
  {
    file: 'garden-3340-applicable',
    alt: 'áp dụng được',
    senses: [['applicable', 'something that can be used in real-life situations']],
  },
  {
    file: 'garden-3341-gravity',
    alt: 'lực hấp dẫn',
    senses: [['gravity', 'the force of attraction between two objects']],
  },
  {
    file: 'garden-3342-ivory-tower',
    alt: 'tháp ngà',
    senses: [
      [
        'ivory tower',
        'refers to those who live in intellectual isolation, often without contact or applicability to the outside world',
      ],
    ],
  },
  {
    file: 'garden-3343-relevant',
    alt: 'thiết thực, liên quan',
    senses: [['relevant', 'knowledge that can be applied to everyday situations']],
  },
  {
    file: 'garden-3344-untapped',
    alt: 'chưa khai thác',
    senses: [['untapped', 'available but not used']],
  },
  {
    file: 'garden-3345-developing-market',
    alt: 'thị trường đang phát triển',
    senses: [['developing market', 'markets that are in growth']],
  },
  {
    file: 'garden-3346-mature-markets',
    alt: 'thị trường đã chín',
    senses: [['mature markets', 'developed market']],
  },
  {
    file: 'garden-3347-marketing-message',
    alt: 'thông điệp tiếp thị',
    senses: [['marketing message', 'the information of the sale of a product']],
  },
  {
    file: 'garden-3348-white-collar',
    alt: 'dân cổ cồn trắng',
    senses: [['white collar', 'a person that works in an office']],
  },
  {
    file: 'garden-3349-q-and-a',
    alt: 'phần hỏi đáp',
    senses: [['Q and A', 'question and answer']],
  },
  {
    file: 'garden-3350-consumerism',
    alt: 'chủ nghĩa tiêu dùng',
    senses: [
      [
        'consumerism',
        'the increasing consumption of goods; a movement that emphasizes quality and consumer awareness',
      ],
    ],
  },
  {
    file: 'garden-3351-bottom-of-pyramid',
    alt: 'đáy kim tự tháp',
    senses: [
      [
        'bottom of pyramid',
        "those people who earn around $1USD/day, the majority of the world's people belong to this consumer segment",
      ],
    ],
  },
  {
    file: 'garden-3352-promote',
    alt: 'quảng bá',
    senses: [['promote', 'to encourage, to advertise something']],
  },
  {
    file: 'garden-3353-out-of-reach',
    alt: 'ngoài tầm với',
    senses: [['out of reach', 'something that cannot be obtained']],
  },
  {
    file: 'garden-3354-wallet-friendly',
    alt: 'nhẹ ví',
    senses: [['wallet-friendly', 'an inexpensive product; anything that saves you money']],
  },
  {
    file: 'garden-3355-road-trip',
    alt: 'chuyến đi đường dài',
    senses: [['road trip', 'long trip by car']],
  },
  {
    file: 'garden-3356-piston',
    alt: 'pít-tông',
    senses: [['piston', 'a part of an engine that moves up and down inside']],
  },
  {
    file: 'garden-3357-spark-plug',
    alt: 'bugi',
    senses: [['spark plug', 'a device in the engine which produces electric spa']],
  },
  {
    file: 'garden-3358-break-down',
    alt: 'hỏng máy',
    senses: [['break down', 'stop working']],
  },
  {
    file: 'garden-3359-clutch',
    alt: 'chân côn',
    senses: [['clutch', 'pedal that you press before you change gear']],
  },
  {
    file: 'garden-3360-regular',
    alt: 'loại thường',
    senses: [['regular', 'ordinary']],
  },
  {
    file: 'garden-3361-smoothly',
    alt: 'êm ru',
    senses: [['smoothly', 'without problems or difficulties']],
  },
  {
    file: 'garden-3362-brake-pads',
    alt: 'má phanh',
    senses: [
      [
        'brake pads',
        'part of the disk brake, brake pads are squeezed together to help the car brake',
      ],
    ],
  },
  {
    file: 'garden-3363-antifreeze',
    alt: 'nước làm mát chống đông',
    senses: [
      [
        'antifreeze',
        'a chemical compound used in internal combustion engines, helps to regulate the temperature of the engine',
      ],
    ],
  },
  {
    file: 'garden-3364-abs-anti-lock-braking-system',
    alt: 'hệ thống chống bó phanh ABS',
    senses: [
      [
        'ABS; anti-lock braking system',
        'prevents the wheels of the car from locking up while braking',
      ],
    ],
  },
  {
    file: 'garden-3365-mileage',
    alt: 'số dặm đã đi',
    senses: [['mileage', 'the number of miles traveled over a period of time']],
  },
  {
    file: 'garden-3366-air-conditioning',
    alt: 'điều hòa',
    senses: [['air conditioning', 'something that makes the air cooler']],
  },
  {
    file: 'garden-3367-handyman',
    alt: 'thợ sửa chữa lặt vặt',
    senses: [['handyman', 'a person who is skillful at doing small jobs']],
  },
  {
    file: 'garden-3368-on-top-of-that',
    alt: 'thêm nữa là',
    senses: [['on top of that', 'besides that']],
  },
  {
    file: 'garden-3369-clog-up',
    alt: 'bị nghẽn',
    senses: [['clog up', 'becomes blocked']],
  },
  {
    file: 'garden-3370-wiring',
    alt: 'hệ dây điện',
    senses: [['wiring', 'the system of wires that carry electricity']],
  },
  {
    file: 'garden-3371-fall-apart',
    alt: 'rệu rã',
    senses: [['fall apart', 'slowly break']],
  },
  {
    file: 'garden-3372-gutter',
    alt: 'máng xối',
    senses: [['gutter', 'long, hollow device that is attached to a roof']],
  },
  {
    file: 'garden-3373-plumber',
    alt: 'thợ nước',
    senses: [
      [
        'plumber',
        'someone who installs the pipes, bathroom fixtures, and fixes toilets, sinks, etc.',
      ],
    ],
  },
  {
    file: 'garden-3374-electrician',
    alt: 'thợ điện',
    senses: [['electrician', 'someone who works with the electric wiring of a building']],
  },
  {
    file: 'garden-3375-plunger',
    alt: 'cây thông cầu',
    senses: [['plunger', 'a rubber device that helps to unclog toilets']],
  },
  {
    file: 'garden-3376-insulation',
    alt: 'vật liệu cách nhiệt',
    senses: [
      [
        'insulation',
        'material used to regulate temperature; keep a building warm in the winter and cool in the summer',
      ],
    ],
  },
  {
    file: 'garden-3377-gutter',
    alt: 'rãnh thoát nước',
    senses: [
      ['gutter', 'a channel on the side of a building or street that guides away surface water'],
    ],
  },
  {
    file: 'garden-3378-in-store',
    alt: 'đang chờ phía trước',
    senses: [['in store', 'existing, happening, or available in a store']],
  },
  {
    file: 'garden-3379-hammer-home',
    alt: 'nhấn cho thấm',
    senses: [['hammer home', 'to emphasize a point']],
  },
  {
    file: 'garden-3380-unveil',
    alt: 'trình ra, hé lộ',
    senses: [['unveil', 'to show or reveal']],
  },
  {
    file: 'garden-3381-each-and-every',
    alt: 'từng một',
    senses: [['each and every', 'a more forceful way of saying each']],
  },
  {
    file: 'garden-3382-breakthrough',
    alt: 'bước tiến vượt bậc',
    senses: [['breakthrough', 'a significant or sudden advance']],
  },
  {
    file: 'garden-3383-sleek',
    alt: 'bóng bẩy',
    senses: [['sleek', 'smooth, glossy, graceful, refined-looking']],
  },
  {
    file: 'garden-3384-mind-boggling',
    alt: 'choáng ngợp đầu óc',
    senses: [['mind-boggling', 'something that overwhelms the mind; beyond comprehension']],
  },
  {
    file: 'garden-3385-multitask',
    alt: 'làm nhiều việc một lúc',
    senses: [['multitask', 'to do several different things simultaneously']],
  },
  {
    file: 'garden-3386-masses',
    alt: 'đại chúng',
    senses: [['masses', 'the general populace, the common people']],
  },
  {
    file: 'garden-3387-catch-up',
    alt: 'gặp hàn huyên',
    senses: [['catch up', 'meet each other']],
  },
  {
    file: 'garden-3388-dedicated',
    alt: 'hết lòng',
    senses: [['dedicated', 'have strong loyalty to someone or something']],
  },
  {
    file: 'garden-3389-likewise',
    alt: 'tôi cũng vậy',
    senses: [['likewise', 'also']],
  },
  {
    file: 'garden-3390-yank-your-chain',
    alt: 'trêu chơi',
    senses: [['yank your chain', 'deceive someone in a friendly or playful way']],
  },
  {
    file: 'garden-3391-high-school-sweetheart',
    alt: 'người thương thời phổ thông',
    senses: [['high school sweetheart', 'the person who you loved in high school']],
  },
  {
    file: 'garden-3392-reminisce',
    alt: 'hồi tưởng',
    senses: [['reminisce', 'to reflect and muse about old times']],
  },
  {
    file: 'garden-757-aerodynamic',
    alt: 'khí động học',
    senses: [['aerodynamic', 'the quality of moving easily through the air']],
  },
  {
    file: 'garden-758-motorhead',
    alt: 'dân mê xe',
    senses: [['motorhead', 'a person who loves cars and car racing (Am.E)']],
  },
  {
    file: 'garden-759-qualifying-round',
    alt: 'vòng loại',
    senses: [
      [
        'qualifying round',
        'the race that determines who will be able to participate in the main race',
      ],
    ],
  },
  {
    file: 'garden-760-pole-position',
    alt: 'vị trí xuất phát đầu',
    senses: [['pole position', 'the front position in a car race']],
  },
  {
    file: 'garden-761-national-holiday',
    alt: 'ngày lễ toàn quốc',
    senses: [['national holiday', 'The day that all people in a country will be on holiday']],
  },
  {
    file: 'garden-762-comprehend',
    alt: 'thấu hiểu',
    senses: [['comprehend', 'understand deeply']],
  },
  {
    file: 'garden-763-settle-down',
    alt: 'lắng lại',
    senses: [['settle down', 'relax, become calm']],
  },
  {
    file: 'garden-764-aspect',
    alt: 'phương diện',
    senses: [['aspect', 'part']],
  },
  {
    file: 'garden-765-genesis',
    alt: 'khởi nguồn',
    senses: [['genesis', 'origin; beginning']],
  },
  {
    file: 'garden-766-appalling',
    alt: 'kinh khủng',
    senses: [['appalling', 'terrible, horrible, shocking']],
  },
  {
    file: 'garden-767-indifference',
    alt: 'sự thờ ơ',
    senses: [['indifference', 'showing no interest in']],
  },
  {
    file: 'garden-768-hostility',
    alt: 'sự thù địch',
    senses: [['hostility', 'the attitude of treating something as enemy']],
  },
  {
    file: 'garden-769-legislative',
    alt: 'lập pháp',
    senses: [['legislative', 'relating to legal system']],
  },
  {
    file: 'garden-770-drastic',
    alt: 'quyết liệt, đột ngột',
    senses: [['drastic', 'sudden and severe']],
  },
  {
    file: 'garden-771-resolution',
    alt: 'nghị quyết',
    senses: [['resolution', 'a formal document stating the wishes of a group']],
  },
  {
    file: 'garden-772-constitute',
    alt: 'cấu thành',
    senses: [['constitute', 'form, consist']],
  },
  {
    file: 'garden-773-brutality',
    alt: 'sự tàn bạo',
    senses: [['brutality', 'violent treatment or behavior']],
  },
  {
    file: 'garden-774-fire-into',
    alt: 'nổ súng vào',
    senses: [['fire into', 'shoot guns into a place']],
  },
  {
    file: 'garden-775-in-commemoration-of',
    alt: 'để tưởng niệm',
    senses: [
      [
        'in commemoration of',
        'describing an event that is done to honor and remember a person or event in history/ in commemoration of',
      ],
    ],
  },
  {
    file: 'garden-776-proletariat',
    alt: 'giai cấp vô sản',
    senses: [['proletariat', 'the lowest socioeconomic class; workers']],
  },
  {
    file: 'garden-777-rally',
    alt: 'cuộc tuần hành',
    senses: [
      ['rally', 'a public meeting of a large group of people to support or oppose something'],
    ],
  },
  {
    file: 'garden-778-proclamation',
    alt: 'bản tuyên bố',
    senses: [['proclamation', 'an offical statement made by a person who has power']],
  },
  {
    file: 'garden-779-memorial',
    alt: 'công trình tưởng niệm',
    senses: [
      ['memorial', 'something like a statue, built to remember a person or event from history'],
    ],
  },
  {
    file: 'garden-780-break-through',
    alt: 'chọc phá xuyên qua',
    senses: [['break through', 'get through by force']],
  },
  {
    file: 'garden-781-blaster',
    alt: 'súng bắn của phi thuyền',
    senses: [['blaster', 'the parts of a spaceship that are used for emitting bombs']],
  },
  {
    file: 'garden-782-settle',
    alt: 'giải quyết cho xong',
    senses: [['settle', 'finish, end']],
  },
  {
    file: 'garden-783-once-and-for-all',
    alt: 'một lần cho xong',
    senses: [['once and for all', 'forever']],
  },
  {
    file: 'garden-784-unwise',
    alt: 'không sáng suốt',
    senses: [['unwise', 'not wise, silly']],
  },
  {
    file: 'garden-785-manage',
    alt: 'xoay xở làm được',
    senses: [['manage', 'be able to do']],
  },
  {
    file: 'garden-786-tractor-beam',
    alt: 'chùm tia hút',
    senses: [
      ['tractor beam', 'a device used for attracting one project to another from a distance'],
    ],
  },
  {
    file: 'garden-787-speed-of-light',
    alt: 'tốc độ ánh sáng',
    senses: [['speed of light', 'the rate at which light travels. 299 792 458 meters per second']],
  },
  {
    file: 'garden-788-android',
    alt: 'người máy',
    senses: [['android', 'a robot that looks like a person']],
  },
  {
    file: 'garden-789-galaxy',
    alt: 'thiên hà',
    senses: [['galaxy', 'any one of the very large groups of stars that make up the universe']],
  },
  {
    file: 'garden-790-constellation',
    alt: 'chòm sao',
    senses: [
      [
        'constellation',
        'a group of celestial bodies (usually stars) that appear to form a pattern in the sky or appear visibly related to each other.',
      ],
    ],
  },
  {
    file: 'garden-791-parsec',
    alt: 'parsec',
    senses: [
      [
        'parsec',
        'is a unit of length, equal to just under 31 trillion kilometres or about 3.26 light-years',
      ],
    ],
  },
  {
    file: 'garden-792-light-year',
    alt: 'năm ánh sáng',
    senses: [['light-year', 'the distance traveled in one year traveling at the speed of light']],
  },
  {
    file: 'garden-793-tackle',
    alt: 'xử lý, đối phó',
    senses: [['tackle', 'deal with something that is difficult']],
  },
  {
    file: 'garden-794-no-matter-what',
    alt: 'dù có chuyện gì',
    senses: [['no matter what', 'despite of anything may happen']],
  },
  {
    file: 'garden-795-soul-mate',
    alt: 'bạn tri kỷ',
    senses: [['soul mate', 'a close friend who has a deep understanding of you']],
  },
  {
    file: 'garden-796-not-a-day-goes-by',
    alt: 'không ngày nào mà không',
    senses: [['not a day goes by', 'phrase used to show you always do something']],
  },
  {
    file: 'garden-797-on-purpose',
    alt: 'cố tình',
    senses: [['on purpose', 'with intention']],
  },
  {
    file: 'garden-798-get-worked-up',
    alt: 'nóng đầu lên',
    senses: [['get worked up', 'angry, excited, or upset about something']],
  },
  {
    file: 'garden-799-nut-job',
    alt: 'thằng điên',
    senses: [['nut job', 'crazy person (informal)']],
  },
  {
    file: 'garden-800-stalk',
    alt: 'theo dõi bám riết',
    senses: [['stalk', 'follow and watch a person (usually dangerous)']],
  },
  {
    file: 'garden-801-show-up',
    alt: 'xuất hiện',
    senses: [['show up', 'appear; come to a place']],
  },
  {
    file: 'garden-802-insane',
    alt: 'điên',
    senses: [['insane', 'crazy, not normal']],
  },
  {
    file: 'garden-803-stalker',
    alt: 'kẻ bám theo quấy rối',
    senses: [
      [
        'stalker',
        'a person who follows someone for a long period of time in a way that is dangerous',
      ],
    ],
  },
  {
    file: 'garden-804-perpetrator',
    alt: 'kẻ gây án',
    senses: [['perpetrator', 'person who commits a crime']],
  },
  {
    file: 'garden-805-threaten',
    alt: 'đe dọa',
    senses: [['threaten', 'say that you will do something to hurt or cause harm to a person']],
  },
  {
    file: 'garden-806-harass',
    alt: 'quấy rối',
    senses: [['harass', 'to annoy or bother someone many times']],
  },
  {
    file: 'garden-807-insanity',
    alt: 'sự điên loạn',
    senses: [['insanity', 'severe mental illness; the state of being crazy']],
  },
  {
    file: 'garden-808-don-t-just-stand-there',
    alt: 'đừng đứng đó nữa',
    senses: [["Don't just stand there", 'Do something. An action is required']],
  },
  {
    file: 'garden-809-take-a-seat',
    alt: 'ngồi xuống đi',
    senses: [['take a seat', 'choose a place to sit']],
  },
  {
    file: 'garden-810-trim',
    alt: 'tỉa gọn',
    senses: [['trim', 'a short cut of hair to make one look clean']],
  },
  {
    file: 'garden-811-fancy',
    alt: 'bắt mắt, thời thượng',
    senses: [['fancy', 'very fashionable']],
  },
  {
    file: 'garden-812-silky',
    alt: 'mượt như tơ',
    senses: [['silky', 'resembling silk, very smooth']],
  },
  {
    file: 'garden-813-shiny',
    alt: 'bóng loáng',
    senses: [['shiny', 'having a smooth and bright appearance']],
  },
  {
    file: 'garden-814-a-million-bucks',
    alt: 'bảnh như triệu đô',
    senses: [['a million bucks', 'Very good. To look great']],
  },
  {
    file: 'garden-815-sideburns',
    alt: 'tóc mai dài',
    senses: [['sideburns', 'hair that grows on the sides of man']],
  },
  {
    file: 'garden-816-curly',
    alt: 'xoăn',
    senses: [['curly', 'hair in form of round shape']],
  },
  {
    file: 'garden-817-fluffy',
    alt: 'bồng bềnh',
    senses: [['fluffy', 'soft']],
  },
  {
    file: 'garden-818-grow-out',
    alt: 'để dài ra',
    senses: [['grow out', 'grow long']],
  },
  {
    file: 'garden-819-afro',
    alt: 'tóc xù afro',
    senses: [['afro', 'a kind of hairstyle which very curly hair is formed into round ball']],
  },
  {
    file: 'garden-820-buzz-cut',
    alt: 'tóc cạo húi cua',
    senses: [
      ['buzz cut', 'a type of hairstyle where the hair is cut very short with an electric razor'],
    ],
  },
  {
    file: 'garden-885-tenant',
    alt: 'người thuê nhà',
    senses: [['tenant', 'the person that rents a house']],
  },
  {
    file: 'garden-886-mess',
    alt: 'bừa bộn',
    senses: [['mess', 'disorder, unorganized']],
  },
  {
    file: 'garden-887-landlord',
    alt: 'chủ nhà',
    senses: [['landlord', 'the owner of the apartment']],
  },
  {
    file: 'garden-888-airy',
    alt: 'thoáng khí',
    senses: [['airy', 'spacious so that air moves freely']],
  },
  {
    file: 'garden-889-square-footage',
    alt: 'diện tích tính theo foot vuông',
    senses: [['square footage', 'showing how big one space is measured in feet']],
  },
  {
    file: 'garden-890-appliance',
    alt: 'thiết bị gia dụng',
    senses: [['appliance', 'electric equiptment found in a house']],
  },
  {
    file: 'garden-891-professional-grade',
    alt: 'chuẩn nhà nghề',
    senses: [['professional-grade', 'good enough to satisfy professional use']],
  },
  {
    file: 'garden-892-gas-range',
    alt: 'bếp gas',
    senses: [['gas range', 'a stove that uses gas to cook']],
  },
  {
    file: 'garden-893-spacious',
    alt: 'rộng rãi',
    senses: [['spacious', 'large; having lots of space']],
  },
  {
    file: 'garden-894-walk-in-closet',
    alt: 'phòng để quần áo',
    senses: [['walk-in closet', 'a room contained in a bedroom for storing clothes']],
  },
  {
    file: 'garden-895-en-suit-bathroom',
    alt: 'nhà tắm trong phòng ngủ',
    senses: [['en suit bathroom', 'a bathroom within the main bedroom']],
  },
  {
    file: 'garden-896-attic',
    alt: 'gác mái',
    senses: [
      [
        'attic',
        'a room or space that is just below the roof of a building and that is often used to store things',
      ],
    ],
  },
  {
    file: 'garden-897-basement',
    alt: 'tầng hầm',
    senses: [['basement', 'the part of a building that is entirely or partly below the ground']],
  },
  {
    file: 'garden-898-lawn',
    alt: 'bãi cỏ',
    senses: [
      [
        'lawn',
        'an area of ground (such as the ground around a house or in a garden or park) that is covered with short grass',
      ],
    ],
  },
  {
    file: 'garden-899-real-estate',
    alt: 'bất động sản',
    senses: [['real estate', 'the business of selling land and buildings']],
  },
  {
    file: 'garden-900-lease',
    alt: 'cho thuê',
    senses: [
      ['lease', 'to allow someone to use (something) for a period of time in return for payment'],
    ],
  },
  {
    file: 'garden-901-under-attack',
    alt: 'đang bị tấn công',
    senses: [['under attack', 'being attacked']],
  },
  {
    file: 'garden-902-unidentified',
    alt: 'không rõ danh tính',
    senses: [['unidentified', 'not known,having no identity']],
  },
  {
    file: 'garden-903-sustain',
    alt: 'hứng chịu',
    senses: [['sustain', 'to experience or suffer']],
  },
  {
    file: 'garden-904-warp-drive',
    alt: 'động cơ dịch chuyển',
    senses: [
      [
        'warp drive',
        'the engine system used by a spacecraft to travel faster than the speed of light',
      ],
    ],
  },
  {
    file: 'garden-905-engage',
    alt: 'giao chiến',
    senses: [['engage', 'to start fighting']],
  },
  {
    file: 'garden-906-nature',
    alt: 'bản chất',
    senses: [['nature', 'basic reason']],
  },
  {
    file: 'garden-907-search-party',
    alt: 'đội tìm kiếm',
    senses: [
      [
        'search party',
        'an organized group of people sent to look for someone or somthing that is missing or lost',
      ],
    ],
  },
  {
    file: 'garden-908-deep-voice',
    alt: 'giọng trầm',
    senses: [['deep voice', 'Low in pitch; resonant']],
  },
  {
    file: 'garden-909-wig',
    alt: 'tóc giả',
    senses: [['wig', 'artificial hair']],
  },
  {
    file: 'garden-910-phaser',
    alt: 'súng phaser',
    senses: [['phaser', 'a ficticious, futuristic weapon that can stun or kill an enemy']],
  },
  {
    file: 'garden-911-bridge',
    alt: 'buồng chỉ huy',
    senses: [
      ['bridge', 'the central point of the ship where the captain comands and orders are taken'],
    ],
  },
  {
    file: 'garden-912-holodeck',
    alt: 'buồng mô phỏng',
    senses: [
      ['holodeck', 'a virtual reality simulation room where places and scenarios can be loaded'],
    ],
  },
  {
    file: 'garden-913-beam-up',
    alt: 'dịch chuyển tức thời',
    senses: [
      [
        'beam up',
        'the action of transporting a person immediately from one place to another in less than a second',
      ],
    ],
  },
  {
    file: 'garden-914-ensign',
    alt: 'chuẩn úy',
    senses: [['ensign', 'a member of the crew with the lowest rank']],
  },
  {
    file: 'garden-915-two-of-us',
    alt: 'hai ta',
    senses: [['two of us', 'you and me']],
  },
  {
    file: 'garden-916-all-to-our-selves',
    alt: 'chỉ riêng hai người',
    senses: [['all to our selves', 'just for us and no one else']],
  },
  {
    file: 'garden-917-here-is-the-thing',
    alt: 'chuyện là thế này',
    senses: [['here is the thing', 'phrase used to begin explaining a situation or problem']],
  },
  {
    file: 'garden-918-pros-and-cons',
    alt: 'điểm hay và điểm dở',
    senses: [['pros and cons', 'good things and bad things about a person']],
  },
  {
    file: 'garden-919-guts',
    alt: 'gan',
    senses: [['guts', 'courage, brave']],
  },
  {
    file: 'garden-920-give-someone-a-shot',
    alt: 'cho ai một cơ hội',
    senses: [['give (someone) a shot', 'to let someone have a try']],
  },
  {
    file: 'garden-921-going-out',
    alt: 'đang hẹn hò',
    senses: [['going out', 'phrase used to indicate that you are dating someone']],
  },
  {
    file: 'garden-922-get-with',
    alt: 'nên đôi với',
    senses: [['get with', "to become someone's boyfriend/girlfriend"]],
  },
  {
    file: 'garden-923-ask-out',
    alt: 'mời đi hẹn hò',
    senses: [['ask out', 'to ask someone to join you on a romantic date']],
  },
  {
    file: 'garden-924-intimate',
    alt: 'thân mật',
    senses: [['intimate', 'having a very close relationship; very warm and friendly']],
  },
  {
    file: 'garden-925-make-out',
    alt: 'âu yếm nhau',
    senses: [['make-out', 'to kiss']],
  },
  {
    file: 'garden-926-next-to-nothing',
    alt: 'rẻ như cho',
    senses: [['next to nothing', 'very cheap, inexpensive']],
  },
  {
    file: 'garden-927-board',
    alt: 'lên máy bay',
    senses: [['board', 'get on the plane']],
  },
  {
    file: 'garden-928-intercontinental',
    alt: 'liên lục địa',
    senses: [['intercontinental', 'between continents']],
  },
  {
    file: 'garden-929-carry-on-luggage',
    alt: 'hành lý xách tay',
    senses: [['carry-on luggage', 'the bags that one can carry onto the plane']],
  },
  {
    file: 'garden-930-piece',
    alt: 'kiện',
    senses: [['piece', 'piece of luggage; one bag']],
  },
  {
    file: 'garden-931-check',
    alt: 'gửi hành lý',
    senses: [['check', 'register bags with the airline and give them to be put on the plane']],
  },
  {
    file: 'garden-932-passport',
    alt: 'hộ chiếu',
    senses: [['passport', 'a document showing the identity of someone when outside his country']],
  },
  {
    file: 'garden-933-an-arm-and-a-leg',
    alt: 'đắt cắt cổ',
    senses: [['an arm and a leg', 'phrase used to indicate that something is very expensive']],
  },
  {
    file: 'garden-934-metal-detector',
    alt: 'máy dò kim loại',
    senses: [['metal detector', 'A device that senses the presence of metal']],
  },
  {
    file: 'garden-935-boarding-pass',
    alt: 'thẻ lên máy bay',
    senses: [['boarding pass', 'A pass that authorizes a passenger to get on an airplane']],
  },
  {
    file: 'garden-936-scale',
    alt: 'cái cân',
    senses: [['scale', 'An instrument or machine for weighing']],
  },
  {
    file: 'garden-937-layover',
    alt: 'chặng nối chuyến',
    senses: [
      ['layover', 'A short stop or break in a journey, usually imposed by scheduling requirements'],
    ],
  },
  {
    file: 'garden-938-round-trip',
    alt: 'chuyến khứ hồi',
    senses: [
      ['round trip', 'A trip from one place to another and back, usually over the same route'],
    ],
  },
  {
    file: 'garden-939-whereabouts',
    alt: 'tung tích',
    senses: [['whereabouts', 'the approximate place, where a person or thing is']],
  },
  {
    file: 'garden-940-vow',
    alt: 'thề',
    senses: [['vow', 'promised']],
  },
  {
    file: 'garden-941-millennium',
    alt: 'thiên niên kỷ',
    senses: [['millennium', '1000 years']],
  },
  {
    file: 'garden-942-renowned',
    alt: 'lừng danh',
    senses: [['renowned', 'well known']],
  },
  {
    file: 'garden-943-claim',
    alt: 'khẳng định',
    senses: [['claim', 'to assert as a fact']],
  },
  {
    file: 'garden-944-spy',
    alt: 'điệp viên',
    senses: [
      [
        'spy',
        'a person employed to find out secret information about other countries or organizations',
      ],
    ],
  },
  {
    file: 'garden-945-honest',
    alt: 'thật thà',
    senses: [['honest', 'truthful and moral in behaviour; trustworthy']],
  },
  {
    file: 'garden-946-go-on',
    alt: 'đang diễn ra',
    senses: [['go on', 'happening']],
  },
  {
    file: 'garden-947-come-clean',
    alt: 'thú thật hết',
    senses: [['come clean', 'confess, tell everything, tell the truth']],
  },
  {
    file: 'garden-948-fbi',
    alt: 'FBI',
    senses: [['FBI', 'Federal Bureau of Investigation']],
  },
  {
    file: 'garden-2257-heating',
    alt: 'hệ sưởi',
    senses: [['heating', 'a system for keeping rooms warm']],
  },
  {
    file: 'garden-2258-retain',
    alt: 'giữ lại',
    senses: [['retain', 'to keep or keep possession']],
  },
  {
    file: 'garden-2259-solar',
    alt: 'dùng năng lượng mặt trời',
    senses: [['solar', 'relating to the sun, using its lingt']],
  },
  {
    file: 'garden-2260-panel',
    alt: 'tấm panel',
    senses: [['panel', 'a flat section of a wall, door']],
  },
  {
    file: 'garden-2261-vintage',
    alt: 'cổ điển chọn lọc',
    senses: [['vintage', 'representative of the best and most typical']],
  },
  {
    file: 'garden-2262-dearest',
    alt: 'người thương nhất',
    senses: [['dearest', 'used as terms of endearment']],
  },
  {
    file: 'garden-2263-pesticide',
    alt: 'thuốc trừ sâu',
    senses: [['pesticide', 'a chemical substance used to kill insects']],
  },
  {
    file: 'garden-2264-fish',
    alt: 'con cá',
    senses: [['fish', 'a creature living in water']],
  },
  {
    file: 'garden-2265-pond',
    alt: 'cái ao',
    senses: [['pond', 'a small body of water']],
  },
  {
    file: 'garden-2266-buttervup',
    alt: 'hoa mao lương',
    senses: [['buttervup', 'a plant with small yellow flowers']],
  },
  {
    file: 'garden-2267-technological',
    alt: 'về công nghệ',
    senses: [['technological', 'based in scientific and industrial progress']],
  },
  {
    file: 'garden-2268-advancements',
    alt: 'những tiến bộ',
    senses: [['advancements', 'improvement or development']],
  },
  {
    file: 'garden-2269-picket-fence',
    alt: 'hàng rào gỗ',
    senses: [['picket fence', 'a fence consisting of pickets']],
  },
  {
    file: 'garden-2270-open-concept',
    alt: 'không gian mở',
    senses: [['open concept', 'a form or style of room']],
  },
  {
    file: 'garden-2271-all-up-on',
    alt: 'nắm hết trong tay',
    senses: [['all up on', 'have all knowledge or information of something']],
  },
  {
    file: 'garden-2272-renovation',
    alt: 'việc cải tạo',
    senses: [['renovation', 'to restore to good condition; make new or as if new again']],
  },
  {
    file: 'garden-2273-blueprint',
    alt: 'bản vẽ thiết kế',
    senses: [
      [
        'blueprint',
        'a print of architectural or technical drawings, drawn with white lines on a blue background; the layout or floorplan of a building',
      ],
    ],
  },
  {
    file: 'garden-2274-general-contractor',
    alt: 'nhà thầu chính',
    senses: [
      [
        'general contractor',
        'a person who contracts for and assumes responsibility for completing a construction project and hires, supervises, and pays all subcontractors',
      ],
    ],
  },
  {
    file: 'garden-2275-interior-designer',
    alt: 'nhà thiết kế nội thất',
    senses: [
      [
        'interior designer',
        'a person who specializes in designing architectural interiors and their furnishings',
      ],
    ],
  },
  {
    file: 'garden-2276-landscape',
    alt: 'làm cảnh quan',
    senses: [
      [
        'landscape',
        'to adorn or improve (a section of ground) by contouring and by planting flowers, shrubs, or trees',
      ],
    ],
  },
  {
    file: 'garden-2277-bite-sized',
    alt: 'cỡ một miếng',
    senses: [['bite-sized', 'you can eat it with one bite']],
  },
  {
    file: 'garden-2278-soy',
    alt: 'đậu nành',
    senses: [['soy', 'a source of oil and is eaten as food']],
  },
  {
    file: 'garden-2279-oyster',
    alt: 'con hàu',
    senses: [['oyster', 'a large flat shelfish']],
  },
  {
    file: 'garden-2280-wilted',
    alt: 'héo rũ',
    senses: [['wilted', 'dying']],
  },
  {
    file: 'garden-2281-bean',
    alt: 'hạt đậu',
    senses: [['bean', 'the seed of a climbing plant']],
  },
  {
    file: 'garden-2282-sprout',
    alt: 'mầm',
    senses: [['sprout', 'a new growth on a plant']],
  },
  {
    file: 'garden-2283-hearty',
    alt: 'thịnh soạn',
    senses: [['hearty', 'large(used for meals)']],
  },
  {
    file: 'garden-2284-chunk',
    alt: 'khúc, tảng',
    senses: [['chunk', 'a solid piece or lump']],
  },
  {
    file: 'garden-2285-sliver',
    alt: 'sợi mỏng',
    senses: [['sliver', 'small thin sharp pieces']],
  },
  {
    file: 'garden-2286-bell-pepper',
    alt: 'ớt ngọt',
    senses: [['bell pepper', 'a kind of pepper, with hot-tasting']],
  },
  {
    file: 'garden-2287-wok',
    alt: 'cái chảo lớn',
    senses: [['wok', 'a large metal Chinese cooking pot']],
  },
  {
    file: 'garden-2288-be-equivalent-to',
    alt: 'tương đương với',
    senses: [['be equivalent to', 'equal to']],
  },
  {
    file: 'garden-2289-fajita',
    alt: 'món fajita',
    senses: [['fajita', 'a Mexican meal consists of chicken and vegetables']],
  },
  {
    file: 'garden-2290-bean-sprout',
    alt: 'giá đỗ',
    senses: [['bean sprout', 'the sprout of beans, eaten as a vegetable']],
  },
  {
    file: 'garden-2291-bell-pepper',
    alt: 'ớt chuông',
    senses: [['bell pepper', 'large bell-shaped sweet pepper in green or red or']],
  },
  {
    file: 'garden-2292-throw-in',
    alt: 'cho thêm vào',
    senses: [['throw in', 'action of adding something']],
  },
  {
    file: 'garden-685-wed',
    alt: 'kết duyên',
    senses: [['wed', 'get married (old use or formal use )']],
  },
  {
    file: 'garden-686-symbol',
    alt: 'biểu tượng',
    senses: [['symbol', 'something that represents a certain idea']],
  },
  {
    file: 'garden-687-pinkie',
    alt: 'ngón út',
    senses: [['pinkie', 'little finger']],
  },
  {
    file: 'garden-688-index-finger',
    alt: 'ngón trỏ',
    senses: [['index finger', 'the finger beside the thumb']],
  },
  {
    file: 'garden-689-thumb',
    alt: 'ngón cái',
    senses: [['thumb', 'the short, thick finger on the side of a hand']],
  },
  {
    file: 'garden-690-middle-finger',
    alt: 'ngón giữa',
    senses: [['middle finger', 'the finger which is in the middle of five']],
  },
  {
    file: 'garden-691-ring-finger',
    alt: 'ngón áp út',
    senses: [['ring finger', 'the finger between middle finger and little finger']],
  },
  {
    file: 'garden-692-wedding-band',
    alt: 'nhẫn cưới',
    senses: [['wedding band', 'ring you receive when you get married']],
  },
  {
    file: 'garden-693-toe',
    alt: 'ngón chân',
    senses: [['toe', 'the fingers on the feet']],
  },
  {
    file: 'garden-694-baby-finger',
    alt: 'ngón út',
    senses: [['baby finger', 'smallest finger on your hand; synonym for pinkie']],
  },
  {
    file: 'garden-695-engagement-ring',
    alt: 'nhẫn cầu hôn',
    senses: [
      ['engagement ring', 'a ring a man gives to his girlfriend when he asks her to marry him'],
    ],
  },
  {
    file: 'garden-696-finger-nail',
    alt: 'móng tay',
    senses: [['finger nail', 'the hard part at the end of your finger that keeps growing']],
  },
  {
    file: 'garden-697-salad',
    alt: 'món xà lách trộn',
    senses: [['salad', 'a dish made of raw vegetables']],
  },
  {
    file: 'garden-698-positively',
    alt: 'thật sự là',
    senses: [['positively', 'truly']],
  },
  {
    file: 'garden-699-famished',
    alt: 'đói meo',
    senses: [['famished', 'very hungry']],
  },
  {
    file: 'garden-700-at-the-top-of-one-s-lungs',
    alt: 'gào hết cỡ',
    senses: [["at the top of one's lungs", 'to be as loud as possible']],
  },
  {
    file: 'garden-701-dumbass',
    alt: 'thằng đần',
    senses: [['dumbass', 'an impolite way of calling someone foolish']],
  },
  {
    file: 'garden-702-sexy',
    alt: 'quyến rũ hết nấc',
    senses: [['sexy', 'sexy to the greatest degree']],
  },
  {
    file: 'garden-703-tool',
    alt: 'thằng vô dụng',
    senses: [['tool', 'someone who is stupid or useless']],
  },
  {
    file: 'garden-704-get-it-together',
    alt: 'tự chấn chỉnh lại',
    senses: [['get it together', 'control your emotions']],
  },
  {
    file: 'garden-705-crap',
    alt: 'dở tệ',
    senses: [['crap', 'an impolite way of saying something is bad']],
  },
  {
    file: 'garden-706-moron',
    alt: 'kẻ đần độn',
    senses: [['moron', 'someone who is very stupid']],
  },
  {
    file: 'garden-707-chill',
    alt: 'bình tĩnh đi',
    senses: [['chill', 'calm down; relax']],
  },
  {
    file: 'garden-708-feminism',
    alt: 'chủ nghĩa nữ quyền',
    senses: [
      ['feminism', 'the belief that men and women should have equal rights and opportunities'],
    ],
  },
  {
    file: 'garden-709-blind-date',
    alt: 'buổi hẹn xem mắt',
    senses: [['blind date', 'a romantic outing with someone that you have not met before']],
  },
  {
    file: 'garden-710-spaz',
    alt: 'đứa lóng ngóng',
    senses: [['spaz', 'a person who is very clumsy or awkward']],
  },
  {
    file: 'garden-711-first-impression',
    alt: 'ấn tượng đầu',
    senses: [['first impression', 'the way people see or perceive you the first time you meet']],
  },
  {
    file: 'garden-712-blow-it',
    alt: 'làm hụt mất',
    senses: [['blow it', 'to miss an opportunity or chance']],
  },
  {
    file: 'garden-713-have-a-seat',
    alt: 'mời ngồi',
    senses: [['have a seat', 'sit down']],
  },
  {
    file: 'garden-714-toothache',
    alt: 'đau răng',
    senses: [['toothache', 'tooth pain']],
  },
  {
    file: 'garden-715-swollen',
    alt: 'sưng lên',
    senses: [['swollen', 'some parts are bigger than others due to a certain disease']],
  },
  {
    file: 'garden-716-wisdom-tooth',
    alt: 'răng khôn',
    senses: [
      ['wisdom tooth', "big tooth at the back of your mouth which grows in one's adulthood"],
    ],
  },
  {
    file: 'garden-717-have-a-look',
    alt: 'xem thử',
    senses: [['have a look', 'take a glance']],
  },
  {
    file: 'garden-718-cavity',
    alt: 'lỗ sâu răng',
    senses: [['cavity', 'a hole in a tooth']],
  },
  {
    file: 'garden-719-crown',
    alt: 'thân răng',
    senses: [['crown', 'the part of the tooth which can be seen']],
  },
  {
    file: 'garden-720-filling',
    alt: 'miếng trám',
    senses: [['filling', 'something that fills the hole of the tooth']],
  },
  {
    file: 'garden-4305-put',
    alt: 'đặt, để',
    senses: [['put', 'move something into a place']],
  },
  {
    file: 'garden-4306-ask',
    alt: 'hỏi',
    senses: [['ask', 'say a question to someone']],
  },
  {
    file: 'garden-4307-never',
    alt: 'không bao giờ, chưa bao giờ',
    senses: [['never', 'not at any time']],
  },
  {
    file: 'garden-4308-still',
    alt: 'vẫn, vẫn còn',
    senses: [['still', 'continuing until now']],
  },
  {
    file: 'garden-4309-place',
    alt: 'nơi, chỗ',
    senses: [['place', 'a particular area or building']],
  },
  {
    file: 'garden-4310-meet',
    alt: 'gặp, gặp gỡ',
    senses: [['meet', 'see and talk to someone']],
  },
  {
    file: 'garden-4311-week',
    alt: 'tuần',
    senses: [['week', 'a period of seven days']],
  },
  {
    file: 'garden-4312-hear',
    alt: 'nghe, nghe thấy',
    senses: [['hear', 'notice sounds with your ears']],
  },
  {
    file: 'garden-4313-world',
    alt: 'thế giới',
    senses: [['world', 'the earth and all its people']],
  },
  {
    file: 'garden-4314-house',
    alt: 'nhà, ngôi nhà',
    senses: [['house', 'a building where people live']],
  },
  {
    file: 'garden-4315-play',
    alt: 'chơi',
    senses: [['play', 'do a game or sport for fun']],
  },
  {
    file: 'garden-4316-always',
    alt: 'luôn luôn',
    senses: [['always', 'at all times; every time']],
  },
  {
    file: 'garden-4317-point',
    alt: 'ý, luận điểm',
    senses: [['point', 'an idea or opinion someone makes']],
  },
  {
    file: 'garden-4318-seem',
    alt: 'có vẻ, dường như',
    senses: [['seem', 'appear to be']],
  },
  {
    file: 'garden-4319-old',
    alt: 'già, cũ',
    senses: [['old', 'having lived or existed long']],
  },
  {
    file: 'garden-4320-thank',
    alt: 'cảm ơn',
    senses: [['thank', 'say you are grateful']],
  },
  {
    file: 'garden-4321-money',
    alt: 'tiền',
    senses: [['money', 'coins and notes used to buy things']],
  },
  {
    file: 'garden-4322-love',
    alt: 'yêu, rất thích',
    senses: [['love', 'like someone or something very much']],
  },
  {
    file: 'garden-4323-interest',
    alt: 'sự quan tâm, hứng thú',
    senses: [['interest', 'wanting to know more about something']],
  },
  {
    file: 'garden-4324-live',
    alt: 'sống, ở',
    senses: [['live', 'have your home somewhere']],
  },
  {
    file: 'garden-4325-question',
    alt: 'câu hỏi',
    senses: [['question', 'something you ask']],
  },
  {
    file: 'garden-4326-school',
    alt: 'trường học',
    senses: [['school', 'a place where children learn']],
  },
  {
    file: 'garden-4327-keep',
    alt: 'giữ, giữ lại',
    senses: [['keep', 'continue to have something']],
  },
  {
    file: 'garden-4328-show',
    alt: 'cho xem, chỉ',
    senses: [['show', 'let someone see something']],
  },
  {
    file: 'garden-4329-high',
    alt: 'cao',
    senses: [['high', 'far up, or large in level']],
  },
  {
    file: 'garden-4330-today',
    alt: 'hôm nay',
    senses: [['today', 'on this day']],
  },
  {
    file: 'garden-4331-month',
    alt: 'tháng',
    senses: [['month', 'one of twelve parts of a year']],
  },
  {
    file: 'garden-4332-move',
    alt: 'di chuyển, dời; chuyển nhà',
    senses: [['move', 'change place or position']],
  },
  {
    file: 'garden-4333-set',
    alt: 'đặt, bày, sắp xếp',
    senses: [['set', 'put something in place']],
  },
  {
    file: 'garden-4334-run',
    alt: 'chạy',
    senses: [['run', 'move fast on your feet']],
  },
  {
    file: 'garden-4335-life',
    alt: 'cuộc sống, cuộc đời',
    senses: [['life', 'the time a person is alive']],
  },
  {
    file: 'garden-4336-number',
    alt: 'số',
    senses: [['number', 'a figure such as 1, 2, 3']],
  },
  {
    file: 'garden-4337-sure',
    alt: 'chắc chắn; được chứ',
    senses: [['sure', 'certain; yes, of course']],
  },
  {
    file: 'garden-4338-again',
    alt: 'lại, lần nữa',
    senses: [['again', 'one more time']],
  },
  {
    file: 'garden-4339-market',
    alt: 'chợ, thị trường',
    senses: [['market', 'a place where people buy and sell']],
  },
  {
    file: 'garden-4340-big',
    alt: 'to, lớn',
    senses: [['big', 'large in size or amount']],
  },
  {
    file: 'garden-4341-name',
    alt: 'tên',
    senses: [['name', 'what someone or something is called']],
  },
  {
    file: 'garden-4342-late',
    alt: 'muộn, trễ',
    senses: [['late', 'after the expected time']],
  },
  {
    file: 'garden-4343-friend',
    alt: 'bạn, bạn bè',
    senses: [['friend', 'a person you like and know well']],
  },
  {
    file: 'garden-4344-plan',
    alt: 'kế hoạch, dự định',
    senses: [['plan', 'something you intend to do']],
  },
  {
    file: 'garden-4345-bring',
    alt: 'mang, đem theo',
    senses: [['bring', 'carry or take with you']],
  },
  {
    file: 'garden-4346-same',
    alt: 'giống nhau, như nhau',
    senses: [['same', 'exactly like another; not different']],
  },
  {
    file: 'garden-4347-country',
    alt: 'đất nước, quốc gia',
    senses: [['country', 'a nation with its own land and government']],
  },
  {
    file: 'garden-4348-hour',
    alt: 'giờ, tiếng (đồng hồ)',
    senses: [['hour', 'sixty minutes']],
  },
  {
    file: 'garden-4349-car',
    alt: 'xe hơi, ô tô',
    senses: [['car', 'a road vehicle with an engine']],
  },
  {
    file: 'garden-4350-business',
    alt: 'kinh doanh, ngành nghề; doanh nghiệp',
    senses: [['business', 'buying and selling as work; a company']],
  },
  {
    file: 'garden-4351-turn',
    alt: 'rẽ, quay',
    senses: [['turn', 'change direction; move around']],
  },
  {
    file: 'garden-4352-change',
    alt: 'thay đổi, đổi',
    senses: [['change', 'make or become different']],
  },
  {
    file: 'garden-4353-believe',
    alt: 'tin, tin rằng',
    senses: [['believe', 'think something is true']],
  },
  {
    file: 'garden-4354-buy',
    alt: 'mua',
    senses: [['buy', 'get something by paying for it']],
  },
  {
    file: 'garden-4355-actually',
    alt: 'thật ra, thực ra',
    senses: [['actually', 'in fact; really']],
  },
  {
    file: 'garden-4356-end',
    alt: 'cuối, phần cuối',
    senses: [['end', 'the last part of something']],
  },
  {
    file: 'garden-4357-idea',
    alt: 'ý tưởng, ý kiến',
    senses: [['idea', 'a thought or plan']],
  },
  {
    file: 'garden-4358-different',
    alt: 'khác, khác nhau',
    senses: [['different', 'not the same']],
  },
  {
    file: 'garden-4359-night',
    alt: 'đêm, buổi tối',
    senses: [['night', 'the time when it is dark']],
  },
  {
    file: 'garden-4360-happen',
    alt: 'xảy ra',
    senses: [['happen', 'take place; occur']],
  },
  {
    file: 'garden-4361-second',
    alt: 'một chút, một giây',
    senses: [['second', 'a very short moment']],
  },
  {
    file: 'garden-4362-state',
    alt: 'bang',
    senses: [['state', 'one part of a country like the US']],
  },
  {
    file: 'garden-4363-job',
    alt: 'công việc, việc làm',
    senses: [['job', 'work you do to earn money']],
  },
  {
    file: 'garden-4364-kind',
    alt: 'loại, kiểu',
    senses: [['kind', 'a type or sort']],
  },
  {
    file: 'garden-4365-family',
    alt: 'gia đình',
    senses: [['family', 'parents, children and relatives']],
  },
  {
    file: 'garden-4366-hope',
    alt: 'hy vọng, mong',
    senses: [['hope', 'want something to happen']],
  },
  {
    file: 'garden-4367-away',
    alt: 'xa, đi chỗ khác',
    senses: [['away', 'to or at a distance']],
  },
  {
    file: 'garden-4368-important',
    alt: 'quan trọng',
    senses: [['important', 'having great value or effect']],
  },
  {
    file: 'garden-721-x-rays',
    alt: 'phim chụp X-quang',
    senses: [['x-rays', 'a medical examination that takes a picture of your bones']],
  },
  {
    file: 'garden-722-floss',
    alt: 'dùng chỉ nha khoa',
    senses: [['floss', 'to use a thin thread or string to clean between your teeth']],
  },
  {
    file: 'garden-723-mouthwash',
    alt: 'nước súc miệng',
    senses: [
      [
        'mouthwash',
        'a liquid that is used to clean your mouth and teeth and to make your breath smell better',
      ],
    ],
  },
  {
    file: 'garden-724-gingivitis',
    alt: 'viêm nướu',
    senses: [['gingivitis', 'a disease in which the gums become red, swollen, and sore']],
  },
  {
    file: 'garden-725-plaque',
    alt: 'bợn răng',
    senses: [['plaque', 'a thin coating that forms on teeth and contains bacteria']],
  },
  {
    file: 'garden-726-dog-breath',
    alt: 'hơi thở thối',
    senses: [['dog breath', 'used to describe when somebody has very bad breath']],
  },
  {
    file: 'garden-727-review',
    alt: 'ôn lại',
    senses: [['review', 'go over what have been learned']],
  },
  {
    file: 'garden-728-plus',
    alt: 'cộng',
    senses: [['plus', 'add (+)']],
  },
  {
    file: 'garden-729-teacher-s-pet',
    alt: 'học sinh ruột của cô',
    senses: [["teacher's pet", 'the student a teacher likes best']],
  },
  {
    file: 'garden-730-minus',
    alt: 'trừ',
    senses: [['minus', 'take away; subtract (-)']],
  },
  {
    file: 'garden-731-times',
    alt: 'nhân',
    senses: [['times', 'multiply; (x)']],
  },
  {
    file: 'garden-732-suck-up',
    alt: 'kẻ nịnh',
    senses: [['suck up', 'a person who always tries to make the teacher or boss like him or her']],
  },
  {
    file: 'garden-733-divided-by',
    alt: 'chia cho',
    senses: [['divided by', 'separate to some parts']],
  },
  {
    file: 'garden-734-smarty-pants',
    alt: 'kẻ tỏ ra thông thái',
    senses: [['smarty pants', 'a person who tries to show he is so smart']],
  },
  {
    file: 'garden-735-square-root',
    alt: 'căn bậc hai',
    senses: [['square root', 'the number got when a number is multiplied by itself']],
  },
  {
    file: 'garden-736-i-ll-bet',
    alt: 'tôi cá là',
    senses: [["I'll bet", 'I think something is likely to happen']],
  },
  {
    file: 'garden-737-know-it-all',
    alt: 'kẻ tỏ ra biết tuốt',
    senses: [['know-it-all', 'the person claims or pretends to know everything']],
  },
  {
    file: 'garden-738-equation',
    alt: 'phương trình',
    senses: [['equation', 'a math problem where each side is equal (3+6=9)']],
  },
  {
    file: 'garden-739-operation',
    alt: 'phép tính',
    senses: [['operation', 'a mathematical process such as +, x, -, etc.']],
  },
  {
    file: 'garden-740-multiplication',
    alt: 'phép nhân',
    senses: [
      ['multiplication', 'the process of adding a number to itself a certain number of times'],
    ],
  },
  {
    file: 'garden-741-addition',
    alt: 'phép cộng',
    senses: [['addition', 'the process of adding two numbers together']],
  },
  {
    file: 'garden-742-subtraction',
    alt: 'phép trừ',
    senses: [['subtraction', 'the process of taking one number away from another']],
  },
  {
    file: 'garden-743-division',
    alt: 'phép chia',
    senses: [['division', 'the process of divining something into parts']],
  },
  {
    file: 'garden-744-partner-in-crime',
    alt: 'bạn đồng hành chí cốt',
    senses: [['partner in crime', 'a person you always do things together with']],
  },
  {
    file: 'garden-745-stretch',
    alt: 'chặng cuối',
    senses: [['stretch', 'the final time period']],
  },
  {
    file: 'garden-746-to-go',
    alt: 'còn lại',
    senses: [['to go', 'left to complete']],
  },
  {
    file: 'garden-747-jam-on-the-breaks',
    alt: 'đạp phanh gấp',
    senses: [['jam on the breaks', 'to hit or step on the breaks quickly and forcefully']],
  },
  {
    file: 'garden-748-spin-out',
    alt: 'xoay tròn mất lái',
    senses: [['spin out', '(a car) slides and makes a turn rapidly in an uncontrolled way']],
  },
  {
    file: 'garden-749-pace-car',
    alt: 'xe dẫn tốc',
    senses: [
      [
        'pace car',
        'the car used when accidents happen which leads other cars but is not a competitor in the face',
      ],
    ],
  },
  {
    file: 'garden-750-yellow-flag',
    alt: 'cờ vàng',
    senses: [['yellow flag', 'the sign use in F1 race to show there is an accident on the track']],
  },
  {
    file: 'garden-751-cleanup-crew',
    alt: 'tổ dọn đường đua',
    senses: [['cleanup crew', 'the group of people who clean the track']],
  },
  {
    file: 'garden-752-green-flag',
    alt: 'cờ xanh',
    senses: [
      [
        'green flag',
        'the sign used in an F1 race to show that the race is back to the normal state',
      ],
    ],
  },
  {
    file: 'garden-753-take-the-lead',
    alt: 'vươn lên dẫn đầu',
    senses: [['take the lead', 'be in the first position']],
  },
  {
    file: 'garden-754-checkered-flag',
    alt: 'cờ ô vuông về đích',
    senses: [['checkered flag', 'a flag with black and white squares showing someone has won']],
  },
  {
    file: 'garden-755-rev',
    alt: 'rú ga',
    senses: [['rev', 'cause an engine to run very quickly']],
  },
  {
    file: 'garden-756-title',
    alt: 'ngôi vô địch',
    senses: [['title', 'the status of winning a championship in a sport']],
  },
  {
    file: 'garden-3393-stereotype',
    alt: 'định kiến rập khuôn',
    senses: [
      [
        'stereotype',
        'to generalize a particular person or group; a generalization, a simplified image',
      ],
    ],
  },
  {
    file: 'garden-3394-jock',
    alt: 'tay thể thao',
    senses: [['jock', 'an athlete, stereotypically popular but not very smart']],
  },
  {
    file: 'garden-3395-nerd',
    alt: 'dân gạo bài',
    senses: [['nerd', 'a stereotype of someone who studies well but lacks in social skills']],
  },
  {
    file: 'garden-3396-cheerleader',
    alt: 'nữ sinh cổ động',
    senses: [
      [
        'cheerleader',
        'a person who leads the cheering at sports events; a person who rallies the crowd',
      ],
    ],
  },
  {
    file: 'garden-3397-trendy',
    alt: 'theo trào lưu',
    senses: [['trendy', 'following the latest trends']],
  },
  {
    file: 'garden-3398-on-top-of-all-that',
    alt: 'trên hết mọi chuyện đó',
    senses: [['on top of all that', 'besides that']],
  },
  {
    file: 'garden-3399-reconsider',
    alt: 'nghĩ lại cho kỹ',
    senses: [['reconsider', 'to think carefully about something again']],
  },
  {
    file: 'garden-3400-hygienic',
    alt: 'vệ sinh',
    senses: [['hygienic', 'clean and unlikely to cause illness']],
  },
  {
    file: 'garden-3401-sterilized',
    alt: 'đã tiệt trùng',
    senses: [['sterilized', 'completely clean and free from germs']],
  },
  {
    file: 'garden-3402-rebellious',
    alt: 'ngỗ ngược, phản kháng',
    senses: [['rebellious', 'defying authority, going against the mainstream']],
  },
  {
    file: 'garden-3403-body-art',
    alt: 'nghệ thuật trên cơ thể',
    senses: [
      [
        'body art',
        'used to describe tattoos, but also other, more temporary forms of decorating the body',
      ],
    ],
  },
  {
    file: 'garden-3404-temporary',
    alt: 'tạm thời',
    senses: [['temporary', 'existing for only a short period of time']],
  },
  {
    file: 'garden-3405-permanent',
    alt: 'vĩnh viễn',
    senses: [['permanent', 'something that exists for a long time; does not leave']],
  },
  {
    file: 'garden-3406-kick-off',
    alt: 'phần khai màn',
    senses: [['kick-off', 'beginning of an event']],
  },
  {
    file: 'garden-3407-recognize',
    alt: 'nhận ra',
    senses: [['recognize', 'Identify']],
  },
  {
    file: 'garden-3408-crop-up',
    alt: 'bỗng phát sinh',
    senses: [['crop up', 'appears or happens unexpectedly']],
  },
  {
    file: 'garden-3409-rough-round-the-edges',
    alt: 'còn thô ráp',
    senses: [['rough round the edges', 'having a rough quality; not smooth or refined']],
  },
  {
    file: 'garden-3410-bear-with-me',
    alt: 'xin chịu khó chờ tôi',
    senses: [['bear with me', 'to be patient with me']],
  },
  {
    file: 'garden-3411-kink',
    alt: 'chỗ vướng',
    senses: [['kink', 'a flaw that hinders the success of an operation or plan']],
  },
  {
    file: 'garden-3412-unprepared',
    alt: 'chưa chuẩn bị',
    senses: [['unprepared', 'without adequate preparation, not ready']],
  },
  {
    file: 'garden-3413-stall',
    alt: 'kéo giờ',
    senses: [['stall', 'to intentionally delay']],
  },
  {
    file: 'garden-3414-screw-up',
    alt: 'vụ làm hỏng',
    senses: [
      [
        'screw-up',
        'as a noun: a mess-up, can be used to refer to a person or thing; as a verb: to mess up',
      ],
    ],
  },
  {
    file: 'garden-3415-anniversary',
    alt: 'ngày kỷ niệm',
    senses: [['anniversary', 'The date on which a romance began']],
  },
  {
    file: 'garden-3416-have-in-mind',
    alt: 'đang nhắm tới',
    senses: [['have in mind', 'to be thinking of something']],
  },
  {
    file: 'garden-3417-heart-shaped',
    alt: 'hình trái tim',
    senses: [['heart-shaped', 'something in the shape of a heart']],
  },
  {
    file: 'garden-3418-pendant',
    alt: 'mặt dây chuyền',
    senses: [['pendant', 'a piece of jewelry that hangs on a chain']],
  },
  {
    file: 'garden-3419-gemstone',
    alt: 'đá quý',
    senses: [['gemstone', 'a stone that can be used in jewelry']],
  },
  {
    file: 'garden-3420-amethyst',
    alt: 'thạch anh tím',
    senses: [['amethyst', 'a clear purple or bluish-purple stone']],
  },
  {
    file: 'garden-3421-bracelet',
    alt: 'vòng tay',
    senses: [['bracelet', 'a piece of jewelry worn on the wrist']],
  },
  {
    file: 'garden-3422-18k',
    alt: 'vàng 18K',
    senses: [['18K', 'contain 75% gold']],
  },
  {
    file: 'garden-3423-blue-topaz',
    alt: 'đá topaz xanh',
    senses: [['blue topaz', 'a blue precious stone']],
  },
  {
    file: 'garden-3424-platinum',
    alt: 'bạch kim',
    senses: [['platinum', 'a heavy, silver-colored metal']],
  },
  {
    file: 'garden-3425-locket',
    alt: 'mặt hộp nhỏ',
    senses: [['locket', 'A small ornamental case']],
  },
  {
    file: 'garden-3426-pop-the-question',
    alt: 'ngỏ lời cưới',
    senses: [['pop the question', 'ask a big question (proposal)']],
  },
  {
    file: 'garden-3427-bling-bling',
    alt: 'trang sức lấp lánh',
    senses: [
      [
        'bling-bling',
        'slang: a term used to describe shiny jewelry, usually with a lot of diamonds',
      ],
    ],
  },
  {
    file: 'garden-3428-carat',
    alt: 'carat',
    senses: [['carat', 'a unit of weight in gemstones']],
  },
  {
    file: 'garden-3429-flashy',
    alt: 'lòe loẹt',
    senses: [
      [
        'flashy',
        'eye-catching, shiny and brilliant; ostentatious, attention-grabbing but not classy',
      ],
    ],
  },
  {
    file: 'garden-3430-show-stopper',
    alt: 'món hút hết ánh mắt',
    senses: [
      ['show-stopper', 'something that is so interesting as to figuratively "stop the show"'],
    ],
  },
  {
    file: 'garden-3431-gold-digger',
    alt: 'kẻ đào mỏ',
    senses: [['gold-digger', 'someone who marries for money']],
  },
  {
    file: 'garden-3432-craving',
    alt: 'cơn thèm',
    senses: [['craving', 'a very strong desire for something']],
  },
  {
    file: 'garden-3433-tempting',
    alt: 'hấp dẫn quá',
    senses: [['tempting', 'attractive']],
  },
  {
    file: 'garden-3434-remedy',
    alt: 'cách chữa',
    senses: [['remedy', 'a medicine or treatment']],
  },
  {
    file: 'garden-3435-take-out',
    alt: 'đồ mang về',
    senses: [['take-out', 'food that is sold by a store to be eaten elsewhere']],
  },
  {
    file: 'garden-3436-appetizing',
    alt: 'trông ngon miệng',
    senses: [['appetizing', 'delicious']],
  },
  {
    file: 'garden-3437-adaptation',
    alt: 'bản biến tấu',
    senses: [['adaptation', 'something that is changed/alerted to suit a new form']],
  },
  {
    file: 'garden-3438-guilty-pleasure',
    alt: 'thú vui thấy tội tội',
    senses: [
      [
        'guilty pleasure',
        "an indulgence,; something that you eat, drink, or do that you shouldn't, but makes you happy",
      ],
    ],
  },
  {
    file: 'garden-3439-hits-the-spot',
    alt: 'đúng ý ghê',
    senses: [
      [
        'hits the spot',
        'just right; just what you were looking for (often refers to food or a drink)',
      ],
    ],
  },
  {
    file: 'garden-3440-illustrate',
    alt: 'minh họa',
    senses: [['illustrate', 'to give examples to make something easier to under']],
  },
  {
    file: 'garden-3441-side-track',
    alt: 'lạc đề',
    senses: [['side-track', 'change topic']],
  },
  {
    file: 'garden-3442-get-back-to-you',
    alt: 'trả lời anh/chị sau',
    senses: [['get back to you', 'to talk to or write to you at a later time']],
  },
  {
    file: 'garden-3443-take-five',
    alt: 'nghỉ năm phút',
    senses: [['take five', 'have rest']],
  },
  {
    file: 'garden-3444-tangent',
    alt: 'nhánh chuyện tách ra',
    senses: [['tangent', 'a separate, loosely related train of thought']],
  },
  {
    file: 'garden-3445-befuddle',
    alt: 'làm rối trí',
    senses: [['befuddle', 'to confuse, make unclear']],
  },
  {
    file: 'garden-3446-clumsy',
    alt: 'lóng ngóng',
    senses: [['clumsy', 'awkward in movements or action']],
  },
  {
    file: 'garden-3447-get-tongue-tied',
    alt: 'líu cả lưỡi',
    senses: [['get tongue-tied', 'get confused, to not know what to say']],
  },
  {
    file: 'garden-3448-camembert',
    alt: 'phô mai camembert',
    senses: [['camembert', 'a type of cheese']],
  },
  {
    file: 'garden-3449-mild',
    alt: 'nhẹ, dịu',
    senses: [['mild', 'soft, not strong']],
  },
  {
    file: 'garden-3450-cheese',
    alt: 'phô mai',
    senses: [['cheese', 'solid product made from milk']],
  },
  {
    file: 'garden-3451-flavour',
    alt: 'vị',
    senses: [['flavour', 'the way something tastes']],
  },
  {
    file: 'garden-3452-texture',
    alt: 'kết cấu',
    senses: [['texture', 'the way something feels']],
  },
  {
    file: 'garden-3453-moisture',
    alt: 'độ ẩm',
    senses: [['moisture', 'a small quantity of water']],
  },
  {
    file: 'garden-3454-pasteurize',
    alt: 'thanh trùng',
    senses: [['pasteurize', 'to destroy micro organisims via elevated temperaures']],
  },
  {
    file: 'garden-3455-american',
    alt: 'phô mai Mỹ',
    senses: [['American', 'Nationality']],
  },
  {
    file: 'garden-3456-colby',
    alt: 'phô mai Colby',
    senses: [['Colby', 'a type of cheese']],
  },
  {
    file: 'garden-949-undercover',
    alt: 'nằm vùng, bí mật',
    senses: [['undercover', 'done or acting in secret']],
  },
  {
    file: 'garden-950-notorious',
    alt: 'khét tiếng',
    senses: [['notorious', 'well known for some bad reason']],
  },
  {
    file: 'garden-951-white-lie',
    alt: 'lời dối vô hại',
    senses: [['white lie', 'an unimportant, small lie']],
  },
  {
    file: 'garden-952-pull-someone-s-leg',
    alt: 'trêu, chọc chơi',
    senses: [["pull (someone's) leg", 'tell false information to for fun']],
  },
  {
    file: 'garden-953-constellation',
    alt: 'chòm sao',
    senses: [['constellation', 'a particular shape formed by a group of stars']],
  },
  {
    file: 'garden-954-blink',
    alt: 'nhấp nháy',
    senses: [['blink', 'produce light every several seconds']],
  },
  {
    file: 'garden-955-ufo',
    alt: 'UFO',
    senses: [['UFO', 'unidentified flying object']],
  },
  {
    file: 'garden-956-earthlings',
    alt: 'người Trái Đất',
    senses: [['earthlings', 'human beings that live on earth']],
  },
  {
    file: 'garden-957-from-afar',
    alt: 'từ xa',
    senses: [['from afar', 'from a long distance']],
  },
  {
    file: 'garden-958-galaxy',
    alt: 'thiên hà',
    senses: [
      [
        'galaxy',
        'any of numerous large-scale collections of stars, gas, and dust that make up the visible universe.',
      ],
    ],
  },
  {
    file: 'garden-959-capacity',
    alt: 'năng lực',
    senses: [['capacity', 'the ability to do something']],
  },
  {
    file: 'garden-960-wonder',
    alt: 'kỳ quan',
    senses: [['wonder', 'A monumental human creation that is amazing']],
  },
  {
    file: 'garden-961-masterpiece',
    alt: 'kiệt tác',
    senses: [['masterpiece', 'wonderful pieces of work']],
  },
  {
    file: 'garden-962-consequence',
    alt: 'hệ quả',
    senses: [['consequence', 'a logical result or effect of an action']],
  },
  {
    file: 'garden-963-ambition',
    alt: 'tham vọng',
    senses: [['ambition', 'the desire to achieve more']],
  },
  {
    file: 'garden-964-downfall',
    alt: 'nguyên nhân sụp đổ',
    senses: [['downfall', 'something that brings failure']],
  },
  {
    file: 'garden-965-figure-out',
    alt: 'hiểu ra',
    senses: [['figure out', 'completely understand, comprehend.']],
  },
  {
    file: 'garden-966-play-god',
    alt: 'làm thay ông trời',
    senses: [['play God', 'decide the fate of someone or something']],
  },
  {
    file: 'garden-967-belligerent',
    alt: 'hung hăng',
    senses: [['belligerent', 'angry, aggressive, wanting to fight']],
  },
  {
    file: 'garden-968-anguish',
    alt: 'nỗi đau quặn',
    senses: [['anguish', 'very strong and terrible physical or mental pain; torment']],
  },
  {
    file: 'garden-969-spacecraft',
    alt: 'phi thuyền',
    senses: [['spacecraft', 'a vehicle that travels in space']],
  },
  {
    file: 'garden-970-hoax',
    alt: 'vụ lừa bịp',
    senses: [['hoax', 'an event when people do something to play a joke on or fool others']],
  },
  {
    file: 'garden-971-astronomy',
    alt: 'thiên văn học',
    senses: [['astronomy', 'the study of the stars and space']],
  },
  {
    file: 'garden-972-supernatural',
    alt: 'siêu nhiên',
    senses: [['supernatural', 'unable to be explained by science']],
  },
  {
    file: 'garden-973-flying-saucer',
    alt: 'đĩa bay',
    senses: [['flying saucer', 'a name for a UFO']],
  },
  {
    file: 'garden-974-heya',
    alt: 'ê, chào',
    senses: [['heya', 'hi, you (informal)']],
  },
  {
    file: 'garden-975-swell',
    alt: 'tuyệt cú mèo',
    senses: [['swell', 'really good (old-fashioned)']],
  },
  {
    file: 'garden-976-sock-hop',
    alt: 'buổi nhảy trường',
    senses: [['sock hop', 'dances held usually in high school gym or cafeteria']],
  },
  {
    file: 'garden-977-a-blast',
    alt: 'một buổi cực vui',
    senses: [['a blast', 'a very fun time']],
  },
  {
    file: 'garden-978-sadie-hawkins-dance',
    alt: 'buổi nhảy nữ mời nam',
    senses: [
      ['Sadie Hawkins dance', 'an informal dance usually in high school with girls invite boys'],
    ],
  },
  {
    file: 'garden-979-have-one-s-eye-on-someone',
    alt: 'để ý ai',
    senses: [["have one's eye on (someone)", 'focus your attention on something you want']],
  },
  {
    file: 'garden-980-ease-off',
    alt: 'nới tay ra',
    senses: [['ease off', 'stop putting pressure on someone']],
  },
  {
    file: 'garden-981-knuckle-sandwich',
    alt: 'một quả đấm',
    senses: [['knuckle-sandwich', 'a punch']],
  },
  {
    file: 'garden-982-cool-it',
    alt: 'hạ nhiệt đi',
    senses: [['cool it', 'relax, take it easy']],
  },
  {
    file: 'garden-983-pipsqueak',
    alt: 'thằng cắc ké',
    senses: [['pipsqueak', 'someone who is not important']],
  },
  {
    file: 'garden-984-go-ape',
    alt: 'nổi điên',
    senses: [['go ape', 'get really angry and explode']],
  },
  {
    file: 'garden-985-be-on-cloud-nine',
    alt: 'như trên chín tầng mây',
    senses: [['be on cloud nine', 'be really happy']],
  },
  {
    file: 'garden-986-cool-cat',
    alt: 'tay chịu chơi',
    senses: [['cool cat', 'a very cool person']],
  },
  {
    file: 'garden-987-flick',
    alt: 'phim',
    senses: [['flick', 'movie, film']],
  },
  {
    file: 'garden-988-party-pooper',
    alt: 'kẻ làm mất vui',
    senses: [['party pooper', 'a person who is not fun']],
  },
  {
    file: 'garden-989-no-sweat',
    alt: 'dễ mà',
    senses: [['no sweat', "it's no problem"]],
  },
  {
    file: 'garden-990-encounter',
    alt: 'đối đầu',
    senses: [['encounter', 'meet for a game or battle']],
  },
  {
    file: 'garden-991-ahead-of-someone',
    alt: 'đang chờ phía trước',
    senses: [['ahead of (someone)', 'in the future']],
  },
  {
    file: 'garden-992-powerhouse',
    alt: 'đội mạnh',
    senses: [['powerhouse', 'a highly energetic, strong team']],
  },
  {
    file: 'garden-993-qualify',
    alt: 'giành suất vào vòng sau',
    senses: [
      [
        'qualify',
        'to reach the later stages of a selection process or contest by competing successfully in earlier rounds',
      ],
    ],
  },
  {
    file: 'garden-994-in-top-shape',
    alt: 'sung sức nhất',
    senses: [['in top shape', 'in their best condition']],
  },
  {
    file: 'garden-995-serve',
    alt: 'phát bóng',
    senses: [['serve', 'hits the ball to start a set of the game']],
  },
  {
    file: 'garden-996-bump',
    alt: 'đỡ bóng bằng tay',
    senses: [['bump', 'to pass (a volleyball) by redirecting it with the forearms']],
  },
  {
    file: 'garden-997-set',
    alt: 'nâng bóng',
    senses: [
      ['set', "the action of putting ball in the air so as to be driven to opponents' court"],
    ],
  },
  {
    file: 'garden-998-spike',
    alt: 'đập bóng',
    senses: [['spike', "strongly hit the ball to opponents' court using the palm of the hand"]],
  },
  {
    file: 'garden-999-anticipate',
    alt: 'đoán trước',
    senses: [['anticipate', 'to foresee and act in advance of']],
  },
  {
    file: 'garden-1000-jump-serve',
    alt: 'phát bóng bật nhảy',
    senses: [
      [
        'jump serve',
        'a serve with the ball firstly thrown overhead and then the player jumping to hit it',
      ],
    ],
  },
  {
    file: 'garden-1001-let-serve',
    alt: 'bóng phát chạm lưới vẫn qua',
    senses: [
      [
        'let serve',
        "the ball touches the net in a serve but still crosses into the opponents' court",
      ],
    ],
  },
  {
    file: 'garden-1002-time-out',
    alt: 'hội ý',
    senses: [['time out', 'a pause during a game']],
  },
  {
    file: 'garden-1003-side-out',
    alt: 'đổi quyền phát bóng',
    senses: [
      [
        'side out',
        'when the team that served the ball loses the rally, causing the other team to serve the next point.',
      ],
    ],
  },
  {
    file: 'garden-1004-whiff',
    alt: 'cú đánh trượt',
    senses: [
      [
        'whiff',
        'a mishit — when a player attempts to hit (or spike) the ball with the open hand and nearly misses the ball',
      ],
    ],
  },
  {
    file: 'garden-1005-dig',
    alt: 'cứu bóng sát sàn',
    senses: [
      [
        'dig',
        "the ability to prevent the ball from touching one's court after a spike or attack, particularly a ball that is nearly touching the ground",
      ],
    ],
  },
  {
    file: 'garden-1006-coin-toss',
    alt: 'tung đồng xu',
    senses: [
      [
        'coin toss',
        'is the practice of throwing a coin in the air to resolve a dispute between two parties',
      ],
    ],
  },
  {
    file: 'garden-1007-draw',
    alt: 'trận hòa',
    senses: [['draw', 'a contest or game ending in a tie']],
  },
  {
    file: 'garden-1008-what-s-up',
    alt: 'gì đó',
    senses: [["what's up", 'what is happening']],
  },
  {
    file: 'garden-1009-killer',
    alt: 'khó nhằn kinh khủng',
    senses: [['killer', 'Something that is extremely difficult to deal with or withstand']],
  },
  {
    file: 'garden-1010-theory',
    alt: 'lý thuyết',
    senses: [
      [
        'theory',
        'a set of statements or principles devised to explain a group of facts or phenomena',
      ],
    ],
  },
  {
    file: 'garden-1011-big-bang',
    alt: 'thuyết Big Bang',
    senses: [['Big Bang', 'the theory that a cosmic explosion caused the origin of the universe']],
  },
  {
    file: 'garden-1012-matter',
    alt: 'vật chất',
    senses: [['matter', 'the substance of which something, is made; material']],
  },
  {
    file: 'garden-4277-need',
    alt: 'cần',
    senses: [['need', 'must have or must do']],
  },
  {
    file: 'garden-4278-first',
    alt: 'đầu tiên, trước tiên',
    senses: [['first', 'before anything or anyone else']],
  },
  {
    file: 'garden-4279-use',
    alt: 'dùng, sử dụng',
    senses: [['use', 'do something with a tool or thing']],
  },
  {
    file: 'garden-4280-thing',
    alt: 'thứ, đồ, điều, chuyện',
    senses: [['thing', 'an object, idea or event']],
  },
  {
    file: 'garden-4281-people',
    alt: 'người, mọi người',
    senses: [['people', 'men, women and children']],
  },
  {
    file: 'garden-4282-way',
    alt: 'đường, hướng, lối',
    senses: [['way', 'a direction or route']],
  },
  {
    file: 'garden-4283-back',
    alt: 'trở lại, quay lại',
    senses: [['back', 'to where someone was before']],
  },
  {
    file: 'garden-4284-only',
    alt: 'chỉ, mới',
    senses: [['only', 'no more than; just']],
  },
  {
    file: 'garden-4285-great',
    alt: 'tuyệt, tuyệt vời',
    senses: [['great', 'very good; excellent']],
  },
  {
    file: 'garden-4286-mean',
    alt: 'có ý nói, nghĩa là',
    senses: [['mean', 'intend to say']],
  },
  {
    file: 'garden-4287-too',
    alt: 'cũng',
    senses: [['too', 'also; as well']],
  },
  {
    file: 'garden-4288-find',
    alt: 'tìm thấy',
    senses: [['find', 'discover something by looking']],
  },
  {
    file: 'garden-4289-tell',
    alt: 'nói, kể, bảo',
    senses: [['tell', 'say something to someone']],
  },
  {
    file: 'garden-4290-last',
    alt: 'trước, vừa qua',
    senses: [['last', 'the one just before now']],
  },
  {
    file: 'garden-4291-even',
    alt: 'thậm chí, ngay cả',
    senses: [['even', 'used to stress something surprising']],
  },
  {
    file: 'garden-4292-try',
    alt: 'cố gắng, thử',
    senses: [['try', 'make an effort to do']],
  },
  {
    file: 'garden-2193-network',
    alt: 'mạng viễn thông',
    senses: [['network', 'a tele-communication system']],
  },
  {
    file: 'garden-2194-hotspot',
    alt: 'điểm phát wifi',
    senses: [['hotspot', 'place with internet connectivity']],
  },
  {
    file: 'garden-2195-smart-phone',
    alt: 'điện thoại thông minh',
    senses: [['smart phone', 'a phone with wireless internet capacity']],
  },
  {
    file: 'garden-2196-android-os',
    alt: 'hệ điều hành Android',
    senses: [['Android OS', 'management system']],
  },
  {
    file: 'garden-2197-device',
    alt: 'thiết bị',
    senses: [['device', 'instrument']],
  },
  {
    file: 'garden-2198-nokia',
    alt: 'Nokia',
    senses: [['Nokia', 'popular cell phone brand']],
  },
  {
    file: 'garden-2199-sim-card',
    alt: 'thẻ SIM',
    senses: [
      [
        'SIM card',
        '"Subscriber Identity Module;" card used in cell phones to place and receive calls, messages',
      ],
    ],
  },
  {
    file: 'garden-2200-itunes-app-store',
    alt: 'cửa hàng ứng dụng iTunes',
    senses: [
      [
        'iTunes app store',
        'an online store created by Apple to sell applications for smart phones',
      ],
    ],
  },
  {
    file: 'garden-2201-to-surf-the-web',
    alt: 'lướt web',
    senses: [['to surf the web', 'to use the internet']],
  },
  {
    file: 'garden-2202-barbecue',
    alt: 'tiệc nướng ngoài trời',
    senses: [['barbecue', 'a meal cooked out of doors over an open fire']],
  },
  {
    file: 'garden-2203-marinate',
    alt: 'ướp',
    senses: [['marinate', 'be soaked in marinade']],
  },
  {
    file: 'garden-2204-dozen',
    alt: 'một tá',
    senses: [['dozen', 'a group of twelve']],
  },
  {
    file: 'garden-2205-kebab',
    alt: 'thịt xiên nướng',
    senses: [['kebab', 'pieces of roasted meat, fish, and vegetables on a skewer']],
  },
  {
    file: 'garden-2206-grill',
    alt: 'vỉ nướng',
    senses: [
      ['grill', 'utensil with a metal grate (parallel metal bars) for cooking food over a fire'],
    ],
  },
  {
    file: 'garden-2207-tent',
    alt: 'lều',
    senses: [['tent', 'portable shelter of canvas held up by poles, rope, and pegs']],
  },
  {
    file: 'garden-2208-serviette',
    alt: 'khăn giấy ăn',
    senses: [['serviette', 'a small square of cloth or paper']],
  },
  {
    file: 'garden-2209-cooler',
    alt: 'thùng giữ lạnh',
    senses: [['cooler', 'a container, vessel, or apparatus for cooling']],
  },
  {
    file: 'garden-2210-lawn-furniture',
    alt: 'bàn ghế ngoài sân',
    senses: [['lawn furniture', 'furniture intended for use outside in the yard']],
  },
  {
    file: 'garden-2211-hamburger-bun',
    alt: 'bánh mì kẹp tròn',
    senses: [['hamburger bun', 'a round bun shaped to hold a hamburger patty']],
  },
  {
    file: 'garden-2212-tongs',
    alt: 'cái kẹp gắp',
    senses: [
      [
        'tongs',
        'device with two arms that are joined as a hinge at one end, used for grasping, holding, or lifting something',
      ],
    ],
  },
  {
    file: 'garden-2213-charcoal-grill',
    alt: 'lò nướng than',
    senses: [
      [
        'charcoal grill',
        'grill used for barbecuing using charcoal as a fuel, which gives the food a smokey taste',
      ],
    ],
  },
  {
    file: 'garden-2214-gas-grill',
    alt: 'lò nướng gas',
    senses: [
      [
        'gas grill',
        'grill used for barbecuing using gas as a fuel, as from a propane tank or from a natural gas pipeline',
      ],
    ],
  },
  {
    file: 'garden-2215-skewer',
    alt: 'xiên nướng',
    senses: [
      [
        'skewer',
        'long pin of wood or metal for inserting through meat or other food to hold or bind it while cooking',
      ],
    ],
  },
  {
    file: 'garden-2216-basting-brush',
    alt: 'cọ phết sốt',
    senses: [
      [
        'basting brush',
        'brush used to moisten food periodically with a liquid or sauce, especially while cooking',
      ],
    ],
  },
  {
    file: 'garden-2217-rotation',
    alt: 'sự quay',
    senses: [['rotation', 'turning']],
  },
  {
    file: 'garden-2218-daylight-savings-time',
    alt: 'giờ tiết kiệm ánh sáng',
    senses: [['daylight savings time', 'one hour earlier than standard time']],
  },
  {
    file: 'garden-2219-compensate',
    alt: 'bù lại',
    senses: [['compensate', 'make amends to']],
  },
  {
    file: 'garden-2220-time-zone',
    alt: 'múi giờ',
    senses: [['time zone', 'a region where the same standard time is used']],
  },
  {
    file: 'garden-2221-go-back-in-time',
    alt: 'lùi giờ lại',
    senses: [['go back in time', 'be punctual to go back']],
  },
  {
    file: 'garden-2222-bizzard',
    alt: 'bão tuyết',
    senses: [['bizzard', 'great snow']],
  },
  {
    file: 'garden-2223-drought',
    alt: 'đợt hạn hán',
    senses: [['drought', 'a prolonged period of scanty rainfall']],
  },
  {
    file: 'garden-2224-hurricane',
    alt: 'bão lớn',
    senses: [['hurricane', 'very big rain and wind storm']],
  },
  {
    file: 'garden-2225-tsunami',
    alt: 'sóng thần',
    senses: [['tsunami', 'a large sea wave produced by an earthquake']],
  },
  {
    file: 'garden-2226-seismic-activity',
    alt: 'hoạt động địa chấn',
    senses: [['seismic activity', 'something that tech relating to or caused by an ea']],
  },
  {
    file: 'garden-2227-hail',
    alt: 'mưa đá',
    senses: [['Hail', 'small pieces of ice that fall from the sky instead of rain']],
  },
  {
    file: 'garden-2228-tornado',
    alt: 'lốc xoáy',
    senses: [['Tornado', 'A strong whirl of air that moves quickly']],
  },
  {
    file: 'garden-2229-typhoon',
    alt: 'bão nhiệt đới ở Thái Bình Dương',
    senses: [['Typhoon', 'A tropical cyclone occurring in the western Pacific or Indian oceans.']],
  },
  {
    file: 'garden-2230-hurricane',
    alt: 'bão nhiệt đới mạnh',
    senses: [
      [
        'Hurricane',
        'A severe tropical cyclone having winds greater than one hundren kilometers per hour',
      ],
    ],
  },
  {
    file: 'garden-2231-heat-wave',
    alt: 'đợt nắng nóng',
    senses: [['Heat Wave', 'A period of unusually hot weather.']],
  },
  {
    file: 'garden-2232-dream',
    alt: 'giấc mơ, điều mơ ước',
    senses: [['dream', 'something you really want to do']],
  },
  {
    file: 'garden-2233-home',
    alt: 'nhà',
    senses: [['home', 'place where a person lives']],
  },
  {
    file: 'garden-2234-suburban',
    alt: 'ở ngoại ô',
    senses: [['suburban', 'located or residing in a suburb']],
  },
  {
    file: 'garden-2235-bungalow',
    alt: 'nhà một tầng',
    senses: [['bungalow', 'a house which is built on one level']],
  },
  {
    file: 'garden-2236-the-sixties',
    alt: 'thập niên 60',
    senses: [['the sixties', 'the years from 1960 to1969']],
  },
  {
    file: 'garden-2237-minimal',
    alt: 'tối giản',
    senses: [['minimal', 'the smallest possible amount or size']],
  },
  {
    file: 'garden-2238-landscping',
    alt: 'cảnh quan',
    senses: [['landscping', 'a view across an area of land']],
  },
  {
    file: 'garden-2239-patio',
    alt: 'sân hiên',
    senses: [['patio', 'an area of the garden with a hard surface']],
  },
  {
    file: 'garden-2240-quaint',
    alt: 'xinh xinh kiểu cổ',
    senses: [['quaint', 'unusual or old-fashioned in an attractive']],
  },
  {
    file: 'garden-2241-carport',
    alt: 'mái che đậu xe',
    senses: [['carport', 'a place where you park your car']],
  },
  {
    file: 'garden-2242-pastel',
    alt: 'màu phấn',
    senses: [['pastel', 'a kind of dry colour in sticks']],
  },
  {
    file: 'garden-2243-siding',
    alt: 'vật liệu ốp ngoài',
    senses: [['siding', 'material attached to the outside of a building']],
  },
  {
    file: 'garden-2244-gable',
    alt: 'đầu hồi',
    senses: [['gable', 'the triangular upper part of a wall']],
  },
  {
    file: 'garden-2245-roof',
    alt: 'mái nhà',
    senses: [['roof', 'the top of a building']],
  },
  {
    file: 'garden-2246-shutter',
    alt: 'cửa chớp',
    senses: [['shutter', 'covers unfold in front of a window']],
  },
  {
    file: 'garden-2247-mantle',
    alt: 'bệ lò sưởi',
    senses: [['mantle', 'the shelf above a fireplace']],
  },
  {
    file: 'garden-2248-paneling',
    alt: 'ốp gỗ tường',
    senses: [['paneling', 'sheets of wood fit into a frame to form a wall']],
  },
  {
    file: 'garden-2249-turquoise',
    alt: 'ngọc lam',
    senses: [['turquoise', 'a bluish-green, precious stone']],
  },
  {
    file: 'garden-2250-vinyl',
    alt: 'nhựa vinyl',
    senses: [['vinyl', 'firm plastic which can be bend']],
  },
  {
    file: 'garden-2251-sweetums',
    alt: 'cục vàng của em',
    senses: [['sweetums', 'used as a term of endearment']],
  },
  {
    file: 'garden-2252-fad',
    alt: 'mốt thời thượng',
    senses: [['fad', 'fashion']],
  },
  {
    file: 'garden-2253-homey',
    alt: 'ấm cúng như nhà',
    senses: [['homey', 'having a feeling of home;comfortable']],
  },
  {
    file: 'garden-2254-sweentie-pie',
    alt: 'bánh ngọt của em',
    senses: [['sweentie-pie', 'used as a term of endearment']],
  },
  {
    file: 'garden-2255-eco-friendly',
    alt: 'thân thiện môi trường',
    senses: [['eco-friendly', 'not harmful to the environment']],
  },
  {
    file: 'garden-2256-in-floor',
    alt: 'lắp dưới sàn',
    senses: [['in-floor', 'installed in the floor']],
  },
  {
    file: 'garden-2065-thermos',
    alt: 'bình giữ nhiệt',
    senses: [
      ['thermos', 'container lined with insulating material that keeps liquids hot or cold'],
    ],
  },
  {
    file: 'garden-2066-fireplace',
    alt: 'lò sưởi',
    senses: [
      [
        'fireplace',
        'a structure, made of stone or brick, for holding a fire at the base of a chimney',
      ],
    ],
  },
  {
    file: 'garden-2067-frost',
    alt: 'sương giá',
    senses: [
      [
        'frost',
        'a deposit of tiny ice crystals formed when water vapor condenses at a temperature below freezing',
      ],
    ],
  },
  {
    file: 'garden-2068-sub-zero-temperatures',
    alt: 'nhiệt độ dưới không',
    senses: [['sub-zero temperatures', 'cold temperatures, below 0°C (zero degrees celsius)']],
  },
  {
    file: 'garden-2069-ornament',
    alt: 'đồ trang trí',
    senses: [['ornament', 'decoration, something used to beautify']],
  },
  {
    file: 'garden-2070-decorate',
    alt: 'trang trí',
    senses: [['decorate', 'beautify']],
  },
  {
    file: 'garden-2071-of-course',
    alt: 'tất nhiên',
    senses: [['of course', 'certainly true']],
  },
  {
    file: 'garden-2072-stocking',
    alt: 'chiếc bít tất lớn',
    senses: [['stocking', 'large sock; traditionally Christmas gifts are put inside']],
  },
  {
    file: 'garden-2073-tinsel',
    alt: 'dây kim tuyến',
    senses: [['tinsel', 'very thin strips of shiny metallic material']],
  },
  {
    file: 'garden-2074-garland',
    alt: 'dây kết hoa lá',
    senses: [['garland', 'a chain of flowers, leaves, or tinsel']],
  },
  {
    file: 'garden-2075-wreath',
    alt: 'vòng hoa treo',
    senses: [['wreath', 'a closed circle of garland']],
  },
  {
    file: 'garden-2076-light-up-the-christmas-tree',
    alt: 'bật đèn cây Noel',
    senses: [['light up the Christmas tree', 'turn on the Christmas tree lights']],
  },
  {
    file: 'garden-2077-christmas-star-angel',
    alt: 'ngôi sao hoặc thiên thần trên ngọn cây',
    senses: [
      [
        'Christmas star/angel',
        'a large ornament in the shape of a star or an angel, usually with lights, placed on the very top of the Christmas tree',
      ],
    ],
  },
  {
    file: 'garden-2078-window-shop',
    alt: 'ngắm cửa kính',
    senses: [['window shop', 'examine the shop windows']],
  },
  {
    file: 'garden-2079-on-top-of',
    alt: 'bên cạnh đó',
    senses: [['on top of', 'in addition to something else']],
  },
  {
    file: 'garden-2080-when-it-comes-down-to-it',
    alt: 'xét cho cùng',
    senses: [['When it comes down to it', 'when I look at what the whole situation amounts to']],
  },
  {
    file: 'garden-2081-tacky',
    alt: 'rẻ tiền, kém gu',
    senses: [['tacky', 'looking cheap, having bad taste']],
  },
  {
    file: 'garden-2082-voucher',
    alt: 'phiếu mua hàng',
    senses: [
      ['voucher', 'a form or check indicating a credit against future purchases or expenditures'],
    ],
  },
  {
    file: 'garden-2083-shop-till-you-drop',
    alt: 'mua sắm tới rã người',
    senses: [['shop till you drop', 'to shop until one is exhausted']],
  },
  {
    file: 'garden-2084-gift-card',
    alt: 'thẻ quà tặng',
    senses: [
      [
        'gift card',
        'a plastic card with a certain amount of money on it used to make purchases at select stores or restaurants',
      ],
    ],
  },
  {
    file: 'garden-2085-last-minute-shopping',
    alt: 'mua sắm phút chót',
    senses: [['last-minute shopping', 'shopping done just before the deadline']],
  },
  {
    file: 'garden-2086-wrack-your-brain',
    alt: 'vắt óc suy nghĩ',
    senses: [
      [
        'wrack your brain',
        'to think really hard for ideas until it feels like you have put your brain through the torture of "the rack"',
      ],
    ],
  },
  {
    file: 'garden-2087-infant',
    alt: 'hài nhi',
    senses: [['infant', 'baby']],
  },
  {
    file: 'garden-2088-quake-at-the-sight',
    alt: 'rúng động khi thấy',
    senses: [['quake at the sight', 'shake or tremble when see something']],
  },
  {
    file: 'garden-2089-afar',
    alt: 'nơi xa',
    senses: [['afar', 'from or to a great distance']],
  },
  {
    file: 'garden-2090-saviour',
    alt: 'đấng cứu độ',
    senses: [['saviour', 'a person who rescues people from harm or danger']],
  },
  {
    file: 'garden-2091-thy',
    alt: 'của ngươi',
    senses: [['thy', "an old-fashioned, poetic, or religious word for 'your'"]],
  },
  {
    file: 'garden-2092-magi',
    alt: 'ba nhà đạo sĩ',
    senses: [
      [
        'Magi',
        'the wise men, generally assumed to be three in number, who travelled to the infant Jesus to worship him',
      ],
    ],
  },
  {
    file: 'garden-2093-proclamation',
    alt: 'lời tuyên xưng',
    senses: [['proclamation', 'a public and official announcement']],
  },
  {
    file: 'garden-2094-stable',
    alt: 'chuồng gia súc',
    senses: [
      [
        'stable',
        'a building for the shelter and feeding of domestic animals, especially horses and cattle',
      ],
    ],
  },
  {
    file: 'garden-2095-manger',
    alt: 'máng cỏ',
    senses: [['manger', 'a box or trough in a stable or barn from which horses or cattle eat']],
  },
  {
    file: 'garden-2096-nativity-scene',
    alt: 'hang đá Giáng sinh',
    senses: [
      [
        'nativity scene',
        "a depiction of Jesus's birth in a manger, including the parents, Mary and Joseph",
      ],
    ],
  },
  {
    file: 'garden-2097-to-dash',
    alt: 'băng đi',
    senses: [['to dash', 'go or run somewhere very quickly']],
  },
  {
    file: 'garden-2098-o-er',
    alt: 'qua, trên',
    senses: [["o'er", 'over']],
  },
  {
    file: 'garden-2099-bell',
    alt: 'cái chuông',
    senses: [['bell', 'a hollow device that can ring when struck']],
  },
  {
    file: 'garden-2100-make-one-s-spirit-bright',
    alt: 'làm lòng phơi phới',
    senses: [["make one's spirit bright", 'cheer someone up']],
  },
  {
    file: 'garden-2101-jingle',
    alt: 'leng keng',
    senses: [['jingle', 'make a gentle ringing noise']],
  },
  {
    file: 'garden-2102-christmas-carol',
    alt: 'thánh ca Giáng sinh',
    senses: [['Christmas carol', 'Christmas song or hymn']],
  },
  {
    file: 'garden-2103-catchy',
    alt: 'dễ vào tai',
    senses: [['catchy', 'pleasing and easily remembered']],
  },
  {
    file: 'garden-2104-all-time-favorite',
    alt: 'bài được yêu nhất từ trước tới nay',
    senses: [['all-time favorite', 'thought of as a favorite in its entire history']],
  },
  {
    file: 'garden-2105-sleigh-ride',
    alt: 'chuyến xe trượt tuyết',
    senses: [['sleigh ride', 'a journey in a sleigh pulled by one or more horses']],
  },
  {
    file: 'garden-2106-merry',
    alt: 'rộn rã',
    senses: [['merry', 'full of cheerfulness, festive']],
  },
  {
    file: 'garden-2107-grouch',
    alt: 'người hay càm ràm',
    senses: [['grouch', 'a bad-tempered person']],
  },
  {
    file: 'garden-2108-knock-oneself-out',
    alt: 'cứ thoải mái',
    senses: [['knock oneself out', 'go ahead; do as you please']],
  },
  {
    file: 'garden-2109-head-to',
    alt: 'đi thẳng tới',
    senses: [['head to', 'go directly to']],
  },
  {
    file: 'garden-2110-host',
    alt: 'đứng ra tổ chức',
    senses: [['host', 'hold an activity']],
  },
  {
    file: 'garden-2111-set',
    alt: 'xong xuôi',
    senses: [['set', 'ready for something (informal)']],
  },
  {
    file: 'garden-2112-cannot-sit-still',
    alt: 'ngồi không yên',
    senses: [
      ['cannot sit still', 'cannot sit patiently while waiting due to excitement, anxiety, etc'],
    ],
  },
  {
    file: 'garden-2113-bursting-with-excitement',
    alt: 'vui như muốn nổ',
    senses: [
      [
        'bursting with excitement',
        'being so excited that one feels as though it is bursting out from within themself',
      ],
    ],
  },
  {
    file: 'garden-2114-wrapping-paper',
    alt: 'giấy gói quà',
    senses: [['wrapping paper', 'heavy decorated paper used to wrap gifts']],
  },
  {
    file: 'garden-2115-candy-cane',
    alt: 'kẹo gậy',
    senses: [
      [
        'candy cane',
        'a striped stick of peppermint candy with the top curved to resemble a walking cane',
      ],
    ],
  },
  {
    file: 'garden-2116-hot-cocoa-chocolate',
    alt: 'ca cao nóng',
    senses: [
      [
        'hot cocoa/chocolate',
        'a beverage made from cocoa powder and milk and sugar; usually drunk hot',
      ],
    ],
  },
  {
    file: 'garden-2117-flashy',
    alt: 'lòe loẹt',
    senses: [['flashy', 'smart and noticeable, but in a rather vulgar way']],
  },
  {
    file: 'garden-2118-yap',
    alt: 'ăng ẳng, càm ràm',
    senses: [['yap', 'bark in a high-pitched tone, nag']],
  },
  {
    file: 'garden-2119-exchange',
    alt: 'đổi',
    senses: [['exchange', 'give something and receive something in return']],
  },
  {
    file: 'garden-2120-sale',
    alt: 'đợt hạ giá',
    senses: [['sale', 'an occasion for buying at special price']],
  },
  {
    file: 'garden-2121-do-someone-the-favor',
    alt: 'giúp ai một việc',
    senses: [['do someone the favor', 'help someone']],
  },
  {
    file: 'garden-2122-craziness',
    alt: 'sự náo loạn',
    senses: [['craziness', 'wild excitement, the act of being crazy']],
  },
  {
    file: 'garden-2123-discount',
    alt: 'mức trừ giá',
    senses: [['discount', 'an amount deducted from the usual list price']],
  },
  {
    file: 'garden-2124-flier',
    alt: 'tờ rơi',
    senses: [['flier', 'a pamphlet for mass distribution']],
  },
  {
    file: 'garden-2125-merchandise',
    alt: 'hàng hóa',
    senses: [['merchandise', 'the manufactured goods bought and sold in any business']],
  },
  {
    file: 'garden-2126-jam-packed-with-people',
    alt: 'chật cứng người',
    senses: [['jam-packed with people', 'crowded']],
  },
  {
    file: 'garden-2127-mitten',
    alt: 'bao tay bít ngón',
    senses: [['mitten', 'hand covering separating thumb from fingers']],
  },
  {
    file: 'garden-2128-hold-on',
    alt: 'chờ đã',
    senses: [['hold on', 'stop, wait']],
  },
  {
    file: 'garden-2293-die-for',
    alt: 'ngon chết đi được',
    senses: [['die for', 'extremely desirable']],
  },
  {
    file: 'garden-2294-disgrace',
    alt: 'sự nhục nhã',
    senses: [['disgrace', 'shame, loss of reputation or dishonour']],
  },
  {
    file: 'garden-2295-chop-suey',
    alt: 'món chop suey',
    senses: [
      [
        'Chop suey',
        'American-Chinese dish consisting of meats cooked quickly with vegetables and bound in a starch-thickened sauce',
      ],
    ],
  },
  {
    file: 'garden-2296-kung-pow-chicken',
    alt: 'gà Kung Pao',
    senses: [
      ['Kung Pow Chicken', 'Chinese dish made with peanuts and marinated with chilli peppers'],
    ],
  },
  {
    file: 'garden-2297-fortune-cookie',
    alt: 'bánh quy may mắn',
    senses: [['Fortune Cookie', '']],
  },
  {
    file: 'garden-2298-chow-mein',
    alt: 'mì xào chow mein',
    senses: [['Chow Mein', '']],
  },
  {
    file: 'garden-2299-woo',
    alt: 'tán tỉnh',
    senses: [['woo', 'woo']],
  },
  {
    file: 'garden-2300-manager',
    alt: 'người quản lý',
    senses: [['manager', 'a person who manages an organization, company']],
  },
  {
    file: 'garden-2301-charming',
    alt: 'dễ mến',
    senses: [['charming', 'delightful; pleasant; attractive']],
  },
  {
    file: 'garden-2302-interview',
    alt: 'cuộc phỏng vấn',
    senses: [['interview', 'a conversation with or questioning of a person']],
  },
  {
    file: 'garden-2303-penniless',
    alt: 'không một xu',
    senses: [['penniless', 'very poor; almost totally without money']],
  },
  {
    file: 'garden-2304-salary',
    alt: 'tiền lương',
    senses: [['salary', 'money paid by the employer each month']],
  },
  {
    file: 'garden-2305-career',
    alt: 'nghề nghiệp',
    senses: [['career', 'profession that someone does for a long time']],
  },
  {
    file: 'garden-2306-position',
    alt: 'vị trí công việc',
    senses: [['position', 'job, occupation']],
  },
  {
    file: 'garden-2307-gas-station',
    alt: 'trạm xăng',
    senses: [['gas station', 'place where gasoline is sold']],
  },
  {
    file: 'garden-2308-attendant',
    alt: 'nhân viên phục vụ',
    senses: [['attendant', 'a person employed to provide a service']],
  },
  {
    file: 'garden-2309-lowly',
    alt: 'thấp kém',
    senses: [['lowly', 'humble or low in position']],
  },
  {
    file: 'garden-2310-great',
    alt: 'bậc lớn',
    senses: [['great', 'great, or big people']],
  },
  {
    file: 'garden-2311-the',
    alt: 'cái, con, người',
    senses: [['the', 'the']],
  },
  {
    file: 'garden-2312-uh-huh',
    alt: 'ừ hử',
    senses: [['uh-huh', 'a less emphatic variant of yes']],
  },
  {
    file: 'garden-2313-gasoline',
    alt: 'xăng',
    senses: [['gasoline', 'petroleum fuel']],
  },
  {
    file: 'garden-2314-job',
    alt: 'công việc',
    senses: [['job', 'regular work you do to earn money']],
  },
  {
    file: 'garden-2315-listing',
    alt: 'bản danh sách',
    senses: [['listing', 'a database containing an ordered array of items']],
  },
  {
    file: 'garden-2316-browse',
    alt: 'xem dạo',
    senses: [['browse', 'to search for and read hypertext']],
  },
  {
    file: 'garden-2317-employer',
    alt: 'nhà tuyển dụng',
    senses: [['employer', 'a person or firm who employs']],
  },
  {
    file: 'garden-2318-resume',
    alt: 'bản lý lịch',
    senses: [['resume', 'a summary of your academic and work history']],
  },
  {
    file: 'garden-2319-cover',
    alt: 'che, kèm ngoài',
    senses: [['cover', 'put something on top of']],
  },
  {
    file: 'garden-2320-letter',
    alt: 'thư',
    senses: [['letter', 'a written communication addressed to a person, com']],
  },
  {
    file: 'garden-3457-co-jack',
    alt: 'phô mai co-jack',
    senses: [['co-jack', 'a type of cheese']],
  },
  {
    file: 'garden-3458-quesco',
    alt: 'phô mai queso',
    senses: [['quesco', 'a type of cheese']],
  },
  {
    file: 'garden-3459-parmesan',
    alt: 'phô mai Parmesan',
    senses: [['Parmesan', 'a type of cheese']],
  },
  {
    file: 'garden-3460-romano',
    alt: 'phô mai Romano',
    senses: [['Romano', 'a type of cheese']],
  },
  {
    file: 'garden-3461-asiago',
    alt: 'phô mai Asiago',
    senses: [['Asiago', 'a type of cheese']],
  },
  {
    file: 'garden-3462-swiss',
    alt: 'phô mai Thụy Sĩ',
    senses: [['Swiss', 'a type of cheese']],
  },
  {
    file: 'garden-3463-gruyere',
    alt: 'phô mai Gruyère',
    senses: [['Gruyere', 'a type of cheese']],
  },
  {
    file: 'garden-3464-blue',
    alt: 'phô mai xanh',
    senses: [['blue', 'a type of cheese']],
  },
  {
    file: 'garden-3465-mature',
    alt: 'đã ủ chín',
    senses: [['mature', 'fully aged']],
  },
  {
    file: 'garden-3466-organism',
    alt: 'sinh vật',
    senses: [['organism', 'a form of life']],
  },
  {
    file: 'garden-3467-overview',
    alt: 'nhìn tổng quan',
    senses: [['overview', 'a general review']],
  },
  {
    file: 'garden-3468-wide-range',
    alt: 'nhiều lựa chọn',
    senses: [['wide range', 'a variety']],
  },
  {
    file: 'garden-3469-rank',
    alt: 'xếp hạng',
    senses: [['rank', 'place something in a particular position']],
  },
  {
    file: 'garden-3470-tuition',
    alt: 'học phí',
    senses: [['tuition', 'school fee']],
  },
  {
    file: 'garden-3471-semester',
    alt: 'học kỳ',
    senses: [['semester', 'one of two divisions of an academic year']],
  },
  {
    file: 'garden-3472-dorm',
    alt: 'ký túc xá',
    senses: [['dorm', 'a room for student to sleep in']],
  },
  {
    file: 'garden-3473-on-campus-housing',
    alt: 'nhà ở trong trường',
    senses: [['on-campus housing', 'flats or apartments in school']],
  },
  {
    file: 'garden-3474-flyer',
    alt: 'tờ rơi',
    senses: [['flyer', 'a small sheet that advertises a product']],
  },
  {
    file: 'garden-3475-admission',
    alt: 'việc được nhận vào',
    senses: [['admission', 'the right of entrance']],
  },
  {
    file: 'garden-3476-fraternity',
    alt: 'hội nam sinh',
    senses: [['fraternity', 'a group of persons associated by or as if by ties of brotherhood.']],
  },
  {
    file: 'garden-3477-spring-break',
    alt: 'kỳ nghỉ xuân',
    senses: [['spring break', 'a school holiday, usually for a week, during March']],
  },
  {
    file: 'garden-3478-wrap-up',
    alt: 'gói lại phần cuối',
    senses: [['wrap up', 'to finish or end (something)']],
  },
  {
    file: 'garden-3479-boom',
    alt: 'bùng nổ',
    senses: [['boom', 'to grow or expand suddenly']],
  },
  {
    file: 'garden-3480-sum-up',
    alt: 'tóm lại',
    senses: [['sum up', 'to tell information again using fewer words']],
  },
  {
    file: 'garden-3481-at-the-outset',
    alt: 'ngay từ đầu',
    senses: [['at the outset', 'at the beginning of something']],
  },
  {
    file: 'garden-3482-trend',
    alt: 'xu thế',
    senses: [['trend', 'the general course or prevailing tendency']],
  },
  {
    file: 'garden-3483-emphasis',
    alt: 'sự nhấn mạnh',
    senses: [['Emphasis', 'special stress laid upon, or importance attached to']],
  },
  {
    file: 'garden-3484-illustration',
    alt: 'việc minh họa',
    senses: [['illustration', 'the act of clarifying or explaining']],
  },
  {
    file: 'garden-3485-feel-like',
    alt: 'thấy thèm',
    senses: [['feel like', 'have an inclination or desire for']],
  },
  {
    file: 'garden-3486-steak',
    alt: 'bít tết',
    senses: [['steak', 'piece of cow meat']],
  },
  {
    file: 'garden-3487-vegetarian',
    alt: 'người ăn chay',
    senses: [['vegetarian', 'a person who does not eat meat or fish']],
  },
  {
    file: 'garden-3488-vegan',
    alt: 'người ăn thuần chay',
    senses: [['vegan', 'a person who does not eat or use animal products']],
  },
  {
    file: 'garden-3489-leather',
    alt: 'da thuộc',
    senses: [['leather', 'made with animal skin that is chemically treated']],
  },
  {
    file: 'garden-3490-come-from',
    alt: 'đến từ',
    senses: [['come from', 'originates from']],
  },
  {
    file: 'garden-3491-more-and-more',
    alt: 'càng lúc càng nhiều',
    senses: [['more and more', 'continuing to become larger in number']],
  },
  {
    file: 'garden-3492-vegetable',
    alt: 'rau củ',
    senses: [['vegetable', 'kind of food that is not meat']],
  },
  {
    file: 'garden-3493-meat',
    alt: 'thịt',
    senses: [['meat', 'kind of food that is not a vegetable']],
  },
  {
    file: 'garden-3494-milk',
    alt: 'sữa',
    senses: [['milk', 'substance coming from a cow']],
  },
  {
    file: 'garden-3495-hippie',
    alt: 'dân hippie',
    senses: [
      ['hippie', 'a person whose behavior, dress, etc, implied a rejection of conventional values'],
    ],
  },
  {
    file: 'garden-3496-server',
    alt: 'người phục vụ',
    senses: [['server', 'a waiter or waitress']],
  },
  {
    file: 'garden-3497-recommendation',
    alt: 'lời gợi ý',
    senses: [['recommendation', 'a suggestion or proposal']],
  },
  {
    file: 'garden-3498-prawn',
    alt: 'con tôm lớn',
    senses: [['prawn', 'a large shrimp']],
  },
  {
    file: 'garden-3499-fettuccine',
    alt: 'mì fettuccine',
    senses: [['fettuccine', 'pasta in the shape of long narrow strips']],
  },
  {
    file: 'garden-3500-spaghetti',
    alt: 'mì spaghetti',
    senses: [['spaghetti', 'pasta dish originally from Italy']],
  },
  {
    file: 'garden-3501-penne',
    alt: 'mì penne',
    senses: [['penne', 'a type of Italian pasta']],
  },
  {
    file: 'garden-3502-horse-tripe',
    alt: 'dạ dày ngựa',
    senses: [['horse tripe', 'the stomach of a horse used as food']],
  },
  {
    file: 'garden-3503-parmesan',
    alt: 'phô mai parmesan',
    senses: [['parmesan', 'a type of cheese, usually goes with spaghetti']],
  },
  {
    file: 'garden-3504-pizza',
    alt: 'bánh pizza',
    senses: [['pizza', 'an Italian dish, round in shape']],
  },
  {
    file: 'garden-3505-calzone',
    alt: 'bánh calzone',
    senses: [['calzone', 'a turnover made of pizza dough, usually containing cheese']],
  },
  {
    file: 'garden-3506-ricotta',
    alt: 'phô mai ricotta',
    senses: [['ricotta', 'a soft Italian cheese that resembles cottage cheese.']],
  },
  {
    file: 'garden-3507-inspiration',
    alt: 'nguồn cảm hứng',
    senses: [['inspiration', 'stimulation or arousal of the mind, feelings']],
  },
  {
    file: 'garden-3508-open-it-up',
    alt: 'mở ra cho mọi người',
    senses: [['open it up', 'begin;start']],
  },
  {
    file: 'garden-3509-in-regards',
    alt: 'về việc',
    senses: [['in regards', 'about']],
  },
  {
    file: 'garden-3510-hit-the-nail-on-the-head',
    alt: 'nói trúng phóc',
    senses: [['hit the nail on the head', 'to say something that is exactly right']],
  },
  {
    file: 'garden-3511-elaborate',
    alt: 'nói rõ thêm',
    senses: [['elaborate', 'to explain something in a more detailed way']],
  },
  {
    file: 'garden-3512-pressed-for-time',
    alt: 'bí thời gian',
    senses: [['pressed for time', "don't have enough time"]],
  },
  {
    file: 'garden-3513-interpret',
    alt: 'hiểu theo, diễn giải',
    senses: [['interpret', 'to construe or understand in a particular way']],
  },
  {
    file: 'garden-3514-precise',
    alt: 'chính xác',
    senses: [['precise', 'definite or exact in statement']],
  },
  {
    file: 'garden-3515-jargon',
    alt: 'thuật ngữ khó hiểu',
    senses: [['jargon', 'any talk or writing that one does not understand']],
  },
  {
    file: 'garden-3516-in-a-rush',
    alt: 'đang gấp',
    senses: [['in a rush', 'requiring speed or urgency']],
  },
  {
    file: 'garden-3517-put-forth',
    alt: 'nêu ra',
    senses: [
      [
        'put forth',
        "to give an idea or question e.g I put forth this question to challenge your idea's",
      ],
    ],
  },
  {
    file: 'garden-3518-receipt',
    alt: 'hóa đơn',
    senses: [['receipt', 'a piece of paper that proves you bought something']],
  },
  {
    file: 'garden-3519-return',
    alt: 'trả lại',
    senses: [['return', 'go back to the original place']],
  },
  {
    file: 'garden-3520-keyboard',
    alt: 'bàn phím',
    senses: [['keyboard', 'controller device for computer']],
  },
  {
    file: 'garden-1013-imbalance',
    alt: 'sự mất cân bằng',
    senses: [['imbalance', 'the situation where there is an unequal amount of different things']],
  },
  {
    file: 'garden-1014-particle',
    alt: 'hạt',
    senses: [['particle', 'any one tiny part of matter']],
  },
  {
    file: 'garden-1015-anti-particle',
    alt: 'phản hạt',
    senses: [
      [
        'anti-particle',
        'a particle that has the same mass as another particle but has opposite values for its other properties',
      ],
    ],
  },
  {
    file: 'garden-1016-notion',
    alt: 'ý niệm',
    senses: [['notion', 'ideas or concepts']],
  },
  {
    file: 'garden-1017-rigor',
    alt: 'sự chặt chẽ',
    senses: [['rigor', 'the state of something being very exact']],
  },
  {
    file: 'garden-1018-equivocate',
    alt: 'nói mơ hồ lấp liếm',
    senses: [['equivocate', 'use vague language so as to deceive someone']],
  },
  {
    file: 'garden-1019-withstand',
    alt: 'chống chịu',
    senses: [['withstand', 'surviving a difficult experience or trouble']],
  },
  {
    file: 'garden-1020-astronomy',
    alt: 'thiên văn học',
    senses: [
      [
        'astronomy',
        'The scientific study of matter in outer space, especially the positions, dimensions, distribution, motion, composition, energy, and evolution of celestial bodies and phenomena',
      ],
    ],
  },
  {
    file: 'garden-1021-black-hole',
    alt: 'lỗ đen',
    senses: [
      [
        'black hole',
        'a region of space resulting from the collapse of a star with extremely high gravitational field',
      ],
    ],
  },
  {
    file: 'garden-1022-white-dwarf',
    alt: 'sao lùn trắng',
    senses: [['white dwarf', 'a small, faint, very dense star']],
  },
  {
    file: 'garden-1023-entropy',
    alt: 'entropy',
    senses: [
      [
        'entropy',
        'The tendency for all matter and energy in the universe to evolve toward a state of inert uniformity',
      ],
    ],
  },
  {
    file: 'garden-1024-singularity',
    alt: 'điểm kỳ dị',
    senses: [
      [
        'singularity',
        'A point of infinite density and infinitesimal volume, at which space and time become infinitely distorted according to the theory of General Relativity',
      ],
    ],
  },
  {
    file: 'garden-1025-paradox',
    alt: 'nghịch lý',
    senses: [['paradox', 'A seemingly contradictory statement that may nonetheless be true']],
  },
  {
    file: 'garden-1026-how-are-you',
    alt: 'bạn thế nào',
    senses: [['how are you', 'a greeting phrase']],
  },
  {
    file: 'garden-1027-man',
    alt: 'này ông bạn',
    senses: [['man', 'an informal way of calling a person']],
  },
  {
    file: 'garden-1028-long-time-no-see',
    alt: 'lâu quá không gặp',
    senses: [
      [
        'long time no see',
        'a greeting phrase used after two friends have not seen each other for a long time',
      ],
    ],
  },
  {
    file: 'garden-1029-in-ages',
    alt: 'lâu lắc',
    senses: [['in ages', 'for a long time']],
  },
  {
    file: 'garden-1030-i-am-doing-great',
    alt: 'tôi ổn lắm',
    senses: [['I am doing great', 'a phrase you use to respond to a greeting']],
  },
  {
    file: 'garden-1031-run-into',
    alt: 'tình cờ gặp',
    senses: [['run into', 'meeting someone accidentally']],
  },
  {
    file: 'garden-1032-catch-up-on',
    alt: 'cập nhật chuyện cũ',
    senses: [['catch up on', 'learn about recent past events']],
  },
  {
    file: 'garden-1033-freak-out',
    alt: 'phát hoảng',
    senses: [['freak out', 'show a lot of emotion; be not able to control emotions']],
  },
  {
    file: 'garden-1034-shriek',
    alt: 'rú lên',
    senses: [['shriek', 'screaming in a very high voice']],
  },
  {
    file: 'garden-1035-stare',
    alt: 'nhìn chằm chằm',
    senses: [['stare', 'look at something for a long time with great attention']],
  },
  {
    file: 'garden-1036-hilarious',
    alt: 'cười bò',
    senses: [['hilarious', 'very amusing']],
  },
  {
    file: 'garden-1037-lose-it',
    alt: 'mất kiểm soát',
    senses: [['lose it', 'lose control of your emotions; show strong, negative emotions']],
  },
  {
    file: 'garden-1038-go-nuts',
    alt: 'phát điên',
    senses: [['go nuts', 'go crazy; lose control of yourself']],
  },
  {
    file: 'garden-1039-a-riot',
    alt: 'vui nổ trời',
    senses: [['a riot', 'a very fun time; or a funny event']],
  },
  {
    file: 'garden-1040-ridiculous',
    alt: 'ngớ ngẩn',
    senses: [['ridiculous', 'very silly or unreasonable']],
  },
  {
    file: 'garden-1041-bizarre',
    alt: 'kỳ dị',
    senses: [['bizarre', 'very strange or unusual']],
  },
  {
    file: 'garden-1042-anecdote',
    alt: 'câu chuyện vui',
    senses: [['anecdote', 'a short, amusing story']],
  },
  {
    file: 'garden-1043-pad',
    alt: 'chỗ ở',
    senses: [['pad', 'a place where a person lives']],
  },
  {
    file: 'garden-1044-dig',
    alt: 'thích',
    senses: [['dig', 'appreciate, like']],
  },
  {
    file: 'garden-1045-far-out',
    alt: 'xịn hết cỡ',
    senses: [['far out', 'the latest, cool']],
  },
  {
    file: 'garden-1046-crash',
    alt: 'ngủ lăn ra',
    senses: [['crash', 'sleep (informal)']],
  },
  {
    file: 'garden-1047-brother',
    alt: 'anh em',
    senses: [['brother', 'buddy, informal way to call a close friend']],
  },
  {
    file: 'garden-1048-hang-loose',
    alt: 'cứ thả lỏng',
    senses: [['hang loose', 'relax']],
  },
  {
    file: 'garden-1049-bash',
    alt: 'tiệc lớn',
    senses: [['bash', 'a big party']],
  },
  {
    file: 'garden-1050-happening-scene',
    alt: 'chỗ đang xôm',
    senses: [['happening scene', 'an extremely exciting moment']],
  },
  {
    file: 'garden-1051-groovy',
    alt: 'bắt tai, hết sảy',
    senses: [['groovy', 'really cool']],
  },
  {
    file: 'garden-1052-split',
    alt: 'dông',
    senses: [['split', 'leave here']],
  },
  {
    file: 'garden-1053-peace-out',
    alt: 'thôi tôi đi nha',
    senses: [['peace out', 'see you later']],
  },
  {
    file: 'garden-1054-man',
    alt: 'ông bạn',
    senses: [['man', 'an informal way to call a friend']],
  },
  {
    file: 'garden-1055-throw',
    alt: 'tổ chức',
    senses: [['throw', 'hold (a party)']],
  },
  {
    file: 'garden-1056-a-gas',
    alt: 'vui phải biết',
    senses: [['a gas', 'a really fun time']],
  },
  {
    file: 'garden-1057-hip',
    alt: 'thời thượng',
    senses: [['hip', 'very cool']],
  },
  {
    file: 'garden-1058-nifty',
    alt: 'gọn ghẽ, hay',
    senses: [['nifty', 'cool, neat']],
  },
  {
    file: 'garden-1059-blitzed',
    alt: 'say bét nhè',
    senses: [['blitzed', 'very drunk']],
  },
  {
    file: 'garden-1060-bitchen',
    alt: 'đỉnh thật',
    senses: [['bitchen', 'awesome, really cool']],
  },
  {
    file: 'garden-1061-scattered',
    alt: 'rải rác',
    senses: [['scattered', 'something that is spread all over an area']],
  },
  {
    file: 'garden-1062-hover-around',
    alt: 'dao động quanh',
    senses: [['hover around', 'stay near a certain level or place']],
  },
  {
    file: 'garden-1063-come-in-from',
    alt: 'tràn vào từ',
    senses: [['come in from', 'to enter or arrive from somehwere']],
  },
  {
    file: 'garden-1064-forecast',
    alt: 'bản dự báo',
    senses: [['forecast', 'a statement of what will happen in the future']],
  },
  {
    file: 'garden-1065-mixed-bag',
    alt: 'đủ thứ lẫn lộn',
    senses: [['mixed bag', 'a collection of different kinds of things']],
  },
  {
    file: 'garden-1066-cloud-cover',
    alt: 'lượng mây che',
    senses: [['cloud cover', 'the amount of sky that is covered with cloud']],
  },
  {
    file: 'garden-1067-call-for',
    alt: 'dự báo có',
    senses: [['call for', 'saying that some type of weather will happen']],
  },
  {
    file: 'garden-1068-shower',
    alt: 'mưa rào',
    senses: [['shower', 'rainfall in a short time']],
  },
  {
    file: 'garden-1069-cold-front',
    alt: 'khối khí lạnh tràn về',
    senses: [['cold front', 'leading edge of a cooler and drier mass of air']],
  },
  {
    file: 'garden-1070-chilly',
    alt: 'lạnh buốt',
    senses: [['chilly', 'very cold']],
  },
  {
    file: 'garden-1071-isolated',
    alt: 'cục bộ',
    senses: [['isolated', 'limited to one area']],
  },
  {
    file: 'garden-1072-downpour',
    alt: 'mưa như trút',
    senses: [['downpour', 'strong, sudden rain storm']],
  },
  {
    file: 'garden-1073-gust',
    alt: 'cơn gió giật',
    senses: [['gust', 'strong, sudden increase in wind speed']],
  },
  {
    file: 'garden-1074-sleet',
    alt: 'mưa tuyết',
    senses: [['sleet', 'a mix of rain and snow']],
  },
  {
    file: 'garden-1075-partly-cloudy-skies',
    alt: 'trời có mây rải rác',
    senses: [['partly-cloudy skies', 'having some cloud and some sun']],
  },
  {
    file: 'garden-1076-hail',
    alt: 'mưa đá',
    senses: [['hail', 'small balls of ice that fall from the sky']],
  },
  {
    file: 'garden-4293-start',
    alt: 'bắt đầu',
    senses: [['start', 'begin doing something']],
  },
  {
    file: 'garden-4294-let',
    alt: 'để, cho phép',
    senses: [['let', 'allow someone to do something']],
  },
  {
    file: 'garden-4295-long',
    alt: 'lâu, dài',
    senses: [['long', 'lasting a lot of time']],
  },
  {
    file: 'garden-4296-little',
    alt: 'nhỏ, một chút',
    senses: [['little', 'small in size or amount']],
  },
  {
    file: 'garden-4297-leave',
    alt: 'rời đi, đi',
    senses: [['leave', 'go away from a place']],
  },
  {
    file: 'garden-4298-feel',
    alt: 'cảm thấy',
    senses: [['feel', 'have a feeling or condition']],
  },
  {
    file: 'garden-4299-talk',
    alt: 'nói chuyện',
    senses: [['talk', 'speak with someone']],
  },
  {
    file: 'garden-4300-lot',
    alt: 'nhiều',
    senses: [['lot', 'a large amount or number']],
  },
  {
    file: 'garden-4301-course',
    alt: 'tất nhiên, dĩ nhiên',
    senses: [['course', 'in "of course": certainly']],
  },
  {
    file: 'garden-4302-company',
    alt: 'công ty',
    senses: [['company', 'a business that sells goods or services']],
  },
  {
    file: 'garden-4303-problem',
    alt: 'vấn đề, trục trặc',
    senses: [['problem', 'something difficult or wrong']],
  },
  {
    file: 'garden-4304-next',
    alt: 'tiếp theo, kế tiếp',
    senses: [['next', 'coming right after this one']],
  },
  {
    file: 'garden-4369-offer',
    alt: 'đề nghị, mời',
    senses: [['offer', 'give the chance to take or refuse']],
  },
  {
    file: 'garden-4370-own',
    alt: 'của riêng, của chính mình',
    senses: [['own', 'belonging to yourself']],
  },
  {
    file: 'garden-4371-small',
    alt: 'nhỏ, bé',
    senses: [['small', 'little in size']],
  },
  {
    file: 'garden-4372-bad',
    alt: 'xấu, tệ, dở',
    senses: [['bad', 'not good; unpleasant']],
  },
  {
    file: 'garden-4373-open',
    alt: 'mở',
    senses: [['open', 'make something not closed']],
  },
  {
    file: 'garden-4374-service',
    alt: 'dịch vụ',
    senses: [['service', 'work done to help customers']],
  },
  {
    file: 'garden-4375-include',
    alt: 'bao gồm, gồm có',
    senses: [['include', 'have as part of the whole']],
  },
  {
    file: 'garden-4376-become',
    alt: 'trở nên, trở thành',
    senses: [['become', 'begin to be']],
  },
  {
    file: 'garden-4377-hard',
    alt: 'khó, vất vả',
    senses: [['hard', 'difficult to do']],
  },
  {
    file: 'garden-4378-understand',
    alt: 'hiểu',
    senses: [['understand', 'know what something means']],
  },
  {
    file: 'garden-4379-case',
    alt: 'trường hợp',
    senses: [['case', 'a particular situation']],
  },
  {
    file: 'garden-4380-bit',
    alt: 'một chút, hơi',
    senses: [['bit', 'a small amount; a little']],
  },
  {
    file: 'garden-4381-head',
    alt: 'đầu',
    senses: [['head', 'the top part of your body']],
  },
  {
    file: 'garden-4382-sound',
    alt: 'nghe có vẻ',
    senses: [['sound', 'seem from what you hear']],
  },
  {
    file: 'garden-4383-part',
    alt: 'phần, bộ phận',
    senses: [['part', 'one piece of a whole']],
  },
  {
    file: 'garden-4384-lose',
    alt: 'làm mất, đánh mất',
    senses: [['lose', 'be unable to find']],
  },
  {
    file: 'garden-4385-hand',
    alt: 'tay, bàn tay',
    senses: [['hand', 'the part at the end of your arm']],
  },
  {
    file: 'garden-4386-class',
    alt: 'lớp học, buổi học, môn',
    senses: [['class', 'a lesson or course']],
  },
  {
    file: 'garden-4387-spend',
    alt: 'tiêu (tiền), dành (thời gian)',
    senses: [['spend', 'use money or time']],
  },
  {
    file: 'garden-4388-begin',
    alt: 'bắt đầu',
    senses: [['begin', 'start doing something']],
  },
  {
    file: 'garden-4389-minute',
    alt: 'phút; một lát',
    senses: [['minute', 'sixty seconds; a short time']],
  },
  {
    file: 'garden-4390-hold',
    alt: 'cầm, giữ',
    senses: [['hold', 'have something in your hands']],
  },
  {
    file: 'garden-4391-wait',
    alt: 'chờ, đợi',
    senses: [['wait', 'stay until something happens']],
  },
  {
    file: 'garden-4392-together',
    alt: 'cùng nhau',
    senses: [['together', 'with each other']],
  },
  {
    file: 'garden-4393-room',
    alt: 'phòng, căn phòng',
    senses: [['room', 'a space inside a building']],
  },
  {
    file: 'garden-4394-food',
    alt: 'đồ ăn, thức ăn',
    senses: [['food', 'things that people eat']],
  },
  {
    file: 'garden-4395-information',
    alt: 'thông tin',
    senses: [['information', 'facts about something']],
  },
  {
    file: 'garden-4396-already',
    alt: 'đã, rồi',
    senses: [['already', 'before now; sooner than expected']],
  },
  {
    file: 'garden-4397-stand',
    alt: 'đứng, đứng dậy',
    senses: [['stand', 'be on your feet; get up']],
  },
  {
    file: 'garden-4398-child',
    alt: 'đứa trẻ, con',
    senses: [['child', 'a young boy or girl']],
  },
  {
    file: 'garden-4399-once',
    alt: 'một lần',
    senses: [['once', 'one time']],
  },
  {
    file: 'garden-4400-price',
    alt: 'giá, giá cả',
    senses: [['price', 'the money you pay for something']],
  },
  {
    file: 'garden-4401-read',
    alt: 'đọc',
    senses: [['read', 'look at and understand words']],
  },
  {
    file: 'garden-4402-break',
    alt: 'làm vỡ, làm hỏng; bị hỏng',
    senses: [['break', 'damage so it stops working']],
  },
  {
    file: 'garden-4403-mind',
    alt: 'phiền, bận tâm',
    senses: [['mind', 'be bothered by; object to']],
  },
  {
    file: 'garden-4404-least',
    alt: 'ít nhất',
    senses: [['least', 'the smallest amount']],
  },
  {
    file: 'garden-4405-please',
    alt: 'làm ơn, vui lòng',
    senses: [['please', 'used to ask politely']],
  },
  {
    file: 'garden-4406-write',
    alt: 'viết',
    senses: [['write', 'put words on paper or a screen']],
  },
  {
    file: 'garden-4407-soon',
    alt: 'sớm, chẳng bao lâu nữa',
    senses: [['soon', 'in a short time from now']],
  },
  {
    file: 'garden-4408-system',
    alt: 'hệ thống',
    senses: [['system', 'a set of things working together']],
  },
  {
    file: 'garden-4409-game',
    alt: 'trận đấu, trò chơi',
    senses: [['game', 'a sports match or a playing activity']],
  },
  {
    file: 'garden-4410-care',
    alt: 'quan tâm, để ý',
    senses: [['care', 'feel that something matters']],
  },
  {
    file: 'garden-4411-watch',
    alt: 'xem, theo dõi',
    senses: [['watch', 'look at something for a time']],
  },
  {
    file: 'garden-4412-stop',
    alt: 'dừng, ngừng',
    senses: [['stop', 'no longer move or continue']],
  },
  {
    file: 'garden-4413-face',
    alt: 'mặt, khuôn mặt',
    senses: [['face', 'the front of your head']],
  },
  {
    file: 'garden-4414-example',
    alt: 'ví dụ',
    senses: [['example', 'something that shows what you mean']],
  },
  {
    file: 'garden-4415-top',
    alt: 'đỉnh, trên cùng',
    senses: [['top', 'the highest part']],
  },
  {
    file: 'garden-4416-quite',
    alt: 'khá, khá là',
    senses: [['quite', 'fairly; more than a little']],
  },
  {
    file: 'garden-4417-almost',
    alt: 'gần như, suýt, sắp',
    senses: [['almost', 'nearly but not completely']],
  },
  {
    file: 'garden-4418-morning',
    alt: 'buổi sáng',
    senses: [['morning', 'the early part of the day']],
  },
  {
    file: 'garden-4419-provide',
    alt: 'cung cấp, lo cho',
    senses: [['provide', 'give someone what they need']],
  },
  {
    file: 'garden-4420-light',
    alt: 'ánh sáng, đèn',
    senses: [['light', 'brightness, or a lamp that gives it']],
  },
  {
    file: 'garden-4421-cost',
    alt: 'có giá, tốn',
    senses: [['cost', 'have a price of']],
  },
  {
    file: 'garden-4422-line',
    alt: 'hàng (người xếp hàng)',
    senses: [['line', 'a row of people waiting']],
  },
  {
    file: 'garden-4423-far',
    alt: 'xa',
    senses: [['far', 'a long distance away']],
  },
  {
    file: 'garden-4424-expect',
    alt: 'dự là, mong đợi',
    senses: [['expect', 'think something will happen']],
  },
  {
    file: 'garden-4425-computer',
    alt: 'máy tính',
    senses: [['computer', 'an electronic machine for data']],
  },
  {
    file: 'garden-4426-maybe',
    alt: 'có lẽ, có thể',
    senses: [['maybe', 'possibly; perhaps']],
  },
  {
    file: 'garden-4427-learn',
    alt: 'học, học hỏi',
    senses: [['learn', 'get knowledge or a skill']],
  },
  {
    file: 'garden-4428-decide',
    alt: 'quyết định',
    senses: [['decide', 'choose after thinking']],
  },
  {
    file: 'garden-4429-study',
    alt: 'học',
    senses: [['study', 'learn about a subject']],
  },
  {
    file: 'garden-4430-lead',
    alt: 'dẫn, dẫn dắt',
    senses: [['lead', 'show the way; be in charge']],
  },
  {
    file: 'garden-4431-fall',
    alt: 'ngã, rơi',
    senses: [['fall', 'drop down to the ground']],
  },
  {
    file: 'garden-4432-half',
    alt: 'một nửa, nửa',
    senses: [['half', 'one of two equal parts']],
  },
  {
    file: 'garden-2321-address',
    alt: 'ghi địa chỉ',
    senses: [['address', 'put an address on an envelope']],
  },
  {
    file: 'garden-2322-custom-made',
    alt: 'đặt làm riêng',
    senses: [['custom-made', 'made especially for the needs of one person']],
  },
  {
    file: 'garden-2323-measure',
    alt: 'đo',
    senses: [['measure', 'to ascertain the dimensions, quantity']],
  },
  {
    file: 'garden-2324-make-sure',
    alt: 'bảo đảm chắc',
    senses: [['make sure', 'be sure']],
  },
  {
    file: 'garden-2325-tend',
    alt: 'thường hay',
    senses: [['tend', 'be more likely']],
  },
  {
    file: 'garden-2326-pattern-design',
    alt: 'họa tiết lặp',
    senses: [['pattern design', 'an artistic or decorative design that repeats']],
  },
  {
    file: 'garden-2327-vest',
    alt: 'áo gi-lê',
    senses: [['Vest', 'A garment covering the upper body that has no sleeves']],
  },
  {
    file: 'garden-2328-tuxedo',
    alt: 'bộ tuxedo',
    senses: [
      [
        'Tuxedo',
        'A complete formal outfit, usually black that includes pants, jacket and bow tie.',
      ],
    ],
  },
  {
    file: 'garden-2329-bow-tie',
    alt: 'nơ cổ',
    senses: [['Bow Tie', 'A short necktie fashioned into a bowknot close to the throat.']],
  },
  {
    file: 'garden-2330-cufflinks',
    alt: 'khuy măng sét',
    senses: [
      [
        'Cufflinks',
        'A fastening for a shirt cuff, usually consisting of two buttons or buttonlike parts connected with a chain or shank that passes through two slits in the cuff.',
      ],
    ],
  },
  {
    file: 'garden-2331-cumberbund',
    alt: 'dải thắt bụng',
    senses: [
      [
        'Cumberbund',
        'A broad waist sash, usually pleated, which is often worn with single-breasted dinner jackets',
      ],
    ],
  },
  {
    file: 'garden-2332-dress-up',
    alt: 'hóa trang',
    senses: [['dress up', 'to put on fancy dress, disguise']],
  },
  {
    file: 'garden-2333-profession',
    alt: 'nghề chuyên môn',
    senses: [['profession', 'an occupation requiring special training']],
  },
  {
    file: 'garden-2334-fireman',
    alt: 'lính cứu hỏa',
    senses: [['fireman', 'person who puts out fires and rescues people']],
  },
  {
    file: 'garden-2335-police-officer',
    alt: 'viên cảnh sát',
    senses: [['police officer', 'policeman or policewoman']],
  },
  {
    file: 'garden-2336-lifeguard',
    alt: 'nhân viên cứu hộ',
    senses: [['lifeguard', 'person who protects people from drowning']],
  },
  {
    file: 'garden-2337-dial',
    alt: 'bấm số',
    senses: [['dial', 'to press the buttons to make a telephone call']],
  },
  {
    file: 'garden-2338-break-into',
    alt: 'đột nhập',
    senses: [['break into', 'to enter a house illegally, esp by force']],
  },
  {
    file: 'garden-2339-go-off',
    alt: 'reo ầm lên',
    senses: [['go off', 'to ring or sound loudly']],
  },
  {
    file: 'garden-2340-robber',
    alt: 'kẻ cướp',
    senses: [['robber', 'person who robs or steals']],
  },
  {
    file: 'garden-2341-heart-attack',
    alt: 'cơn nhồi máu cơ tim',
    senses: [['heart attack', 'painful condition where the heart stops beating']],
  },
  {
    file: 'garden-2342-pick-up',
    alt: 'bắt máy',
    senses: [['pick up', 'take up by hand']],
  },
  {
    file: 'garden-2343-burglar-alarm',
    alt: 'báo động chống trộm',
    senses: [
      [
        'Burglar Alarm',
        'An alarm installed in a house or building that goes off if there is a break in',
      ],
    ],
  },
  {
    file: 'garden-2344-hold-up',
    alt: 'vụ cướp có vũ khí',
    senses: [['Hold Up', 'To rob while armed, often at gunpoint.']],
  },
  {
    file: 'garden-2345-crime-scene',
    alt: 'hiện trường vụ án',
    senses: [
      [
        'Crime Scene',
        'Place where an illegal event took place and there is evidence there that police need.',
      ],
    ],
  },
  {
    file: 'garden-2346-hit-and-run',
    alt: 'tông rồi bỏ chạy',
    senses: [
      [
        'Hit And Run',
        'the crime of colliding with a person, their personal property (including their motor vehicle), or a fixture, and failing to stop and identify oneself afterwards',
      ],
    ],
  },
  {
    file: 'garden-2347-fender-bender',
    alt: 'cú va nhẹ',
    senses: [['Fender-bender', 'a collision between motor vehicles that produces minor damage']],
  },
  {
    file: 'garden-2348-cardiopulmonary-resuscitation',
    alt: 'hồi sức tim phổi',
    senses: [
      ['cardiopulmonary resuscitation', 'emergency procedure for reviving heart and lung function'],
    ],
  },
  {
    file: 'garden-2349-stand-for',
    alt: 'viết tắt cho',
    senses: [['stand for', 'represent']],
  },
  {
    file: 'garden-2350-in-the-case-of',
    alt: 'trong trường hợp',
    senses: [['in the case of', 'in the matter of someone or something']],
  },
  {
    file: 'garden-2351-cardiac-arrest',
    alt: 'ngừng tim',
    senses: [['cardiac arrest', 'failure of the pumping action of the heart']],
  },
  {
    file: 'garden-2352-pulmonary-arrest',
    alt: 'ngừng thở',
    senses: [['pulmonary arrest', 'the cessation of breathing']],
  },
  {
    file: 'garden-2353-procedure',
    alt: 'quy trình thao tác',
    senses: [['procedure', 'a manner of proceeding']],
  },
  {
    file: 'garden-2354-volunteer',
    alt: 'người tình nguyện',
    senses: [['volunteer', 'a person who performs voluntarily']],
  },
  {
    file: 'garden-2355-lay-flat',
    alt: 'nằm ngửa thẳng',
    senses: [['lay flat', 'lie down with all parts of the body touching floor']],
  },
  {
    file: 'garden-2356-on-your-back',
    alt: 'nằm ngửa',
    senses: [['on your back', 'face-up lying on the floor']],
  },
  {
    file: 'garden-2357-suppose',
    alt: 'giả sử',
    senses: [['suppose', 'assume to be true']],
  },
  {
    file: 'garden-2358-french-kiss',
    alt: 'nụ hôn kiểu Pháp',
    senses: [['French kiss', "a kiss in which the tongue enters the partner's mouth"]],
  },
  {
    file: 'garden-2359-go-for-second-base',
    alt: 'tiến tới chạm ngực',
    senses: [['go for second base', 'touch the breast']],
  },
  {
    file: 'garden-2360-get-going',
    alt: 'cho hoạt động lại',
    senses: [['get going', 'let something work again']],
  },
  {
    file: 'garden-2361-heimlich-maneuver',
    alt: 'thủ thuật Heimlich',
    senses: [
      [
        'heimlich maneuver',
        'a series of abdominal thrusts used to expel an object a person is choking on',
      ],
    ],
  },
  {
    file: 'garden-2362-concussion',
    alt: 'chấn động não',
    senses: [
      ['concussion', 'a brain injury that is caused by a sudden blow to the head or to the body'],
    ],
  },
  {
    file: 'garden-2363-stroke',
    alt: 'đột quỵ',
    senses: [
      [
        'stroke',
        'the rapidly developing loss of brain function(s) due to disturbance in the blood supply to the brain.',
      ],
    ],
  },
  {
    file: 'garden-2364-hemorrhage',
    alt: 'xuất huyết',
    senses: [['hemorrhage', 'a discharge or escape of blood']],
  },
  {
    file: 'garden-2365-go-into-shock',
    alt: 'rơi vào sốc',
    senses: [
      [
        'go into shock',
        'A marked loss of blood pressure, diminished blood circulation, and inadequate blood flow to the tissues.',
      ],
    ],
  },
  {
    file: 'garden-2366-treat',
    alt: 'điều trị',
    senses: [['treat', 'to cure an illness by medical means']],
  },
  {
    file: 'garden-2367-concussion',
    alt: 'chấn thương sọ não',
    senses: [['concussion', 'a jarring of the brain']],
  },
  {
    file: 'garden-2368-tend-to',
    alt: 'hay có khuynh hướng',
    senses: [['tend to', 'To be disposed or inclined towards something']],
  },
  {
    file: 'garden-2369-rush',
    alt: 'lao đi gấp',
    senses: [['rush', 'move or act swiftly']],
  },
  {
    file: 'garden-2370-take-up',
    alt: 'bắt đầu học',
    senses: [['take up', 'begin with']],
  },
  {
    file: 'garden-2371-bandage',
    alt: 'băng gạc',
    senses: [
      [
        'bandage',
        'A strip of material such as gauze used to protect, immobilize, compress, or support a wound or injured body part.',
      ],
    ],
  },
  {
    file: 'garden-2372-cast',
    alt: 'bột bó',
    senses: [
      [
        'cast',
        'a hard shell usually made of gauze and plaster, used to immobilize an injured body part',
      ],
    ],
  },
  {
    file: 'garden-2373-splint',
    alt: 'nẹp',
    senses: [
      [
        'splint',
        'A rigid device used to prevent motion of a joint or of the ends of a fractured bone.',
      ],
    ],
  },
  {
    file: 'garden-2374-anaesthetic',
    alt: 'thuốc gây mê',
    senses: [['anaesthetic', 'a medication that causes loss of sensation']],
  },
  {
    file: 'garden-2375-ambulance',
    alt: 'xe cấp cứu',
    senses: [
      [
        'ambulance',
        'a vehicle for pre-hospital treatment and transportation of sick or injured people',
      ],
    ],
  },
  {
    file: 'garden-2376-grab-a-bite',
    alt: 'ăn tạm miếng gì',
    senses: [['grab a bite', 'get food that can be eaten quickly']],
  },
  {
    file: 'garden-2377-all-you-ever-do',
    alt: 'suốt ngày chỉ thấy anh',
    senses: [['all you ever do', 'something frequently done']],
  },
  {
    file: 'garden-2378-cut-down',
    alt: 'giảm bớt',
    senses: [['cut down', 'reduce the amount taken or used']],
  },
  {
    file: 'garden-2379-how-about',
    alt: 'còn... thì sao',
    senses: [['how about', 'what do you think']],
  },
  {
    file: 'garden-2380-stick-to',
    alt: 'giữ theo',
    senses: [['stick to', 'continue doing (something)']],
  },
  {
    file: 'garden-2381-calorie',
    alt: 'ca-lo',
    senses: [['Calorie', 'a unit of energy']],
  },
  {
    file: 'garden-2382-saturated-fat',
    alt: 'chất béo bão hòa',
    senses: [
      [
        'Saturated Fat',
        'A fat that consists of triglycerides containing only saturated fatty acid radicals.',
      ],
    ],
  },
  {
    file: 'garden-2383-fiber',
    alt: 'chất xơ',
    senses: [['Fiber', 'An indigestible portion of plant foods having two main components']],
  },
  {
    file: 'garden-2384-serving',
    alt: 'một phần ăn',
    senses: [['Serving', 'A specific amount or portion of food or liquids']],
  },
  {
    file: 'garden-3521-product',
    alt: 'sản phẩm',
    senses: [['product', 'things that a company makes or sells']],
  },
  {
    file: 'garden-3522-flicker',
    alt: 'nhấp nháy chớp chớp',
    senses: [['flicker', 'to move to and fro; vibrate; quiver']],
  },
  {
    file: 'garden-3523-spill',
    alt: 'làm tràn',
    senses: [['spill', 'to cause or allow to run or fall from a container']],
  },
  {
    file: 'garden-3524-defective',
    alt: 'bị lỗi',
    senses: [['defective', 'having a mistake or error']],
  },
  {
    file: 'garden-3525-refund',
    alt: 'hoàn tiền',
    senses: [['refund', 'to get your money back']],
  },
  {
    file: 'garden-3526-delicate',
    alt: 'mong manh',
    senses: [['delicate', 'fragile; easily damaged']],
  },
  {
    file: 'garden-3527-complaint',
    alt: 'lời khiếu nại',
    senses: [['complaint', 'an expression of discontent']],
  },
  {
    file: 'garden-3528-invoice',
    alt: 'hóa đơn bán hàng',
    senses: [
      [
        'invoice',
        'a document issued by a seller to a buyer showing the goods or services supplied and money due',
      ],
    ],
  },
  {
    file: 'garden-3529-policy',
    alt: 'chính sách',
    senses: [
      [
        'policy',
        'a plan of action adopted or pursued by an individual, government, party, business',
      ],
    ],
  },
  {
    file: 'garden-3530-quality',
    alt: 'chất lượng',
    senses: [['quality', 'degree or standard of excellence']],
  },
  {
    file: 'garden-3531-warranty',
    alt: 'giấy bảo hành',
    senses: [
      [
        'warranty',
        'guarantee given to the purchaser by the dealer, manufacturer will make repairs or replace defective parts free of charge for a stated period of time.',
      ],
    ],
  },
  {
    file: 'garden-3532-date',
    alt: 'buổi hẹn',
    senses: [['date', 'a appointment, engagement, or occasion with another person']],
  },
  {
    file: 'garden-3533-chat',
    alt: 'tán chuyện',
    senses: [['chat', 'talk with another person']],
  },
  {
    file: 'garden-3534-psycho',
    alt: 'kẻ tâm thần',
    senses: [['psycho', 'a crazy person']],
  },
  {
    file: 'garden-3535-characteristic',
    alt: 'đặc điểm',
    senses: [['characteristic', 'a distinguishing feature or quality']],
  },
  {
    file: 'garden-3536-preference',
    alt: 'sự ưu ái',
    senses: [['preference', 'the favoring of one thing over another']],
  },
  {
    file: 'garden-3537-hang-out',
    alt: 'đi chơi cùng',
    senses: [['hang out', 'spend time with a friend']],
  },
  {
    file: 'garden-3538-reject',
    alt: 'từ chối',
    senses: [['reject', 'to refuse to accept']],
  },
  {
    file: 'garden-3539-hunk',
    alt: 'anh chàng vạm vỡ',
    senses: [['hunk', 'a handsome man']],
  },
  {
    file: 'garden-3540-compatible',
    alt: 'hợp nhau',
    senses: [['compatible', 'able to exist together harmoniously']],
  },
  {
    file: 'garden-3541-ugly',
    alt: 'xấu',
    senses: [['ugly', 'very unattractive or unpleasant to look at']],
  },
  {
    file: 'garden-3542-sexy',
    alt: 'gợi cảm',
    senses: [['sexy', 'excitingly appealing; glamorous']],
  },
  {
    file: 'garden-3543-movie',
    alt: 'bộ phim',
    senses: [['movie', 'movie']],
  },
  {
    file: 'garden-3544-vampire',
    alt: 'ma cà rồng',
    senses: [['vampire', 'a dead person who sucks the blood of living person']],
  },
  {
    file: 'garden-3545-tale',
    alt: 'câu chuyện kể',
    senses: [['tale', 'a story']],
  },
  {
    file: 'garden-3546-fad',
    alt: 'trào lưu chóng qua',
    senses: [['fad', 'a temporary fashion or notion']],
  },
  {
    file: 'garden-3547-werewolves',
    alt: 'người sói',
    senses: [['werewolves', 'a wolf with extraordinary strength']],
  },
  {
    file: 'garden-3548-zombie',
    alt: 'thây ma',
    senses: [['zombie', 'a dead corpse, likes to eat brain']],
  },
  {
    file: 'garden-3549-immortal',
    alt: 'bất tử',
    senses: [['immortal', 'live forever']],
  },
  {
    file: 'garden-3550-entice',
    alt: 'dụ dẫn',
    senses: [['entice', 'to lead on by exciting hope or desire']],
  },
  {
    file: 'garden-3551-hip',
    alt: 'thời thượng',
    senses: [['hip', 'cool, fashionable']],
  },
  {
    file: 'garden-3552-super-human-strength',
    alt: 'sức mạnh siêu phàm',
    senses: [['super human strength', 'extraordinary power']],
  },
  {
    file: 'garden-3553-ghoul',
    alt: 'quỷ ăn thịt người',
    senses: [['Ghoul', 'spirit or ghost']],
  },
  {
    file: 'garden-3554-horror',
    alt: 'kinh dị',
    senses: [['horror', 'centered upon or depicting terrifying events']],
  },
  {
    file: 'garden-3555-nightmare',
    alt: 'cơn ác mộng',
    senses: [
      ['nightmare', 'a terrifying dream in which the dreamer experiences feelings of helplessness'],
    ],
  },
  {
    file: 'garden-3556-fan',
    alt: 'người hâm mộ',
    senses: [['fan', 'an enthusiastic devotee or follower of a celebrity, pastime, etc']],
  },
  {
    file: 'garden-3557-obsess',
    alt: 'bị ám ảnh',
    senses: [['obsess', 'to think about something unceasingly or persistently']],
  },
  {
    file: 'garden-3558-trip',
    alt: 'chuyến đi',
    senses: [['trip', 'journey to a place']],
  },
  {
    file: 'garden-3559-terrify',
    alt: 'làm kinh hoàng',
    senses: [['terrify', 'to fill with terror or alarm; make greatly afraid']],
  },
  {
    file: 'garden-3560-aerophobia',
    alt: 'chứng sợ bay',
    senses: [['aerophobia', 'an abnormal fear of drafts of air, gases, or airborne matter']],
  },
  {
    file: 'garden-3561-chronic',
    alt: 'dai dẳng',
    senses: [['chronic', 'constant, habitual']],
  },
  {
    file: 'garden-3562-phobia',
    alt: 'chứng sợ',
    senses: [['phobia', 'irrational fear of a specific object, activity']],
  },
  {
    file: 'garden-3563-glossophobia',
    alt: 'chứng sợ nói trước đám đông',
    senses: [['glossophobia', 'the fear of public speaking']],
  },
  {
    file: 'garden-3564-acrophobia',
    alt: 'chứng sợ độ cao',
    senses: [['Acrophobia', 'a pathological fear of heights']],
  },
  {
    file: 'garden-3565-sweat',
    alt: 'đổ mồ hôi',
    senses: [['sweat', 'to excrete (perspiration, moisture, etc.) through the pores of the skin']],
  },
  {
    file: 'garden-3566-nervous',
    alt: 'lo lắng',
    senses: [['nervous', 'being worried about what might happen']],
  },
  {
    file: 'garden-3567-claustrophobia',
    alt: 'chứng sợ nơi kín',
    senses: [['claustrophobia', 'an abnormal fear of being in enclosed or narrow places.']],
  },
  {
    file: 'garden-3568-confess',
    alt: 'thừa nhận',
    senses: [['confess', 'To admit or acknowledge something damaging']],
  },
  {
    file: 'garden-3569-weirdo',
    alt: 'kẻ dị',
    senses: [['weirdo', 'a strange person']],
  },
  {
    file: 'garden-3570-venustraphobia',
    alt: 'chứng sợ gái đẹp',
    senses: [['Venustraphobia', 'the fear of beautiful women']],
  },
  {
    file: 'garden-3571-panic',
    alt: 'cơn hoảng loạn',
    senses: [['panic', 'a sudden overwhelming fear']],
  },
  {
    file: 'garden-3572-scary',
    alt: 'đáng sợ',
    senses: [['scary', 'causing fright or alarm.']],
  },
  {
    file: 'garden-3573-corona',
    alt: 'bia Corona',
    senses: [['corona', 'a type of beer from mexico']],
  },
  {
    file: 'garden-3574-jalapeno',
    alt: 'ớt jalapeño',
    senses: [['jalapeno', 'a spicy green pepper']],
  },
  {
    file: 'garden-3575-guacamole',
    alt: 'sốt bơ guacamole',
    senses: [['guacamole', 'a dip of mashed avocado mixed with tomato, onion, and seasonings']],
  },
  {
    file: 'garden-3576-melt',
    alt: 'tan chảy',
    senses: [['melt', 'to become liquefied by warmth or heat']],
  },
  {
    file: 'garden-3577-burrito',
    alt: 'bánh burrito',
    senses: [['burrito', 'a tortilla folded over a filling']],
  },
  {
    file: 'garden-3578-taco',
    alt: 'bánh taco',
    senses: [['taco', 'crisply fried tortilla folded over and filled']],
  },
  {
    file: 'garden-3579-tortilla',
    alt: 'bánh tortilla',
    senses: [
      ['tortilla', 'a kind of thin pancake made from corn, cooked on a hot griddle until dry'],
    ],
  },
  {
    file: 'garden-3580-dip',
    alt: 'sốt chấm',
    senses: [['dip', 'a liquid or soft substance into which something is dipped']],
  },
  {
    file: 'garden-3581-churro',
    alt: 'bánh churro',
    senses: [
      [
        'Churro',
        'a Spanish and Mexican pastry resembling a doughnut or cruller and made from deep-fried dough',
      ],
    ],
  },
  {
    file: 'garden-3582-pigsty',
    alt: 'như cái chuồng heo',
    senses: [['pigsty', 'a dirty or untidy place']],
  },
  {
    file: 'garden-3583-gross',
    alt: 'gớm quá',
    senses: [['gross', 'disgusting']],
  },
  {
    file: 'garden-3584-are-you-out-of-your-mind',
    alt: 'anh điên rồi à',
    senses: [
      [
        'are you out of your mind',
        "saying to indicate someones idea or actions is unbelievable or crazy e.g are you out of your mind? you can't fight a bear!",
      ],
    ],
  },
  {
    file: 'garden-1077-drizzle',
    alt: 'mưa lâm thâm',
    senses: [['drizzle', 'light rain']],
  },
  {
    file: 'garden-1078-hazy',
    alt: 'mù mịt',
    senses: [['hazy', 'describes when air is not clear becaause of fog or smog']],
  },
  {
    file: 'garden-1079-fog',
    alt: 'sương mù',
    senses: [['fog', 'small drops of water that float in the air']],
  },
  {
    file: 'garden-1080-blizard',
    alt: 'bão tuyết',
    senses: [['blizard', 'a very strong snow storm']],
  },
  {
    file: 'garden-1081-i-love-what-you-have-done-with',
    alt: 'tôi thích cách anh/chị làm cho...',
    senses: [['I love what you have done with', 'I really like the design or the change you made']],
  },
  {
    file: 'garden-1082-you-haven-t-aged-a-day',
    alt: 'trông chẳng già đi chút nào',
    senses: [["you haven't aged a day", "you haven't gotten older; you look young"]],
  },
  {
    file: 'garden-1083-work-out',
    alt: 'tập thể dục',
    senses: [['work out', 'do physical exercises']],
  },
  {
    file: 'garden-1084-by-the-way',
    alt: 'à này',
    senses: [['by the way', 'phrase used to shift to another topic']],
  },
  {
    file: 'garden-1085-bar-exam',
    alt: 'kỳ thi luật sư',
    senses: [['bar exam', 'the exam to qualify as a lawer']],
  },
  {
    file: 'garden-1086-get-going',
    alt: 'đi nhé',
    senses: [['get going', 'leave']],
  },
  {
    file: 'garden-1087-obnoxious',
    alt: 'khó chịu hết sức',
    senses: [['obnoxious', 'really annoying']],
  },
  {
    file: 'garden-1088-small-talk',
    alt: 'chuyện xã giao',
    senses: [['small talk', 'short, friendly, unimportant conversations']],
  },
  {
    file: 'garden-1089-talk-behind-somone-s-back',
    alt: 'nói sau lưng',
    senses: [["talk behind (somone's) back", 'speak badly of someone with out them knowing']],
  },
  {
    file: 'garden-1090-two-faced',
    alt: 'hai mặt',
    senses: [['two-faced', "pretend to like someone when you don't; be hypocritical"]],
  },
  {
    file: 'garden-1091-stab-somone-in-the-back',
    alt: 'chơi xấu bạn',
    senses: [['stab (somone) in the back', 'do something unkind to a friend']],
  },
  {
    file: 'garden-1092-gossip',
    alt: 'nói chuyện đời tư',
    senses: [['gossip', "talk about the details of other people's lives"]],
  },
  {
    file: 'garden-1093-dare-to-say',
    alt: 'dám nói rằng',
    senses: [['dare to say', 'have the confidence to say']],
  },
  {
    file: 'garden-1094-rightfully',
    alt: 'một cách chính đáng',
    senses: [['rightfully', 'according to law']],
  },
  {
    file: 'garden-1095-erudite',
    alt: 'uyên bác',
    senses: [['erudite', 'having a lot of knowladge; espically gained from studying']],
  },
  {
    file: 'garden-1096-impression',
    alt: 'cảm nhận',
    senses: [['impression', 'the feelings one has after a specific event']],
  },
  {
    file: 'garden-1097-depict',
    alt: 'khắc họa',
    senses: [['depict', 'describe, show, especially in art or pictures']],
  },
  {
    file: 'garden-1098-fable',
    alt: 'truyện ngụ ngôn',
    senses: [['fable', 'beautiful story about animals that has a moral or lesson']],
  },
  {
    file: 'garden-1099-eternal',
    alt: 'vĩnh cửu',
    senses: [['eternal', 'lasting forever']],
  },
  {
    file: 'garden-1100-accusation',
    alt: 'lời cáo buộc',
    senses: [['accusation', 'action of caliming something is wrong']],
  },
  {
    file: 'garden-1101-plagiarism',
    alt: 'sự sao chép ý tưởng',
    senses: [['plagiarism', "practice of copying others' ideas"]],
  },
  {
    file: 'garden-1102-enchanting',
    alt: 'mê hoặc',
    senses: [['enchanting', "attractive, holding one's attention"]],
  },
  {
    file: 'garden-1103-score',
    alt: 'bản nhạc phim',
    senses: [['score', 'written work showing notes of music']],
  },
  {
    file: 'garden-1104-predictable',
    alt: 'dễ đoán',
    senses: [['predictable', 'easy for others to foresee what is going to happen']],
  },
  {
    file: 'garden-1105-portrayal',
    alt: 'sự thể hiện',
    senses: [['portrayal', 'the act of showing or describing somehting, especially in art']],
  },
  {
    file: 'garden-1106-grim',
    alt: 'u tối',
    senses: [['grim', 'unpleasant']],
  },
  {
    file: 'garden-1107-linear',
    alt: 'tuyến tính',
    senses: [['linear', 'moving in logical way, from start to end']],
  },
  {
    file: 'garden-1108-cliche',
    alt: 'sáo rỗng',
    senses: [['cliche', 'something that is too often used so that it loses meaning or importance']],
  },
  {
    file: 'garden-1109-time-honoured',
    alt: 'bền qua thời gian',
    senses: [['time-honoured', 'something that survives the testing of time']],
  },
  {
    file: 'garden-1110-soft',
    alt: 'nhẹ tay',
    senses: [['soft', 'not critical enough']],
  },
  {
    file: 'garden-1111-screen-play',
    alt: 'kịch bản phim',
    senses: [['screen play', 'the written words from a film']],
  },
  {
    file: 'garden-1112-performance',
    alt: 'diễn xuất',
    senses: [['performance', 'the activity of an actor in a play']],
  },
  {
    file: 'garden-1113-central-character',
    alt: 'nhân vật trung tâm',
    senses: [['central character', 'the main person in a movie']],
  },
  {
    file: 'garden-1114-plot',
    alt: 'cốt truyện',
    senses: [['plot', 'story in a movie or book']],
  },
  {
    file: 'garden-1115-cinematography',
    alt: 'nghệ thuật quay phim',
    senses: [['cinematography', 'used to describe the camera work in a movie']],
  },
  {
    file: 'garden-1116-if-you-don-t-mind-me-saying-so',
    alt: 'nếu anh/chị không phiền khi tôi nói',
    senses: [
      [
        "if you don't mind me saying so",
        'a polite phrase to use where you are saying something sensitive',
      ],
    ],
  },
  {
    file: 'garden-1117-come-in-from',
    alt: 'từ đâu tới',
    senses: [['come in from', 'arrive']],
  },
  {
    file: 'garden-1118-nosy',
    alt: 'tò mò chuyện người khác',
    senses: [['nosy', "too interested in others' private matters"]],
  },
  {
    file: 'garden-1119-in-that-case',
    alt: 'vậy thì',
    senses: [['in that case', 'because of that']],
  },
  {
    file: 'garden-1120-don-t-get-me-wrong',
    alt: 'đừng hiểu sai ý tôi',
    senses: [["don't get me wrong", 'do not misunderstand me']],
  },
  {
    file: 'garden-1121-where-to',
    alt: 'đi đâu ạ',
    senses: [['where to', 'where would you like to go']],
  },
  {
    file: 'garden-1122-overseas',
    alt: 'ở nước ngoài',
    senses: [['overseas', 'in foreign countries']],
  },
  {
    file: 'garden-1123-to-be-born-and-raised',
    alt: 'sinh ra và lớn lên',
    senses: [['to be born and raised', 'to live in a place your whole life']],
  },
  {
    file: 'garden-1124-the-good-old-u-s-of-a',
    alt: 'nước Mỹ thân thương',
    senses: [['the good old U.S of A', 'the United States']],
  },
  {
    file: 'garden-1125-mind-your-own-business',
    alt: 'lo chuyện của mình đi',
    senses: [['mind your own business', 'that subject is too personal (impolite)']],
  },
  {
    file: 'garden-1126-that-s-personal',
    alt: 'chuyện riêng tư mà',
    senses: [["that's personal", "phrase you use when you don't want to answer a question"]],
  },
  {
    file: 'garden-1127-tmi',
    alt: 'nói nhiều quá rồi',
    senses: [['TMI', 'too much information']],
  },
  {
    file: 'garden-1128-personal',
    alt: 'riêng tư',
    senses: [['personal', "about a person's private thoughs, feelings, etc."]],
  },
  {
    file: 'garden-1129-snoop',
    alt: 'dò xét',
    senses: [['snoop', 'to look for private information about someone']],
  },
  {
    file: 'garden-1130-right-on',
    alt: 'đúng thế',
    senses: [['right on', 'used to say that something that makes sense']],
  },
  {
    file: 'garden-1131-how-is-it-hanging',
    alt: 'dạo này sao rồi',
    senses: [['how is it hanging', "how's it going, how are you"]],
  },
  {
    file: 'garden-1132-groovy',
    alt: 'bắt tai',
    senses: [['groovy', 'cool, excellent, enjoyable']],
  },
  {
    file: 'garden-1133-roller-rink',
    alt: 'sân trượt patin',
    senses: [['roller rink', 'an enclosed place for roller skating']],
  },
  {
    file: 'garden-1134-foxy',
    alt: 'bốc lửa',
    senses: [['foxy', 'sexy, attractive']],
  },
  {
    file: 'garden-1135-block',
    alt: 'khu phố',
    senses: [['block', 'part of a neighborhood surrounded by four streets']],
  },
  {
    file: 'garden-1136-chat-someone-up',
    alt: 'bắt chuyện tán tỉnh',
    senses: [['chat (someone) up', "talk informally to a person you're attracted to"]],
  },
  {
    file: 'garden-1137-mellow-out',
    alt: 'dịu lại',
    senses: [['mellow out', 'relax']],
  },
  {
    file: 'garden-1138-bread',
    alt: 'tiền',
    senses: [['bread', 'money (informal and old fashioned)']],
  },
  {
    file: 'garden-1139-gravy',
    alt: 'ổn cả',
    senses: [['gravy', 'alright, cool']],
  },
  {
    file: 'garden-1140-jive-turkey',
    alt: 'tay không đáng tin',
    senses: [['jive turkey', 'a person who is unreliable or irresponsible']],
  },
  {
    file: 'garden-2385-obese',
    alt: 'béo phì',
    senses: [
      [
        'Obese',
        'condition of having excess body fat,to the extent that it may have an adverse effect on health, leading to reduced life',
      ],
    ],
  },
  {
    file: 'garden-2386-weigh',
    alt: 'cân',
    senses: [['weigh', 'to find the weight of something']],
  },
  {
    file: 'garden-2387-up-to',
    alt: 'tới mức',
    senses: [['up to', 'at least']],
  },
  {
    file: 'garden-2388-take',
    alt: 'mất, tốn',
    senses: [['take', 'cost or require']],
  },
  {
    file: 'garden-2389-rush',
    alt: 'gửi gấp',
    senses: [['rush', 'to be in a hurry']],
  },
  {
    file: 'garden-2390-fragile',
    alt: 'dễ vỡ',
    senses: [['fragile', 'easily broken or damaged']],
  },
  {
    file: 'garden-2391-via',
    alt: 'qua ngả',
    senses: [['via', 'travelling through a place on the way to somewhere']],
  },
  {
    file: 'garden-2392-priority',
    alt: 'ưu tiên',
    senses: [['priority', 'to be treated as more important than something els']],
  },
  {
    file: 'garden-2393-express',
    alt: 'chuyển phát nhanh',
    senses: [['express', 'a service for carrying things faster than usual']],
  },
  {
    file: 'garden-2394-standard',
    alt: 'tiêu chuẩn thường',
    senses: [['standard', 'usual or ordinary']],
  },
  {
    file: 'garden-2395-parcel',
    alt: 'bưu kiện',
    senses: [['parcel', 'something wrapped up; a package']],
  },
  {
    file: 'garden-2396-forwarder',
    alt: 'đại lý giao nhận',
    senses: [
      [
        'forwarder',
        'an agent that facilitates and assures the passage of received goods to their destination.',
      ],
    ],
  },
  {
    file: 'garden-2397-postage',
    alt: 'tiền tem, cước gửi',
    senses: [['postage', 'the charge for delivering a piece of mail']],
  },
  {
    file: 'garden-2398-p-o-box',
    alt: 'hộp thư bưu điện',
    senses: [
      ['P.O Box', 'a numbered compartment in a post office where mail is put to be called for'],
    ],
  },
  {
    file: 'garden-2399-ship',
    alt: 'gửi hàng',
    senses: [['ship', 'to place, transport, or travel on any conveyance, esp aboard a ship']],
  },
  {
    file: 'garden-2400-typical',
    alt: 'tiêu biểu',
    senses: [['typical', 'having the usual characteristics (of)']],
  },
  {
    file: 'garden-2401-direction',
    alt: 'chỉ dẫn đường',
    senses: [['direction', 'an instruction leading to a place or point']],
  },
  {
    file: 'garden-2402-on-sale',
    alt: 'đang giảm giá',
    senses: [['on sale', 'special offer or discount']],
  },
  {
    file: 'garden-2403-get-to',
    alt: 'tới được',
    senses: [['get to', 'reach;be able to arrive at(in)']],
  },
  {
    file: 'garden-2404-better-off',
    alt: 'khá hơn',
    senses: [['better off', 'be in a better condition']],
  },
  {
    file: 'garden-2405-go-around',
    alt: 'lưu truyền',
    senses: [['go around', 'circulate']],
  },
  {
    file: 'garden-2406-gps',
    alt: 'định vị GPS',
    senses: [['GPS', 'Global Positioning System']],
  },
  {
    file: 'garden-2407-shut-your-trap',
    alt: 'im cái miệng lại',
    senses: [['shut your trap', 'shut up']],
  },
  {
    file: 'garden-2408-freeway',
    alt: 'đường cao tốc miễn phí',
    senses: [['freeway', 'A highway without tolls. Also known as an expressway']],
  },
  {
    file: 'garden-2409-toll',
    alt: 'phí đường',
    senses: [
      [
        'Toll',
        'A fixed charge or tax for a privilege, especially for passage across a bridge or along a road.',
      ],
    ],
  },
  {
    file: 'garden-2410-pedestrian',
    alt: 'người đi bộ',
    senses: [['Pedestrian', 'a person travelling on foot; walker']],
  },
  {
    file: 'garden-2411-middle-of-nowhere',
    alt: 'nơi vắng bóng người',
    senses: [
      [
        'middle of nowhere',
        'a remote or far away place where there are very few people or buildings',
      ],
    ],
  },
  {
    file: 'garden-2412-hitchhiker',
    alt: 'người xin đi nhờ xe',
    senses: [['Hitchhiker', 'A person that travels by soliciting free rides along a road.']],
  },
  {
    file: 'garden-2413-oh-man',
    alt: 'ôi trời',
    senses: [['oh man', 'to express emotion or feeling, like God, Jesus']],
  },
  {
    file: 'garden-2414-calm-down',
    alt: 'bình tĩnh lại',
    senses: [['calm down', 'become quiet or calm, relax']],
  },
  {
    file: 'garden-2415-laptop',
    alt: 'máy tính xách tay',
    senses: [['laptop', 'a small computer which is easily carried']],
  },
  {
    file: 'garden-2416-i-mean',
    alt: 'ý tôi là',
    senses: [['I mean', 'to express ones own opinion, meaning']],
  },
  {
    file: 'garden-2417-monitor',
    alt: 'màn hình',
    senses: [['monitor', 'an electronic display that shows images']],
  },
  {
    file: 'garden-2418-virus',
    alt: 'virus máy tính',
    senses: [['virus', 'a program designed to harm a computer']],
  },
  {
    file: 'garden-2419-nope',
    alt: 'hổng có',
    senses: [['nope', 'no (informal)']],
  },
  {
    file: 'garden-2420-program',
    alt: 'chương trình',
    senses: [['program', 'a set of instructions to perform']],
  },
  {
    file: 'garden-2421-crash',
    alt: 'sập',
    senses: [['crash', 'stop working or functioning properly']],
  },
  {
    file: 'garden-2422-antivirus',
    alt: 'phần mềm diệt virus',
    senses: [['antivirus', 'a program designed to identify and remove computer viruses']],
  },
  {
    file: 'garden-2423-run',
    alt: 'chạy',
    senses: [['run', 'to work or be in operation']],
  },
  {
    file: 'garden-2424-spyware',
    alt: 'phần mềm theo dõi',
    senses: [['spyware', 'software that secretly gathers information']],
  },
  {
    file: 'garden-2425-hotline',
    alt: 'đường dây nóng',
    senses: [
      [
        'Hotline',
        'A telephone line that gives quick and direct access to a source of information or help',
      ],
    ],
  },
  {
    file: 'garden-2426-phisihing',
    alt: 'lừa lấy thông tin',
    senses: [
      [
        'Phisihing',
        'To request confidential information over the Internet under false pretenses in order to fraudulently obtain credit card numbers, passwords, or other personal data',
      ],
    ],
  },
  {
    file: 'garden-2427-crack',
    alt: 'phá khóa',
    senses: [['Crack', 'To break open or into something such as a safe or a computer system']],
  },
  {
    file: 'garden-2428-format',
    alt: 'định dạng ổ',
    senses: [['Format', 'To divide (a disk) into marked sectors so that it may store data.']],
  },
  {
    file: 'garden-2429-hardware',
    alt: 'phần cứng',
    senses: [
      [
        'Hardware',
        'A computer and the associated physical equipment directly involved in the performance of data-processing or communications functions.',
      ],
    ],
  },
  {
    file: 'garden-2430-reach-a-verdict',
    alt: 'đi đến phán quyết',
    senses: [['reach a verdict', 'succeed in making the finding of a jury in a trial']],
  },
  {
    file: 'garden-2431-guilty',
    alt: 'có tội',
    senses: [['guilty', 'responsible for doing something bad']],
  },
  {
    file: 'garden-2432-your-honor',
    alt: 'thưa quý tòa',
    senses: [['your honor', 'a respectful title used to or of certain judges']],
  },
  {
    file: 'garden-2433-jury',
    alt: 'bồi thẩm đoàn',
    senses: [['jury', 'a body of persons sworn to judge']],
  },
  {
    file: 'garden-2434-accuse-of',
    alt: 'buộc tội về',
    senses: [['accuse of', 'to charge someone with a crime']],
  },
  {
    file: 'garden-2435-commit',
    alt: 'thực hiện, gây ra',
    senses: [['commit', 'to do something (usually a crime)']],
  },
  {
    file: 'garden-2436-prosecution',
    alt: 'bên công tố',
    senses: [['prosecution', 'the lawyers against the defendant']],
  },
  {
    file: 'garden-2437-pickpocket',
    alt: 'kẻ móc túi',
    senses: [['pickpocket', 'one who steals from pockets']],
  },
  {
    file: 'garden-2438-testimony',
    alt: 'lời khai',
    senses: [['testimony', 'a declaration of truth or fact']],
  },
  {
    file: 'garden-2439-defendant',
    alt: 'bị đơn, bị cáo',
    senses: [['defendant', 'the person being sued or accused']],
  },
  {
    file: 'garden-2440-victim',
    alt: 'nạn nhân',
    senses: [['victim', 'people affected by a painful or sad experience']],
  },
  {
    file: 'garden-2441-innocent',
    alt: 'vô tội',
    senses: [['innocent', 'not guilty']],
  },
  {
    file: 'garden-2442-so-called',
    alt: 'cái gọi là',
    senses: [['so-called', 'refer to something that is not suitable']],
  },
  {
    file: 'garden-2443-witness',
    alt: 'nhân chứng',
    senses: [['witness', 'one who is called on to testify before a court']],
  },
  {
    file: 'garden-2444-acquittal',
    alt: 'sự tuyên vô tội',
    senses: [
      [
        'Acquittal',
        'A jury verdict that a criminal defendant is not guilty, or the finding of a judge that the evidence is insufficient to support a conviction.',
      ],
    ],
  },
  {
    file: 'garden-2445-affidavit',
    alt: 'bản khai có tuyên thệ',
    senses: [['Affidavit', 'A written or printed statement made under oath.']],
  },
  {
    file: 'garden-2446-lawsuit',
    alt: 'vụ kiện',
    senses: [
      [
        'Lawsuit',
        'A legal action started by a plaintiff against a defendant based on a complaint that the defendant failed to perform a legal duty which resulted in harm to the plaintiff.',
      ],
    ],
  },
  {
    file: 'garden-2447-plea',
    alt: 'lời nhận tội hay phủ nhận',
    senses: [
      [
        'Plea',
        'In a criminal case, the defendant\'s statement pleading "guilty" or "not guilty" in answer to the charges.',
      ],
    ],
  },
  {
    file: 'garden-2448-warrant',
    alt: 'lệnh của tòa',
    senses: [
      [
        'Warrant',
        'Court authorization, most often for law enforcement officers, to conduct a search or make an arrest.',
      ],
    ],
  },
  {
    file: 'garden-4433-remember',
    alt: 'nhớ',
    senses: [['remember', 'keep in your mind; not forget']],
  },
  {
    file: 'garden-4434-support',
    alt: 'ủng hộ, hỗ trợ',
    senses: [['support', 'help and encourage someone']],
  },
  {
    file: 'garden-4435-team',
    alt: 'đội, nhóm',
    senses: [['team', 'a group playing or working together']],
  },
  {
    file: 'garden-4436-nice',
    alt: 'tốt, dễ chịu, đẹp',
    senses: [['nice', 'pleasant or kind']],
  },
  {
    file: 'garden-4437-book',
    alt: 'sách, cuốn sách',
    senses: [['book', 'pages you read, with a cover']],
  },
  {
    file: 'garden-4438-low',
    alt: 'thấp',
    senses: [['low', 'not high']],
  },
  {
    file: 'garden-4439-speak',
    alt: 'nói, nói chuyện',
    senses: [['speak', 'talk; say words']],
  },
  {
    file: 'garden-4440-office',
    alt: 'văn phòng',
    senses: [['office', 'a place where people work at desks']],
  },
  {
    file: 'garden-4441-stay',
    alt: 'ở lại, lưu lại',
    senses: [['stay', 'remain in a place for a time']],
  },
  {
    file: 'garden-4442-visit',
    alt: 'chuyến thăm, chuyến đi',
    senses: [['visit', 'a trip to see a place or person']],
  },
  {
    file: 'garden-4443-side',
    alt: 'bên, phía',
    senses: [['side', 'the left or right part of something']],
  },
  {
    file: 'garden-4444-ever',
    alt: 'từng, bao giờ',
    senses: [['ever', 'at any time']],
  },
  {
    file: 'garden-4445-early',
    alt: 'sớm',
    senses: [['early', 'before the usual or expected time']],
  },
  {
    file: 'garden-4446-person',
    alt: 'người',
    senses: [['person', 'a human being']],
  },
  {
    file: 'garden-4447-else',
    alt: 'khác, nữa',
    senses: [['else', 'other, in addition']],
  },
  {
    file: 'garden-4448-able',
    alt: 'có thể, có khả năng',
    senses: [['able', 'having the skill or chance to do something']],
  },
  {
    file: 'garden-4449-cut',
    alt: 'cắt',
    senses: [['cut', 'divide something with a knife or scissors']],
  },
  {
    file: 'garden-4450-sale',
    alt: 'đợt giảm giá',
    senses: [['sale', 'a time when things are sold cheaper']],
  },
  {
    file: 'garden-4451-deal',
    alt: 'thỏa thuận, giao kèo',
    senses: [['deal', 'an agreement, especially in business']],
  },
  {
    file: 'garden-4452-product',
    alt: 'sản phẩm',
    senses: [['product', 'something made and sold']],
  },
  {
    file: 'garden-4453-easy',
    alt: 'dễ',
    senses: [['easy', 'not difficult']],
  },
  {
    file: 'garden-4454-fact',
    alt: 'sự thật, thực tế',
    senses: [['fact', 'something that is true']],
  },
  {
    file: 'garden-4455-past',
    alt: 'quá khứ',
    senses: [['past', 'the time before now']],
  },
  {
    file: 'garden-4456-young',
    alt: 'trẻ',
    senses: [['young', 'not old; in an early part of life']],
  },
  {
    file: 'garden-4457-party',
    alt: 'bữa tiệc',
    senses: [['party', 'a social event with food, drinks and fun']],
  },
  {
    file: 'garden-4458-close',
    alt: 'đóng, khép',
    senses: [['close', 'shut something']],
  },
  {
    file: 'garden-4459-issue',
    alt: 'vấn đề',
    senses: [['issue', 'a problem or worry']],
  },
  {
    file: 'garden-4460-follow',
    alt: 'đi theo',
    senses: [['follow', 'go or come after someone']],
  },
  {
    file: 'garden-4461-train',
    alt: 'tàu hỏa',
    senses: [['train', 'a line of carriages pulled on a railway']],
  },
  {
    file: 'garden-4462-phone',
    alt: 'điện thoại',
    senses: [['phone', 'a device for calling people']],
  },
  {
    file: 'garden-4463-pass',
    alt: 'đưa, chuyền',
    senses: [['pass', 'give something to someone by hand']],
  },
  {
    file: 'garden-4464-fine',
    alt: 'ổn, khỏe',
    senses: [['fine', 'all right, okay']],
  },
  {
    file: 'garden-4465-consider',
    alt: 'cân nhắc, xem xét',
    senses: [['consider', 'think carefully about something']],
  },
  {
    file: 'garden-4466-area',
    alt: 'khu vực, vùng',
    senses: [['area', 'a part of a place']],
  },
  {
    file: 'garden-4467-drive',
    alt: 'lái xe',
    senses: [['drive', 'control a car or other vehicle']],
  },
  {
    file: 'garden-4468-experience',
    alt: 'kinh nghiệm',
    senses: [['experience', 'knowledge or skill from doing something']],
  },
  {
    file: 'garden-4469-customer',
    alt: 'khách hàng',
    senses: [['customer', 'a person who buys goods or services']],
  },
  {
    file: 'garden-4470-eye',
    alt: 'mắt',
    senses: [['eye', 'the part of the body you see with']],
  },
  {
    file: 'garden-4471-test',
    alt: 'bài kiểm tra',
    senses: [['test', 'a set of questions to check knowledge']],
  },
  {
    file: 'garden-4472-large',
    alt: 'lớn, to',
    senses: [['large', 'big in size or amount']],
  },
  {
    file: 'garden-4473-kid',
    alt: 'đứa trẻ, con',
    senses: [['kid', 'a child']],
  },
  {
    file: 'garden-4474-less',
    alt: 'ít hơn',
    senses: [['less', 'a smaller amount']],
  },
  {
    file: 'garden-4475-reason',
    alt: 'lý do',
    senses: [['reason', 'why something happens']],
  },
  {
    file: 'garden-4476-term',
    alt: 'thuật ngữ, từ',
    senses: [['term', 'a word or phrase for something']],
  },
  {
    file: 'garden-4477-cover',
    alt: 'che, phủ, đậy',
    senses: [['cover', 'put something over something']],
  },
  {
    file: 'garden-4478-cause',
    alt: 'gây ra',
    senses: [['cause', 'make something happen']],
  },
  {
    file: 'garden-4479-level',
    alt: 'cấp độ, mức',
    senses: [['level', 'a position on a scale of amount or quality']],
  },
  {
    file: 'garden-4480-clear',
    alt: 'rõ ràng, rõ',
    senses: [['clear', 'easy to see, hear or understand']],
  },
  {
    file: 'garden-4481-free',
    alt: 'miễn phí',
    senses: [['free', 'costing no money']],
  },
  {
    file: 'garden-4482-city',
    alt: 'thành phố',
    senses: [['city', 'a large town']],
  },
  {
    file: 'garden-4483-couple',
    alt: 'vài, một đôi',
    senses: [['couple', 'two or a few']],
  },
  {
    file: 'garden-4484-grow',
    alt: 'lớn lên; trồng',
    senses: [['grow', 'become bigger or plant something']],
  },
  {
    file: 'garden-4485-ago',
    alt: 'trước, cách đây',
    senses: [['ago', 'before now']],
  },
  {
    file: 'garden-4486-government',
    alt: 'chính phủ',
    senses: [['government', 'the group of people who run a country']],
  },
  {
    file: 'garden-4487-often',
    alt: 'thường, thường xuyên',
    senses: [['often', 'many times']],
  },
  {
    file: 'garden-4488-report',
    alt: 'bản báo cáo',
    senses: [['report', 'a written account of something']],
  },
  {
    file: 'garden-4489-pick',
    alt: 'chọn',
    senses: [['pick', 'choose something']],
  },
  {
    file: 'garden-4490-special',
    alt: 'đặc biệt',
    senses: [['special', 'better or more important than usual']],
  },
  {
    file: 'garden-4491-real',
    alt: 'thật',
    senses: [['real', 'actually existing, not fake']],
  },
  {
    file: 'garden-4492-enough',
    alt: 'đủ',
    senses: [['enough', 'as much as needed']],
  },
  {
    file: 'garden-4493-check',
    alt: 'kiểm tra, xem',
    senses: [['check', 'look at something to make sure']],
  },
  {
    file: 'garden-4494-news',
    alt: 'tin tức, tin',
    senses: [['news', 'new information about recent events']],
  },
  {
    file: 'garden-4495-continue',
    alt: 'tiếp tục',
    senses: [['continue', 'keep doing something']],
  },
  {
    file: 'garden-4496-wrong',
    alt: 'sai',
    senses: [['wrong', 'not correct']],
  },
  {
    file: 'garden-3585-neat-freak',
    alt: 'người sạch sẽ quá mức',
    senses: [['neat freak', 'likes to have every element of their life tidy and in order']],
  },
  {
    file: 'garden-3586-dump',
    alt: 'bãi rác',
    senses: [['dump', 'an accumulation of discarded garbage']],
  },
  {
    file: 'garden-3587-litter',
    alt: 'rác vụn',
    senses: [['litter', 'scattered rubbish']],
  },
  {
    file: 'garden-3588-tidy',
    alt: 'ngăn nắp',
    senses: [['tidy', 'neat, orderly, or trim']],
  },
  {
    file: 'garden-3589-revolting',
    alt: 'kinh tởm',
    senses: [['revolting', 'disgusting; repulsive']],
  },
  {
    file: 'garden-3590-odour',
    alt: 'mùi',
    senses: [['odour', 'smell, aroma']],
  },
  {
    file: 'garden-3591-bowling',
    alt: 'bowling',
    senses: [['bowling', 'a game where you try to knock pins down with a bal']],
  },
  {
    file: 'garden-3592-polish',
    alt: 'đánh bóng',
    senses: [['polish', 'to make smooth and glossy, esp. by rubbing or friction']],
  },
  {
    file: 'garden-3593-lane',
    alt: 'làn, đường lăn',
    senses: [['lane', 'any narrow or well-defined passage, track, channel, or course']],
  },
  {
    file: 'garden-3594-knock',
    alt: 'đập trúng',
    senses: [['knock', 'to strike in collision']],
  },
  {
    file: 'garden-3595-gutter',
    alt: 'rãnh biên',
    senses: [['gutter', 'a sunken channel on each side of the lane']],
  },
  {
    file: 'garden-3596-pro',
    alt: 'tay chuyên nghiệp',
    senses: [['pro', 'an expert player']],
  },
  {
    file: 'garden-3597-split',
    alt: 'thế ky tách',
    senses: [['split', 'separate or apart']],
  },
  {
    file: 'garden-3598-perfect-game',
    alt: 'ván hoàn hảo',
    senses: [['perfect game', 'a game in bowling of 12 consecutive strikes.']],
  },
  {
    file: 'garden-3599-pin',
    alt: 'con ky',
    senses: [['pin', 'a small, slender, often pointed piece of wood, metal']],
  },
  {
    file: 'garden-3600-strike',
    alt: 'cú strike',
    senses: [['strike', 'to hit, collide']],
  },
  {
    file: 'garden-3601-gutter-ball',
    alt: 'bóng lọt rãnh',
    senses: [['gutter ball', 'A ball that goes into the gutter']],
  },
  {
    file: 'garden-3602-bar',
    alt: 'quán bar',
    senses: [['bar', 'a place one goes to drink alcohol']],
  },
  {
    file: 'garden-3603-girlfriend',
    alt: 'bạn gái',
    senses: [
      ['girlfriend', 'a female friend with whom a man or boy is romantically involved with'],
    ],
  },
  {
    file: 'garden-3604-break-the-ice',
    alt: 'phá tan không khí ngại ngùng',
    senses: [['break the ice', 'to overcome reserve, awkwardness, or formality within a group']],
  },
  {
    file: 'garden-3605-lame',
    alt: 'nhạt, dở ẹc',
    senses: [['lame', 'not cool']],
  },
  {
    file: 'garden-3606-pick-up-lines',
    alt: 'câu tán tỉnh',
    senses: [
      [
        'pick up lines',
        'conversation opener with the intent of engaging an unfamiliar person for romance or dating.',
      ],
    ],
  },
  {
    file: 'garden-3607-fool',
    alt: 'kẻ khờ',
    senses: [['fool', 'a silly person']],
  },
  {
    file: 'garden-3608-enchant',
    alt: 'làm mê mẩn',
    senses: [['enchant', 'to delight to a high degree,charm']],
  },
  {
    file: 'garden-3609-seduce',
    alt: 'quyến rũ',
    senses: [['seduce', 'to persuade or induce to have sexual intercourse']],
  },
  {
    file: 'garden-3610-flirt',
    alt: 'tán tỉnh',
    senses: [['flirt', "toy or play with another's affections"]],
  },
  {
    file: 'garden-3611-connection',
    alt: 'sự kết nối',
    senses: [['connection', 'a bond between two people']],
  },
  {
    file: 'garden-3612-wing-man',
    alt: 'người trợ lực',
    senses: [
      [
        'wing man',
        'Wingman is a role that a person may take when a friend needs support with approaching potential partners',
      ],
    ],
  },
  {
    file: 'garden-3613-stud',
    alt: 'soái ca',
    senses: [['stud', 'a man seen as desirable']],
  },
  {
    file: 'garden-3614-visit',
    alt: 'ghé thăm',
    senses: [['visit', 'go to someplace in a formal way']],
  },
  {
    file: 'garden-3615-class',
    alt: 'buổi học',
    senses: [['class', 'lesson']],
  },
  {
    file: 'garden-3616-sight',
    alt: 'cảnh đẹp',
    senses: [['sight', 'something seen or worth seeing']],
  },
  {
    file: 'garden-3617-get-together',
    alt: 'gặp gỡ',
    senses: [['get together', 'spend time together']],
  },
  {
    file: 'garden-3618-pleasure',
    alt: 'niềm vui',
    senses: [['pleasure', 'feeling of happiness']],
  },
  {
    file: 'garden-3619-drop-by',
    alt: 'ghé qua',
    senses: [['drop by', 'an informal visit']],
  },
  {
    file: 'garden-3620-rendezvous',
    alt: 'cuộc hẹn',
    senses: [
      [
        'rendezvous',
        'an agreement between two or more persons to meet at a certain time and place.',
      ],
    ],
  },
  {
    file: 'garden-3621-reunion',
    alt: 'buổi họp mặt',
    senses: [['reunion', 'the act of uniting again.']],
  },
  {
    file: 'garden-3622-boxers',
    alt: 'quần đùi lót',
    senses: [['boxers', 'loose-fitting undershorts with an elastic waistband']],
  },
  {
    file: 'garden-3623-laundry',
    alt: 'đồ giặt',
    senses: [['laundry', 'clothes that need to be washed']],
  },
  {
    file: 'garden-3624-briefs',
    alt: 'quần lót ôm',
    senses: [['briefs', 'close-fitting, legless underpants with an elastic waistband']],
  },
  {
    file: 'garden-3625-undies',
    alt: 'đồ lót',
    senses: [['undies', 'underwear (informal)']],
  },
  {
    file: 'garden-3626-bra',
    alt: 'áo ngực',
    senses: [['bra', "a woman's undergarment for supporting the breasts"]],
  },
  {
    file: 'garden-3627-iron',
    alt: 'bàn ủi',
    senses: [
      [
        'iron',
        'an appliance with a flat metal bottom, used when heated, as by electricity, to press or smooth clothes',
      ],
    ],
  },
  {
    file: 'garden-3628-maid',
    alt: 'người giúp việc',
    senses: [['maid', 'a female servant']],
  },
  {
    file: 'garden-3629-washing-machine',
    alt: 'máy giặt',
    senses: [['washing machine', 'appliance for washing clothing']],
  },
  {
    file: 'garden-3630-mystery',
    alt: 'điều bí ẩn',
    senses: [['mystery', 'mystery']],
  },
  {
    file: 'garden-3631-hindu',
    alt: 'tín đồ Hindu',
    senses: [['Hindu', 'a person who adheres to the religion of Hinduism']],
  },
  {
    file: 'garden-3632-cuisine',
    alt: 'nền ẩm thực',
    senses: [['cuisine', 'a style or quality of cooking']],
  },
  {
    file: 'garden-3633-samosa',
    alt: 'bánh samosa',
    senses: [['samosa', 'a stuffed pastry, triangular in shape.']],
  },
  {
    file: 'garden-3634-daal',
    alt: 'món đậu daal',
    senses: [['daal', 'a meal containing lentils']],
  },
  {
    file: 'garden-3635-exquisite',
    alt: 'tinh tế tuyệt vời',
    senses: [['exquisite', 'possessing qualities of unusual delicacy and fine']],
  },
  {
    file: 'garden-3636-chicken-tikka-masala',
    alt: 'gà tikka masala',
    senses: [['chicken tikka masala', 'Chicken marinated in yogurt and spices, served in']],
  },
  {
    file: 'garden-3637-sacred',
    alt: 'linh thiêng',
    senses: [['sacred', 'holy']],
  },
  {
    file: 'garden-3638-craving',
    alt: 'thèm khát',
    senses: [['craving', 'want something very much']],
  },
  {
    file: 'garden-3639-cricket',
    alt: 'môn cricket',
    senses: [
      [
        'cricket',
        'a game played by two teams of eleven players on a field with a wicket at either end of a 22-yard pitch',
      ],
    ],
  },
  {
    file: 'garden-3640-secret',
    alt: 'bí mật',
    senses: [['secret', 'done, made, or conducted without the knowledge of others']],
  },
  {
    file: 'garden-3641-spiritual',
    alt: 'thuộc tâm linh',
    senses: [['spiritual', 'of or pertaining to sacred things or matters']],
  },
  {
    file: 'garden-3642-savory',
    alt: 'đậm đà',
    senses: [['savory', 'pleasant or agreeable in taste or smell']],
  },
  {
    file: 'garden-3643-service',
    alt: 'sự giúp đỡ',
    senses: [['service', 'an act of help or assistance']],
  },
  {
    file: 'garden-3644-colleague',
    alt: 'đồng nghiệp',
    senses: [['colleague', 'the person who works with you together']],
  },
  {
    file: 'garden-3645-barbecue',
    alt: 'bữa nướng ngoài trời',
    senses: [
      [
        'barbecue',
        'a framework, as a grill or a spit, or a fireplace for cooking meat or vegetables over an open fire',
      ],
    ],
  },
  {
    file: 'garden-3646-introduce',
    alt: 'giới thiệu',
    senses: [['introduce', 'to present (a person) to another so as to make acquainted.']],
  },
  {
    file: 'garden-3647-acquaint',
    alt: 'làm quen với',
    senses: [['acquaint', 'to become more or less familiar, aware of something']],
  },
  {
    file: 'garden-3648-advocate',
    alt: 'lên tiếng ủng hộ',
    senses: [['advocate', 'to speak or write in favor of; support or urge by argument']],
  },
  {
    file: 'garden-1141-hit-someone-up-for',
    alt: 'xin tiền ai',
    senses: [['hit someone up for', 'ask someone for money']],
  },
  {
    file: 'garden-1142-book',
    alt: 'dông cho lẹ',
    senses: [['book', 'leave quickly']],
  },
  {
    file: 'garden-1143-grub',
    alt: 'đồ ăn',
    senses: [['grub', 'food (informal)']],
  },
  {
    file: 'garden-1144-disco',
    alt: 'nhạc disco',
    senses: [['Disco', 'popular dance music, especially of the late 1970s']],
  },
  {
    file: 'garden-1145-crib',
    alt: 'nhà',
    senses: [['crib', 'house']],
  },
  {
    file: 'garden-1146-gig',
    alt: 'buổi diễn',
    senses: [['gig', 'a performance especially by a band']],
  },
  {
    file: 'garden-1147-the-man',
    alt: 'bên trên',
    senses: [['the man', 'an authority figure, like the boss or government']],
  },
  {
    file: 'garden-1148-bummer',
    alt: 'chuyện chán',
    senses: [['bummer', 'a negative situation']],
  },
  {
    file: 'garden-1149-planetary',
    alt: 'thuộc hành tinh',
    senses: [['planetary', 'of or relating to planets']],
  },
  {
    file: 'garden-1150-eco-system',
    alt: 'hệ sinh thái',
    senses: [['eco-system', 'everything that exists in a certain environment']],
  },
  {
    file: 'garden-1151-mislead',
    alt: 'dẫn dắt sai lệch',
    senses: [['mislead', 'be led to make believe something not true']],
  },
  {
    file: 'garden-1152-global-warming',
    alt: 'sự nóng lên toàn cầu',
    senses: [['global warming', "the increase of the world's temperature due to po"]],
  },
  {
    file: 'garden-1153-beg-to-differ',
    alt: 'tôi e là không đồng ý',
    senses: [['beg to differ', 'a polite way to show you do not agree with someone']],
  },
  {
    file: 'garden-1154-deception',
    alt: 'sự lừa gạt',
    senses: [['deception', 'the act of making others believe something false']],
  },
  {
    file: 'garden-1155-polar-ice-cap',
    alt: 'mũ băng ở cực',
    senses: [['polar ice cap', 'the thick layer of ice or snow on the poles']],
  },
  {
    file: 'garden-1156-emphasize',
    alt: 'nhấn mạnh',
    senses: [['emphasize', 'highlight']],
  },
  {
    file: 'garden-1157-put-forth',
    alt: 'đưa ra',
    senses: [['put forth', 'give out, announce the public']],
  },
  {
    file: 'garden-1158-indisputable',
    alt: 'không phải tranh luận',
    senses: [['indisputable', 'so true that does not need to be discussed anymore']],
  },
  {
    file: 'garden-1159-manipulate',
    alt: 'lèo lái',
    senses: [['manipulate', "influence someone's ideas for your own benefit"]],
  },
  {
    file: 'garden-1160-scaremongering',
    alt: 'gieo hoang mang',
    senses: [['scaremongering', 'saying something so as to frighten people']],
  },
  {
    file: 'garden-1161-greenhouse-gas',
    alt: 'khí nhà kính',
    senses: [['greenhouse gas', 'a gas that increases the global temperature']],
  },
  {
    file: 'garden-1162-endangered-species',
    alt: 'loài nguy cấp',
    senses: [['endangered species', 'type of animal in danger of dying out']],
  },
  {
    file: 'garden-1163-concede',
    alt: 'thừa nhận',
    senses: [['concede', "to say that you do not deny something's true"]],
  },
  {
    file: 'garden-1164-autocratic',
    alt: 'độc đoán',
    senses: [['autocratic', 'with total power']],
  },
  {
    file: 'garden-1165-end',
    alt: 'cứu cánh, kết cục',
    senses: [['end', 'result or outcome']],
  },
  {
    file: 'garden-1166-duplicitous',
    alt: 'hai lời',
    senses: [['duplicitous', 'deceiving, dishonest']],
  },
  {
    file: 'garden-1167-in-the-pocket-of',
    alt: 'nằm trong tay ai',
    senses: [['in the pocket of', 'being illegally bribed or paid by someone']],
  },
  {
    file: 'garden-1168-so-called',
    alt: 'cái gọi là',
    senses: [['so-called', 'used to show the name is not really suitable']],
  },
  {
    file: 'garden-1169-climate-change',
    alt: 'biến đổi khí hậu',
    senses: [['climate change', "the change in the world's temperature and weather patterns"]],
  },
  {
    file: 'garden-1170-fossil-fuel',
    alt: 'nhiên liệu hóa thạch',
    senses: [
      ['fossil fuel', 'fuel made with dead animals or plants such as oil, gas, natural gas'],
    ],
  },
  {
    file: 'garden-1171-deforestation',
    alt: 'sự phá rừng',
    senses: [['deforestation', 'the action of cutting down forests']],
  },
  {
    file: 'garden-1172-emission',
    alt: 'sự phát thải',
    senses: [['emission', 'the act of producing gas']],
  },
  {
    file: 'garden-1173-endorse',
    alt: 'tán thành',
    senses: [['endorse', 'support a point of view']],
  },
  {
    file: 'garden-1174-maybe-it-is-time-we',
    alt: 'có lẽ đến lúc chúng ta nên',
    senses: [['maybe it is time we', 'perhaps it is time for us to do something']],
  },
  {
    file: 'garden-1175-don-t-appreciate',
    alt: 'không thích chút nào',
    senses: [["don't appreciate", "don't like"]],
  },
  {
    file: 'garden-1176-where-this-relationship-is-going',
    alt: 'quan hệ này đi tới đâu',
    senses: [['where this (relationship) is going', 'what stage this relationship is in']],
  },
  {
    file: 'garden-1177-we-have-had-our-laughs',
    alt: 'ta cũng đã có những lúc vui',
    senses: [['we have had our (laughs)', 'we have experienced ( our happy days)']],
  },
  {
    file: 'garden-1178-love',
    alt: 'yêu',
    senses: [['love', 'have strong affection to someone']],
  },
  {
    file: 'garden-1179-awesome',
    alt: 'tuyệt vời',
    senses: [['awesome', 'amazing, great']],
  },
  {
    file: 'garden-1180-in-love-with',
    alt: 'đang yêu',
    senses: [['in love with', 'feel strong romantic affection for someone']],
  },
  {
    file: 'garden-1181-can-we-talk',
    alt: 'nói chuyện được không',
    senses: [['can we talk', 'phrase used if one must talk about serious things']],
  },
  {
    file: 'garden-1182-dump-someone',
    alt: 'bỏ ai',
    senses: [['dump (someone)', 'end a relationship with someone']],
  },
  {
    file: 'garden-1183-break-someone-s-heart',
    alt: 'làm ai tan nát cõi lòng',
    senses: [
      ["break (someone's) heart", "hurt someone's feelings very badly; hurt someone emotionally"],
    ],
  },
  {
    file: 'garden-1184-a-heart-to-heart',
    alt: 'buổi nói thật lòng',
    senses: [['a heart to heart', 'a honest, emotional talk']],
  },
  {
    file: 'garden-1185-ex',
    alt: 'người cũ',
    senses: [['ex', 'former boyfriend, girlfriend, husband or wife']],
  },
  {
    file: 'garden-1186-partner',
    alt: 'người bạn đời',
    senses: [['partner', 'a person who you are in a long-term relationship with']],
  },
  {
    file: 'garden-1187-slalom',
    alt: 'đua trượt vượt cọc',
    senses: [['slalom', 'a skiing race where you must go though flags']],
  },
  {
    file: 'garden-1188-champion',
    alt: 'nhà vô địch',
    senses: [['champion', 'winner']],
  },
  {
    file: 'garden-1189-hit-the-slopes',
    alt: 'xuống dốc trượt',
    senses: [['hit the slopes', 'start skiing']],
  },
  {
    file: 'garden-1190-snugly',
    alt: 'khít khao',
    senses: [['snugly', 'fitting very tightly']],
  },
  {
    file: 'garden-1191-snap',
    alt: 'gài tách một cái',
    senses: [['snap', 'make something attach by pressing down']],
  },
  {
    file: 'garden-1192-binding',
    alt: 'khóa gắn ván',
    senses: [['binding', 'a bottom part that attaches the boot to a ski']],
  },
  {
    file: 'garden-1193-goggles',
    alt: 'kính bảo hộ',
    senses: [['goggles', "a pair of glasses used to protect one's eyes"]],
  },
  {
    file: 'garden-1194-glare',
    alt: 'ánh lóa',
    senses: [['glare', 'bright light that is reflected by the snow']],
  },
  {
    file: 'garden-1195-slopes',
    alt: 'sườn dốc trượt',
    senses: [['slopes', 'a space on the mountain which is used for skiing']],
  },
  {
    file: 'garden-1196-mogul',
    alt: 'ụ tuyết',
    senses: [['mogul', 'a bump on a ski hill']],
  },
  {
    file: 'garden-1197-ski-glove',
    alt: 'găng trượt tuyết',
    senses: [['ski glove', 'a covering of hands with each finger separated tha']],
  },
  {
    file: 'garden-1198-snow-plow-turn',
    alt: 'quay kiểu chữ V',
    senses: [['snow-plow turn', 'a slow, easy turn where you make a V with the skis']],
  },
  {
    file: 'garden-1199-carving',
    alt: 'cắt cạnh ván',
    senses: [['carving', 'turn on your skis with your edges']],
  },
  {
    file: 'garden-1200-chairlift',
    alt: 'ghế treo cáp',
    senses: [['chairlift', 'a line of chairs tha moving cable that carries peo']],
  },
  {
    file: 'garden-1201-apres-ski',
    alt: 'tiệc sau buổi trượt',
    senses: [['apres-ski', 'a party or drinks after skiing']],
  },
  {
    file: 'garden-1202-grab-some-freshies',
    alt: 'trượt trên tuyết mới',
    senses: [['grab some freshies', 'ski on the area that has never been skied before']],
  },
  {
    file: 'garden-1203-yard-sale',
    alt: 'té bay đồ',
    senses: [['yard sale', 'falling so hard that you lose all your ski equipment']],
  },
  {
    file: 'garden-1204-catch-some-major-air',
    alt: 'bay cao vút',
    senses: [['catch some major air', 'used to describe a skier jumps really really high']],
  },
  {
    file: 'garden-2449-ambience',
    alt: 'không khí, khung cảnh',
    senses: [['ambience', 'the atmosphere of a place']],
  },
  {
    file: 'garden-2450-distribuitor',
    alt: 'nhà phân phối',
    senses: [['distribuitor', 'a person or business that sells to retail stores']],
  },
  {
    file: 'garden-2451-manufacturer',
    alt: 'nhà sản xuất',
    senses: [['manufacturer', 'a company that makes goods']],
  },
  {
    file: 'garden-2452-break-into',
    alt: 'chen vào, thâm nhập',
    senses: [['break into', 'enter quickly']],
  },
  {
    file: 'garden-2453-spring',
    alt: 'bật ra, mọc lên',
    senses: [['spring', 'To appear or come into being quickly']],
  },
  {
    file: 'garden-2454-exemplify',
    alt: 'thể hiện điển hình',
    senses: [['exemplify', 'sets an example, a demonstration']],
  },
  {
    file: 'garden-2455-trait',
    alt: 'nét đặc trưng',
    senses: [['trait', 'a characteristic feature or quality']],
  },
  {
    file: 'garden-2456-factory',
    alt: 'nhà máy',
    senses: [['factory', 'place where goods are made']],
  },
  {
    file: 'garden-2457-know',
    alt: 'nổi tiếng về',
    senses: [['know', 'famous for, easily recognized']],
  },
  {
    file: 'garden-2458-tariff',
    alt: 'thuế quan',
    senses: [['tariff', 'a tax or amount of money to be paid']],
  },
  {
    file: 'garden-2459-wholesale',
    alt: 'bán sỉ',
    senses: [['wholesale', 'The sale of goods in large quantities.']],
  },
  {
    file: 'garden-2460-red-tape',
    alt: 'thủ tục rườm rà',
    senses: [['red tape', 'procedures required to gain bureaucratic approval']],
  },
  {
    file: 'garden-2461-cutting-corners',
    alt: 'làm tắt cho nhanh',
    senses: [['cutting corners', 'To do something in the easiest or most inexpensive']],
  },
  {
    file: 'garden-2462-hand-down',
    alt: 'truyền lại',
    senses: [['hand down', 'to pass from one family member or generation to th']],
  },
  {
    file: 'garden-2463-haggis',
    alt: 'món haggis',
    senses: [['Haggis', "made of sheep's viscera minced with oatmeal, suet,"]],
  },
  {
    file: 'garden-2464-stuff',
    alt: 'nhồi nhét',
    senses: [['stuff', 'to pack tightly, to cram inside']],
  },
  {
    file: 'garden-2465-angel-investors',
    alt: 'nhà đầu tư thiên thần',
    senses: [
      [
        'Angel Investors',
        'Individuals who back emerging entrepreneurial ventures, usually as a bridge to get from the self-funded stage to the level of business that would both need and attract venture capital.',
      ],
    ],
  },
  {
    file: 'garden-2466-joint-venture',
    alt: 'liên doanh',
    senses: [
      [
        'Joint Venture',
        'A legal entity created by two or more businesses joining together to conduct a specific business enterprise with both parties sharing profits and losses.',
      ],
    ],
  },
  {
    file: 'garden-2467-venture-capital',
    alt: 'vốn đầu tư mạo hiểm',
    senses: [
      [
        'Venture Capital',
        'A form of financing for a company in which the business gives up partial ownership and control of the business in exchange for capital over a limited time frame, usually 3-5 years.',
      ],
    ],
  },
  {
    file: 'garden-2468-merger',
    alt: 'sáp nhập',
    senses: [['Merger', 'A joining together of two previously separate corporations.']],
  },
  {
    file: 'garden-2469-audit',
    alt: 'kiểm toán, rà soát',
    senses: [
      [
        'Audit',
        'an evaluation of a person, organization, system, process, enterprise, project or product.',
      ],
    ],
  },
  {
    file: 'garden-2470-bill',
    alt: 'hóa đơn',
    senses: [['bill', 'a document that shows how much you must pay']],
  },
  {
    file: 'garden-2471-go-halves',
    alt: 'chia đôi',
    senses: [['go halves', 'divide equally']],
  },
  {
    file: 'garden-2472-move-out',
    alt: 'dọn ra',
    senses: [['move out', 'to vacate a residence, cause to leave']],
  },
  {
    file: 'garden-2473-what-i-am-getting-at',
    alt: 'ý tôi muốn nói là',
    senses: [['what I am getting at', 'what I am trying to say']],
  },
  {
    file: 'garden-2474-way-more',
    alt: 'nhiều hơn hẳn',
    senses: [['way more', 'much more, a lot more']],
  },
  {
    file: 'garden-2475-landlord',
    alt: 'chủ cho thuê',
    senses: [['Landlord', 'One that owns and rents land, buildings, or dwelling units.']],
  },
  {
    file: 'garden-2476-lease',
    alt: 'hợp đồng thuê',
    senses: [
      [
        'Lease',
        'A contract granting use or occupation of property during a specified period in exchange for a specified rent.',
      ],
    ],
  },
  {
    file: 'garden-2477-utility',
    alt: 'dịch vụ thiết yếu',
    senses: [
      [
        'Utility',
        'A commodity or service, such as electricity, water, or public transportation, that is provided by a public utility',
      ],
    ],
  },
  {
    file: 'garden-2478-dower',
    alt: 'phần của quả phụ',
    senses: [['Dower', 'The rights of a widow in the property of her husband at his death.']],
  },
  {
    file: 'garden-2479-breach-of-contract',
    alt: 'vi phạm hợp đồng',
    senses: [
      ['Breach Of Contract', 'A legal violation of an established contract between two parties'],
    ],
  },
  {
    file: 'garden-2480-absurd',
    alt: 'vô lý',
    senses: [['absurd', 'ridiculous']],
  },
  {
    file: 'garden-2481-rip-off',
    alt: 'bị chặt giá, bị móc',
    senses: [['rip off', 'be cheated violently;be stolen from']],
  },
  {
    file: 'garden-2482-trustworthy',
    alt: 'đáng tin',
    senses: [['trustworthy', 'reliable, or dependable;worthy of being trusted']],
  },
  {
    file: 'garden-2483-hack',
    alt: 'xâm nhập trái phép',
    senses: [['hack', 'gain unauthorized access to another computer syste']],
  },
  {
    file: 'garden-2484-browse',
    alt: 'xem qua',
    senses: [['browse', 'to inspect something leisurely and casually']],
  },
  {
    file: 'garden-2485-point-system',
    alt: 'hệ điểm tích lũy',
    senses: [['point system', 'a system of evaluation based on awarding points']],
  },
  {
    file: 'garden-2486-credit-card',
    alt: 'thẻ tín dụng',
    senses: [['credit card', 'a plastic card enables the holder to pay on credit']],
  },
  {
    file: 'garden-2487-no-turning-back',
    alt: 'không lùi được nữa',
    senses: [['no turning back', 'not to halt the advance of; no to regret']],
  },
  {
    file: 'garden-2488-electronic-commerce',
    alt: 'thương mại điện tử',
    senses: [
      ['electronic commerce', 'the buying and selling of products or services over the internet'],
    ],
  },
  {
    file: 'garden-2489-search-engine',
    alt: 'máy tìm kiếm',
    senses: [
      [
        'search engine',
        'A program that searches documents for specified keywords and returns a list of the documents where the keywords were found.',
      ],
    ],
  },
  {
    file: 'garden-2490-cod',
    alt: 'thanh toán khi nhận hàng',
    senses: [
      [
        'COD',
        'Charge on Delivery, a payment method that allows you to pay for goods once they have been delivered.',
      ],
    ],
  },
  {
    file: 'garden-2491-wire-transfer',
    alt: 'chuyển khoản',
    senses: [['wire transfer', 'An electronic transfer of funds from one account to another']],
  },
  {
    file: 'garden-2492-webstore',
    alt: 'gian hàng trực tuyến',
    senses: [
      [
        'webstore',
        'A webstore is a website that sells products or services and typically has an online shopping cart associated with it',
      ],
    ],
  },
  {
    file: 'garden-2493-plunge',
    alt: 'cú lao dốc',
    senses: [['plunge', 'a steep and rapid fall']],
  },
  {
    file: 'garden-2494-weigh-in',
    alt: 'góp lời',
    senses: [['weigh in', 'to contribute, especially in a discussion']],
  },
  {
    file: 'garden-2495-profitable',
    alt: 'có lời',
    senses: [['profitable', 'affording gain, benefit, or profit']],
  },
  {
    file: 'garden-2496-yield',
    alt: 'sản lượng, mức sinh lời',
    senses: [['yield', 'the amount of something that is produced']],
  },
  {
    file: 'garden-2497-think-outside-the-box',
    alt: 'nghĩ khác lối thường',
    senses: [['think outside the box', 'take another look at something']],
  },
  {
    file: 'garden-2498-dow-jones-average',
    alt: 'chỉ số Dow Jones',
    senses: [
      [
        'Dow Jones Average',
        'an index that shows how 30 large, publicly-owned companies based in the United States have traded during a standard trading session in the stock market.',
      ],
    ],
  },
  {
    file: 'garden-2499-fortune-500',
    alt: 'danh sách Fortune 500',
    senses: [
      [
        'Fortune 500',
        'an annual list compiled and published by Fortune magazine that ranks the top 500 U.S. closely held and public corporations as ranked by their gross revenue',
      ],
    ],
  },
  {
    file: 'garden-2500-equities',
    alt: 'chứng khoán vốn',
    senses: [
      [
        'Equities',
        'Common and preferred stocks, which represent a share in the ownership of a company.',
      ],
    ],
  },
  {
    file: 'garden-2501-face-value',
    alt: 'giá trị danh nghĩa',
    senses: [['face value', 'The cash denomination of the individual debt instrument.']],
  },
  {
    file: 'garden-2502-initial-public-offering',
    alt: 'đợt chào bán lần đầu',
    senses: [
      ['Initial Public Offering', "A company's first issue of shares to the general public."],
    ],
  },
  {
    file: 'garden-2503-hear',
    alt: 'nghe được',
    senses: [['hear', 'learn something by the ear (usually in surprise)']],
  },
  {
    file: 'garden-2504-gossip',
    alt: 'chuyện đồn đại',
    senses: [['gossip', 'rumor or talk of a personal, sensational nature']],
  },
  {
    file: 'garden-2505-whisper',
    alt: 'thì thầm',
    senses: [['whisper', 'soft speech produced without full voice']],
  },
  {
    file: 'garden-2506-rumor',
    alt: 'tin đồn',
    senses: [['rumor', 'a mixture of truth and untruth passed around']],
  },
  {
    file: 'garden-2507-promotion',
    alt: 'sự thăng cấp',
    senses: [['promotion', 'act of raising in rank or position']],
  },
  {
    file: 'garden-2508-talk',
    alt: 'người miệng rộng',
    senses: [['talk', 'someone who cannot keep a secret']],
  },
  {
    file: 'garden-2509-trust',
    alt: 'kẻ không đáng tin',
    senses: [['trust', 'someone who cannot be trusted']],
  },
  {
    file: 'garden-2510-praise',
    alt: 'khen ngợi',
    senses: [['praise', 'to speak very well about someone']],
  },
  {
    file: 'garden-2511-bad-mouth',
    alt: 'nói xấu',
    senses: [['bad mouth', 'to speak poorly about someone']],
  },
  {
    file: 'garden-2512-lie',
    alt: 'kẻ dối trá',
    senses: [['Lie', 'someone who does not tell the truth']],
  },
  {
    file: 'garden-3649-impression',
    alt: 'ấn tượng mạnh',
    senses: [['impression', 'a strong, favourable, or remarkable effect']],
  },
  {
    file: 'garden-3650-picnic',
    alt: 'buổi dã ngoại',
    senses: [
      [
        'picnic',
        'excursion or outing in which the people carry food with them and share a meal in the open air.',
      ],
    ],
  },
  {
    file: 'garden-3651-hang-on-a-sec',
    alt: 'chờ một giây',
    senses: [['hang on a sec', 'hold on']],
  },
  {
    file: 'garden-3652-wait-ages',
    alt: 'chờ dài cổ',
    senses: [['wait ages', 'wait for a very long time']],
  },
  {
    file: 'garden-3653-hold-up',
    alt: 'bị kẹt lại',
    senses: [['hold up', 'stuck']],
  },
  {
    file: 'garden-3654-i-am-terribly-sorry',
    alt: 'tôi vô cùng xin lỗi',
    senses: [['I am terribly sorry', 'Very sorry']],
  },
  {
    file: 'garden-3655-please-excuse-me',
    alt: 'xin thứ lỗi',
    senses: [['please excuse me', 'pardon']],
  },
  {
    file: 'garden-3656-late',
    alt: 'muộn',
    senses: [['late', 'occurring, coming, or being after the usual or proper time']],
  },
  {
    file: 'garden-3657-absent',
    alt: 'vắng mặt',
    senses: [['absent', 'not in a certain place at a given time']],
  },
  {
    file: 'garden-3658-excuse',
    alt: 'xin lỗi, biện bạch',
    senses: [['excuse', 'to offer an apology for; seek to remove the blame of']],
  },
  {
    file: 'garden-3659-slack',
    alt: 'lơ là',
    senses: [['slack', 'negligent; careless']],
  },
  {
    file: 'garden-3660-dude',
    alt: 'ông bạn',
    senses: [['dude', 'informal way of calling a man']],
  },
  {
    file: 'garden-3661-kick',
    alt: 'độ nặng đô',
    senses: [['kick', 'power']],
  },
  {
    file: 'garden-3662-tab',
    alt: 'hóa đơn ghi nợ',
    senses: [['tab', 'an account of expenses that is required to be paid when wanted.']],
  },
  {
    file: 'garden-3663-wasted',
    alt: 'say mèm',
    senses: [['wasted', 'drunk']],
  },
  {
    file: 'garden-3664-order',
    alt: 'gọi món',
    senses: [['order', 'ask for something']],
  },
  {
    file: 'garden-3665-cosmo',
    alt: 'cocktail cosmo',
    senses: [['cosmo', 'name of a drink']],
  },
  {
    file: 'garden-3666-sex-on-the-beach',
    alt: 'cocktail Sex on the Beach',
    senses: [
      [
        'sex on the beach',
        'alcoholic drink that contains Schnapps, peach Vodka, Cranberry Juice and Orange Juice',
      ],
    ],
  },
  {
    file: 'garden-3667-bloody-mary',
    alt: 'cocktail Bloody Mary',
    senses: [
      [
        'bloody mary',
        'alchoholic drink that contains vodka, tomato juice, Worcestershire sauce,Tabasco sauce, celery stick and ground white pepper',
      ],
    ],
  },
  {
    file: 'garden-3668-hang-over',
    alt: 'dư vị say',
    senses: [['hang over', 'Unpleasant physical effects following the heavy use of alcohol']],
  },
  {
    file: 'garden-3669-bouncer',
    alt: 'bảo vệ quán',
    senses: [
      ['bouncer', 'a person who is employed at a bar or nightclub to eject disorderly persons.'],
    ],
  },
  {
    file: 'garden-3670-disk-jockey',
    alt: 'DJ',
    senses: [
      [
        'disk jockey',
        'a person who selects, plays, and announces records at a nightclub or radio station',
      ],
    ],
  },
  {
    file: 'garden-3671-long-time-no-see',
    alt: 'lâu quá không gặp',
    senses: [['long time no see', 'a greeting phrase used after two friends have not']],
  },
  {
    file: 'garden-3672-same-old-same-old',
    alt: 'vẫn vậy thôi',
    senses: [['same old same old', 'nothing new']],
  },
  {
    file: 'garden-3673-promotion',
    alt: 'thăng chức',
    senses: [['promotion', 'new position']],
  },
  {
    file: 'garden-3674-networking',
    alt: 'mở rộng quan hệ',
    senses: [['networking', 'meeting new people']],
  },
  {
    file: 'garden-3675-demote',
    alt: 'giáng cấp',
    senses: [['demote', 'to reduce to a lower grade, rank, class, or position']],
  },
  {
    file: 'garden-3676-depart',
    alt: 'rời đi',
    senses: [['depart', 'to go away,leave']],
  },
  {
    file: 'garden-3677-blog',
    alt: 'blog',
    senses: [['blog', 'a journal written on-line and accessible to users of the internet']],
  },
  {
    file: 'garden-3678-operator',
    alt: 'nhân viên tổng đài',
    senses: [['operator', 'a person who operates a telephone switchboard']],
  },
  {
    file: 'garden-3679-credit',
    alt: 'tiền còn trong tài khoản',
    senses: [['credit', "the positive balance in a person's mobile phone account"]],
  },
  {
    file: 'garden-3680-payphone',
    alt: 'điện thoại công cộng',
    senses: [['payphone', 'a public telephone operated by coins or a phonecard']],
  },
  {
    file: 'garden-3681-collect-call',
    alt: 'cuộc gọi người nhận trả tiền',
    senses: [['collect call', 'a telephone call that the receiving party is asked to pay for']],
  },
  {
    file: 'garden-3682-network',
    alt: 'mạng điện thoại',
    senses: [['network', 'telephones interconnected by telecommunication equipment or cables']],
  },
  {
    file: 'garden-3683-landline',
    alt: 'máy bàn',
    senses: [['landline', 'a home telephone']],
  },
  {
    file: 'garden-3684-connect',
    alt: 'nối máy',
    senses: [['connect', 'to establish communication between']],
  },
  {
    file: 'garden-3685-reception',
    alt: 'sóng, chất lượng thu',
    senses: [['reception', 'the quality attained in receiving radio or television broadcasts']],
  },
  {
    file: 'garden-3686-costing',
    alt: 'tính giá',
    senses: [['costing', 'charge, make someone pay']],
  },
  {
    file: 'garden-3687-please-note-that',
    alt: 'xin lưu ý rằng',
    senses: [['please note that', 'being informed of something']],
  },
  {
    file: 'garden-3688-quotation',
    alt: 'bảng báo giá',
    senses: [['quotation', 'a statement of the price of an item or service']],
  },
  {
    file: 'garden-3689-play-it-safe',
    alt: 'chọn cách an toàn',
    senses: [['play it safe', 'go with the safest option']],
  },
  {
    file: 'garden-3690-i-am-writing-to',
    alt: 'tôi viết thư này để',
    senses: [['I am writing to', 'introduction']],
  },
  {
    file: 'garden-3691-cargo',
    alt: 'hàng hóa vận chuyển',
    senses: [['cargo', 'freight of a ship, airplane']],
  },
  {
    file: 'garden-3692-link',
    alt: 'đường liên kết',
    senses: [
      [
        'link',
        'a word icon, etc, on which a user may click to move to another part of or different website,document',
      ],
    ],
  },
  {
    file: 'garden-3693-attachment',
    alt: 'tệp đính kèm',
    senses: [
      [
        'attachment',
        'omething attached, as a document added to a letter, or an picture in a email etc',
      ],
    ],
  },
  {
    file: 'garden-3694-etiquette',
    alt: 'phép ứng xử',
    senses: [
      [
        'etiquette',
        'conventional requirements as to social behavior; proprieties of conduct as established in any class or community or for any occasion.',
      ],
    ],
  },
  {
    file: 'garden-3695-contract',
    alt: 'hợp đồng',
    senses: [['contract', 'written agreement between two or more people']],
  },
  {
    file: 'garden-3696-fingers-crossed',
    alt: 'bắt chéo tay cầu may',
    senses: [['fingers crossed', 'hope for luck']],
  },
  {
    file: 'garden-3697-deal',
    alt: 'mức giá thỏa thuận',
    senses: [['deal', 'price']],
  },
  {
    file: 'garden-3698-regard',
    alt: 'lời hỏi thăm',
    senses: [['regard', 'good wishes']],
  },
  {
    file: 'garden-3699-head',
    alt: 'sếp lớn',
    senses: [['head', 'top boss']],
  },
  {
    file: 'garden-3700-hopeful',
    alt: 'đầy hy vọng',
    senses: [['hopeful', 'full of hope; expressing hope']],
  },
  {
    file: 'garden-3701-executive',
    alt: 'cấp điều hành',
    senses: [
      [
        'executive',
        'a person or group of persons having administrative or supervisory authority in an organization',
      ],
    ],
  },
  {
    file: 'garden-3702-sincere',
    alt: 'chân thành',
    senses: [['sincere', 'not hypocritical or deceitful']],
  },
  {
    file: 'garden-3703-stub',
    alt: 'cuống phiếu',
    senses: [['stub', 'for keeping a record of the content of the part filled out and torn away.']],
  },
  {
    file: 'garden-3704-federal',
    alt: 'thuộc liên bang',
    senses: [
      [
        'federal',
        'of or relating to a form of government or a country in which power is divided between one central and several regional governments',
      ],
    ],
  },
  {
    file: 'garden-3705-income',
    alt: 'thu nhập',
    senses: [['income', 'amount of money that you receive']],
  },
  {
    file: 'garden-3706-fund',
    alt: 'quỹ',
    senses: [
      [
        'fund',
        'a sum of money or other resources whose principal or interest is set aside for a specific objective',
      ],
    ],
  },
  {
    file: 'garden-3707-self-explanatory',
    alt: 'tự nó đã rõ',
    senses: [['self-explanatory', 'needing no explanation,obvious']],
  },
  {
    file: 'garden-3708-basic',
    alt: 'cơ bản',
    senses: [['basic', 'elementary or simple']],
  },
  {
    file: 'garden-3709-jargon',
    alt: 'tiếng chuyên ngành',
    senses: [['jargon', 'language peculiar to a particular trade, profession, or group']],
  },
  {
    file: 'garden-3710-welfare',
    alt: 'trợ cấp xã hội',
    senses: [
      [
        'welfare',
        'financial or other assistance to an individual or family from a city, state, or national government',
      ],
    ],
  },
  {
    file: 'garden-3711-deposit',
    alt: 'gửi vào',
    senses: [['deposit', 'to place for safekeeping or in trust']],
  },
  {
    file: 'garden-3712-tax',
    alt: 'thuế',
    senses: [
      [
        'tax',
        'a sum of money demanded by a government for its support or for specific facilities or services',
      ],
    ],
  },
  {
    file: 'garden-1205-bump',
    alt: 'mô đất',
    senses: [['bump', 'small hill']],
  },
  {
    file: 'garden-1206-gnarley',
    alt: 'đỉnh cao',
    senses: [['gnarley', 'awesome, cool (used by ski lovers)']],
  },
  {
    file: 'garden-1207-take-a-spill',
    alt: 'té một cú',
    senses: [['take a spill', 'fall']],
  },
  {
    file: 'garden-1208-that-about-does-it',
    alt: 'thế là xong',
    senses: [['that about does it', "it's finished; it's almost done"]],
  },
  {
    file: 'garden-1209-lodge',
    alt: 'nhà nghỉ khu trượt',
    senses: [['lodge', 'the building that has restaurants and stores on the ski hill']],
  },
  {
    file: 'garden-1210-pow',
    alt: 'tuyết bột',
    senses: [['pow', '(powder) soft, light snow']],
  },
  {
    file: 'garden-1211-avy',
    alt: 'lở tuyết',
    senses: [['avy', '(avalanche) lots of snow falling off the mountain']],
  },
  {
    file: 'garden-1212-liftie',
    alt: 'người trông ghế cáp',
    senses: [['liftie', 'a person who operates the chairlift']],
  },
  {
    file: 'garden-1213-bowl',
    alt: 'lòng chảo',
    senses: [['bowl', 'a steep hill with high sides, shaped like a bowl']],
  },
  {
    file: 'garden-1214-quite-the-noun',
    alt: 'quả là một...',
    senses: [['quite the (noun)', 'used to say it was good']],
  },
  {
    file: 'garden-1215-presentation',
    alt: 'bài trình bày',
    senses: [['presentation', 'speech, demo, a meeting where you present something']],
  },
  {
    file: 'garden-1216-honestly',
    alt: 'thật lòng mà nói',
    senses: [['honestly', 'to tell the truth, frankly speaking']],
  },
  {
    file: 'garden-1217-blow-someone-away',
    alt: 'làm ai nể phục',
    senses: [['blow (someone) away', 'impressed by']],
  },
  {
    file: 'garden-1218-wow-someone',
    alt: 'làm ai trầm trồ',
    senses: [['wow (someone)', 'amaze, impress']],
  },
  {
    file: 'garden-1219-it-was-nothing',
    alt: 'có gì đâu',
    senses: [['it was nothing', 'use to show humbleness']],
  },
  {
    file: 'garden-1220-deserve',
    alt: 'xứng đáng được',
    senses: [['deserve', 'are entitled to']],
  },
  {
    file: 'garden-1221-recognition',
    alt: 'sự ghi công',
    senses: [['recognition', 'praises, credit']],
  },
  {
    file: 'garden-1222-look-back-on',
    alt: 'ngoảnh lại',
    senses: [['look back on', 'recall the past']],
  },
  {
    file: 'garden-1223-improvement',
    alt: 'sự tiến bộ',
    senses: [['improvement', 'advance, progress']],
  },
  {
    file: 'garden-1224-give-someone-a-hand',
    alt: 'phụ ai một tay',
    senses: [['give someone a hand', 'help someone']],
  },
  {
    file: 'garden-1225-wiz',
    alt: 'thần đồng',
    senses: [['wiz', 'genius']],
  },
  {
    file: 'garden-1226-take-on-board',
    alt: 'tiếp thu',
    senses: [['take on board', 'adopt']],
  },
  {
    file: 'garden-1227-feedback',
    alt: 'góp ý',
    senses: [['feedback', "other people's opinions"]],
  },
  {
    file: 'garden-1228-think-though',
    alt: 'nghĩ cho thấu',
    senses: [['think though', 'to carefully consider and think about it']],
  },
  {
    file: 'garden-1229-well-done',
    alt: 'làm tốt lắm',
    senses: [['well done', 'good job']],
  },
  {
    file: 'garden-1230-constructive-criticism',
    alt: 'góp ý mang tính xây dựng',
    senses: [['constructive criticism', 'suggestions for improvement']],
  },
  {
    file: 'garden-1231-recognize',
    alt: 'tuyên dương',
    senses: [['recognize', 'to publicity give special attention to someone for doing a good job']],
  },
  {
    file: 'garden-1232-praise',
    alt: 'lời khen',
    senses: [['praise', 'the action of saying a person did a good job']],
  },
  {
    file: 'garden-1233-encourage',
    alt: 'động viên',
    senses: [['encourage', 'make someone confident; help them do better']],
  },
  {
    file: 'garden-1234-give-credit',
    alt: 'ghi nhận công',
    senses: [['give credit', 'praise given to someone for doing a good job']],
  },
  {
    file: 'garden-1235-in-luck',
    alt: 'may cho anh/chị rồi',
    senses: [['in luck', 'you are lucky right now; we have what you need']],
  },
  {
    file: 'garden-1236-compatible-with',
    alt: 'tương thích với',
    senses: [['compatible with', 'able to work well together']],
  },
  {
    file: 'garden-1237-monthly-rate-plan',
    alt: 'gói trả tháng',
    senses: [['monthly rate plan', 'a program that needs you to pay every month']],
  },
  {
    file: 'garden-1238-activate',
    alt: 'kích hoạt',
    senses: [['activate', 'cause something to start working']],
  },
  {
    file: 'garden-1239-prepaid-rate-plan',
    alt: 'gói trả trước',
    senses: [['prepaid rate plan', 'a prgram where you pay for cell phone time in advance']],
  },
  {
    file: 'garden-1240-throw-in',
    alt: 'tặng kèm',
    senses: [['throw in', 'give something extra for free']],
  },
  {
    file: 'garden-1241-what-is-the-catch',
    alt: 'có bẫy gì ở đây',
    senses: [['what is the catch', 'what is the hidden drawback']],
  },
  {
    file: 'garden-1242-any-time-minutes',
    alt: 'phút gọi giờ nào cũng được',
    senses: [['any time minutes', 'cell phone time you can use at any time']],
  },
  {
    file: 'garden-1243-text-message',
    alt: 'tin nhắn',
    senses: [['text message', 'short messages sent by mobile phone']],
  },
  {
    file: 'garden-1244-unlimited',
    alt: 'không giới hạn',
    senses: [['unlimited', 'with out limit; as much as you want']],
  },
  {
    file: 'garden-1245-evening-and-weekend-minutes',
    alt: 'phút gọi tối và cuối tuần',
    senses: [['evening and weekend minutes', 'cell phone minutes you can use on evenings and wee']],
  },
  {
    file: 'garden-1246-rollover',
    alt: 'chuyển phút sang tháng sau',
    senses: [['rollover', 'allow unused minutes to be used the next month']],
  },
  {
    file: 'garden-1247-handset',
    alt: 'máy điện thoại',
    senses: [['handset', 'mobile phone']],
  },
  {
    file: 'garden-1248-fee',
    alt: 'phí',
    senses: [['fee', 'the amount of money you need to pay']],
  },
  {
    file: 'garden-1249-device',
    alt: 'thiết bị',
    senses: [['device', 'an object or machine made for a specific purpose']],
  },
  {
    file: 'garden-1250-data-package',
    alt: 'gói dữ liệu',
    senses: [['data package', 'a part of a cell phone package that lets you go on the internet']],
  },
  {
    file: 'garden-1251-text',
    alt: 'nhắn tin',
    senses: [['text', 'write and send a text message']],
  },
  {
    file: 'garden-1252-landline',
    alt: 'điện thoại cố định',
    senses: [['landline', 'a phone that attaches to the network by a wire']],
  },
  {
    file: 'garden-1253-sim-card',
    alt: 'thẻ SIM',
    senses: [['SIM card', 'a computer chip you put in your cell phone']],
  },
  {
    file: 'garden-1254-appetizer',
    alt: 'món khai vị',
    senses: [['appetizer', 'little dish people have before meal']],
  },
  {
    file: 'garden-1255-establishment',
    alt: 'cơ sở kinh doanh',
    senses: [['establishment', 'place of business like a restaurant or hotel']],
  },
  {
    file: 'garden-1256-service',
    alt: 'dịch vụ phục vụ',
    senses: [['service', 'work done by someone to serve customers']],
  },
  {
    file: 'garden-1257-order',
    alt: 'phần gọi món',
    senses: [['order', 'the list containing your choices of dishes']],
  },
  {
    file: 'garden-1258-foie-gras',
    alt: 'gan ngỗng béo',
    senses: [['foie gras', 'a food made from the livers of geese']],
  },
  {
    file: 'garden-1259-runny',
    alt: 'loãng nhão',
    senses: [['runny', 'more liquid than expected']],
  },
  {
    file: 'garden-1260-over-seasoned',
    alt: 'nêm quá tay',
    senses: [['over-seasoned', 'too salty']],
  },
  {
    file: 'garden-1261-inedible',
    alt: 'không ăn được',
    senses: [['inedible', 'can not be eaten']],
  },
  {
    file: 'garden-1262-rubbery',
    alt: 'dai như cao su',
    senses: [['rubbery', 'difficult to chew']],
  },
  {
    file: 'garden-1263-overcooked',
    alt: 'nấu quá lửa',
    senses: [['overcooked', 'be cooked overtime']],
  },
  {
    file: 'garden-1264-portion-size',
    alt: 'khẩu phần',
    senses: [['portion size', 'the amount of food that is served to a person']],
  },
  {
    file: 'garden-1265-sliver',
    alt: 'miếng mỏng tí',
    senses: [['sliver', 'a small, thin piece']],
  },
  {
    file: 'garden-1266-make-a-big-deal',
    alt: 'làm to chuyện',
    senses: [['make a big deal', 'get very upset about something small']],
  },
  {
    file: 'garden-1267-comp',
    alt: 'miễn phí cho khách',
    senses: [['comp', 'be given to customers for free']],
  },
  {
    file: 'garden-1268-shell-out',
    alt: 'bỏ tiền ra',
    senses: [['shell out', 'to spend money']],
  },
  {
    file: 'garden-2577-deli',
    alt: 'quầy đồ ăn sẵn',
    senses: [['deli', 'a shop selling ready-to-eat food products']],
  },
  {
    file: 'garden-2578-demand',
    alt: 'ra lệnh gắt',
    senses: [['Demand', 'To aggressively give orders']],
  },
  {
    file: 'garden-2579-distraction',
    alt: 'sự mất tập trung',
    senses: [['Distraction', 'To lose focus']],
  },
  {
    file: 'garden-2580-inconvenient',
    alt: 'bất tiện',
    senses: [['Inconvenient', 'Have bad timing']],
  },
  {
    file: 'garden-2581-decieving',
    alt: 'dối gạt',
    senses: [['Decieving', 'To not be truthful']],
  },
  {
    file: 'garden-2582-expenses',
    alt: 'các khoản chi',
    senses: [['Expenses', 'To be aware of the spending or saving money']],
  },
  {
    file: 'garden-2583-eat-right',
    alt: 'ăn uống lành',
    senses: [['eat right', 'have healthy food']],
  },
  {
    file: 'garden-2584-lifestyle',
    alt: 'lối sống',
    senses: [['lifestyle', 'the way people live']],
  },
  {
    file: 'garden-2585-junk-food',
    alt: 'đồ ăn vặt kém lành',
    senses: [['junk food', 'a high-calorie food and low in nutritional value']],
  },
  {
    file: 'garden-2586-organic',
    alt: 'hữu cơ',
    senses: [['organic', 'without using any chemicals']],
  },
  {
    file: 'garden-2587-green',
    alt: 'lành cho cơ thể',
    senses: [['green', 'healthy to the body']],
  },
  {
    file: 'garden-2588-doughnut',
    alt: 'bánh vòng',
    senses: [['doughnut', 'small ring-shaped friedcakes']],
  },
  {
    file: 'garden-2589-consciousness',
    alt: 'sự để tâm',
    senses: [['Consciousness', 'To be aware of something']],
  },
  {
    file: 'garden-2590-health-nut',
    alt: 'người mê sống lành',
    senses: [['Health Nut', 'Someone concerned with living a healthy lifestyle']],
  },
  {
    file: 'garden-2591-enviromentalist',
    alt: 'người bảo vệ môi trường',
    senses: [['Enviromentalist', 'Someone who is concerned with the enviroment']],
  },
  {
    file: 'garden-2592-support',
    alt: 'ủng hộ',
    senses: [['Support', 'to be of help']],
  },
  {
    file: 'garden-2593-resolution',
    alt: 'quyết tâm',
    senses: [['Resolution', 'The commitment to do something differently or begin to do something']],
  },
  {
    file: 'garden-2594-pitch-in',
    alt: 'xắn tay vào',
    senses: [['pitch in', 'set to work vigorously']],
  },
  {
    file: 'garden-2595-generous',
    alt: 'rộng rãi',
    senses: [['generous', "willing to give away one's money, time, etc."]],
  },
  {
    file: 'garden-2596-donate',
    alt: 'quyên tặng',
    senses: [['donate', 'give something for free to a good cause']],
  },
  {
    file: 'garden-2597-fall-on-hard-times',
    alt: 'lâm vào cảnh khó',
    senses: [['fall on hard times', 'be in a difficult situation']],
  },
  {
    file: 'garden-2598-needy',
    alt: 'người thiếu thốn',
    senses: [['needy', 'people who need practical or emotional support']],
  },
  {
    file: 'garden-2599-hardly',
    alt: 'hầu như không',
    senses: [['hardly', 'almost not']],
  },
  {
    file: 'garden-2600-culinary',
    alt: 'về nấu nướng',
    senses: [['Culinary', 'having to do with the preparation of food']],
  },
  {
    file: 'garden-2601-selfless',
    alt: 'vị tha',
    senses: [['Selfless', 'To be giving of ones time and abilities']],
  },
  {
    file: 'garden-2602-akwardness',
    alt: 'sự khó xử',
    senses: [['akwardness', 'to feel uncomfortable in a situation']],
  },
  {
    file: 'garden-2603-righteous',
    alt: 'chính trực',
    senses: [['Righteous', 'to live by a high code of conduct']],
  },
  {
    file: 'garden-2604-harrassment',
    alt: 'sự quấy rối',
    senses: [['Harrassment', 'to persistently bother someone']],
  },
  {
    file: 'garden-2605-clean-break',
    alt: 'dứt hẳn',
    senses: [['clean break', 'thorough or complete stop in a relationship']],
  },
  {
    file: 'garden-2606-pre-nup',
    alt: 'thỏa thuận tiền hôn nhân',
    senses: [['pre-nup', 'prenuptial agreement;a contract prior to marriage']],
  },
  {
    file: 'garden-2607-custody',
    alt: 'quyền trông giữ',
    senses: [['custody', 'the act of keeping safe or guarding']],
  },
  {
    file: 'garden-2608-concede',
    alt: 'đành nhượng',
    senses: [['concede', 'to acknowledge, often reluctantly, as being true']],
  },
  {
    file: 'garden-2609-drag-this-out',
    alt: 'kéo dài dây dưa',
    senses: [['drag this out', 'proceed for an extended period of time']],
  },
  {
    file: 'garden-2610-go-our-separate-ways',
    alt: 'mỗi người một đường',
    senses: [['go our separate ways', 'set or keep apart in the relationship']],
  },
  {
    file: 'garden-2611-bitter',
    alt: 'hằn học',
    senses: [['Bitter', 'to be angry']],
  },
  {
    file: 'garden-2612-sharing',
    alt: 'sự chia sẻ',
    senses: [['Sharing', 'To equally have possession of something']],
  },
  {
    file: 'garden-2613-civil',
    alt: 'nhã nhặn',
    senses: [['Civil', 'to behave with class']],
  },
  {
    file: 'garden-2614-reconsider',
    alt: 'nghĩ lại',
    senses: [['Reconsider', 'To have second thoughts']],
  },
  {
    file: 'garden-2615-dispute',
    alt: 'tranh chấp',
    senses: [['Dispute', 'to have an arguement']],
  },
  {
    file: 'garden-2616-hold',
    alt: 'tổ chức',
    senses: [['hold', 'to cause to take place']],
  },
  {
    file: 'garden-2617-bib',
    alt: 'khăn yếm',
    senses: [['bib', 'a napkin tied under the chin of baby while eating']],
  },
  {
    file: 'garden-2618-come-in-handy',
    alt: 'dùng được lắm',
    senses: [['come in handy', 'be useful for a certain purpose']],
  },
  {
    file: 'garden-2619-crib',
    alt: 'cũi em bé',
    senses: [['crib', 'baby bed with high sides']],
  },
  {
    file: 'garden-2620-the-baby-be-due',
    alt: 'ngày bé chào đời',
    senses: [['the baby be due', 'expected date of childbirth']],
  },
  {
    file: 'garden-2621-expectation',
    alt: 'điều mong đợi',
    senses: [['Expectation', 'a pre-conceived thought of what could or should happen']],
  },
  {
    file: 'garden-2622-gratitude',
    alt: 'lòng biết ơn',
    senses: [['Gratitude', 'To be overly thankful']],
  },
  {
    file: 'garden-2623-surprise',
    alt: 'điều bất ngờ',
    senses: [['Surprise', 'To have something happen unexpectedly']],
  },
  {
    file: 'garden-2624-necessity',
    alt: 'thứ thiết yếu',
    senses: [['Necessity', 'To must have something']],
  },
  {
    file: 'garden-2625-practical',
    alt: 'thiết thực',
    senses: [['Practical', 'something which fits a certain need']],
  },
  {
    file: 'garden-2626-floor-lamp',
    alt: 'đèn cây',
    senses: [['floor lamp', 'a tall lamp with a base that stands on the floor']],
  },
  {
    file: 'garden-2627-armoire',
    alt: 'tủ áo lớn',
    senses: [['armoire', 'a large wardrobe or cabinet']],
  },
  {
    file: 'garden-2628-dresser',
    alt: 'tủ ngăn kéo',
    senses: [['dresser', 'a set of shelves usually used for holding clothes']],
  },
  {
    file: 'garden-2629-nightstand',
    alt: 'tủ đầu giường',
    senses: [['nightstand', 'a small table or stand placed at a bedside']],
  },
  {
    file: 'garden-2630-love-seat',
    alt: 'ghế đôi',
    senses: [['love seat', 'small sofa that seats two people']],
  },
  {
    file: 'garden-2631-recliner',
    alt: 'ghế ngả',
    senses: [['recliner', 'an armchair that can be reclined']],
  },
  {
    file: 'garden-2632-while-you-are-at-it',
    alt: 'tiện thể luôn',
    senses: [['while you are at it', 'during the time you are there']],
  },
  {
    file: 'garden-2633-sectional',
    alt: 'sofa ghép modul',
    senses: [['Sectional', 'one large couch with different sections']],
  },
  {
    file: 'garden-2634-coffee-table',
    alt: 'bàn trà',
    senses: [['coffee table', 'A table that is set in the middle of a living room']],
  },
  {
    file: 'garden-2635-bar-stools',
    alt: 'ghế quầy bar',
    senses: [['bar stools', 'Chairs that are placed at a bar']],
  },
  {
    file: 'garden-2636-family-room',
    alt: 'phòng sinh hoạt chung',
    senses: [['family room', 'the room where the family spends time together']],
  },
  {
    file: 'garden-2637-go-through',
    alt: 'soi lại từng phần',
    senses: [['go through', 'look at (something) in a careful way']],
  },
  {
    file: 'garden-2638-ignition',
    alt: 'bộ đề, ổ khởi động',
    senses: [['ignition', 'a device to start up the car']],
  },
  {
    file: 'garden-2639-spark-plug',
    alt: 'bugi',
    senses: [['spark plug', 'electrical device that ignites the gas by electric']],
  },
  {
    file: 'garden-2640-starter-motor',
    alt: 'mô-tơ đề',
    senses: [['starter motor', 'an electric motor for starting an engine']],
  },
  {
    file: 'garden-1269-hard-earned',
    alt: 'mồ hôi nước mắt',
    senses: [['hard earned', 'money you work hard for']],
  },
  {
    file: 'garden-1270-a-bad-aftertaste',
    alt: 'hậu vị dở',
    senses: [['a bad aftertaste', 'a bad second taste']],
  },
  {
    file: 'garden-1271-bitter',
    alt: 'đắng',
    senses: [['bitter', 'a strong, unpleasant taste that is opposite of sweet']],
  },
  {
    file: 'garden-1272-rank',
    alt: 'nồng khét',
    senses: [['rank', 'a strong, unpleasant smell']],
  },
  {
    file: 'garden-1273-rancid',
    alt: 'hôi dầu, trở mùi',
    senses: [['rancid', 'a rotten taste or smell']],
  },
  {
    file: 'garden-1274-unappealing',
    alt: 'chẳng hấp dẫn',
    senses: [['unappealing', 'not appealing; not attractive or tasty']],
  },
  {
    file: 'garden-1275-gory-details',
    alt: 'chi tiết cặn kẽ',
    senses: [['gory details', 'all the small details']],
  },
  {
    file: 'garden-1276-lay-it-on-me',
    alt: 'nói thẳng đi',
    senses: [['lay it on me', 'tell me the bad news']],
  },
  {
    file: 'garden-1277-plunge',
    alt: 'lao dốc',
    senses: [['plunge', 'drop down suddenly and quickly']],
  },
  {
    file: 'garden-1278-disastrous',
    alt: 'thảm hại',
    senses: [['disastrous', 'very bad; having bad results']],
  },
  {
    file: 'garden-1279-in-terms-of',
    alt: 'về mặt',
    senses: [['in terms of', 'regarding, about']],
  },
  {
    file: 'garden-1280-be-overstocked',
    alt: 'tồn hàng quá nhiều',
    senses: [['(be) overstocked', 'having too many things to sell']],
  },
  {
    file: 'garden-1281-be-overstaffed',
    alt: 'thừa nhân sự',
    senses: [['(be) overstaffed', 'have too many employees']],
  },
  {
    file: 'garden-1282-inventory',
    alt: 'lượng hàng tồn',
    senses: [['inventory', 'the amount of products you have to sell']],
  },
  {
    file: 'garden-1283-get-rid-of',
    alt: 'dẹp bỏ',
    senses: [['get rid of', 'remove or take away something that is annoying']],
  },
  {
    file: 'garden-1284-redundancies',
    alt: 'các đợt cắt giảm',
    senses: [['redundancies', 'layoffs; ending employment of staff for money reasons']],
  },
  {
    file: 'garden-1285-shoulder-the-cost',
    alt: 'gánh chi phí',
    senses: [['shoulder the cost', 'be responsible for the cost']],
  },
  {
    file: 'garden-1286-govern',
    alt: 'cai quản',
    senses: [['govern', 'rule']],
  },
  {
    file: 'garden-1287-for-crying-out-loud',
    alt: 'trời đất ơi',
    senses: [['for crying out loud', 'used to express anger or annoyance']],
  },
  {
    file: 'garden-1288-chapter-elven',
    alt: 'phá sản theo chương 11',
    senses: [['chapter elven', 'bankruptcy; owing more money than you can pay']],
  },
  {
    file: 'garden-1289-quality-control',
    alt: 'kiểm soát chất lượng',
    senses: [
      ['quality control', 'the process of controlling the quality of production (quality control)'],
    ],
  },
  {
    file: 'garden-1290-broke',
    alt: 'cháy túi',
    senses: [['broke', 'having no money( informal)']],
  },
  {
    file: 'garden-1291-hit-rock-bottom',
    alt: 'xuống tận đáy',
    senses: [['hit rock bottom', 'The lowest possible level or absolute bottom']],
  },
  {
    file: 'garden-1292-margin',
    alt: 'biên lợi nhuận',
    senses: [['margin', 'the minimum return below which an enterprise becomes unprofitable']],
  },
  {
    file: 'garden-1293-revenue',
    alt: 'doanh thu',
    senses: [['revenue', 'the entire amount of income before any deductions are made']],
  },
  {
    file: 'garden-1294-skyrocket',
    alt: 'tăng vọt',
    senses: [['skyrocket', 'cause to rise rapidly and suddenly']],
  },
  {
    file: 'garden-1295-ups-and-downs',
    alt: 'lúc thăng lúc trầm',
    senses: [['ups and downs', 'good times and bad times']],
  },
  {
    file: 'garden-1296-break-up',
    alt: 'chia tay',
    senses: [['break up', 'end the romantic relationship']],
  },
  {
    file: 'garden-1297-work-out',
    alt: 'giải quyết được',
    senses: [['work out', 'solve, overcome']],
  },
  {
    file: 'garden-1298-get-through',
    alt: 'vượt qua',
    senses: [['get through', 'solve, overcome']],
  },
  {
    file: 'garden-1299-stick-together',
    alt: 'sát cánh bên nhau',
    senses: [['stick together', 'stay together and help each other']],
  },
  {
    file: 'garden-1300-call-off',
    alt: 'hủy, hoãn',
    senses: [['call off', 'to cancel or postpone']],
  },
  {
    file: 'garden-1301-settle-down',
    alt: 'an cư lập nghiệp',
    senses: [['settle down', 'to begin living a stable and orderly life']],
  },
  {
    file: 'garden-1302-cohabit',
    alt: 'sống chung',
    senses: [
      [
        'cohabit',
        'to live together in a sexual relationship, especially when not legally married.',
      ],
    ],
  },
  {
    file: 'garden-1303-propose',
    alt: 'cầu hôn',
    senses: [['propose', 'To form or make a proposal, especially of marriage.']],
  },
  {
    file: 'garden-1304-cheat-on',
    alt: 'ngoại tình',
    senses: [['cheat on', "be sexually unfaithful to one's partner in marriage"]],
  },
  {
    file: 'garden-1305-sign-up-for',
    alt: 'đăng ký',
    senses: [['sign up for', 'officially put your name on a list for something']],
  },
  {
    file: 'garden-1306-major',
    alt: 'chuyên ngành',
    senses: [['major', 'the field one studies in university']],
  },
  {
    file: 'garden-1307-credit',
    alt: 'tín chỉ',
    senses: [['credit', 'points you count towards your degree in university']],
  },
  {
    file: 'garden-1308-schedule',
    alt: 'thời khóa biểu',
    senses: [['schedule', 'timetable; list of appointments and times']],
  },
  {
    file: 'garden-1309-tuition',
    alt: 'học phí',
    senses: [['tuition', 'educational fees']],
  },
  {
    file: 'garden-1310-enroll',
    alt: 'nhập học',
    senses: [['enroll', "To place one's name on a roll or register; sign up"]],
  },
  {
    file: 'garden-1311-essay',
    alt: 'bài luận',
    senses: [['essay', 'a short piece of writing that argues one point of view']],
  },
  {
    file: 'garden-1312-term-paper',
    alt: 'tiểu luận cuối kỳ',
    senses: [['term paper', 'a long piece of writing you must write at the end of a course']],
  },
  {
    file: 'garden-1313-midterm',
    alt: 'thi giữa kỳ',
    senses: [['midterm', 'a exam or big test given halfway though the course']],
  },
  {
    file: 'garden-1314-finals',
    alt: 'thi cuối kỳ',
    senses: [['finals', 'the last exams at the end of a semister']],
  },
  {
    file: 'garden-1315-aficionado',
    alt: 'tín đồ',
    senses: [['aficionado', 'an enthusiastic admirer or follower; a fan.']],
  },
  {
    file: 'garden-1316-main-man',
    alt: 'cánh tay phải',
    senses: [['main man', 'my right hand man, my important helper']],
  },
  {
    file: 'garden-1317-cash',
    alt: 'tiền mặt',
    senses: [['cash', 'money in the form of bills or coins']],
  },
  {
    file: 'garden-1318-par',
    alt: 'par, chuẩn gậy',
    senses: [['par', 'the number of strokes considered necessary to complete']],
  },
  {
    file: 'garden-1319-hazard',
    alt: 'chướng ngại',
    senses: [['hazard', 'an obstacle, such as some water, found on a golf course']],
  },
  {
    file: 'garden-1320-hole-in-one',
    alt: 'đánh một gậy vào lỗ',
    senses: [['hole in one', 'using only one shot to put the ball in the hole']],
  },
  {
    file: 'garden-1321-tee-off',
    alt: 'phát bóng',
    senses: [['tee off', 'hit the ball for the first time on a hole']],
  },
  {
    file: 'garden-1322-caddie',
    alt: 'người phục vụ sân golf',
    senses: [['caddie', 'person who carries the golf clubs and gives advice']],
  },
  {
    file: 'garden-1323-driver',
    alt: 'gậy phát xa',
    senses: [['driver', 'the club you use to hit the ball long distances']],
  },
  {
    file: 'garden-1324-swing',
    alt: 'cú vung gậy',
    senses: [['swing', 'the action of hitting the golf ball']],
  },
  {
    file: 'garden-1325-not-someone-s-day',
    alt: 'bữa nay không phải ngày của mình',
    senses: [["not (someone's) day", 'not a good day for that person']],
  },
  {
    file: 'garden-1326-bogey',
    alt: 'bogey',
    senses: [['bogey', 'score that is one higher than it should be in golf']],
  },
  {
    file: 'garden-1327-make-par',
    alt: 'đạt chuẩn par',
    senses: [['make par', 'get the score you should for a certain hole']],
  },
  {
    file: 'garden-1328-birdie',
    alt: 'birdie',
    senses: [['birdie', 'one point lower than the score you should get']],
  },
  {
    file: 'garden-1329-shot',
    alt: 'cú đánh',
    senses: [['shot', 'the action of hitting the ball']],
  },
  {
    file: 'garden-1330-hard-time',
    alt: 'lúc chật vật',
    senses: [['hard time', 'a difficult time doing something; difficulty']],
  },
  {
    file: 'garden-1331-putt',
    alt: 'cú gạt bóng',
    senses: [
      [
        'putt',
        'light golf stroke made on the putting green in an effort to place the ball into the hole.',
      ],
    ],
  },
  {
    file: 'garden-1332-green',
    alt: 'thảm cỏ quanh lỗ',
    senses: [['green', 'an area of short cut grass around the hole on a golf course']],
  },
  {
    file: 'garden-2641-crank',
    alt: 'đề máy',
    senses: [['crank', 'to start (an engine, motor, etc.)']],
  },
  {
    file: 'garden-2642-engine',
    alt: 'động cơ',
    senses: [['engine', 'the device which helps cars getting running']],
  },
  {
    file: 'garden-2643-accelerator',
    alt: 'chân ga',
    senses: [['accelerator', 'a pedal that controls the throttle valve']],
  },
  {
    file: 'garden-2644-carburetor',
    alt: 'bộ hòa khí',
    senses: [['carburetor', 'mixes air with gasoline vapor prior to explosion']],
  },
  {
    file: 'garden-2645-to-stall',
    alt: 'chết máy',
    senses: [['to stall', "when a car's engine will not start"]],
  },
  {
    file: 'garden-2646-brakes',
    alt: 'phanh',
    senses: [['brakes', 'the mechanism which stops the car']],
  },
  {
    file: 'garden-2647-gas-tank',
    alt: 'bình xăng',
    senses: [['gas tank', "the tank which carries the car's gasoline"]],
  },
  {
    file: 'garden-2648-seat-belt',
    alt: 'dây an toàn',
    senses: [['seat belt', 'the strap which protects from an accident']],
  },
  {
    file: 'garden-2649-tow-truck',
    alt: 'xe cứu hộ',
    senses: [['tow truck', 'a service which repairs or retrieves a broken car']],
  },
  {
    file: 'garden-2650-mumbo-jumbo',
    alt: 'lời rối rắm khó hiểu',
    senses: [['mumbo jumbo', 'unintelligible or incomprehensible language']],
  },
  {
    file: 'garden-2651-heat-up',
    alt: 'nóng lên',
    senses: [['heat up', 'gain heat or get hot']],
  },
  {
    file: 'garden-2652-preserve',
    alt: 'giữ gìn',
    senses: [['preserve', 'maintain in safety from injury, peril, or harm']],
  },
  {
    file: 'garden-2653-boonies',
    alt: 'vùng hẻo hút',
    senses: [['boonies', 'rural country or jungle']],
  },
  {
    file: 'garden-2654-sustainability',
    alt: 'tính bền vững',
    senses: [['sustainability', 'keep in existence and maintain']],
  },
  {
    file: 'garden-2655-feasible',
    alt: 'khả thi',
    senses: [['feasible', 'capable of being done with means at hand']],
  },
  {
    file: 'garden-2656-refit',
    alt: 'thay bộ phận mới',
    senses: [['refit', 'add new parts']],
  },
  {
    file: 'garden-2657-refit',
    alt: 'tân trang lại',
    senses: [['refit', 'prepare and equip for additional use']],
  },
  {
    file: 'garden-2658-resource',
    alt: 'tài nguyên',
    senses: [['resource', 'available source of wealth']],
  },
  {
    file: 'garden-2659-car-pool',
    alt: 'đi xe chung',
    senses: [['car pool', 'share the car with others to work']],
  },
  {
    file: 'garden-2660-going-green',
    alt: 'sống xanh',
    senses: [['going green', 'the term used for being more environmentally friendly']],
  },
  {
    file: 'garden-2661-energy-star',
    alt: 'nhãn Energy Star',
    senses: [['energy star', 'a label given to efficient appliances.']],
  },
  {
    file: 'garden-2662-realization',
    alt: 'sự chợt nhận ra',
    senses: [['realization', 'to come to a sudden conclusion']],
  },
  {
    file: 'garden-2663-skeptic',
    alt: 'người hoài nghi',
    senses: [['skeptic', 'a person who questions popular thought']],
  },
  {
    file: 'garden-2664-alternatives',
    alt: 'các phương án thay thế',
    senses: [['alternatives', 'to replace something with something of equal use']],
  },
  {
    file: 'garden-2665-facial-hair',
    alt: 'râu trên mặt',
    senses: [['facial hair', 'hair on the face']],
  },
  {
    file: 'garden-2666-beard',
    alt: 'râu',
    senses: [['beard', "the hair growing on the lower part of a man's face"]],
  },
  {
    file: 'garden-2667-mustache',
    alt: 'râu mép',
    senses: [['mustache', 'an unshaved growth of hair on the upper lip']],
  },
  {
    file: 'garden-2668-goatee',
    alt: 'râu chóp',
    senses: [['goatee', 'a small chin beard trimmed into a point']],
  },
  {
    file: 'garden-2669-thick',
    alt: 'dày',
    senses: [['thick', 'not thin;great in extent from the surface']],
  },
  {
    file: 'garden-2670-why-yes',
    alt: 'ồ có chứ',
    senses: [['why yes', 'as a matter of fact']],
  },
  {
    file: 'garden-2671-sketch-artist',
    alt: 'họa sĩ vẽ theo lời kể',
    senses: [['Sketch Artist', 'A person who can draw a face from instruction']],
  },
  {
    file: 'garden-2672-razor',
    alt: 'dao cạo',
    senses: [['razor', 'a sharp instrument used to shave a beard']],
  },
  {
    file: 'garden-2673-shaving-cream',
    alt: 'kem cạo râu',
    senses: [['Shaving cream', 'a lather applied to the face for a smooth shave']],
  },
  {
    file: 'garden-2674-hair-clippers',
    alt: 'tông đơ',
    senses: [['Hair Clippers', 'An electric machine that cuts hair']],
  },
  {
    file: 'garden-2675-muttonchops',
    alt: 'tóc mai dài kiểu quai nón',
    senses: [['Muttonchops', 'Sideburns that are long and extend towards the corner of the mouth']],
  },
  {
    file: 'garden-2676-forensics',
    alt: 'pháp y, khoa học hình sự',
    senses: [['forensics', 'scientific tests used in the investigation of crime']],
  },
  {
    file: 'garden-2677-identify',
    alt: 'xác định danh tính',
    senses: [['identify', 'discover and define']],
  },
  {
    file: 'garden-2678-strand',
    alt: 'một sợi',
    senses: [['strand', 'a single length of']],
  },
  {
    file: 'garden-2679-accomplice',
    alt: 'đồng phạm',
    senses: [['accomplice', 'a person who helps another in committing a crime']],
  },
  {
    file: 'garden-2680-reconstruct',
    alt: 'dựng lại hiện trường',
    senses: [['reconstruct', 'form a picture of a crime by piecing together evidence']],
  },
  {
    file: 'garden-2681-give-it-to-me-straight',
    alt: 'nói thẳng cho tôi biết',
    senses: [['Give it to me straight', 'tell me something directly and honestly']],
  },
  {
    file: 'garden-2682-suspect',
    alt: 'nghi ngờ',
    senses: [['suspect', 'think something is false']],
  },
  {
    file: 'garden-2683-yellow-tape',
    alt: 'dây vàng phong tỏa',
    senses: [['yellow tape', 'A tape used by police to block off a crime scene']],
  },
  {
    file: 'garden-2684-crime-scene-investigator',
    alt: 'điều tra viên hiện trường',
    senses: [['Crime Scene Investigator', 'The person in charge of collecting evidence']],
  },
  {
    file: 'garden-2685-trespasser',
    alt: 'kẻ xâm nhập',
    senses: [['Trespasser', 'A person who illegally enters private property']],
  },
  {
    file: 'garden-2686-destruction-of-property',
    alt: 'phá hoại tài sản',
    senses: [['Destruction of property', 'The physical damage of private property']],
  },
  {
    file: 'garden-2687-run-through',
    alt: 'rà lại một lượt',
    senses: [['run through', 'rehearse quickly']],
  },
  {
    file: 'garden-2688-snoop',
    alt: 'dò xét',
    senses: [['snoop', 'pry into the private affairs of others']],
  },
  {
    file: 'garden-2689-outta',
    alt: 'ra khỏi',
    senses: [['outta', 'out of']],
  },
  {
    file: 'garden-2690-slammer',
    alt: 'nhà đá',
    senses: [['slammer', 'a prison or jail']],
  },
  {
    file: 'garden-2691-intel',
    alt: 'tin tình báo',
    senses: [['intel', 'short for intelligence;information or instructions']],
  },
  {
    file: 'garden-2692-lookout',
    alt: 'người canh đường',
    senses: [['lookout', 'person who watches and warns if there is danger']],
  },
  {
    file: 'garden-2693-go-ahead',
    alt: 'cái gật đầu',
    senses: [['go-ahead', 'permission to do something']],
  },
  {
    file: 'garden-2694-rendezvous',
    alt: 'điểm hẹn',
    senses: [['rendezvous', 'a meeting planned at a certain time and place']],
  },
  {
    file: 'garden-2695-hitch',
    alt: 'trục trặc',
    senses: [['hitch', 'mistake;an unforeseen obstacle']],
  },
  {
    file: 'garden-2696-for-pete-s-sake',
    alt: 'trời ạ',
    senses: [['for Pete’s sake', 'a phrase used to express frustration']],
  },
  {
    file: 'garden-2697-forgetful',
    alt: 'hay quên',
    senses: [['forgetful', 'someone who forgets details very easily']],
  },
  {
    file: 'garden-2698-details',
    alt: 'chi tiết',
    senses: [['details', 'specific and important information']],
  },
  {
    file: 'garden-2699-misdirection',
    alt: 'đánh lạc hướng',
    senses: [['misdirection', 'to give the impression of one act but do another']],
  },
  {
    file: 'garden-2700-unreliable',
    alt: 'không đáng cậy',
    senses: [['unreliable', 'a person who cannot be trusted to do what is asked']],
  },
  {
    file: 'garden-2701-raise',
    alt: 'gây quỹ, nâng lên',
    senses: [['raise', 'increase in size, quantity, or worth']],
  },
  {
    file: 'garden-2702-door-to-door',
    alt: 'gõ từng nhà',
    senses: [['door to door', 'from one house to the next']],
  },
  {
    file: 'garden-2703-driveway',
    alt: 'đường vào nhà',
    senses: [['driveway', 'short private road from a street to a house']],
  },
  {
    file: 'garden-2704-sponsor',
    alt: 'tài trợ',
    senses: [['sponsor', 'agree to pay for an event or activity']],
  },
  {
    file: 'garden-3777-refund',
    alt: 'hoàn lại',
    senses: [['refund', 'To give back, especially money; return or repay:']],
  },
  {
    file: 'garden-3778-thanksgiving',
    alt: 'Lễ Tạ Ơn',
    senses: [['Thanksgiving', 'a holiday']],
  },
  {
    file: 'garden-3779-tradition',
    alt: 'truyền thống',
    senses: [['tradition', 'special way of doing things that is accepted by a']],
  },
  {
    file: 'garden-3780-celebrate',
    alt: 'ăn mừng',
    senses: [['celebrate', 'hold a feast in memorial of']],
  },
  {
    file: 'garden-3781-religious',
    alt: 'sùng đạo',
    senses: [['religious', 'exhibiting religion, faithful, devout']],
  },
  {
    file: 'garden-3782-persecution',
    alt: 'sự bức hại',
    senses: [
      [
        'persecution',
        'to exterminate, drive away, or subjugate a people because of their religion, race, or beliefs',
      ],
    ],
  },
  {
    file: 'garden-3783-befriend',
    alt: 'kết thân',
    senses: [['befriend', 'to make friends or become friendly with']],
  },
  {
    file: 'garden-3784-native',
    alt: 'người bản địa',
    senses: [['native', 'of indigenous origin']],
  },
  {
    file: 'garden-3785-harvest',
    alt: 'vụ thu hoạch',
    senses: [['harvest', 'the gathering of crops']],
  },
  {
    file: 'garden-3786-gravy',
    alt: 'nước sốt thịt',
    senses: [['gravy', 'sauce for meat, potatoes']],
  },
  {
    file: 'garden-3787-turkey',
    alt: 'gà tây',
    senses: [['turkey', 'a large American bird similar to the chicken']],
  },
  {
    file: 'garden-3788-cranberry',
    alt: 'quả nam việt quất',
    senses: [['Cranberry', 'a firm, sour, edible, red berry']],
  },
  {
    file: 'garden-3789-pilgrim',
    alt: 'người Hành hương',
    senses: [
      [
        'Pilgrim',
        'the English settlers of New England, who celebrated the "First Thanksgiving" with the Natives',
      ],
    ],
  },
  {
    file: 'garden-3790-cider',
    alt: 'rượu táo',
    senses: [['Cider', 'a fermented beverage made from apple juice']],
  },
  {
    file: 'garden-3791-cornucopia',
    alt: 'sừng đầy ắp',
    senses: [
      [
        'Cornucopia',
        'a hollow, horn-shaped wicker basket filled with various kinds of festive fruit and vegetables',
      ],
    ],
  },
  {
    file: 'garden-3792-yam',
    alt: 'khoai lang ruột cam',
    senses: [
      [
        'Yam',
        "specifically its orange-fleshed cultivars, often marketed as 'yams' in North America and as 'kumara' in New Zealand",
      ],
    ],
  },
  {
    file: 'garden-3793-vacation',
    alt: 'đi nghỉ',
    senses: [['vacation', 'have holidays']],
  },
  {
    file: 'garden-3794-jealous',
    alt: 'ganh tị',
    senses: [
      [
        'jealous',
        "feeling resentment against someone because of that person's rivalry, success, or advantages",
      ],
    ],
  },
  {
    file: 'garden-3795-floor',
    alt: 'tầng',
    senses: [['floor', 'one of the many levels of a building']],
  },
  {
    file: 'garden-3796-take-care',
    alt: 'lo liệu',
    senses: [['take care', 'deal with']],
  },
  {
    file: 'garden-3797-for-sure',
    alt: 'chắc chắn rồi',
    senses: [['for sure', 'phrase of agreement']],
  },
  {
    file: 'garden-3798-envy',
    alt: 'sự ganh tị',
    senses: [
      ['envy', "a feeling of discontent with regard to another's advantages, success, possessions"],
    ],
  },
  {
    file: 'garden-3799-rat-race',
    alt: 'vòng xoáy cơm áo',
    senses: [['rat race', 'endless pursuit with little reward or purpose such as job.']],
  },
  {
    file: 'garden-3800-mid-life-crisis',
    alt: 'khủng hoảng tuổi trung niên',
    senses: [
      [
        'mid life crisis',
        'period of dramatic self-doubt that is felt by some individuals in the "middle years" or middle age of life',
      ],
    ],
  },
  {
    file: 'garden-3801-report',
    alt: 'bản báo cáo',
    senses: [['report', 'written document that provides information about a persons achievements']],
  },
  {
    file: 'garden-3802-grade',
    alt: 'bậc điểm',
    senses: [
      ['grade', 'a position or degree in a scale, as of quality, rank, size, or progression'],
    ],
  },
  {
    file: 'garden-3803-subject',
    alt: 'môn học',
    senses: [['subject', 'a branch of knowledge as a course of study']],
  },
  {
    file: 'garden-3804-mark',
    alt: 'điểm số',
    senses: [['mark', 'a symbol used in rating conduct, proficiency, attainment']],
  },
  {
    file: 'garden-3805-achievement',
    alt: 'thành tích',
    senses: [['achievement', 'something that has been done or accomplished']],
  },
  {
    file: 'garden-3806-satisfactory',
    alt: 'đạt yêu cầu',
    senses: [['satisfactory', 'fulfilling all demands or requirements']],
  },
  {
    file: 'garden-3807-exam',
    alt: 'kỳ thi',
    senses: [['exam', 'formal test taken at the end of a course']],
  },
  {
    file: 'garden-3808-pass',
    alt: 'đậu',
    senses: [['pass', 'to complete successfully']],
  },
  {
    file: 'garden-3809-fail',
    alt: 'rớt',
    senses: [
      [
        'fail',
        'to receive less than the passing grade or mark in an examination, class, or course of study',
      ],
    ],
  },
  {
    file: 'garden-3810-distinction',
    alt: 'danh hiệu ưu tú',
    senses: [['distinction', 'special honour, recognition']],
  },
  {
    file: 'garden-3811-award',
    alt: 'phần thưởng',
    senses: [['award', 'something awarded, such as a prize or medal']],
  },
  {
    file: 'garden-3812-principal',
    alt: 'hiệu trưởng',
    senses: [['principal', 'the head or director of a school']],
  },
  {
    file: 'garden-3813-try-on',
    alt: 'mặc thử',
    senses: [['try on', 'try on, to put clothing in order to judge its appearance and fit']],
  },
  {
    file: 'garden-3814-tight',
    alt: 'chật',
    senses: [['tight', 'affording little or no extra room; fitting closely']],
  },
  {
    file: 'garden-3815-fit',
    alt: 'vừa',
    senses: [['fit', 'to go into or through a particular space']],
  },
  {
    file: 'garden-3816-love-handles',
    alt: 'ngấn mỡ hông',
    senses: [['love handles', 'bulges of fat at the sides of the waist.']],
  },
  {
    file: 'garden-3817-show',
    alt: 'cho thấy, lộ ra',
    senses: [['show', 'get someone to pay attention']],
  },
  {
    file: 'garden-3818-change',
    alt: 'thay ra',
    senses: [['change', 'to remove and replace']],
  },
  {
    file: 'garden-3819-wear',
    alt: 'mặc',
    senses: [['wear', 'to have on the body']],
  },
  {
    file: 'garden-3820-denim',
    alt: 'vải bò',
    senses: [['denim', 'cotton for jeans, overalls, and other work and leisure garments']],
  },
  {
    file: 'garden-3821-appropriate',
    alt: 'phù hợp',
    senses: [
      ['appropriate', 'suitable or fitting for a particular purpose, person, occasion, etc'],
    ],
  },
  {
    file: 'garden-3822-conference',
    alt: 'buổi họp',
    senses: [['conference', 'a formal meeting where many people talk about ideas']],
  },
  {
    file: 'garden-3823-report',
    alt: 'bản báo cáo',
    senses: [['report', 'written document that provides information about something']],
  },
  {
    file: 'garden-3824-discuss',
    alt: 'bàn về',
    senses: [['discuss', 'talk about']],
  },
  {
    file: 'garden-3825-quarter',
    alt: 'quý',
    senses: [['quarter', 'one fourth of a calendar or fiscal year']],
  },
  {
    file: 'garden-3826-budget',
    alt: 'ngân sách',
    senses: [['budget', 'money available to spend']],
  },
  {
    file: 'garden-3827-advertise',
    alt: 'quảng cáo',
    senses: [
      ['advertise', 'to announce or praise in order to raise awarness in a product or service'],
    ],
  },
  {
    file: 'garden-3828-marketing',
    alt: 'tiếp thị',
    senses: [['marketing', 'act of buying or selling in a market']],
  },
  {
    file: 'garden-3829-publish',
    alt: 'công bố',
    senses: [['publish', 'to issue publicly the work of']],
  },
  {
    file: 'garden-3830-segment',
    alt: 'phân khúc',
    senses: [['segment', 'a different group']],
  },
  {
    file: 'garden-3831-graph',
    alt: 'biểu đồ',
    senses: [
      [
        'graph',
        'a diagram representing a system of connections or interrelations among two or more things',
      ],
    ],
  },
  {
    file: 'garden-3832-bakery',
    alt: 'tiệm bánh',
    senses: [['bakery', 'store that bakes and sells bread and pastries']],
  },
  {
    file: 'garden-3833-loaf',
    alt: 'ổ bánh',
    senses: [['loaf', 'any shaped or moulded mass of food']],
  },
  {
    file: 'garden-3834-slice',
    alt: 'cắt lát',
    senses: [['slice', 'cut into thin slices']],
  },
  {
    file: 'garden-3835-wheat',
    alt: 'lúa mì',
    senses: [['wheat', 'the grain of of some grasses, used in making flour, pasta, etc']],
  },
  {
    file: 'garden-3836-bread',
    alt: 'bánh mì',
    senses: [['bread', 'a kind of food made of flour']],
  },
  {
    file: 'garden-3837-muffin',
    alt: 'bánh muffin',
    senses: [['muffin', 'a small cake']],
  },
  {
    file: 'garden-3838-blueberry',
    alt: 'việt quất',
    senses: [['blueberry', 'the edible, usually bluish berry of various shrubs']],
  },
  {
    file: 'garden-3839-rye',
    alt: 'lúa mạch đen',
    senses: [['rye', 'a widely cultivated cereal grass']],
  },
  {
    file: 'garden-3840-total',
    alt: 'tổng cộng',
    senses: [['total', 'complete amount']],
  },
  {
    file: 'garden-4561-human',
    alt: 'con người, thuộc về con người',
    senses: [['human', 'relating to people']],
  },
  {
    file: 'garden-4562-list',
    alt: 'danh sách',
    senses: [['list', 'a set of things written one below another']],
  },
  {
    file: 'garden-4563-local',
    alt: 'địa phương, ở gần đây',
    senses: [['local', 'from the area near you']],
  },
  {
    file: 'garden-4564-answer',
    alt: 'trả lời; nghe máy',
    senses: [['answer', 'reply to a question or a call']],
  },
  {
    file: 'garden-4565-control',
    alt: 'sự kiểm soát',
    senses: [['control', 'the power to direct or manage']],
  },
  {
    file: 'garden-4566-wear',
    alt: 'mặc, đội, đeo',
    senses: [['wear', 'have clothes on your body']],
  },
  {
    file: 'garden-4567-sit',
    alt: 'ngồi',
    senses: [['sit', 'rest on a seat']],
  },
  {
    file: 'garden-4568-wife',
    alt: 'vợ',
    senses: [['wife', 'the woman someone is married to']],
  },
  {
    file: 'garden-4569-story',
    alt: 'câu chuyện',
    senses: [['story', 'an account of events, real or made up']],
  },
  {
    file: 'garden-4570-catch',
    alt: 'bắt, chụp',
    senses: [['catch', 'take hold of something moving']],
  },
  {
    file: 'garden-4571-certainly',
    alt: 'chắc chắn rồi, tất nhiên',
    senses: [['certainly', 'without doubt; of course']],
  },
  {
    file: 'garden-4572-ready',
    alt: 'sẵn sàng',
    senses: [['ready', 'prepared to do something']],
  },
  {
    file: 'garden-4573-program',
    alt: 'chương trình',
    senses: [['program', 'a set of instructions a computer runs']],
  },
  {
    file: 'garden-4574-agree',
    alt: 'đồng ý',
    senses: [['agree', 'have the same opinion; say yes']],
  },
  {
    file: 'garden-4575-teach',
    alt: 'dạy',
    senses: [['teach', 'show someone how to do something']],
  },
  {
    file: 'garden-4576-field',
    alt: 'cánh đồng; sân (thể thao)',
    senses: [['field', 'an open area of land']],
  },
  {
    file: 'garden-4577-win',
    alt: 'thắng',
    senses: [['win', 'come first in a game or contest']],
  },
  {
    file: 'garden-4578-allow',
    alt: 'cho phép',
    senses: [['allow', 'let someone do something']],
  },
  {
    file: 'garden-4579-hit',
    alt: 'đánh, đập',
    senses: [['hit', 'strike with your hand or an object']],
  },
  {
    file: 'garden-4580-reduce',
    alt: 'giảm, cắt giảm',
    senses: [['reduce', 'make smaller or less']],
  },
  {
    file: 'garden-4581-heart',
    alt: 'tim, trái tim',
    senses: [['heart', 'the organ that pumps blood']],
  },
  {
    file: 'garden-4582-size',
    alt: 'cỡ, kích thước',
    senses: [['size', 'how big something is']],
  },
  {
    file: 'garden-4583-forward',
    alt: 'về phía trước',
    senses: [['forward', 'toward the front or the future']],
  },
  {
    file: 'garden-4584-practice',
    alt: 'luyện tập',
    senses: [['practice', 'do something often to get better']],
  },
  {
    file: 'garden-4585-percent',
    alt: 'phần trăm',
    senses: [['percent', 'one part in every hundred']],
  },
  {
    file: 'garden-4586-focus',
    alt: 'tập trung',
    senses: [['focus', 'give your attention to one thing']],
  },
  {
    file: 'garden-4587-listen',
    alt: 'nghe, lắng nghe',
    senses: [['listen', 'pay attention to sound or speech']],
  },
  {
    file: 'garden-4588-finish',
    alt: 'làm xong, hoàn thành',
    senses: [['finish', 'come to the end of doing something']],
  },
  {
    file: 'garden-4589-black',
    alt: 'đen, màu đen',
    senses: [['black', 'of the darkest color']],
  },
  {
    file: 'garden-4590-myself',
    alt: 'bản thân tôi, chính tôi',
    senses: [['myself', 'used for "I" as the object or for emphasis']],
  },
  {
    file: 'garden-4591-age',
    alt: 'tuổi',
    senses: [['age', 'how old someone is']],
  },
  {
    file: 'garden-4592-marry',
    alt: 'cưới, kết hôn',
    senses: [['marry', 'become husband and wife']],
  },
  {
    file: 'garden-4593-wonder',
    alt: 'tự hỏi, không biết là',
    senses: [['wonder', 'want to know; ask yourself']],
  },
  {
    file: 'garden-4594-evidence',
    alt: 'bằng chứng',
    senses: [['evidence', 'something that shows a thing is true']],
  },
  {
    file: 'garden-4595-tomorrow',
    alt: 'ngày mai',
    senses: [['tomorrow', 'the day after today']],
  },
  {
    file: 'garden-4596-color',
    alt: 'màu, màu sắc',
    senses: [['color', 'red, blue, green, etc.']],
  },
  {
    file: 'garden-4597-film',
    alt: 'phim, bộ phim',
    senses: [['film', 'a movie']],
  },
  {
    file: 'garden-4598-drop',
    alt: 'làm rơi, đánh rơi',
    senses: [['drop', 'let something fall']],
  },
  {
    file: 'garden-4599-beautiful',
    alt: 'đẹp, xinh đẹp',
    senses: [['beautiful', 'very pleasant to look at']],
  },
  {
    file: 'garden-4600-music',
    alt: 'âm nhạc, nhạc',
    senses: [['music', 'sounds arranged to be pleasant']],
  },
  {
    file: 'garden-4601-chance',
    alt: 'cơ hội, dịp',
    senses: [['chance', 'an opportunity to do something']],
  },
  {
    file: 'garden-4602-suppose',
    alt: 'cho là, chắc là',
    senses: [['suppose', 'think something is probably true']],
  },
  {
    file: 'garden-4603-movie',
    alt: 'phim, bộ phim',
    senses: [['movie', 'a story shown on a screen']],
  },
  {
    file: 'garden-4604-die',
    alt: 'chết',
    senses: [['die', 'stop living']],
  },
  {
    file: 'garden-4605-bed',
    alt: 'giường',
    senses: [['bed', 'a piece of furniture for sleeping']],
  },
  {
    file: 'garden-4606-suggest',
    alt: 'gợi ý, đề nghị',
    senses: [['suggest', 'put forward an idea or plan']],
  },
  {
    file: 'garden-4607-picture',
    alt: 'bức ảnh, tấm hình',
    senses: [['picture', 'a photograph']],
  },
  {
    file: 'garden-4608-card',
    alt: 'thẻ; thiệp',
    senses: [['card', 'a small flat piece of plastic or paper']],
  },
  {
    file: 'garden-4609-sense',
    alt: 'lý lẽ, ý nghĩa',
    senses: [['sense', 'a reasonable meaning; good judgment']],
  },
  {
    file: 'garden-4610-difficult',
    alt: 'khó, khó khăn',
    senses: [['difficult', 'not easy to do or understand']],
  },
  {
    file: 'garden-4611-yourself',
    alt: 'bản thân bạn, chính bạn',
    senses: [['yourself', 'used for "you" as the object or for emphasis']],
  },
  {
    file: 'garden-4612-evening',
    alt: 'buổi tối',
    senses: [['evening', 'the end of the day and early night']],
  },
  {
    file: 'garden-4613-fit',
    alt: 'vừa, vừa vặn',
    senses: [['fit', 'be the right size or shape']],
  },
  {
    file: 'garden-4614-measure',
    alt: 'đo',
    senses: [['measure', 'find the size or amount of something']],
  },
  {
    file: 'garden-4615-subject',
    alt: 'chủ đề, đề tài',
    senses: [['subject', 'the thing being talked about']],
  },
  {
    file: 'garden-4616-son',
    alt: 'con trai',
    senses: [['son', 'a male child of a parent']],
  },
  {
    file: 'garden-4617-town',
    alt: 'thị trấn, thành phố',
    senses: [['town', 'a place where people live, smaller than a city']],
  },
  {
    file: 'garden-4618-floor',
    alt: 'sàn nhà',
    senses: [['floor', 'the surface you walk on indoors']],
  },
  {
    file: 'garden-4619-sometimes',
    alt: 'đôi khi, thỉnh thoảng',
    senses: [['sometimes', 'at some times but not always']],
  },
  {
    file: 'garden-4620-guess',
    alt: 'đoán, chắc là',
    senses: [['guess', 'think something without being sure']],
  },
  {
    file: 'garden-4621-travel',
    alt: 'đi du lịch, đi lại',
    senses: [['travel', 'go on a trip to other places']],
  },
  {
    file: 'garden-4622-animal',
    alt: 'động vật, con vật',
    senses: [['animal', 'a living creature that is not a plant']],
  },
  {
    file: 'garden-4623-note',
    alt: 'lời nhắn, ghi chú',
    senses: [['note', 'a short written message']],
  },
  {
    file: 'garden-4624-act',
    alt: 'cư xử, hành động',
    senses: [['act', 'behave in a certain way']],
  },
  {
    file: 'garden-1333-break',
    alt: 'độ lệch đường bóng',
    senses: [['break', "the action of a ball moving away from it's straight path"]],
  },
  {
    file: 'garden-1334-sand-trap',
    alt: 'hố cát',
    senses: [
      [
        'sand trap',
        'a hazard on a golf course consisting of a depression partly filled with sand.',
      ],
    ],
  },
  {
    file: 'garden-1335-iron',
    alt: 'gậy sắt',
    senses: [['iron', 'golf a club with an angled metal head']],
  },
  {
    file: 'garden-1336-clog',
    alt: 'bị tắc dần',
    senses: [['clog', 'slowly forming a block in something']],
  },
  {
    file: 'garden-1337-blockage',
    alt: 'chỗ nghẽn',
    senses: [['blockage', 'something that stops another thing from passing through']],
  },
  {
    file: 'garden-1338-shut-off',
    alt: 'tắt, ngắt',
    senses: [['shut off', 'to cause a machine to stop operating']],
  },
  {
    file: 'garden-1339-falling-apart',
    alt: 'rệu rã',
    senses: [['falling apart', 'slowly break']],
  },
  {
    file: 'garden-1340-leak',
    alt: 'rò rỉ',
    senses: [['leak', 'liquid or gas escaping from its containter through']],
  },
  {
    file: 'garden-1341-plumber',
    alt: 'thợ sửa ống nước',
    senses: [['plumber', 'plumber']],
  },
  {
    file: 'garden-1342-flush',
    alt: 'xả nước',
    senses: [['flush', 'to cause water to clean a toilet']],
  },
  {
    file: 'garden-1343-plunger',
    alt: 'cây thông cầu',
    senses: [['plunger', 'a tool for unclogging toilets']],
  },
  {
    file: 'garden-1344-suspect',
    alt: 'đoán là',
    senses: [['suspect', 'have an idea about the reason for something']],
  },
  {
    file: 'garden-1345-foreign',
    alt: 'vật lạ',
    senses: [['foreign', "something that doesn't belong"]],
  },
  {
    file: 'garden-1346-overflow',
    alt: 'trào ra',
    senses: [['overflow', 'to flow over the edge of something']],
  },
  {
    file: 'garden-1347-rusty',
    alt: 'gỉ sét',
    senses: [['rusty', 'covered with a reddish brown color']],
  },
  {
    file: 'garden-1348-drain',
    alt: 'xả cạn',
    senses: [['drain', 'to remove liquid from something by letting it flow']],
  },
  {
    file: 'garden-1349-faucet',
    alt: 'vòi nước',
    senses: [['faucet', 'a device that controls the flow that comes out of']],
  },
  {
    file: 'garden-1350-shutting-off',
    alt: 'việc ngắt máy',
    senses: [['shutting off', 'to cause a machine to stop operating']],
  },
  {
    file: 'garden-1351-pump',
    alt: 'máy bơm',
    senses: [['pump', 'a machine that moves liquid from one place to another']],
  },
  {
    file: 'garden-1352-burst',
    alt: 'vỡ tung',
    senses: [['burst', 'break apart suddenly']],
  },
  {
    file: 'garden-1353-tap',
    alt: 'vòi bồn rửa',
    senses: [['tap', 'the part of the sink that water comes out of']],
  },
  {
    file: 'garden-1354-appliance',
    alt: 'đồ điện gia dụng',
    senses: [['appliance', 'an electric machine with a special purpose']],
  },
  {
    file: 'garden-1355-flood',
    alt: 'ngập nước',
    senses: [['flood', "water coming into a place where it shouldn't"]],
  },
  {
    file: 'garden-1356-backed-up',
    alt: 'ùn tắc',
    senses: [['backed up', "blocked so you can't move forward"]],
  },
  {
    file: 'garden-1357-get-tied-up',
    alt: 'bị vướng việc',
    senses: [['get tied up', 'became busy; unable to leave']],
  },
  {
    file: 'garden-1358-running-late',
    alt: 'sắp trễ rồi',
    senses: [['running late', 'going to be late']],
  },
  {
    file: 'garden-1359-run-over',
    alt: 'quá giờ',
    senses: [['run over', 'to go beyond a limit']],
  },
  {
    file: 'garden-1360-stuck-in-traffic',
    alt: 'mắc kẹt xe',
    senses: [
      ['stuck in traffic', 'so may cars on the road that you can not drive or move forward'],
    ],
  },
  {
    file: 'garden-1361-in-a-sec',
    alt: 'một giây thôi',
    senses: [['in a sec', 'soon']],
  },
  {
    file: 'garden-1362-huge',
    alt: 'bự tổ chảng',
    senses: [['huge', 'very big']],
  },
  {
    file: 'garden-1363-traffic-jam',
    alt: 'tắc đường',
    senses: [['traffic jam', 'a lot of cars stopped from moving']],
  },
  {
    file: 'garden-1364-pileup',
    alt: 'vụ đâm liên hoàn',
    senses: [['pileup', 'an accident where many cars crash into each other']],
  },
  {
    file: 'garden-1365-punctual',
    alt: 'đúng giờ',
    senses: [['punctual', 'the quality of always being on time']],
  },
  {
    file: 'garden-1366-behind-schedule',
    alt: 'chậm lịch',
    senses: [['behind schedule', 'later than planed; late']],
  },
  {
    file: 'garden-1367-sleep-in',
    alt: 'ngủ nướng',
    senses: [['sleep in', 'sleep later than planned']],
  },
  {
    file: 'garden-1368-tardiness',
    alt: 'tính hay trễ',
    senses: [['tardiness', 'the quality of often being late']],
  },
  {
    file: 'garden-1369-hustle',
    alt: 'nhanh chân lên',
    senses: [['hustle', 'move very quickly']],
  },
  {
    file: 'garden-1370-dweeb',
    alt: 'thằng đần dở',
    senses: [['dweeb', 'nerd, loser']],
  },
  {
    file: 'garden-1371-to-get-with',
    alt: 'cặp với',
    senses: [['to get with', 'to be romantic with (slang)']],
  },
  {
    file: 'garden-1372-airhead',
    alt: 'đầu rỗng',
    senses: [['airhead', 'a silly or stupid person']],
  },
  {
    file: 'garden-1373-wicked',
    alt: 'đỉnh',
    senses: [['wicked', 'very good (slang)']],
  },
  {
    file: 'garden-1374-loaded',
    alt: 'giàu nứt',
    senses: [['loaded', 'rich']],
  },
  {
    file: 'garden-1375-butt-ugly',
    alt: 'xấu không tả',
    senses: [['butt ugly', 'very ugly']],
  },
  {
    file: 'garden-1376-ride',
    alt: 'xế',
    senses: [['ride', 'car (slang)']],
  },
  {
    file: 'garden-1377-dude',
    alt: 'gã, ông bạn',
    senses: [['dude', 'man (slang)']],
  },
  {
    file: 'garden-1378-fresh',
    alt: 'mới toanh, ngầu',
    senses: [['fresh', 'new, cool (slang)']],
  },
  {
    file: 'garden-1379-bad-to-the-bones',
    alt: 'ngầu tới xương',
    senses: [['bad to the bones', 'completely cool']],
  },
  {
    file: 'garden-1380-psych',
    alt: 'giỡn thôi',
    senses: [['psych', 'just kidding; I was joking']],
  },
  {
    file: 'garden-1381-have-a-cow',
    alt: 'làm dữ lên',
    senses: [['have a cow', 'get angry']],
  },
  {
    file: 'garden-1382-411',
    alt: 'thông tin',
    senses: [['411', 'information']],
  },
  {
    file: 'garden-1383-take-a-chill-pill',
    alt: 'hạ nhiệt cái đi',
    senses: [['take a chill pill', 'relax; chill out']],
  },
  {
    file: 'garden-1384-jock',
    alt: 'tay thể thao',
    senses: [['jock', 'a male who plays a lot of sport']],
  },
  {
    file: 'garden-1385-jet',
    alt: 'biến cho lẹ',
    senses: [['jet', 'leave a place quickly']],
  },
  {
    file: 'garden-1386-bite-me',
    alt: 'dẹp đi',
    senses: [['bite me', "leave me alone; go away; I don't care"]],
  },
  {
    file: 'garden-1387-got-a-little-out-of-hand',
    alt: 'hơi quá đà',
    senses: [['got a little out of hand', 'become out of control']],
  },
  {
    file: 'garden-1388-hit',
    alt: 'ghé, tới',
    senses: [['hit', 'to go to (a place)']],
  },
  {
    file: 'garden-1389-turned-out',
    alt: 'hóa ra là',
    senses: [['turned out', 'to happen a certain way']],
  },
  {
    file: 'garden-1390-tell-me-about-it',
    alt: 'nói làm gì nữa',
    senses: [['tell me about it', 'I agree; I understand']],
  },
  {
    file: 'garden-1391-naseous',
    alt: 'nôn nao',
    senses: [['naseous', 'feel like you are going to vomit']],
  },
  {
    file: 'garden-1392-threw-up',
    alt: 'đã nôn',
    senses: [['threw up', 'vomit']],
  },
  {
    file: 'garden-1393-dehydrated',
    alt: 'mất nước',
    senses: [['dehydrated', 'lacking water']],
  },
  {
    file: 'garden-1394-pounding',
    alt: 'nhức bưng bưng',
    senses: [['pounding', 'to beat loudly and quickly']],
  },
  {
    file: 'garden-1395-wasted',
    alt: 'say quắc cần câu',
    senses: [['wasted', 'very drunk (slang)']],
  },
  {
    file: 'garden-1396-barf',
    alt: 'nôn ọe',
    senses: [['barf', 'to vomit']],
  },
  {
    file: 'garden-2513-pick-your-poison',
    alt: 'tùy ý mà chọn',
    senses: [['pick your poison', 'select whatever you like']],
  },
  {
    file: 'garden-2514-pick-up',
    alt: 'mua về',
    senses: [['pick up', 'buy']],
  },
  {
    file: 'garden-2515-roast',
    alt: 'nướng lò',
    senses: [['roast', 'cook with dry heat']],
  },
  {
    file: 'garden-2516-activist',
    alt: 'nhà hoạt động',
    senses: [['activist', 'advocating or engaged in activism']],
  },
  {
    file: 'garden-2517-well-i-ll-be',
    alt: 'ồ lạ thật',
    senses: [["well I'll be", 'used to refer to show surprise']],
  },
  {
    file: 'garden-2518-home-cooking',
    alt: 'cơm nhà',
    senses: [['home cooking', 'A meal prepared at home']],
  },
  {
    file: 'garden-2519-alcohol',
    alt: 'rượu',
    senses: [['alcohol', 'An intoxicating drink']],
  },
  {
    file: 'garden-2520-nervous',
    alt: 'bồn chồn',
    senses: [['nervous', 'to be uncomfortable(usually emotionally)']],
  },
  {
    file: 'garden-2521-frighten',
    alt: 'làm ai sợ',
    senses: [['frighten', 'to scare someone']],
  },
  {
    file: 'garden-2522-chastise',
    alt: 'mắng mỏ',
    senses: [['chastise', 'to scold someone']],
  },
  {
    file: 'garden-2523-such-a',
    alt: 'đến mức là',
    senses: [['such a', 'so extreme a degree']],
  },
  {
    file: 'garden-2524-cheat',
    alt: 'gian, chơi gian',
    senses: [['cheat', 'to deceive by trickery']],
  },
  {
    file: 'garden-2525-my-turn',
    alt: 'tới lượt tôi',
    senses: [['my turn', 'my opportunity to do something']],
  },
  {
    file: 'garden-2526-jail',
    alt: 'nhà tù',
    senses: [['jail', 'place where prisoners are kept']],
  },
  {
    file: 'garden-2527-can-i',
    alt: 'tôi có thể... không',
    senses: [['can I', 'used to ask for permissions']],
  },
  {
    file: 'garden-2528-banker',
    alt: 'người giữ tiền',
    senses: [['banker', 'the player in charge of the bank in gambling games']],
  },
  {
    file: 'garden-2529-bank-teller',
    alt: 'giao dịch viên ngân hàng',
    senses: [['Bank Teller', 'A person who works for the bank']],
  },
  {
    file: 'garden-2530-crook',
    alt: 'kẻ trộm cắp',
    senses: [['Crook', 'A person who steals(usually things of value)']],
  },
  {
    file: 'garden-2531-permission',
    alt: 'sự cho phép',
    senses: [['Permission', 'To accept a request']],
  },
  {
    file: 'garden-2532-gambling',
    alt: 'cờ bạc',
    senses: [['Gambling', 'A game of odds']],
  },
  {
    file: 'garden-2533-collect',
    alt: 'nhận lấy',
    senses: [['Collect', 'to receive something of yours']],
  },
  {
    file: 'garden-2534-reside',
    alt: 'cư trú',
    senses: [['reside', 'live in a place permanently']],
  },
  {
    file: 'garden-2535-sound',
    alt: 'minh mẫn, lành mạnh',
    senses: [['sound', 'free from disease or injury ;in good condition']],
  },
  {
    file: 'garden-2536-hereby',
    alt: 'nay bằng văn bản này',
    senses: [['hereby', 'by means of or as a result of this']],
  },
  {
    file: 'garden-2537-last-will-and-testament',
    alt: 'di chúc',
    senses: [['last will and testament', "a paper made to settle property after one's death"]],
  },
  {
    file: 'garden-2538-remains',
    alt: 'di hài',
    senses: [['remains', 'the body of a dead person']],
  },
  {
    file: 'garden-2539-summit',
    alt: 'đỉnh cao nhất',
    senses: [['summit', 'the highest point;top']],
  },
  {
    file: 'garden-2540-estate',
    alt: 'di sản, khối tài sản',
    senses: [['estate', 'everything you own;all your assets']],
  },
  {
    file: 'garden-2541-appoint',
    alt: 'chỉ định',
    senses: [['appoint', 'choose someone to do a particular job']],
  },
  {
    file: 'garden-2542-affix',
    alt: 'ký kèm, đính vào',
    senses: [['affix', 'add or append']],
  },
  {
    file: 'garden-2543-subscribe',
    alt: 'ký tên vào cuối',
    senses: [['subscribe', 'to sign at the end of the will or contract']],
  },
  {
    file: 'garden-2544-spouse',
    alt: 'vợ hoặc chồng',
    senses: [['spouse', "a person's partner in marriage"]],
  },
  {
    file: 'garden-2545-revoke',
    alt: 'thu hồi, hủy',
    senses: [['revoke', 'cancel']],
  },
  {
    file: 'garden-2546-responsiblity',
    alt: 'trách nhiệm',
    senses: [['Responsiblity', 'to be held accountable']],
  },
  {
    file: 'garden-2547-directions',
    alt: 'các chỉ dẫn',
    senses: [['Directions', 'A set of actions']],
  },
  {
    file: 'garden-2548-residence',
    alt: 'nơi ở',
    senses: [['Residence', "A person's house or dwelling"]],
  },
  {
    file: 'garden-3841-cheesecake',
    alt: 'bánh phô mai',
    senses: [['cheesecake', 'a type of cake']],
  },
  {
    file: 'garden-3842-cake',
    alt: 'bánh ngọt',
    senses: [['cake', 'a baked dessert']],
  },
  {
    file: 'garden-3843-sausage-roll',
    alt: 'bánh cuộn xúc xích',
    senses: [['sausage roll', 'a roll of sausage meat in pastry']],
  },
  {
    file: 'garden-3844-pavlova',
    alt: 'bánh pavlova',
    senses: [['pavlova', 'a meringue cake topped with whipped cream and fruit']],
  },
  {
    file: 'garden-3845-pie',
    alt: 'bánh nhân',
    senses: [['pie', 'a baked food having a filling of fruit, meat, pudding']],
  },
  {
    file: 'garden-3846-chop',
    alt: 'chặt',
    senses: [['chop', 'to cut or sever with a quick, heavy blow or a series of blows']],
  },
  {
    file: 'garden-3847-bake',
    alt: 'nướng lò',
    senses: [['bake', 'to cook by dry heat in an oven or on heated metal or stones']],
  },
  {
    file: 'garden-3848-medium',
    alt: 'người gọi hồn',
    senses: [
      [
        'medium',
        'a person through whom the spirits of the dead are alleged to be able to contact the living.',
      ],
    ],
  },
  {
    file: 'garden-3849-gifted',
    alt: 'có thiên bẩm',
    senses: [['gifted', 'having great special talent or ability']],
  },
  {
    file: 'garden-3850-psychic',
    alt: 'nhạy cảm siêu nhiên',
    senses: [
      ['psychic', 'sensitive to influences or forces of a nonphysical or supernatural nature.'],
    ],
  },
  {
    file: 'garden-3851-historic',
    alt: 'thuộc lịch sử',
    senses: [
      ['historic', 'of, pertaining to, treating, or characteristic of history or past events'],
    ],
  },
  {
    file: 'garden-3852-practice',
    alt: 'hành nghề, luyện tập',
    senses: [['practice', 'to do or perform (something) repeatedly']],
  },
  {
    file: 'garden-3853-tarot',
    alt: 'lá bài tarot',
    senses: [
      [
        'tarot',
        'any of a set of 22 playing cards bearing allegorical representations, used for fortunetelling',
      ],
    ],
  },
  {
    file: 'garden-3854-ash',
    alt: 'tro',
    senses: [['ash', 'the powdery residue of matter that remains after burning']],
  },
  {
    file: 'garden-3855-superstition',
    alt: 'sự mê tín',
    senses: [['superstition', 'irrational fear of what is unknown or mysterious']],
  },
  {
    file: 'garden-3856-hocus-pocus-mumbo-jumbo',
    alt: 'trò bùa chú vớ vẩn',
    senses: [['hocus pocus mumbo jumbo', 'foolish religious reverence, ritual, or incantation']],
  },
  {
    file: 'garden-3857-talent',
    alt: 'tài năng',
    senses: [['talent', 'a special natural ability or aptitude']],
  },
  {
    file: 'garden-3858-far-fetched',
    alt: 'xa vời khó tin',
    senses: [['far fetched', 'improbable']],
  },
  {
    file: 'garden-3859-voodoo',
    alt: 'bùa voodoo',
    senses: [['voodoo', 'black magic; sorcery']],
  },
  {
    file: 'garden-3860-gypsie',
    alt: 'người Digan',
    senses: [['gypsie', 'a member of a people scattered throughout Europe and North America']],
  },
  {
    file: 'garden-3861-pouring',
    alt: 'mưa như trút',
    senses: [
      [
        'pouring',
        'flowing or falling, as from one container to another, or into, over, or on something',
      ],
    ],
  },
  {
    file: 'garden-3862-romantic',
    alt: 'lãng mạn',
    senses: [['romantic', 'relating to a feeling of love between a couple']],
  },
  {
    file: 'garden-3863-definitely',
    alt: 'chắc chắn rồi',
    senses: [['definitely', 'certainly']],
  },
  {
    file: 'garden-3864-in-my-opinion',
    alt: 'theo tôi thì',
    senses: [['in my opinion', 'way to express your opinion']],
  },
  {
    file: 'garden-3865-raincheck',
    alt: 'hẹn dịp khác',
    senses: [
      [
        'raincheck',
        'an offered or requested postponement of an invitation until a more convenient',
      ],
    ],
  },
  {
    file: 'garden-3866-cute',
    alt: 'dễ thương',
    senses: [['cute', 'pleasingly pretty']],
  },
  {
    file: 'garden-3867-drizzle',
    alt: 'mưa lất phất',
    senses: [['drizzle', 'to rain gently and steadily in fine drops']],
  },
  {
    file: 'garden-3868-cancel',
    alt: 'hủy',
    senses: [['cancel', 'to decide or announce that a planned event will not take place']],
  },
  {
    file: 'garden-3869-voicemail',
    alt: 'hộp thư thoại',
    senses: [
      ['voicemail', 'an electronic system enabling the recording and storage of voice messages.'],
    ],
  },
  {
    file: 'garden-3870-record',
    alt: 'ghi lại',
    senses: [['record', 'set down in writing or voice or the like']],
  },
  {
    file: 'garden-3871-basically',
    alt: 'về cơ bản',
    senses: [['basically', 'essentially,fundamentally']],
  },
  {
    file: 'garden-3872-service',
    alt: 'dịch vụ',
    senses: [['service', 'the supplying or a supplier of something required by the public.']],
  },
  {
    file: 'garden-3873-fundamentally',
    alt: 'về căn bản',
    senses: [['fundamentally', 'a foundation or basis; basic']],
  },
  {
    file: 'garden-3874-repair',
    alt: 'sửa chữa',
    senses: [['repair', 'to restore to a good or sound condition after decay or damage']],
  },
  {
    file: 'garden-3875-available',
    alt: 'có thể liên lạc',
    senses: [['available', 'accessible']],
  },
  {
    file: 'garden-3876-tape',
    alt: 'băng ghi',
    senses: [['tape', 'a ribbon of material used to record sound, images,data']],
  },
  {
    file: 'garden-3877-static',
    alt: 'tiếng nhiễu',
    senses: [
      [
        'static',
        'atmospheric electricity interfering with radar, radio, the sending and receiving of wireless messages',
      ],
    ],
  },
  {
    file: 'garden-3878-anatomy',
    alt: 'giải phẫu cơ thể',
    senses: [['anatomy', 'the trunk of the body from the neck to the abdomen']],
  },
  {
    file: 'garden-3879-organ',
    alt: 'cơ quan',
    senses: [['organ', 'a grouping of tissues into a distinct structure e.g heart']],
  },
  {
    file: 'garden-3880-brain',
    alt: 'não',
    senses: [['brain', 'An organ enclosed in the skull that controls and co ordinates the body.']],
  },
  {
    file: 'garden-3881-control',
    alt: 'điều khiển',
    senses: [['control', 'the ability to direct the actions of something']],
  },
  {
    file: 'garden-3882-process',
    alt: 'quy trình',
    senses: [['process', 'a planed series of steps or actions that leads to something']],
  },
  {
    file: 'garden-3883-chest',
    alt: 'lồng ngực',
    senses: [['chest', 'The front of the body, from neck to the waist.']],
  },
  {
    file: 'garden-3884-heart',
    alt: 'tim',
    senses: [['heart', 'An organ in the chest that pumps blood.']],
  },
  {
    file: 'garden-3885-pump',
    alt: 'bơm',
    senses: [['pump', 'To supply, to circulate.']],
  },
  {
    file: 'garden-3886-blood',
    alt: 'máu',
    senses: [['blood', 'the fluid that circulates in the body.']],
  },
  {
    file: 'garden-3887-lung',
    alt: 'phổi',
    senses: [['lung', 'Body part that inflates with air and allows breathing']],
  },
  {
    file: 'garden-3888-oxygen',
    alt: 'ô-xy',
    senses: [['oxygen', 'a gas that we breath in order to live.']],
  },
  {
    file: 'garden-3889-digest',
    alt: 'tiêu hóa',
    senses: [['digest', 'to swallow and dissolve something.']],
  },
  {
    file: 'garden-3890-stomach',
    alt: 'dạ dày',
    senses: [['stomach', 'the organ people use to digest food']],
  },
  {
    file: 'garden-3891-expel',
    alt: 'thải ra',
    senses: [['expel', 'to release something.']],
  },
  {
    file: 'garden-3892-liver',
    alt: 'gan',
    senses: [['liver', 'the organ used to produce blood']],
  },
  {
    file: 'garden-3893-leg',
    alt: 'chân',
    senses: [['leg', 'lower limbs of the body']],
  },
  {
    file: 'garden-3894-arm',
    alt: 'tay',
    senses: [['arm', 'the upper limbs of the human body']],
  },
  {
    file: 'garden-3895-skull',
    alt: 'hộp sọ',
    senses: [
      ['skull', 'the bony framework of the head, enclosing the brain and supporting the face'],
    ],
  },
  {
    file: 'garden-3896-embalm',
    alt: 'ướp xác',
    senses: [['embalm', 'to treat a dead body so as to preserve it, as with chemicals, drugs.']],
  },
  {
    file: 'garden-3897-spine',
    alt: 'cột sống',
    senses: [['spine', 'backbone of the body']],
  },
  {
    file: 'garden-3898-vacation',
    alt: 'kỳ nghỉ',
    senses: [['vacation', 'holiday']],
  },
  {
    file: 'garden-3899-absolutely',
    alt: 'hoàn toàn',
    senses: [['absolutely', 'to a complete degree']],
  },
  {
    file: 'garden-3900-awful',
    alt: 'tệ hại',
    senses: [['awful', 'really bad']],
  },
  {
    file: 'garden-3901-plan',
    alt: 'dự tính',
    senses: [['plan', 'To have something set to do in the future.']],
  },
  {
    file: 'garden-3902-festival',
    alt: 'lễ hội',
    senses: [['festival', 'a day or time of religious or other celebration']],
  },
  {
    file: 'garden-3903-random',
    alt: 'ngẫu hứng',
    senses: [['random', 'without definite aim, purpose, method']],
  },
  {
    file: 'garden-3904-terrible',
    alt: 'kinh khủng',
    senses: [['terrible', 'extremely bad; horrible']],
  },
  {
    file: 'garden-2549-donation',
    alt: 'sự hiến tặng',
    senses: [['Donation', 'To give something free of charge(usually of value)']],
  },
  {
    file: 'garden-2550-funeral',
    alt: 'lễ tang',
    senses: [['Funeral', "A celebration of a person's life after passing"]],
  },
  {
    file: 'garden-2551-hold-up',
    alt: 'trụ được',
    senses: [['hold up', 'continue to live through hardship']],
  },
  {
    file: 'garden-2552-cremate',
    alt: 'hỏa táng',
    senses: [['cremate', 'burn up something and reduce to ash']],
  },
  {
    file: 'garden-2553-tasteful',
    alt: 'có thẩm mỹ',
    senses: [['tasteful', 'being in keeping with good taste']],
  },
  {
    file: 'garden-2554-detail',
    alt: 'tỉ mỉ, chi tiết',
    senses: [['detail', 'having many details']],
  },
  {
    file: 'garden-2555-arrange',
    alt: 'thu xếp',
    senses: [['Arrange', 'to make preparations']],
  },
  {
    file: 'garden-2556-morgue',
    alt: 'nhà xác',
    senses: [['Morgue', 'A place where dead bodies are stored']],
  },
  {
    file: 'garden-2557-funeral-home',
    alt: 'nhà tang lễ',
    senses: [['Funeral Home', 'A place where memorial services are held']],
  },
  {
    file: 'garden-2558-to-book',
    alt: 'đặt lịch',
    senses: [['To book', 'to set a specific time to do something']],
  },
  {
    file: 'garden-2559-to-grieve',
    alt: 'đau buồn',
    senses: [['To grieve', 'to be sad']],
  },
  {
    file: 'garden-2560-naive',
    alt: 'non nớt, dễ tin',
    senses: [['naive', 'ignorant']],
  },
  {
    file: 'garden-2561-reckless',
    alt: 'bất cẩn, liều',
    senses: [['reckless', 'having or showing no regard for danger']],
  },
  {
    file: 'garden-2562-clumsy',
    alt: 'lóng ngóng',
    senses: [['clumsy', 'be careless;lack in skill or physical coordinate']],
  },
  {
    file: 'garden-2563-open-minded',
    alt: 'cởi mở',
    senses: [['open-minded', 'easy to entertain new ideas']],
  },
  {
    file: 'garden-2564-settle-down',
    alt: 'ngồi yên',
    senses: [['settle down', 'be quiet']],
  },
  {
    file: 'garden-2565-superstitious',
    alt: 'tin dị đoan',
    senses: [['superstitious', 'showing faith in magic or chance ignorant of laws']],
  },
  {
    file: 'garden-2566-extrovert',
    alt: 'người hướng ngoại',
    senses: [['extrovert', 'a person concerned more with practical realities']],
  },
  {
    file: 'garden-2567-eloquent',
    alt: 'hùng biện',
    senses: [['eloquent', 'express yourself clearly and effectively']],
  },
  {
    file: 'garden-2568-bologna',
    alt: 'nói nhảm',
    senses: [['Bologna', 'a term used to express disagreement']],
  },
  {
    file: 'garden-2569-easy-going',
    alt: 'dễ tính',
    senses: [['easy going', 'someone who is easy to get a long with']],
  },
  {
    file: 'garden-2570-active',
    alt: 'năng động',
    senses: [['Active', 'to be full of energy']],
  },
  {
    file: 'garden-2571-thrill-seeker',
    alt: 'người thích cảm giác mạnh',
    senses: [['thrill seeker', 'a person who enjoys being daring']],
  },
  {
    file: 'garden-2572-unsatisfied',
    alt: 'chưa thỏa',
    senses: [['unsatisfied', 'to want more']],
  },
  {
    file: 'garden-2573-out-of',
    alt: 'hết mất',
    senses: [['out of', 'lack']],
  },
  {
    file: 'garden-2574-pick-up',
    alt: 'chọn mua',
    senses: [['pick up', 'to choose and buy']],
  },
  {
    file: 'garden-2575-never-mind',
    alt: 'thôi bỏ đi',
    senses: [['never mind', "don't take what you just said into consideration"]],
  },
  {
    file: 'garden-2576-last-but-not-least',
    alt: 'cuối nhưng không kém phần',
    senses: [['last but not least', 'in addition to all the foregoing']],
  },
  {
    file: 'garden-3905-parade',
    alt: 'cuộc diễu hành',
    senses: [['parade', 'a large public procession']],
  },
  {
    file: 'garden-3906-unsure',
    alt: 'chưa chắc',
    senses: [['unsure', 'without sure knowledge; uncertain']],
  },
  {
    file: 'garden-3907-park',
    alt: 'công viên',
    senses: [['park', 'an area of land, for the enjoyment of the public']],
  },
  {
    file: 'garden-3908-crowded',
    alt: 'đông nghịt',
    senses: [['crowded', 'filled to excess; packed.']],
  },
  {
    file: 'garden-3909-see-saw',
    alt: 'bập bênh',
    senses: [['see-saw', 'a plank used to balance']],
  },
  {
    file: 'garden-3910-slide',
    alt: 'cầu trượt',
    senses: [['slide', 'a smooth surface for sliding on']],
  },
  {
    file: 'garden-3911-sandbox',
    alt: 'hố cát',
    senses: [['sandbox', 'a box for holding sand, lare enough for children to play in']],
  },
  {
    file: 'garden-3912-hyper',
    alt: 'tăng động',
    senses: [['hyper', 'overexcited; overstimulated']],
  },
  {
    file: 'garden-3913-merry-go-round',
    alt: 'vòng ngựa gỗ',
    senses: [
      [
        'merry-go-round',
        'a revolving, circular platform with wooden horses or other animals, benches, etc., on which people may sit or ride',
      ],
    ],
  },
  {
    file: 'garden-3914-hop-scotch',
    alt: 'nhảy lò cò ô',
    senses: [['hop scotch', "a children's game in which one hops across square spaces"]],
  },
  {
    file: 'garden-3915-marbles',
    alt: 'trò bắn bi',
    senses: [
      [
        'marbles',
        'a game for children in which a marble is propelled by the thumb to hit another marble',
      ],
    ],
  },
  {
    file: 'garden-3916-skipping-rope',
    alt: 'dây nhảy',
    senses: [
      ['skipping rope', 'a length of rope that is swung around while someone jumps over it'],
    ],
  },
  {
    file: 'garden-3917-midnight',
    alt: 'nửa đêm',
    senses: [['midnight', 'twelve AM']],
  },
  {
    file: 'garden-3918-christmas',
    alt: 'lễ Giáng sinh',
    senses: [
      ['christmas', 'the annual festival of the Christian church commemorating the birth of Jesus'],
    ],
  },
  {
    file: 'garden-3919-santa',
    alt: 'ông già Noel',
    senses: [['santa', 'a figure of Christmas who brings presents to kids']],
  },
  {
    file: 'garden-3920-naughty',
    alt: 'nghịch ngợm',
    senses: [['naughty', 'disobedient; mischievous']],
  },
  {
    file: 'garden-3921-coal',
    alt: 'than',
    senses: [['coal', 'a black or dark-brown mineral']],
  },
  {
    file: 'garden-3922-stocking',
    alt: 'chiếc bít tất lớn',
    senses: [['stocking', 'large sock; traditionally Christmas gifts are put in']],
  },
  {
    file: 'garden-3923-cookie',
    alt: 'bánh quy',
    senses: [['cookie', 'a sweet baked food']],
  },
  {
    file: 'garden-3924-chimney',
    alt: 'ống khói',
    senses: [['chimney', 'a usually vertical structure that allows the passage of smoke']],
  },
  {
    file: 'garden-3925-spying',
    alt: 'dòm ngó',
    senses: [['spying', 'to observe secretively']],
  },
  {
    file: 'garden-3926-elf',
    alt: 'yêu tinh nhỏ',
    senses: [['elf', 'a creature with magical powers, often mischievous']],
  },
  {
    file: 'garden-3927-reindeer',
    alt: 'tuần lộc',
    senses: [['reindeer', 'a type of large deer']],
  },
  {
    file: 'garden-3928-angel',
    alt: 'thiên thần',
    senses: [['angel', 'a spiritual being said to be from heaven']],
  },
  {
    file: 'garden-3929-snow',
    alt: 'tuyết',
    senses: [['snow', 'ice crystals which fall from the sky']],
  },
  {
    file: 'garden-3930-sled',
    alt: 'xe trượt tuyết',
    senses: [
      [
        'sled',
        'a small vehicle consisting of a platform mounted on runners for use in traveling over snow or ice.',
      ],
    ],
  },
  {
    file: 'garden-3931-stir',
    alt: 'nhúc nhích',
    senses: [['stir', 'to move,movement']],
  },
  {
    file: 'garden-3932-hung',
    alt: 'treo lên',
    senses: [
      [
        'hung',
        'to fasten or attach (a thing) so that it is supported only from above or at a point near its own top',
      ],
    ],
  },
  {
    file: 'garden-3933-chimney',
    alt: 'ống khói',
    senses: [['chimney', 'a vertical structure that allows the passage of smoke']],
  },
  {
    file: 'garden-3934-nestle',
    alt: 'cuộn mình',
    senses: [['nestle', 'to lie close and snug']],
  },
  {
    file: 'garden-3935-snug',
    alt: 'ấm êm',
    senses: [['snug', 'warmly comfortable or cozy']],
  },
  {
    file: 'garden-3936-nap',
    alt: 'chợp mắt',
    senses: [['nap', 'to sleep for a short time']],
  },
  {
    file: 'garden-3937-clatter',
    alt: 'tiếng loảng xoảng',
    senses: [['clatter', 'noise']],
  },
  {
    file: 'garden-3938-tore',
    alt: 'giật phăng',
    senses: [['tore', 'rip']],
  },
  {
    file: 'garden-3939-lustre',
    alt: 'ánh rực rỡ',
    senses: [['lustre', 'radiance of beauty, excellence']],
  },
  {
    file: 'garden-3940-sleigh',
    alt: 'xe trượt tuyết',
    senses: [['sleigh', 'large']],
  },
  {
    file: 'garden-3941-reindeer',
    alt: 'tuần lộc',
    senses: [['reindeer', 'large deer']],
  },
  {
    file: 'garden-3942-rapid',
    alt: 'nhanh vun vút',
    senses: [['rapid', 'with high speed']],
  },
  {
    file: 'garden-3943-dash',
    alt: 'lao vút',
    senses: [['dash', 'to move with violence; rush']],
  },
  {
    file: 'garden-3944-obstacle',
    alt: 'chướng ngại',
    senses: [['obstacle', 'something that obstructs or hinders progress.']],
  },
  {
    file: 'garden-3945-courser',
    alt: 'tuấn mã',
    senses: [['courser', 'a thing suitable for running or chasing']],
  },
  {
    file: 'garden-3946-prance',
    alt: 'tung vó',
    senses: [['prance', 'to dance or move in a lively or spirited manner']],
  },
  {
    file: 'garden-3947-paw',
    alt: 'cào chân',
    senses: [['paw', 'to strike or scrape with the paws or feet']],
  },
  {
    file: 'garden-3948-hoof',
    alt: 'móng guốc',
    senses: [['hoof', 'an encasing protecting the foot of an animal such as horse']],
  },
  {
    file: 'garden-3949-st-nicholas',
    alt: 'thánh Nicholas',
    senses: [['St Nicholas', 'another name for Santa clause']],
  },
  {
    file: 'garden-3950-tarnish',
    alt: 'làm hoen ố',
    senses: [['tarnish', 'to ruin, make dirty or destroy']],
  },
  {
    file: 'garden-3951-soot',
    alt: 'bồ hóng',
    senses: [['soot', 'a black dirty substance']],
  },
  {
    file: 'garden-3952-bundle',
    alt: 'bọc, bó',
    senses: [['bundle', 'several objects or a quantity of material gathered or bound together']],
  },
  {
    file: 'garden-3953-dimple',
    alt: 'má lúm',
    senses: [['dimple', 'a small, natural hollow area or crease seen when smiling']],
  },
  {
    file: 'garden-3954-stump',
    alt: 'gốc cây',
    senses: [
      ['stump', 'the lower end of a tree or plant left after the main part falls or is cut off'],
    ],
  },
  {
    file: 'garden-3955-pipe',
    alt: 'tẩu thuốc',
    senses: [['pipe', 'smoking utensil']],
  },
  {
    file: 'garden-3956-wreath',
    alt: 'vòng hoa',
    senses: [
      [
        'wreath',
        'a circular band of flowers, foliage, or any ornamental work, for adorning the head or for any decorative purpose',
      ],
    ],
  },
  {
    file: 'garden-3957-plump',
    alt: 'tròn trịa',
    senses: [['plump', 'well filled out or rounded in form']],
  },
  {
    file: 'garden-3958-elf',
    alt: 'yêu tinh nhỏ',
    senses: [['elf', 'a magical being']],
  },
  {
    file: 'garden-3959-thistle',
    alt: 'cây kế gai',
    senses: [['thistle', 'a prickly plant']],
  },
  {
    file: 'garden-3960-eggnog',
    alt: 'rượu trứng',
    senses: [['eggnog', 'a drink made of eggs, milk or cream, sugar, and, usually, rum or wine.']],
  },
  {
    file: 'garden-3961-white-christmas',
    alt: 'Giáng sinh tuyết trắng',
    senses: [['white christmas', 'having Christmas with snow']],
  },
  {
    file: 'garden-3962-snowman',
    alt: 'người tuyết',
    senses: [['snowman', 'a figure of a person made of packed snow.']],
  },
  {
    file: 'garden-3963-carol',
    alt: 'thánh ca Giáng sinh',
    senses: [['carol', 'a Christmas song or hymn.']],
  },
  {
    file: 'garden-3964-leftovers',
    alt: 'đồ ăn thừa',
    senses: [['leftovers', 'food remaining uneaten at the end of a meal']],
  },
  {
    file: 'garden-3965-mix',
    alt: 'trộn lẫn',
    senses: [['mix', 'of different kinds combined']],
  },
  {
    file: 'garden-3966-dice',
    alt: 'cắt hạt lựu',
    senses: [['dice', 'to cut into small cubes']],
  },
  {
    file: 'garden-3967-bacteria',
    alt: 'vi khuẩn',
    senses: [['bacteria', 'small organisims']],
  },
  {
    file: 'garden-3968-germ',
    alt: 'mầm bệnh',
    senses: [['germ', 'a microorganism']],
  },
  {
    file: 'garden-4497-short',
    alt: 'ngắn',
    senses: [['short', 'not long']],
  },
  {
    file: 'garden-4498-whole',
    alt: 'cả, toàn bộ',
    senses: [['whole', 'all of something']],
  },
  {
    file: 'garden-4499-date',
    alt: 'ngày (tháng)',
    senses: [['date', 'a particular day of the month']],
  },
  {
    file: 'garden-4500-send',
    alt: 'gửi',
    senses: [['send', 'make something go to someone']],
  },
  {
    file: 'garden-4501-serve',
    alt: 'phục vụ, dọn (món)',
    senses: [['serve', 'give food or drinks to people']],
  },
  {
    file: 'garden-4502-happy',
    alt: 'vui, hạnh phúc',
    senses: [['happy', 'feeling pleased']],
  },
  {
    file: 'garden-4503-parent',
    alt: 'cha mẹ, phụ huynh',
    senses: [['parent', 'a mother or father']],
  },
  {
    file: 'garden-4504-finally',
    alt: 'cuối cùng, rốt cuộc',
    senses: [['finally', 'after a long time']],
  },
  {
    file: 'garden-4505-white',
    alt: 'trắng',
    senses: [['white', 'having the color of snow']],
  },
  {
    file: 'garden-4506-sign',
    alt: 'ký tên',
    senses: [['sign', 'write your name on something']],
  },
  {
    file: 'garden-4507-body',
    alt: 'cơ thể',
    senses: [['body', 'the whole physical structure of a person']],
  },
  {
    file: 'garden-4508-group',
    alt: 'nhóm',
    senses: [['group', 'a number of people or things together']],
  },
  {
    file: 'garden-4509-major',
    alt: 'lớn, quan trọng',
    senses: [['major', 'very important or serious']],
  },
  {
    file: 'garden-4510-bear',
    alt: 'chịu đựng, chịu nổi',
    senses: [['bear', 'accept something unpleasant']],
  },
  {
    file: 'garden-4511-quality',
    alt: 'chất lượng',
    senses: [['quality', 'how good something is']],
  },
  {
    file: 'garden-4512-add',
    alt: 'thêm, cộng',
    senses: [['add', 'put something with something else']],
  },
  {
    file: 'garden-4513-pretty',
    alt: 'khá',
    senses: [['pretty', 'fairly, quite']],
  },
  {
    file: 'garden-4514-figure',
    alt: 'con số, số liệu',
    senses: [['figure', 'a number, especially in official data']],
  },
  {
    file: 'garden-4515-base',
    alt: 'dựa trên',
    senses: [['base', 'use something as the starting point']],
  },
  {
    file: 'garden-4516-probably',
    alt: 'có lẽ, chắc là',
    senses: [['probably', 'almost certainly']],
  },
  {
    file: 'garden-4517-join',
    alt: 'tham gia, đi cùng',
    senses: [['join', 'do something together with others']],
  },
  {
    file: 'garden-4518-power',
    alt: 'điện',
    senses: [['power', 'electricity supply']],
  },
  {
    file: 'garden-4519-rest',
    alt: 'phần còn lại',
    senses: [['rest', 'what is left; the remaining part']],
  },
  {
    file: 'garden-4520-position',
    alt: 'vị trí, chức vụ',
    senses: [['position', 'a job in a company']],
  },
  {
    file: 'garden-4521-strong',
    alt: 'khỏe, mạnh',
    senses: [['strong', 'having a lot of physical power']],
  },
  {
    file: 'garden-4522-miss',
    alt: 'lỡ, bỏ lỡ',
    senses: [['miss', 'fail to go to, catch or do something']],
  },
  {
    file: 'garden-4523-guy',
    alt: 'anh chàng, gã',
    senses: [['guy', 'a man']],
  },
  {
    file: 'garden-4524-bank',
    alt: 'ngân hàng',
    senses: [['bank', 'a place that keeps money']],
  },
  {
    file: 'garden-4525-matter',
    alt: 'quan trọng, hệ trọng',
    senses: [['matter', 'be important']],
  },
  {
    file: 'garden-4526-account',
    alt: 'tài khoản',
    senses: [['account', 'an arrangement to keep money in a bank']],
  },
  {
    file: 'garden-4527-rate',
    alt: 'mức giá, tỷ lệ',
    senses: [['rate', 'a price or amount for each unit']],
  },
  {
    file: 'garden-4528-step',
    alt: 'bước',
    senses: [['step', 'one movement of the foot in walking']],
  },
  {
    file: 'garden-4529-sell',
    alt: 'bán',
    senses: [['sell', 'give something for money']],
  },
  {
    file: 'garden-4530-true',
    alt: 'đúng, thật',
    senses: [['true', 'correct; based on facts']],
  },
  {
    file: 'garden-4531-present',
    alt: 'món quà',
    senses: [['present', 'something you give as a gift']],
  },
  {
    file: 'garden-4532-sorry',
    alt: 'xin lỗi, lấy làm tiếc',
    senses: [['sorry', 'feeling bad about something you did']],
  },
  {
    file: 'garden-2705-donation',
    alt: 'khoản quyên góp',
    senses: [['donation', 'the act of giving to a fund or cause']],
  },
  {
    file: 'garden-2706-solicit',
    alt: 'vận động xin',
    senses: [['solicit', 'seek to obtain by persuasion, entreaty, or formal']],
  },
  {
    file: 'garden-2707-fundraiser',
    alt: 'buổi gây quỹ',
    senses: [['fundraiser', 'a person or an action which collects money for particular purposes']],
  },
  {
    file: 'garden-2708-generous',
    alt: 'hào tâm',
    senses: [['generous', 'to be very giving']],
  },
  {
    file: 'garden-2709-stingy',
    alt: 'bủn xỉn',
    senses: [['stingy', 'the reluctance to be giving']],
  },
  {
    file: 'garden-2710-avoid',
    alt: 'tránh mặt',
    senses: [['avoid', 'to stay clear of someone or something']],
  },
  {
    file: 'garden-2711-wrinkly',
    alt: 'nhăn nheo',
    senses: [['wrinkly', 'having a lot of wrinkles']],
  },
  {
    file: 'garden-2712-propose',
    alt: 'cầu hôn',
    senses: [['propose', 'ask someone to marry you']],
  },
  {
    file: 'garden-2713-rough',
    alt: 'sơ bộ',
    senses: [['rough', 'simple or that needs further changes, etc.']],
  },
  {
    file: 'garden-2714-venue',
    alt: 'địa điểm tổ chức',
    senses: [['venue', 'the place where an event takes place']],
  },
  {
    file: 'garden-2715-officiate',
    alt: 'chủ trì buổi lễ',
    senses: [['officiate', 'to perform the official duties of a ceremony']],
  },
  {
    file: 'garden-2716-no-brainer',
    alt: 'khỏi phải nghĩ',
    senses: [['no-brainer', 'Something so simple as to require no thought']],
  },
  {
    file: 'garden-2717-caterer',
    alt: 'bên lo tiệc',
    senses: [['caterer', 'someone who provides food and service']],
  },
  {
    file: 'garden-2718-decor',
    alt: 'cách trang trí',
    senses: [['decor', 'the way something is decorated']],
  },
  {
    file: 'garden-2719-florist',
    alt: 'người bán hoa',
    senses: [['florist', 'someone who grows and deals in flowers']],
  },
  {
    file: 'garden-2720-favor',
    alt: 'quà nhỏ tặng khách',
    senses: [['favor', 'souvenir with a small gift in given to a guest at']],
  },
  {
    file: 'garden-2721-toast',
    alt: 'người được nâng ly chúc',
    senses: [['toast', 'a celebrity who receives much acclaim and attention']],
  },
  {
    file: 'garden-2722-unexpected',
    alt: 'ngoài dự tính',
    senses: [['unexpected', 'to be surprised by a given situation']],
  },
  {
    file: 'garden-2723-nervous',
    alt: 'lo lắng',
    senses: [['nervous', 'to have anxiety']],
  },
  {
    file: 'garden-2724-budget',
    alt: 'tính toán chi tiêu',
    senses: [['budget', 'to be financially observant']],
  },
  {
    file: 'garden-2725-overwhelmed',
    alt: 'ngợp cảm xúc',
    senses: [['overwhelmed', 'to have a excess of emotions']],
  },
  {
    file: 'garden-2726-here-and-there',
    alt: 'đây đó',
    senses: [['here and there', 'in or to various places']],
  },
  {
    file: 'garden-2727-spot',
    alt: 'chỗ, điểm',
    senses: [['spot', 'a particular space or area']],
  },
  {
    file: 'garden-2728-set-up',
    alt: 'chuẩn bị, thiết lập',
    senses: [['set up', 'prepare']],
  },
  {
    file: 'garden-2729-lay-down',
    alt: 'nằm xuống',
    senses: [['lay down', 'assume a reclining position']],
  },
  {
    file: 'garden-2730-frisbee',
    alt: 'đĩa bay nhựa',
    senses: [['Frisbee', 'a light, plastic disk for playing']],
  },
  {
    file: 'garden-2731-shovel',
    alt: 'cái xẻng',
    senses: [['shovel', 'a hand tool for lifting loose material']],
  },
  {
    file: 'garden-2732-sandcastle',
    alt: 'lâu đài cát',
    senses: [['sandcastle', 'a small model of a castle that is made of sand']],
  },
  {
    file: 'garden-2733-stray',
    alt: 'đi lạc',
    senses: [['stray', 'go in a direction that is away from a group']],
  },
  {
    file: 'garden-2734-shallow',
    alt: 'cạn',
    senses: [['shallow', 'having little depth']],
  },
  {
    file: 'garden-2735-floaty',
    alt: 'phao nổi',
    senses: [['floaty', 'life saving appliance in the ocean']],
  },
  {
    file: 'garden-2736-sandbar',
    alt: 'doi cát',
    senses: [['sandbar', 'a raised area of sand with a top']],
  },
  {
    file: 'garden-2737-sun-glasses',
    alt: 'kính râm',
    senses: [['sun glasses', 'glasses which protect the eyes from the sun']],
  },
  {
    file: 'garden-2738-sun-tan',
    alt: 'da rám nắng',
    senses: [['sun tan', 'a darkening of the skin from long exposure to the sun']],
  },
  {
    file: 'garden-2739-beach-bum',
    alt: 'dân bám biển',
    senses: [['beach bum', 'a person who spends everyday at the beach']],
  },
  {
    file: 'garden-2740-sunburn',
    alt: 'cháy nắng',
    senses: [['sunburn', 'a skin irration caused by overexposure to the sun']],
  },
  {
    file: 'garden-2741-star-fish',
    alt: 'sao biển',
    senses: [['star fish', 'star shaped fish found in the ocean']],
  },
  {
    file: 'garden-2742-dress-shoe',
    alt: 'giày tây',
    senses: [['dress shoe', 'a shoe used as a component of formal wear']],
  },
  {
    file: 'garden-2743-tennis-shoe',
    alt: 'giày vải',
    senses: [['tennis shoe', 'a canvas shoe with a pliable rubber sole']],
  },
  {
    file: 'garden-2744-tongue',
    alt: 'lưỡi giày',
    senses: [['tongue', 'the flap of material under the laces of a shoe']],
  },
  {
    file: 'garden-2745-grip',
    alt: 'độ bám',
    senses: [['grip', 'way of grasping and holding firmly']],
  },
  {
    file: 'garden-2746-shoelaces',
    alt: 'dây giày',
    senses: [['shoelaces', 'a long, thin material used for fastening a shoe']],
  },
  {
    file: 'garden-2747-sole',
    alt: 'đế giày',
    senses: [['sole', 'the underside of footwear']],
  },
  {
    file: 'garden-2748-basketball-sneakers',
    alt: 'giày bóng rổ',
    senses: [['basketball sneakers', 'sneakers worn specifically to play basketball']],
  },
  {
    file: 'garden-2749-cross-trainers',
    alt: 'giày tập đa năng',
    senses: [['cross trainers', 'shoes worn for running or other physical activities']],
  },
  {
    file: 'garden-2750-arch-supports',
    alt: 'miếng đỡ vòm bàn chân',
    senses: [['arch supports', 'a pad used to give the feet more support']],
  },
  {
    file: 'garden-2751-shoe-salesmen',
    alt: 'người bán giày',
    senses: [['shoe salesmen', 'a person who sells shoes']],
  },
  {
    file: 'garden-2752-construction-boots',
    alt: 'giày bảo hộ',
    senses: [['construction boots', 'hard and durable boots worn for construction']],
  },
  {
    file: 'garden-2753-on-the-contrary',
    alt: 'ngược lại thì',
    senses: [['On the contrary', 'In opposition to what has been stated']],
  },
  {
    file: 'garden-2754-set-up',
    alt: 'sắp sẵn',
    senses: [['set up', 'to make ready for use']],
  },
  {
    file: 'garden-2755-rake',
    alt: 'cái cào',
    senses: [['rake', 'a hand implement consisting of a row of teeth']],
  },
  {
    file: 'garden-2756-shovel',
    alt: 'cái xẻng cán dài',
    senses: [['shovel', 'a tool with a long handle used for lifting and thr']],
  },
  {
    file: 'garden-2757-spade',
    alt: 'cái mai xúc',
    senses: [['spade', 'a tool with a heavy metal blade used for digging']],
  },
  {
    file: 'garden-2758-hoe',
    alt: 'cái cuốc',
    senses: [['hoe', 'a garden tool that has a flat blade on a long hand']],
  },
  {
    file: 'garden-2759-base-covered',
    alt: 'lo đủ mọi mặt',
    senses: [['base covered', 'have all the things prepared']],
  },
  {
    file: 'garden-2760-till',
    alt: 'xới đất',
    senses: [['till', 'prepare for growing plants']],
  },
  {
    file: 'garden-2761-voila',
    alt: 'đây rồi',
    senses: [['voila', 'something used when something is being presented']],
  },
  {
    file: 'garden-2762-sprinkler',
    alt: 'vòi phun tưới',
    senses: [['sprinkler', 'a device attached to a water hose to spread water']],
  },
  {
    file: 'garden-2763-pruner',
    alt: 'kìm tỉa cành',
    senses: [['pruner', 'a tool used to remove small branches from trees']],
  },
  {
    file: 'garden-2764-hedges',
    alt: 'bụi rào',
    senses: [['hedges', 'a kind of shrub plant']],
  },
  {
    file: 'garden-2765-garden-hose',
    alt: 'ống nước vườn',
    senses: [['garden hose', 'a long tube connected to a facet to disperse water']],
  },
  {
    file: 'garden-2766-gardener',
    alt: 'người làm vườn',
    senses: [['gardener', 'a person who tends to gardens']],
  },
  {
    file: 'garden-2767-support',
    alt: 'sự đỡ chân',
    senses: [['support', 'something that holds a person']],
  },
  {
    file: 'garden-2768-strappy-sandals',
    alt: 'xăng-đan quai mảnh',
    senses: [['strappy sandals', 'a shoe with a bottom part having straps']],
  },
  {
    file: 'garden-4533-discuss',
    alt: 'thảo luận, bàn bạc',
    senses: [['discuss', 'talk about something']],
  },
  {
    file: 'garden-4534-process',
    alt: 'quy trình, quá trình',
    senses: [['process', 'a series of steps to do something']],
  },
  {
    file: 'garden-4535-especially',
    alt: 'đặc biệt là, nhất là',
    senses: [['especially', 'more than usual; particularly']],
  },
  {
    file: 'garden-4536-possible',
    alt: 'có thể',
    senses: [['possible', 'able to happen or be done']],
  },
  {
    file: 'garden-4537-return',
    alt: 'trả lại',
    senses: [['return', 'give or bring something back']],
  },
  {
    file: 'garden-4538-fast',
    alt: 'nhanh',
    senses: [['fast', 'moving or happening quickly']],
  },
  {
    file: 'garden-4539-walk',
    alt: 'đi bộ',
    senses: [['walk', 'move along on foot']],
  },
  {
    file: 'garden-4540-full',
    alt: 'đầy, kín',
    senses: [['full', 'having no empty space']],
  },
  {
    file: 'garden-4541-usually',
    alt: 'thường, thường thường',
    senses: [['usually', 'in most cases; normally']],
  },
  {
    file: 'garden-4542-opportunity',
    alt: 'cơ hội',
    senses: [['opportunity', 'a chance to do something']],
  },
  {
    file: 'garden-4543-record',
    alt: 'ghi âm, ghi lại',
    senses: [['record', 'store sound or pictures to play later']],
  },
  {
    file: 'garden-4544-detail',
    alt: 'chi tiết',
    senses: [['detail', 'a small piece of information']],
  },
  {
    file: 'garden-4545-enjoy',
    alt: 'thích, tận hưởng',
    senses: [['enjoy', 'get pleasure from something']],
  },
  {
    file: 'garden-4546-father',
    alt: 'bố, cha',
    senses: [['father', 'a male parent']],
  },
  {
    file: 'garden-4547-student',
    alt: 'học sinh, sinh viên',
    senses: [['student', 'a person who is studying']],
  },
  {
    file: 'garden-4548-type',
    alt: 'loại, kiểu',
    senses: [['type', 'a kind or sort']],
  },
  {
    file: 'garden-4549-campaign',
    alt: 'chiến dịch',
    senses: [['campaign', 'planned actions to reach a goal']],
  },
  {
    file: 'garden-4550-piece',
    alt: 'miếng, mảnh',
    senses: [['piece', 'one part or bit of something']],
  },
  {
    file: 'garden-4551-moment',
    alt: 'lát, chốc, khoảnh khắc',
    senses: [['moment', 'a very short time']],
  },
  {
    file: 'garden-4552-sort',
    alt: 'loại, kiểu',
    senses: [['sort', 'a kind or type']],
  },
  {
    file: 'garden-4553-shop',
    alt: 'cửa hàng, tiệm, quán',
    senses: [['shop', 'a place that sells things']],
  },
  {
    file: 'garden-4554-air',
    alt: 'không khí',
    senses: [['air', 'the gas we breathe']],
  },
  {
    file: 'garden-4555-save',
    alt: 'tiết kiệm, để dành',
    senses: [['save', 'keep money for later use']],
  },
  {
    file: 'garden-4556-key',
    alt: 'chìa khóa',
    senses: [['key', 'a tool that opens a lock']],
  },
  {
    file: 'garden-4557-exactly',
    alt: 'chính xác, đúng',
    senses: [['exactly', 'precisely; with no difference']],
  },
  {
    file: 'garden-4558-worry',
    alt: 'lo, lo lắng',
    senses: [['worry', 'feel nervous about a problem']],
  },
  {
    file: 'garden-4559-lie',
    alt: 'nói dối',
    senses: [['lie', 'say something that is not true']],
  },
  {
    file: 'garden-4560-range',
    alt: 'khoảng, tầm',
    senses: [['range', 'the limits between which things vary']],
  },
  {
    file: 'garden-2833-nightmare',
    alt: 'cơn ác mộng',
    senses: [['nightmare', 'a dream that cause horror']],
  },
  {
    file: 'garden-2834-sleeping-pattern',
    alt: 'nếp ngủ',
    senses: [['sleeping pattern', 'the regular time of sleeping']],
  },
  {
    file: 'garden-2835-sleeping-disorder',
    alt: 'rối loạn giấc ngủ',
    senses: [['sleeping disorder', 'people who have a medical disorder of the sleep']],
  },
  {
    file: 'garden-2836-get-to-sleep',
    alt: 'ngủ được',
    senses: [['get to sleep', 'fall asleep']],
  },
  {
    file: 'garden-2837-sleeping-pills',
    alt: 'thuốc ngủ',
    senses: [['sleeping pills', 'medication used to help you fall asleep']],
  },
  {
    file: 'garden-2838-night-terrors',
    alt: 'hoảng sợ ban đêm',
    senses: [['night terrors', 'severe nightmares']],
  },
  {
    file: 'garden-2839-sleep-apnea',
    alt: 'ngưng thở khi ngủ',
    senses: [['sleep apnea', 'a sleep disorder where the breathing is irregular']],
  },
  {
    file: 'garden-2840-rem-cycle',
    alt: 'chu kỳ REM',
    senses: [['REM cycle', 'the sleeping cycle']],
  },
  {
    file: 'garden-2841-sleep-deprivation',
    alt: 'thiếu ngủ',
    senses: [['sleep deprivation', 'to go without sleep for a long period of time']],
  },
  {
    file: 'garden-2842-up-and-about',
    alt: 'đã dậy đi lại',
    senses: [['up and about', 'out of bed and beginning to move around']],
  },
  {
    file: 'garden-2843-set-aside',
    alt: 'dành riêng ra',
    senses: [['set aside', 'to keep time for a particular purpose']],
  },
  {
    file: 'garden-2844-frequently',
    alt: 'thường xuyên',
    senses: [['frequently', 'often']],
  },
  {
    file: 'garden-2845-seldom',
    alt: 'ít khi',
    senses: [['seldom', 'almost never']],
  },
  {
    file: 'garden-2846-at-which-time',
    alt: 'khi ấy thì',
    senses: [['at which time', 'whenever']],
  },
  {
    file: 'garden-2847-from-time-to-time',
    alt: 'thỉnh thoảng',
    senses: [['from time to time', 'once in a while']],
  },
  {
    file: 'garden-2848-oftentimes',
    alt: 'nhiều khi',
    senses: [['oftentimes', 'frequently']],
  },
  {
    file: 'garden-2849-makeup',
    alt: 'đồ trang điểm',
    senses: [['makeup', 'cosmetics applied to improve your appearance']],
  },
  {
    file: 'garden-2850-outfit',
    alt: 'bộ đồ',
    senses: [['outfit', 'a set of clothes']],
  },
  {
    file: 'garden-2851-curling-iron',
    alt: 'máy uốn tóc',
    senses: [['curling iron', 'a tool for making straight hair curly']],
  },
  {
    file: 'garden-2852-face-wash',
    alt: 'sữa rửa mặt',
    senses: [['face wash', 'a soap used to clean the face']],
  },
  {
    file: 'garden-2853-mouth-wash',
    alt: 'nước súc miệng',
    senses: [['mouth wash', 'a liquid used to clear germs in bad breath in the mouth']],
  },
  {
    file: 'garden-2854-french-press',
    alt: 'bình pha kiểu Pháp',
    senses: [['french press', 'a specific technique to make coffee']],
  },
  {
    file: 'garden-2855-body-wash',
    alt: 'sữa tắm',
    senses: [['body wash', 'liquid soap used to clean the body']],
  },
  {
    file: 'garden-2856-impress',
    alt: 'gây ấn tượng',
    senses: [['impress', 'cause someone to feel admiration']],
  },
  {
    file: 'garden-2857-a-brief-overview',
    alt: 'đôi nét khái quát',
    senses: [['a brief overview', 'a general description']],
  },
  {
    file: 'garden-2858-settle-down',
    alt: 'bình tĩnh lại',
    senses: [['settle down', 'to calm down']],
  },
  {
    file: 'garden-2859-pass-on',
    alt: 'chuyển tới',
    senses: [['pass on', 'hand in']],
  },
  {
    file: 'garden-2860-feel-free',
    alt: 'cứ thoải mái',
    senses: [['feel free', 'feel relaxed']],
  },
  {
    file: 'garden-2861-concise',
    alt: 'ngắn gọn',
    senses: [['concise', 'to be short and clear']],
  },
  {
    file: 'garden-2862-world-traveller',
    alt: 'người đi khắp thế giới',
    senses: [['world traveller', 'a person who has traveled to many different countries']],
  },
  {
    file: 'garden-2863-cover-page',
    alt: 'trang bìa',
    senses: [['cover page', 'a page briefly describing the interviewee']],
  },
  {
    file: 'garden-2864-qualities',
    alt: 'các phẩm chất',
    senses: [['qualities', 'certain positive characteristics a person has']],
  },
  {
    file: 'garden-2865-expatriate',
    alt: 'người ra nước ngoài làm việc',
    senses: [['expatriate', 'a person who leaves their home country to work in another country']],
  },
  {
    file: 'garden-2866-hot-air-balloon',
    alt: 'khinh khí cầu',
    senses: [['hot air balloon', 'a huge balloon risen up by hot air']],
  },
  {
    file: 'garden-2867-in-the-field',
    alt: 'trong ngành',
    senses: [['in the field', 'in an area of work, study']],
  },
  {
    file: 'garden-2868-jagged',
    alt: 'lởm chởm',
    senses: [['jagged', 'having a sharp surface']],
  },
  {
    file: 'garden-2869-oversize',
    alt: 'quá khổ',
    senses: [['oversize', 'larger than what is listed']],
  },
  {
    file: 'garden-2870-in-that-case',
    alt: 'nếu vậy thì',
    senses: [['in that case', 'if something said earlier is true']],
  },
  {
    file: 'garden-2871-hang-gliding',
    alt: 'bay diều treo',
    senses: [['hang gliding', 'gliding in a hang glider']],
  },
  {
    file: 'garden-2872-the-closest-thing-you-can-get-to',
    alt: 'gần nhất với',
    senses: [['the closest thing you can get to', 'the easiest way,the most likely thing']],
  },
  {
    file: 'garden-2873-mountain-biking',
    alt: 'đạp xe địa hình',
    senses: [['mountain biking', 'ride a bicycle designed for riding in mountainous']],
  },
  {
    file: 'garden-2874-rock-climbing',
    alt: 'leo núi đá',
    senses: [['rock climbing', 'the sport of scaling rock masses on mountain sides']],
  },
  {
    file: 'garden-2875-street-luge',
    alt: 'trượt ván nằm đường nhựa',
    senses: [['street luge', 'the sport of descending a steep road']],
  },
  {
    file: 'garden-2876-whitewater-rafting',
    alt: 'vượt thác bằng bè',
    senses: [['whitewater rafting', 'The sport of rafting down fast-flowing rivers']],
  },
  {
    file: 'garden-2877-sky-diving',
    alt: 'nhảy dù',
    senses: [['sky diving', 'to jump out an airplane and parachute to the ground']],
  },
  {
    file: 'garden-2878-surfing',
    alt: 'lướt sóng',
    senses: [['surfing', 'to ride a wave on a long wooden board']],
  },
  {
    file: 'garden-2879-life-insurance',
    alt: 'bảo hiểm nhân thọ',
    senses: [['life insurance', 'insurance to protect your family from your untimely death']],
  },
  {
    file: 'garden-2880-base-jumping',
    alt: 'nhảy dù từ vách',
    senses: [['base jumping', 'jumping off a cliff and parachuting to the ground']],
  },
  {
    file: 'garden-2881-bungie-jumping',
    alt: 'nhảy bungee',
    senses: [['bungie jumping', 'to jump off a ledge while attached to a rope']],
  },
  {
    file: 'garden-2882-a-hundred-times',
    alt: 'cả trăm lần',
    senses: [['a hundred times', 'many times']],
  },
  {
    file: 'garden-2883-look-after',
    alt: 'trông nom',
    senses: [['look after', 'take care of; take responsibility for']],
  },
  {
    file: 'garden-2884-bathe',
    alt: 'tắm cho',
    senses: [['bathe', 'to wash']],
  },
  {
    file: 'garden-2885-breed',
    alt: 'giống',
    senses: [['breed', 'a particular kind of dog']],
  },
  {
    file: 'garden-2886-take-it-from-there',
    alt: 'rồi tính tiếp',
    senses: [['take it from there', 'to begin with']],
  },
  {
    file: 'garden-2887-awesome',
    alt: 'tuyệt cú',
    senses: [['awesome', 'extremely good']],
  },
  {
    file: 'garden-2888-dog-leash',
    alt: 'dây dắt chó',
    senses: [['dog leash', 'a rope used to lead a dog']],
  },
  {
    file: 'garden-2889-veterinarian',
    alt: 'bác sĩ thú y',
    senses: [['Veterinarian', 'a doctor who specializes in treating animals']],
  },
  {
    file: 'garden-2890-kitty-litter',
    alt: 'cát vệ sinh cho mèo',
    senses: [['kitty litter', 'a substance which cats use as the bathroom']],
  },
  {
    file: 'garden-2891-bird-cage',
    alt: 'lồng chim',
    senses: [['bird cage', 'a enclosure for pet birds']],
  },
  {
    file: 'garden-2892-collar',
    alt: 'vòng cổ',
    senses: [['collar', 'a pet accessory usually used to identify pets']],
  },
  {
    file: 'garden-2893-ba',
    alt: 'bằng cử nhân',
    senses: [['BA', 'bachelor of arts']],
  },
  {
    file: 'garden-2894-major',
    alt: 'chuyên ngành',
    senses: [['major', 'the main subject studied in a college']],
  },
  {
    file: 'garden-2895-minor',
    alt: 'ngành phụ',
    senses: [['minor', 'a second subject studied in a college']],
  },
  {
    file: 'garden-2896-distinction',
    alt: 'loại xuất sắc',
    senses: [['distinction', 'excellence']],
  },
  {
    file: 'garden-4033-pectoral',
    alt: 'cơ ngực',
    senses: [['pectoral', 'the chest or breast area']],
  },
  {
    file: 'garden-4034-bicep',
    alt: 'cơ tay trước',
    senses: [['bicep', 'a large muscle at the front of the upper arm']],
  },
  {
    file: 'garden-4035-hamstring',
    alt: 'gân kheo',
    senses: [['hamstring', 'Any of the tendons at the rear of the human knee']],
  },
  {
    file: 'garden-4036-squat',
    alt: 'bài squat',
    senses: [
      [
        'squat',
        'A lift or a weightlifting exercise in which one squats and stands while holding a weighted barbell supported by the back of the shoulders',
      ],
    ],
  },
  {
    file: 'garden-4037-steroids',
    alt: 'thuốc tăng cơ steroid',
    senses: [
      ['steroids', 'compounds that help to grow muscles at a fast rate and help in recovery.'],
    ],
  },
  {
    file: 'garden-4038-deadlift',
    alt: 'bài deadlift',
    senses: [['deadlift', 'A lift in which one pulls a bar from the ground to the waist.']],
  },
  {
    file: 'garden-4039-bodybuilder',
    alt: 'vận động viên thể hình',
    senses: [['bodybuilder', 'a person who practices bodybuilding.']],
  },
  {
    file: 'garden-4040-locker-room',
    alt: 'phòng thay đồ',
    senses: [
      [
        'locker room',
        'oom containing lockers, as in a gymnasium, factory, or school, for changing clothes and for the storage and safekeeping of personal belongings.',
      ],
    ],
  },
  {
    file: 'garden-4041-notoriously',
    alt: 'nổi tiếng là',
    senses: [['notoriously', 'publicly or generally known, as for a particular trait']],
  },
  {
    file: 'garden-4042-crisp',
    alt: 'tươi sảng',
    senses: [['crisp', 'invigorating']],
  },
  {
    file: 'garden-4043-bone-dry',
    alt: 'khô khốc',
    senses: [['bone-dry', 'no moisture, dry']],
  },
  {
    file: 'garden-4044-subtle',
    alt: 'tinh tế',
    senses: [['subtle', 'Fine or delicate']],
  },
  {
    file: 'garden-4045-chardonnay',
    alt: 'rượu chardonnay',
    senses: [['chardonnay', 'a dry white wine made from this grape']],
  },
  {
    file: 'garden-4046-grape-vine',
    alt: 'giàn nho',
    senses: [['grape vine', 'A vine on which grapes grow.']],
  },
  {
    file: 'garden-4047-acidity',
    alt: 'độ chua',
    senses: [['acidity', 'The state, quality, or degree of being acid.']],
  },
  {
    file: 'garden-4048-zesty',
    alt: 'nồng gắt',
    senses: [
      ['zesty', 'affecting the organs of taste or smell with a strong and often harsh sensation'],
    ],
  },
  {
    file: 'garden-4049-sharp',
    alt: 'sắc gắt',
    senses: [['sharp', 'quick, acute, or penetrating']],
  },
  {
    file: 'garden-4050-passport',
    alt: 'hộ chiếu',
    senses: [['passport', 'A form of identification that allows someone to travel.']],
  },
  {
    file: 'garden-4051-arrival',
    alt: 'việc nhập cảnh',
    senses: [['arrival', 'n act of arriving; a coming']],
  },
  {
    file: 'garden-4052-residence',
    alt: 'nơi cư trú',
    senses: [
      [
        'residence',
        'the place, esp. the house, in which a person lives or resides; dwelling place; home',
      ],
    ],
  },
  {
    file: 'garden-4053-traveller',
    alt: 'người đi lại',
    senses: [['traveller', 'a person or thing that travels.']],
  },
  {
    file: 'garden-4054-declare',
    alt: 'khai báo',
    senses: [['declare', 'to state something officially']],
  },
  {
    file: 'garden-4055-purpose',
    alt: 'mục đích',
    senses: [['purpose', 'reason for doing something']],
  },
  {
    file: 'garden-4056-metal-detector',
    alt: 'máy dò kim loại',
    senses: [
      ['metal detector', 'an electronic device for detecting the presence of metal objects'],
    ],
  },
  {
    file: 'garden-4057-luggage',
    alt: 'hành lý',
    senses: [['luggage', 'baggage such as suit cases and personal belongings.']],
  },
  {
    file: 'garden-4058-terroist',
    alt: 'kẻ khủng bố',
    senses: [
      ['Terroist', 'a person, usually a member of a group, who uses or advocates terrorism.'],
    ],
  },
  {
    file: 'garden-4059-body-scanner',
    alt: 'máy quét toàn thân',
    senses: [
      [
        'body scanner',
        'a device that virtually strip searches a person in order to look for hidden objects without physically removing clothes or making physical contact',
      ],
    ],
  },
  {
    file: 'garden-4060-facial',
    alt: 'chăm sóc da mặt',
    senses: [['facial', 'a treatment to beautify the face.']],
  },
  {
    file: 'garden-4061-manicure',
    alt: 'làm móng tay',
    senses: [
      [
        'manicure',
        'a cosmetic treatment of the hands and fingernails, including trimming and polishing of the nails.',
      ],
    ],
  },
  {
    file: 'garden-4062-pedicure',
    alt: 'làm móng chân',
    senses: [['pedicure', 'professional care and treatment of the feet']],
  },
  {
    file: 'garden-4063-spa',
    alt: 'spa',
    senses: [['spa', 'a luxurious resort or resort hotel.']],
  },
  {
    file: 'garden-4064-exfoliate',
    alt: 'tẩy tế bào chết',
    senses: [['exfoliate', 'to remove the surface of. such as skin and dirt']],
  },
  {
    file: 'garden-4065-sunscreen',
    alt: 'kem chống nắng',
    senses: [
      [
        'sunscreen',
        'a substance formulated to prevent sunburn, skin cancers, and other conditions caused by excessive exposure to the sun',
      ],
    ],
  },
  {
    file: 'garden-4066-massage',
    alt: 'xoa bóp',
    senses: [['massage', 'the act or art of treating the body by rubbing, kneading, patting']],
  },
  {
    file: 'garden-4067-tranquil',
    alt: 'tĩnh lặng',
    senses: [['tranquil', 'free from commotion or tumult; peaceful; quiet']],
  },
  {
    file: 'garden-4068-sunburn',
    alt: 'cháy nắng',
    senses: [
      ['sunburn', 'inflammation of the skin caused by overexposure to the sun or a sunlamp.'],
    ],
  },
  {
    file: 'garden-4069-tan',
    alt: 'da rám nắng',
    senses: [['tan', 'A brown color on the skin caused by the rays of the sun']],
  },
  {
    file: 'garden-4070-acupuncture',
    alt: 'châm cứu',
    senses: [
      [
        'acupuncture',
        'Chinese Medical practice or procedure that treats illness or provides local anesthesia by the insertion of needles at specified sites of the body.',
      ],
    ],
  },
  {
    file: 'garden-4071-pressure-point',
    alt: 'huyệt đạo',
    senses: [
      [
        'pressure point',
        'a point on the skin that is extremely sensitive to pressure because of the presence of pressure-sensing organs.',
      ],
    ],
  },
  {
    file: 'garden-4072-treatment',
    alt: 'liệu trình',
    senses: [['treatment', 'an act or manner of treating.']],
  },
  {
    file: 'garden-4073-needle',
    alt: 'cây kim',
    senses: [
      [
        'needle',
        'a small, slender, rodlike instrument, usually of polished steel, with a sharp point at one end',
      ],
    ],
  },
  {
    file: 'garden-4074-cupping',
    alt: 'giác hơi',
    senses: [
      [
        'cupping',
        'the process of drawing blood from the body and the application of a cupping glass',
      ],
    ],
  },
  {
    file: 'garden-4075-flesh',
    alt: 'thịt da',
    senses: [
      [
        'flesh',
        'the soft substance of a human or other animal body, consisting of muscle and fat.',
      ],
    ],
  },
  {
    file: 'garden-4076-painkiller',
    alt: 'thuốc giảm đau',
    senses: [['painkiller', 'a drug, treatment, or anything else that relieves pain']],
  },
  {
    file: 'garden-4077-meditation',
    alt: 'thiền định',
    senses: [['meditation', 'devout religious contemplation or spiritual introspection.']],
  },
  {
    file: 'garden-4078-tai-chi',
    alt: 'thái cực quyền',
    senses: [
      [
        'tai chi',
        'a meditative exercise, characterized by slow circular and stretching movements and positions of bodily balance.',
      ],
    ],
  },
  {
    file: 'garden-4079-herb',
    alt: 'dược thảo',
    senses: [['herb', 'a plant when valued for its medicinal properties']],
  },
  {
    file: 'garden-4080-incense',
    alt: 'hương trầm',
    senses: [['incense', 'he perfume or smoke arising from a substance when burned']],
  },
  {
    file: 'garden-4081-brother',
    alt: 'anh, em trai',
    senses: [['brother', 'a male sibling']],
  },
  {
    file: 'garden-4082-uncle',
    alt: 'bác, chú, cậu',
    senses: [['uncle', "a brother of one's father or mother."]],
  },
  {
    file: 'garden-4083-cousin',
    alt: 'anh chị em họ',
    senses: [['cousin', 'the son or daughter of an uncle or aunt.']],
  },
  {
    file: 'garden-4084-aunt',
    alt: 'cô, dì, bác gái',
    senses: [['aunt', "the sister of one's father or mother."]],
  },
  {
    file: 'garden-4085-step-son',
    alt: 'con riêng của vợ hoặc chồng',
    senses: [['step son', "a son of one's husband or wife by a previous marriage."]],
  },
  {
    file: 'garden-4086-ex-wife',
    alt: 'vợ cũ',
    senses: [['ex-wife', "a woman who was formerly a particular man's wife"]],
  },
  {
    file: 'garden-4087-niece',
    alt: 'cháu gái',
    senses: [['Niece', "a daughter of a person's brother or sister."]],
  },
  {
    file: 'garden-4088-family-reunion',
    alt: 'buổi họp mặt gia đình',
    senses: [
      [
        'family reunion',
        'a gathering of relatives, friends, or associates at regular intervals or after separation',
      ],
    ],
  },
  {
    file: 'garden-4089-biological',
    alt: 'ruột thịt',
    senses: [['biological', 'Being of the same genes and blood as another family member']],
  },
  {
    file: 'garden-4090-adopted',
    alt: 'được nhận nuôi',
    senses: [['adopted', "to take and rear (the child of other parents) as one's own child."]],
  },
  {
    file: 'garden-4091-vaccine',
    alt: 'vắc-xin',
    senses: [['vaccine', 'a medical substance that protects people or animals']],
  },
  {
    file: 'garden-4092-polio',
    alt: 'bệnh bại liệt',
    senses: [['Polio', 'acute viral disease, usually affecting children and young adults']],
  },
  {
    file: 'garden-4093-tetanus',
    alt: 'bệnh uốn ván',
    senses: [
      [
        'Tetanus',
        'an infectious, often fatal disease caused by a specific bacterium that enters the body through wounds',
      ],
    ],
  },
  {
    file: 'garden-4094-hepatitis',
    alt: 'viêm gan',
    senses: [['Hepatitis', 'inflammation of the liver, caused by a virus or a toxin']],
  },
  {
    file: 'garden-4095-rubella',
    alt: 'bệnh rubella',
    senses: [
      [
        'Rubella',
        'a mild contagious viral disease characterized by fever, mild upper respiratory congestion, and a fine red rash lasting a few days',
      ],
    ],
  },
  {
    file: 'garden-4096-chickenpox',
    alt: 'bệnh thủy đậu',
    senses: [
      [
        'Chickenpox',
        'A disease common of children, characterized by mild headache and fever, and eruption of blisters on the skin',
      ],
    ],
  },
  {
    file: 'garden-2769-edgy-pump',
    alt: 'giày cao gót cá tính',
    senses: [['edgy pump', 'a low-cut low-heeled shoe']],
  },
  {
    file: 'garden-2770-open-toe-shoe',
    alt: 'giày hở mũi',
    senses: [['open-toe shoe', 'the shoe with the toes exposed']],
  },
  {
    file: 'garden-2771-two-inch-heel',
    alt: 'gót hai inch',
    senses: [['two-inch heel', 'length of the heel is 2 inches']],
  },
  {
    file: 'garden-2772-pointed-shoe',
    alt: 'giày mũi nhọn',
    senses: [['pointed shoe', 'the shoe having a narrow top']],
  },
  {
    file: 'garden-2773-pinch',
    alt: 'cấn, kẹp đau',
    senses: [['pinch', 'squeeze between the thumb and a finger']],
  },
  {
    file: 'garden-2774-insole',
    alt: 'lót trong',
    senses: [['insole', 'the inner sole of a shoe']],
  },
  {
    file: 'garden-2775-cut-into',
    alt: 'cấn vào da',
    senses: [['cut into', 'tight and hurt the body with a sharp thing']],
  },
  {
    file: 'garden-2776-snug',
    alt: 'vừa khít',
    senses: [['snug', 'fitting closely']],
  },
  {
    file: 'garden-2777-loose',
    alt: 'rộng thùng thình',
    senses: [['loose', 'not fitting closely or tightly']],
  },
  {
    file: 'garden-2778-the-next-size-up',
    alt: 'cỡ lớn hơn một số',
    senses: [['the (next) size up', 'one size bigger']],
  },
  {
    file: 'garden-2779-the-next-size-down',
    alt: 'cỡ nhỏ hơn một số',
    senses: [['the (next) size down', 'one size smaller']],
  },
  {
    file: 'garden-2780-break-in',
    alt: 'đi cho giãn',
    senses: [['break in', 'to wear or use in order to make comfortable']],
  },
  {
    file: 'garden-2781-mold',
    alt: 'cái khuôn',
    senses: [['mold', 'a container used to give its shape to something']],
  },
  {
    file: 'garden-2782-collectible',
    alt: 'món đáng sưu tầm',
    senses: [['collectible', 'considered valuable by collectors']],
  },
  {
    file: 'garden-2783-action-figure',
    alt: 'mô hình nhân vật',
    senses: [['action figure', 'a posable plastic figurine of a character']],
  },
  {
    file: 'garden-2784-yoyo',
    alt: 'con yoyo',
    senses: [['Yoyo', 'a kind of toy']],
  },
  {
    file: 'garden-2785-spongebob-squarepants',
    alt: 'Bob Bọt Biển',
    senses: [['Spongebob Squarepants', 'an animated television series']],
  },
  {
    file: 'garden-2786-pirates-lego-set',
    alt: 'bộ Lego cướp biển',
    senses: [['Pirates Lego set', 'a toy set of Lego']],
  },
  {
    file: 'garden-2787-set',
    alt: 'bộ',
    senses: [['set', 'a group of similar things that belong together']],
  },
  {
    file: 'garden-2788-x-men',
    alt: 'nhóm X-Men',
    senses: [['X-Men', 'a fictional superhero team']],
  },
  {
    file: 'garden-2789-play-doh',
    alt: 'đất sét nặn PLAY-DOH',
    senses: [['PLAY-DOH', 'a modeling compound used by children']],
  },
  {
    file: 'garden-2790-treasure-chest',
    alt: 'hòm châu báu',
    senses: [['Treasure chest', 'a chest filled with valuables']],
  },
  {
    file: 'garden-2791-jigsaw-puzzle',
    alt: 'tranh xếp hình',
    senses: [['jigsaw puzzle', 'irregularly cut pieces that form a picture when fitted together']],
  },
  {
    file: 'garden-2792-plush-toy',
    alt: 'thú nhồi bông',
    senses: [['plush toy', 'toy sewn from fabric stuffed with a material such as cotton']],
  },
  {
    file: 'garden-2793-skipping-rope-jump-rope',
    alt: 'dây nhảy',
    senses: [
      [
        'skipping rope / jump rope',
        'rope with handles on each end swung around while someone jumps over it',
      ],
    ],
  },
  {
    file: 'garden-2794-building-blocks',
    alt: 'khối xếp hình',
    senses: [
      [
        'building blocks',
        'set of cube-shaped blocks used by children to make simple constructions',
      ],
    ],
  },
  {
    file: 'garden-2795-train-set',
    alt: 'bộ xe lửa mô hình',
    senses: [
      [
        'train set',
        'toy consisting of small models of railroad trains and the track for them to run on',
      ],
    ],
  },
  {
    file: 'garden-2796-norm',
    alt: 'chuyện thường tình',
    senses: [['norm', 'something is usual or expected']],
  },
  {
    file: 'garden-2797-currency',
    alt: 'đồng tiền',
    senses: [['Currency', 'the money that a country uses']],
  },
  {
    file: 'garden-2798-margin-deposit',
    alt: 'tiền ký quỹ',
    senses: [['margin deposit', 'he sum of money required to reinstate']],
  },
  {
    file: 'garden-2799-drastically',
    alt: 'mạnh và nhanh',
    senses: [['drastically', 'taking effect rapidly']],
  },
  {
    file: 'garden-2800-split-second',
    alt: 'trong tích tắc',
    senses: [['split second', 'very quickly;just a second']],
  },
  {
    file: 'garden-2801-bid',
    alt: 'giá đặt mua',
    senses: [['bid', 'an offer to pay a particular amount of money']],
  },
  {
    file: 'garden-2802-depreciate',
    alt: 'mất giá',
    senses: [['depreciate', 'decrease in the value of a currency in response to market demands']],
  },
  {
    file: 'garden-2803-spread',
    alt: 'chênh lệch giá',
    senses: [['spread', 'the difference between the bid and the ask for a given currency pair']],
  },
  {
    file: 'garden-2804-otc-over-the-counter-market',
    alt: 'thị trường OTC',
    senses: [
      [
        'OTC (over the counter) market',
        'a market that has no central exchange so exchanges are done interbank between two parties',
      ],
    ],
  },
  {
    file: 'garden-2805-speculative',
    alt: 'mang tính đầu cơ',
    senses: [
      [
        'speculative',
        'buying and selling in the hope of making a profit, rather than for some business-related need',
      ],
    ],
  },
  {
    file: 'garden-2806-base-currency',
    alt: 'đồng tiền yết giá',
    senses: [['base currency', 'the currency in which the investor buys or sells']],
  },
  {
    file: 'garden-2807-swollen',
    alt: 'sưng',
    senses: [['swollen', 'some parts are bigger than others due to a certain']],
  },
  {
    file: 'garden-2808-come-down-with',
    alt: 'nhiễm bệnh',
    senses: [['come down with', 'get sick']],
  },
  {
    file: 'garden-2809-antibiotics',
    alt: 'thuốc kháng sinh',
    senses: [['antibiotics', 'chemical substance that can kill a virus']],
  },
  {
    file: 'garden-2810-contagious',
    alt: 'lây',
    senses: [['contagious', 'having a sickness that other people can catch']],
  },
  {
    file: 'garden-2811-a-doctor-s-note',
    alt: 'giấy bác sĩ',
    senses: [
      ['a doctor’s note', "note from doctor explaining a patient's absence due to sickness"],
    ],
  },
  {
    file: 'garden-2812-dehydrated',
    alt: 'mất nước',
    senses: [['dehydrated', 'not having enough water in the body']],
  },
  {
    file: 'garden-2813-breathless',
    alt: 'hụt hơi',
    senses: [['breathless', 'unable to take enough air into your lungs']],
  },
  {
    file: 'garden-2814-injection',
    alt: 'thuốc tiêm',
    senses: [
      ['injection', 'a liquid injected into the body for medicinal purposes by use of a needle'],
    ],
  },
  {
    file: 'garden-2815-waiting-room',
    alt: 'phòng chờ',
    senses: [['waiting room', 'a room for people to wait before going in to see the doctor']],
  },
  {
    file: 'garden-2816-stethoscope',
    alt: 'ống nghe',
    senses: [
      [
        'stethoscope',
        'instrument used for listening to sounds produced within the body, such as the heartbeat',
      ],
    ],
  },
  {
    file: 'garden-2817-otoscope',
    alt: 'đèn soi tai',
    senses: [
      [
        'otoscope',
        'instrument for examining the interior of the ear, especially the eardrum, consisting essentially of a magnifying lens and a light',
      ],
    ],
  },
  {
    file: 'garden-2818-examining-exam-room',
    alt: 'phòng khám',
    senses: [
      [
        'examining (exam) room',
        'a small room where a physician may examine a patient with some privacy',
      ],
    ],
  },
  {
    file: 'garden-2819-refreshment',
    alt: 'đồ uống nhẹ',
    senses: [['refreshment', 'drinks']],
  },
  {
    file: 'garden-2820-interview',
    alt: 'buổi phỏng vấn',
    senses: [['interview', 'a meeting at which people talk to each other']],
  },
  {
    file: 'garden-2821-resume',
    alt: 'bản lý lịch',
    senses: [['resume', 'a short document describing your education, work h']],
  },
  {
    file: 'garden-2822-recommend',
    alt: 'giới thiệu',
    senses: [['recommend', 'suggest']],
  },
  {
    file: 'garden-2823-background',
    alt: 'nền tảng bản thân',
    senses: [['background', 'the experiences, knowledge, education of a person']],
  },
  {
    file: 'garden-2824-make-some-time',
    alt: 'dành ít thời gian',
    senses: [['make some time', 'manage to find to time']],
  },
  {
    file: 'garden-2825-it-s-a-pleasure-to',
    alt: 'rất vui được',
    senses: [["It's a pleasure to", "It's happy to"]],
  },
  {
    file: 'garden-2826-introduction',
    alt: 'phần giới thiệu',
    senses: [['introduction', 'formally introducing yourself to someone']],
  },
  {
    file: 'garden-2827-business-attire',
    alt: 'trang phục công sở',
    senses: [['business attire', 'formal business clothes (usually a suit and tie)']],
  },
  {
    file: 'garden-2828-interveiwer',
    alt: 'người phỏng vấn',
    senses: [['interveiwer', 'the person giving the interview']],
  },
  {
    file: 'garden-2829-interviewee',
    alt: 'người được phỏng vấn',
    senses: [['interviewee', 'the person being interviewed']],
  },
  {
    file: 'garden-2830-human-resource-department',
    alt: 'phòng nhân sự',
    senses: [['human resource department', 'the department in charge of hiring new employees']],
  },
  {
    file: 'garden-2831-go-to-sleep',
    alt: 'đi vào giấc',
    senses: [['go to sleep', 'fall asleep']],
  },
  {
    file: 'garden-2832-sedative',
    alt: 'thuốc an thần',
    senses: [['sedative', 'a drug that calms or relaxes someone']],
  },
  {
    file: 'garden-4097-measles',
    alt: 'bệnh sởi',
    senses: [
      [
        'Measles',
        'an acute infectious disease occurring mostly in children. red spots being a common sympton',
      ],
    ],
  },
  {
    file: 'garden-4098-mumps',
    alt: 'bệnh quai bị',
    senses: [
      ['Mumps', 'characterized by inflammatory swelling of the usually other salivary glands'],
    ],
  },
  {
    file: 'garden-4099-aminister',
    alt: 'chích ngừa, cho dùng',
    senses: [['aminister', 'aminister']],
  },
  {
    file: 'garden-4100-taj-mahal',
    alt: 'đền Taj Mahal',
    senses: [['Taj Mahal', 'A mausoleum located in India made entirely of white marble.']],
  },
  {
    file: 'garden-4101-great-wall',
    alt: 'Vạn Lý Trường Thành',
    senses: [['Great Wall', 'An extensive wall in China that kept invaders at bay']],
  },
  {
    file: 'garden-4102-petra',
    alt: 'thành cổ Petra',
    senses: [['Petra', 'A historical city in Jordan which was carved out of the mountain,']],
  },
  {
    file: 'garden-4103-machu-pichu',
    alt: 'Machu Picchu',
    senses: [['Machu Pichu', 'An Inca ancient city set high in the Andes mountains in Peru']],
  },
  {
    file: 'garden-4104-pyramid',
    alt: 'kim tự tháp',
    senses: [
      ['pyramid', 'a structure where the outer surfaces are triangular and converge at a point'],
    ],
  },
  {
    file: 'garden-4105-colosseum',
    alt: 'đấu trường Colosseum',
    senses: [['Colosseum', 'An ancient amphitheater located in Rome']],
  },
  {
    file: 'garden-4106-gladiator',
    alt: 'đấu sĩ',
    senses: [
      ['gladiator', 'A person trained to entertain the public by engaging in mortal combat'],
    ],
  },
  {
    file: 'garden-4107-tomb',
    alt: 'ngôi mộ',
    senses: [['tomb', 'A grave or other place of burial']],
  },
  {
    file: 'garden-4108-world-heritage-site',
    alt: 'di sản thế giới',
    senses: [
      [
        'world heritage site',
        'an area or structure designated by UNESCO as being of global significance',
      ],
    ],
  },
  {
    file: 'garden-4109-mausoleum',
    alt: 'lăng mộ',
    senses: [
      [
        'Mausoleum',
        'an external free-standing building constructed as a monument enclosing the interment space or burial chamber of a deceased person',
      ],
    ],
  },
  {
    file: 'garden-4110-temple',
    alt: 'đền thờ',
    senses: [
      [
        'Temple',
        'a structure reserved for religious or spiritual activities, such as prayer and sacrifice',
      ],
    ],
  },
  {
    file: 'garden-4111-ruins',
    alt: 'phế tích',
    senses: [
      [
        'Ruins',
        'the remains of human-made architecture: structures that were once complete, as time went by, have fallen into a state of partial or complete deterioration',
      ],
    ],
  },
  {
    file: 'garden-4112-ancient',
    alt: 'cổ xưa',
    senses: [['Ancient', 'having been of long duration; of great age; very old.']],
  },
  {
    file: 'garden-4113-long-time-no-see',
    alt: 'lâu quá không gặp',
    senses: [
      [
        'Long time no see',
        "phrase used to express that you haven't seen someone in a very long time",
      ],
    ],
  },
  {
    file: 'garden-4114-orientation',
    alt: 'buổi định hướng',
    senses: [['orientation', 'a class where instructions are given on the first day at school']],
  },
  {
    file: 'garden-4115-settle-into',
    alt: 'làm quen dần',
    senses: [['settle into', "to become accustomed to one's new surroundings"]],
  },
  {
    file: 'garden-4116-frat-house',
    alt: 'nhà hội nam sinh',
    senses: [
      ['frat house', 'Fraternity house, place where members of a fraternity live and socialize'],
    ],
  },
  {
    file: 'garden-4117-frat-boy',
    alt: 'thành viên hội nam sinh',
    senses: [['frat boy', 'a term used to call people that are part of a fraternity']],
  },
  {
    file: 'garden-4118-drop',
    alt: 'bỏ môn',
    senses: [['drop', 'to quit or not continue a class']],
  },
  {
    file: 'garden-4119-credit',
    alt: 'tín chỉ',
    senses: [['credit', 'academic mark']],
  },
  {
    file: 'garden-4120-major',
    alt: 'chuyên ngành',
    senses: [['major', 'the specific focus of your undergraduate program']],
  },
  {
    file: 'garden-4121-gap-year',
    alt: 'năm gián đoạn',
    senses: [['gap year', 'A temporary one year absence from university']],
  },
  {
    file: 'garden-4122-thesis',
    alt: 'luận văn',
    senses: [
      ['thesis', 'A dissertation advancing an original point of view as a result of research'],
    ],
  },
  {
    file: 'garden-4123-minor',
    alt: 'ngành phụ',
    senses: [['minor', 'secondary course of study']],
  },
  {
    file: 'garden-4124-pre-law',
    alt: 'dự bị luật',
    senses: [
      [
        'pre-law',
        'any course of study taken by an undergraduate in preparation for study at a law school',
      ],
    ],
  },
  {
    file: 'garden-4125-freshman',
    alt: 'sinh viên năm nhất',
    senses: [['freshman', 'a first year student in high school or university']],
  },
  {
    file: 'garden-4126-home-school',
    alt: 'học tại nhà',
    senses: [['home school', 'to educate kids at home by a parent or tutor']],
  },
  {
    file: 'garden-4127-first-of-all',
    alt: 'trước tiên',
    senses: [['first of all', 'firstly']],
  },
  {
    file: 'garden-4128-read-up',
    alt: 'đọc tìm hiểu',
    senses: [['read up', 'to do research or instruct yourself on a topic']],
  },
  {
    file: 'garden-4129-isolate',
    alt: 'tách biệt',
    senses: [['isolate', 'to set apart from others; place alone']],
  },
  {
    file: 'garden-4130-social-interaction',
    alt: 'giao tiếp xã hội',
    senses: [['social interaction', 'meeting, talking, doing activities with people']],
  },
  {
    file: 'garden-4131-one-on-one',
    alt: 'một kèm một',
    senses: [['one-on-one', 'a meeting or class between two people']],
  },
  {
    file: 'garden-4132-weakness',
    alt: 'điểm yếu',
    senses: [['weakness', 'the quality or state of being weak']],
  },
  {
    file: 'garden-4133-bring-something-up',
    alt: 'nêu ra',
    senses: [['bring something up', 'to mention or open for discussion']],
  },
  {
    file: 'garden-4134-ged',
    alt: 'bằng GED',
    senses: [['GED', 'general education diploma which is the equivalent of a high school diploma']],
  },
  {
    file: 'garden-4135-sat',
    alt: 'kỳ thi SAT',
    senses: [
      [
        'SAT',
        'Scholastic Aptitude Test is a test which is taken throughout the US as an admission test to US colleges',
      ],
    ],
  },
  {
    file: 'garden-4136-tutor',
    alt: 'gia sư',
    senses: [
      ['tutor', 'a person employed in the education of others, either individually or in groups.'],
    ],
  },
  {
    file: 'garden-4137-recess',
    alt: 'giờ ra chơi',
    senses: [['recess', 'a short period of free time between school classes.']],
  },
  {
    file: 'garden-4138-quiz',
    alt: 'bài kiểm tra ngắn',
    senses: [['quiz', 'a short quick test']],
  },
  {
    file: 'garden-4139-borrow',
    alt: 'mượn',
    senses: [['borrow', 'to take or have something temporarily']],
  },
  {
    file: 'garden-4140-bucks',
    alt: 'đô',
    senses: [['bucks', 'dollar (slang )']],
  },
  {
    file: 'garden-4141-lend',
    alt: 'cho mượn',
    senses: [['lend', 'to give something to someone temporarily']],
  },
  {
    file: 'garden-4142-repay',
    alt: 'trả lại',
    senses: [['repay', 'pay back']],
  },
  {
    file: 'garden-4143-trust',
    alt: 'sự tin tưởng',
    senses: [['trust', 'confident expectation of something; hope.']],
  },
  {
    file: 'garden-4144-collateral',
    alt: 'tài sản thế chấp',
    senses: [['collateral', 'security pledged for the payment of a loan']],
  },
  {
    file: 'garden-4145-barter',
    alt: 'đổi hàng',
    senses: [['barter', 'the act of exchanging goods for other goods']],
  },
  {
    file: 'garden-4146-mooch',
    alt: 'kẻ hay xin xỏ',
    senses: [['mooch', 'a person that is always asking to borrow money or food']],
  },
  {
    file: 'garden-4147-loan',
    alt: 'khoản vay',
    senses: [['loan', 'Something lent for temporary use']],
  },
  {
    file: 'garden-4148-interest',
    alt: 'tiền lãi',
    senses: [['interest', 'a percentage added to a loan as a fee for lending money']],
  },
  {
    file: 'garden-4149-past-due',
    alt: 'quá hạn trả',
    senses: [
      ['past due', 'the status of a scheduled loan payment that has not been paid on time.'],
    ],
  },
  {
    file: 'garden-4150-coin',
    alt: 'đồng xu',
    senses: [['coin', 'a small round piece of money usually made from met']],
  },
  {
    file: 'garden-4151-piggy-bank',
    alt: 'heo đất',
    senses: [['piggy bank', 'a small container used to store coins']],
  },
  {
    file: 'garden-4152-bill',
    alt: 'tờ tiền giấy',
    senses: [['bill', 'form of money that is made from paper']],
  },
  {
    file: 'garden-4153-quarter',
    alt: 'đồng 25 xu',
    senses: [['quarter', 'a coin worth one fourth of a dollar']],
  },
  {
    file: 'garden-4154-dime',
    alt: 'đồng 10 xu',
    senses: [['dime', 'a coin worth one tenth of a dollar']],
  },
  {
    file: 'garden-4155-nickel',
    alt: 'đồng 5 xu',
    senses: [['nickel', 'a coin worth one twentieth of a dollar']],
  },
  {
    file: 'garden-4156-penny',
    alt: 'đồng 1 xu',
    senses: [['penny', 'a coin that is worth one cent or one one hundredth']],
  },
  {
    file: 'garden-4157-mint',
    alt: 'đúc tiền',
    senses: [['Mint', 'To make or fabricate coins']],
  },
  {
    file: 'garden-4158-treasury',
    alt: 'kho bạc',
    senses: [['Treasury', 'A place in which private or public funds are kept']],
  },
  {
    file: 'garden-4159-safe',
    alt: 'két sắt',
    senses: [['Safe', 'A large metallic vault used to store money safely']],
  },
  {
    file: 'garden-4160-bling',
    alt: 'của nả lấp lánh',
    senses: [['Bling', 'Slang term used for money, gold and jewelery']],
  },
  {
    file: 'garden-1525-cold-turkey',
    alt: 'cắt hẳn một lần',
    senses: [['cold turkey', 'Immediate, complete withdrawal from something']],
  },
  {
    file: 'garden-1526-nicotine-patch',
    alt: 'miếng dán nicotine',
    senses: [['nicotine patch', 'a patch that slowly releases nicotine into the body']],
  },
  {
    file: 'garden-1527-ashtray',
    alt: 'gạt tàn',
    senses: [['ashtray', 'A receptacle for tobacco ashes and cigarettes and cigars']],
  },
  {
    file: 'garden-1528-cut-down',
    alt: 'giảm bớt',
    senses: [['cut down', 'reduce he amount taken or used']],
  },
  {
    file: 'garden-1529-drag',
    alt: 'hơi thuốc',
    senses: [['drag', 'smoking a cigarette once, a puff, share a cigar with someone']],
  },
  {
    file: 'garden-1530-tar',
    alt: 'nhựa thuốc lá',
    senses: [
      [
        'tar',
        'A solid, sticky substance that remains when tobacco is burned. It accumulates in the lungs of smokers and is considered carcinogenic.',
      ],
    ],
  },
  {
    file: 'garden-1531-lighter',
    alt: 'bật lửa',
    senses: [['lighter', 'A mechanical device for lighting a cigarette, cigar, or pipe.']],
  },
  {
    file: 'garden-1532-match',
    alt: 'que diêm',
    senses: [
      [
        'match',
        'a thin strip of wood or cardboard tipped with a chemical that ignites when scraped against a rough or specially treated surface',
      ],
    ],
  },
  {
    file: 'garden-1533-stogie',
    alt: 'điếu thuốc',
    senses: [['stogie', 'informal of saying cigarette']],
  },
  {
    file: 'garden-1534-butt',
    alt: 'đầu lọc',
    senses: [
      [
        'butt',
        'the end of the cigarette which contains the filter and is placed in the mouth to smoke',
      ],
    ],
  },
  {
    file: 'garden-1535-open-mic-night',
    alt: 'đêm diễn tự do',
    senses: [['open mic night', 'when a club or restaurant allows for anyone to sign or perform']],
  },
  {
    file: 'garden-1536-stand-up-comedy',
    alt: 'tấu hài độc thoại',
    senses: [['stand-up comedy', 'when someone performs comedy while standing on a stage']],
  },
  {
    file: 'garden-1537-routine',
    alt: 'bài diễn',
    senses: [['routine', 'a series of things (such as movements or jokes)']],
  },
  {
    file: 'garden-1538-zinger',
    alt: 'câu chọc sắc',
    senses: [['zinger', 'a quick and clever comment that criticizes']],
  },
  {
    file: 'garden-1539-heckler',
    alt: 'kẻ chọc ngang',
    senses: [['heckler', 'someone who interrupts (someone, such as a speaker)']],
  },
  {
    file: 'garden-1540-comeback',
    alt: 'câu đáp trả',
    senses: [['comeback', 'A reply to an insult; a witty retort.']],
  },
  {
    file: 'garden-1541-dis',
    alt: 'nói hạ',
    senses: [['dis', 'insulting or in some other way defaming someone or something.']],
  },
  {
    file: 'garden-1542-punk',
    alt: 'chơi lỡm',
    senses: [['punk', 'to play a joke or prank someone']],
  },
  {
    file: 'garden-1543-mock',
    alt: 'nhại, chê cười',
    senses: [['mock', 'make fun of or laugh at someone']],
  },
  {
    file: 'garden-1544-ad-lib',
    alt: 'diễn tùy hứng',
    senses: [['ad lib', 'In an unrestrained manner; spontaneously.']],
  },
  {
    file: 'garden-1545-genre',
    alt: 'thể loại',
    senses: [['genre', 'a kind of literary or artistic work']],
  },
  {
    file: 'garden-1546-acronym',
    alt: 'từ viết tắt',
    senses: [['acronym', 'abbreviations']],
  },
  {
    file: 'garden-1547-sudden-death',
    alt: 'loạt phân định',
    senses: [['sudden death', 'extra ime to determine a winner after a tie']],
  },
  {
    file: 'garden-1548-the-pressure-is-on',
    alt: 'áp lực đè lên vai',
    senses: [['the pressure is on', 'the outcome or result depends on you']],
  },
  {
    file: 'garden-1549-double-or-nothing',
    alt: 'gấp đôi hoặc trắng tay',
    senses: [['double or nothing', 'used when you want to bet twice as much']],
  },
  {
    file: 'garden-1550-air-guitar',
    alt: 'đàn ghi-ta tưởng tượng',
    senses: [['air guitar', 'when a person pretends to play the guitar when listening to music']],
  },
  {
    file: 'garden-1551-a-capella',
    alt: 'hát không nhạc đệm',
    senses: [['a capella', 'to sing without any instruments or music']],
  },
  {
    file: 'garden-1552-encore',
    alt: 'tiếng gọi hát thêm',
    senses: [
      ['encore', 'a demand by an audience for an additional performance at the end of a concert'],
    ],
  },
  {
    file: 'garden-1553-chorus',
    alt: 'điệp khúc',
    senses: [['chorus', 'a part of a song repeated after each verse']],
  },
  {
    file: 'garden-1554-hit',
    alt: 'bản hit',
    senses: [['hit', 'a person or thing that gains wide appeal or fame']],
  },
  {
    file: 'garden-1555-all-she-ever-does',
    alt: 'suốt ngày cô ấy chỉ',
    senses: [['all she ever does', 'indicates something (she) does very often']],
  },
  {
    file: 'garden-1556-pride-and-joy',
    alt: 'niềm tự hào',
    senses: [['pride and joy', 'someone or something that makes you very proud']],
  },
  {
    file: 'garden-1557-pine',
    alt: 'khắc khoải mong',
    senses: [['pine', 'to want or desire (someone or something) very much']],
  },
  {
    file: 'garden-1558-go-through-with',
    alt: 'làm cho tới',
    senses: [['go through with', 'to do (something that you have thought or talked about)']],
  },
  {
    file: 'garden-1559-incorrigible',
    alt: 'không sửa nổi',
    senses: [['incorrigible', 'not able to be corrected or changed']],
  },
  {
    file: 'garden-1560-mother-in-law',
    alt: 'mẹ vợ',
    senses: [['mother-in-law', "the mother of someone's wife"]],
  },
  {
    file: 'garden-1561-elope',
    alt: 'bỏ trốn theo nhau',
    senses: [
      ['elope', 'To run away with a lover, especially with the intention of getting married.'],
    ],
  },
  {
    file: 'garden-1562-arranged-marriage',
    alt: 'cuộc hôn nhân sắp đặt',
    senses: [
      [
        'arranged marriage',
        'a marriage arranged by someone other than the persons getting married',
      ],
    ],
  },
  {
    file: 'garden-1563-dowry',
    alt: 'của hồi môn',
    senses: [['dowry', 'Money or property brought by a bride to her husband at marriage']],
  },
  {
    file: 'garden-1564-spouse',
    alt: 'vợ hoặc chồng',
    senses: [['spouse', 'A marriage partner; a husband or wife.']],
  },
  {
    file: 'garden-1565-foster',
    alt: 'nuôi dưỡng',
    senses: [['foster', 'to help (something) grow or develop']],
  },
  {
    file: 'garden-1566-yearn',
    alt: 'khát khao',
    senses: [['yearn', 'to feel a strong desire or wish for something']],
  },
  {
    file: 'garden-1567-pre-eminence',
    alt: 'vị thế trổi vượt',
    senses: [['pre-eminence', 'more important, skillful, or successful than other']],
  },
  {
    file: 'garden-1568-scourge',
    alt: 'tai họa',
    senses: [['scourge', 'someone or something that causes a great amount of trouble']],
  },
  {
    file: 'garden-1569-we-now-stand',
    alt: 'nay ta đang đứng',
    senses: [['we now stand', 'to be in a particular place or position']],
  },
  {
    file: 'garden-1570-stricken',
    alt: 'bị giáng đòn nặng',
    senses: [['stricken', 'badly affected by disease, pain, grief, etc']],
  },
  {
    file: 'garden-1571-democrat',
    alt: 'đảng viên Dân chủ',
    senses: [
      [
        'Democrat',
        'US politics a member or supporter of the Democratic Party, the more liberal of the two main political parties in the US',
      ],
    ],
  },
  {
    file: 'garden-1572-republican',
    alt: 'thuộc Đảng Cộng hòa',
    senses: [
      [
        'Republican',
        'belonging to the Republican Party, the more conservative of the two main political parties in the US',
      ],
    ],
  },
  {
    file: 'garden-1573-first-lady',
    alt: 'đệ nhất phu nhân',
    senses: [['first lady', '(in the US) the wife of the president elect']],
  },
  {
    file: 'garden-1574-campaign',
    alt: 'chiến dịch',
    senses: [
      [
        'campaign',
        'An operation or series of operations energetically pursued to accomplish a purpose',
      ],
    ],
  },
  {
    file: 'garden-1575-pump-iron',
    alt: 'tập tạ',
    senses: [['pump iron', 'to lift weights in order to make your muscles strong']],
  },
  {
    file: 'garden-1576-pull-a-muscle',
    alt: 'giãn cơ, trật cơ',
    senses: [['pull a muscle', 'to hurt (a muscle, tendon, or ligament) by stretch']],
  },
  {
    file: 'garden-1577-pointer',
    alt: 'lời chỉ dẫn',
    senses: [['pointer', 'suggestions, help']],
  },
  {
    file: 'garden-1578-physique',
    alt: 'thể hình',
    senses: [['physique', "the size and shape of a person's body"]],
  },
  {
    file: 'garden-1579-ripped',
    alt: 'cơ bắp cuồn cuộn',
    senses: [['ripped', 'having a strong and muscular body or shape']],
  },
  {
    file: 'garden-1580-barbell',
    alt: 'thanh tạ đòn',
    senses: [
      [
        'barbell',
        'a long metal rod to which heavy discs are attached at each end for weightlifting',
      ],
    ],
  },
  {
    file: 'garden-1581-treadmill',
    alt: 'máy chạy bộ',
    senses: [
      [
        'treadmill',
        'an exercise machine that consists of a continuous moving belt on which to walk or jog',
      ],
    ],
  },
  {
    file: 'garden-1582-spinning',
    alt: 'tập xe đạp trong phòng',
    senses: [
      [
        'spinning',
        'an aerobic exercise that takes place on a specially designed stationary bicycle',
      ],
    ],
  },
  {
    file: 'garden-1583-sit-up',
    alt: 'gập bụng',
    senses: [['sit-up', 'an excercise performed to work out the abdominal muscles']],
  },
  {
    file: 'garden-1584-freak-out',
    alt: 'mất bình tĩnh',
    senses: [['freak out', "to lose one's nerve, become suddenly anxious"]],
  },
  {
    file: 'garden-1585-ask-someone-out',
    alt: 'mời ai đi hẹn hò',
    senses: [['ask (someone) out', 'to request a date']],
  },
  {
    file: 'garden-1586-commit',
    alt: 'đưa vào viện tâm thần',
    senses: [['commit', 'put in a mental hospital']],
  },
  {
    file: 'garden-1587-get-married',
    alt: 'kết hôn',
    senses: [['get married', 'to join in marriage']],
  },
  {
    file: 'garden-1588-date',
    alt: 'buổi hẹn hò',
    senses: [['date', 'a romantic meeting']],
  },
  {
    file: 'garden-2961-coach',
    alt: 'ghế phổ thông',
    senses: [['coach', 'a less expensive travel seating option']],
  },
  {
    file: 'garden-2962-hard-sleeper',
    alt: 'giường cứng',
    senses: [['hard-sleeper', 'a sleeping train car with less padding']],
  },
  {
    file: 'garden-2963-soft-sleeper',
    alt: 'giường mềm',
    senses: [['soft-sleeper', 'a sleeping train car with more padding']],
  },
  {
    file: 'garden-2964-train-conductor',
    alt: 'trưởng tàu',
    senses: [['train conductor', 'the person in charge of operating the train']],
  },
  {
    file: 'garden-2965-frustrating',
    alt: 'gây bực',
    senses: [['frustrating', 'to cause feelings of discouragement or bafflement']],
  },
  {
    file: 'garden-2966-slowly-but-surely',
    alt: 'chậm mà chắc',
    senses: [['slowly but surely', 'happening gradually but inevitably or without fail']],
  },
  {
    file: 'garden-2967-to-prove-oneself',
    alt: 'tự chứng tỏ mình',
    senses: [['to prove oneself', 'to show to have the character or ability expected']],
  },
  {
    file: 'garden-2968-long-term',
    alt: 'dài hạn',
    senses: [['long-term', 'covering a relatively long period of time']],
  },
  {
    file: 'garden-2969-challenging',
    alt: 'nhiều thử thách',
    senses: [
      [
        'challenging',
        "a test of one's abilities or resources in a demanding but stimulating undertaking",
      ],
    ],
  },
  {
    file: 'garden-2970-unsatisfied',
    alt: 'chưa thấy thỏa',
    senses: [['unsatisfied', 'a feeling of unfulfillment']],
  },
  {
    file: 'garden-2971-promote',
    alt: 'thăng tiến',
    senses: [['promote', 'to go up in rank or status(at your job)']],
  },
  {
    file: 'garden-2972-trial-period',
    alt: 'thời gian thử việc',
    senses: [['trial period', 'to prove your worth(at your job)']],
  },
  {
    file: 'garden-2973-food-critic',
    alt: 'nhà bình phẩm món ăn',
    senses: [['food critic', 'a person who critiques food at restaurants']],
  },
  {
    file: 'garden-2974-disinterested',
    alt: 'không hứng thú',
    senses: [['disinterested', 'to not have an interest in something']],
  },
  {
    file: 'garden-2975-to-set-the-table',
    alt: 'dọn bàn ăn',
    senses: [['to set the table', 'prepare the table so as to sit down and eat']],
  },
  {
    file: 'garden-2976-anything-in-particular',
    alt: 'có gì cụ thể không',
    senses: [['anything in particular', 'anything specific']],
  },
  {
    file: 'garden-2977-silverware',
    alt: 'bộ dao thìa nĩa',
    senses: [['silverware', 'eating utensils: fork, spoon, knife']],
  },
  {
    file: 'garden-2978-to-roast',
    alt: 'nướng lò',
    senses: [['to roast', 'to bake uncovered, esp. in an oven']],
  },
  {
    file: 'garden-2979-serving-dish',
    alt: 'đĩa bày món',
    senses: [['serving dish', 'a dish used for serving food']],
  },
  {
    file: 'garden-2980-fork',
    alt: 'nĩa xà lách',
    senses: [['fork', 'a fork used specifically for eating salads']],
  },
  {
    file: 'garden-2981-fine-china',
    alt: 'bộ đồ sứ cao cấp',
    senses: [['fine china', 'a term used for expensive dinnerware']],
  },
  {
    file: 'garden-2982-spoon',
    alt: 'thìa súp',
    senses: [['spoon', 'spoon used specifically for eating soup']],
  },
  {
    file: 'garden-2983-dinner-party',
    alt: 'bữa tiệc tối',
    senses: [['dinner party', 'inviting friends over for dinner']],
  },
  {
    file: 'garden-2984-tea-kettle',
    alt: 'ấm đun nước',
    senses: [['tea kettle', 'a pot used for boiling the water for tea']],
  },
  {
    file: 'garden-2985-to-undervalue',
    alt: 'đánh giá thấp',
    senses: [['to undervalue', 'to put too low a value on']],
  },
  {
    file: 'garden-2986-refreshing',
    alt: 'tươi mát lại người',
    senses: [['refreshing', 'to provide new vigor and energy by rest, food, etc.']],
  },
  {
    file: 'garden-2987-a-touch',
    alt: 'một chút',
    senses: [['a touch', 'a slight quantity or degree']],
  },
  {
    file: 'garden-2988-subtle',
    alt: 'tinh tế',
    senses: [['subtle', 'so slight as to be difficult to detect or describe']],
  },
  {
    file: 'garden-2989-manageable',
    alt: 'xoay xở được',
    senses: [['manageable', 'that can be managed or controlled']],
  },
  {
    file: 'garden-2990-panini',
    alt: 'bánh panini',
    senses: [['panini', 'originally an italian style sandwich made with a small loaf of bread']],
  },
  {
    file: 'garden-2991-deli',
    alt: 'tiệm đồ nguội',
    senses: [['deli', 'a store where you can buy sandwich meats and bread']],
  },
  {
    file: 'garden-2992-cooking-show',
    alt: 'chương trình dạy nấu ăn',
    senses: [['cooking show', 'a show which teaches people how to cook']],
  },
  {
    file: 'garden-2993-wheat-bread',
    alt: 'bánh mì lúa mì',
    senses: [['wheat bread', 'a dark brown bread considered to be healthier to eat']],
  },
  {
    file: 'garden-2994-pickles',
    alt: 'dưa chuột muối',
    senses: [['pickles', 'a cucumber which has been fermented in a vinegar solution']],
  },
  {
    file: 'garden-2995-strengths',
    alt: 'điểm mạnh',
    senses: [['strengths', 'a quality that makes someone effective or useful']],
  },
  {
    file: 'garden-2996-focus',
    alt: 'sự tập trung',
    senses: [['focus', 'giving attention and effort to a specific task']],
  },
  {
    file: 'garden-2997-hard-working',
    alt: 'chịu khó',
    senses: [['hard-working', 'worked hard']],
  },
  {
    file: 'garden-2998-prove',
    alt: 'chứng minh',
    senses: [['prove', 'show the truth by some evidence']],
  },
  {
    file: 'garden-2999-team',
    alt: 'nhóm, đội',
    senses: [['team', 'group of people who work together to achieve a com']],
  },
  {
    file: 'garden-3000-player',
    alt: 'người chơi',
    senses: [['player', 'person taking part in a sporting event']],
  },
  {
    file: 'garden-3001-positive',
    alt: 'tích cực',
    senses: [['positive', 'good']],
  },
  {
    file: 'garden-3002-passionate',
    alt: 'đầy nhiệt huyết',
    senses: [['passionate', 'have a lot of interest in or passion for a particu']],
  },
  {
    file: 'garden-3003-passion',
    alt: 'niềm say mê',
    senses: [['passion', 'enthusiasm that one has when doing things']],
  },
  {
    file: 'garden-3004-over-confident',
    alt: 'tự tin quá đà',
    senses: [['over-confident', 'to have too much confidence to a fault']],
  },
  {
    file: 'garden-3005-hobby',
    alt: 'thú vui',
    senses: [['hobby', 'an activity done for pure enjoyment']],
  },
  {
    file: 'garden-3006-outgoing',
    alt: 'hòa đồng',
    senses: [['outgoing', 'a person who is easy to get a long with']],
  },
  {
    file: 'garden-3007-co-workers',
    alt: 'đồng nghiệp',
    senses: [['co-workers', 'the people who work with you']],
  },
  {
    file: 'garden-3008-goal-oriented',
    alt: 'hướng mục tiêu',
    senses: [['goal oriented', 'a person who actively pursues ways to better themselves']],
  },
  {
    file: 'garden-3009-to-grab-a-bite',
    alt: 'ăn nhanh miếng gì',
    senses: [['to grab a bite', 'to quickly get something to eat']],
  },
  {
    file: 'garden-3010-mascara',
    alt: 'mascara',
    senses: [['mascara', 'a cosmetic applied to thicken, lengthen, and darken the eyelashes']],
  },
  {
    file: 'garden-3011-eye-shadow',
    alt: 'phấn mắt',
    senses: [['eye shadow', 'a cosmetic coloring material applied to the eyelid']],
  },
  {
    file: 'garden-3012-outrageous',
    alt: 'quá đáng',
    senses: [['outrageous', 'passing reasonable bounds; intolerable or shocking']],
  },
  {
    file: 'garden-3013-basically',
    alt: 'nói chung là',
    senses: [['basically', 'in a basic way; fundamentally or essentially']],
  },
  {
    file: 'garden-3014-lip-gloss',
    alt: 'son bóng',
    senses: [['lip gloss', 'a glossy lip balm for women']],
  },
  {
    file: 'garden-3015-lip-liner',
    alt: 'chì kẻ môi',
    senses: [['lip liner', 'a pencil used especially to accentuate the lips']],
  },
  {
    file: 'garden-3016-face-mask',
    alt: 'mặt nạ dưỡng da',
    senses: [['face mask', 'a facial cleanser when dry creates a mask']],
  },
  {
    file: 'garden-3017-understate',
    alt: 'nói nhẹ đi',
    senses: [['understate', 'to misjudge the statement made as being less']],
  },
  {
    file: 'garden-3018-naive',
    alt: 'còn non',
    senses: [['naive', 'to have little experience or knowledge toward a given topic']],
  },
  {
    file: 'garden-3019-curriculum',
    alt: 'chương trình học',
    senses: [
      [
        'curriculum',
        'the aggregate of courses of study given in a school, college, university, etc.',
      ],
    ],
  },
  {
    file: 'garden-3020-contraceptive',
    alt: 'biện pháp tránh thai',
    senses: [['contraceptive', 'device, drug, or chemical agent that prevents conception']],
  },
  {
    file: 'garden-3021-condom',
    alt: 'bao cao su',
    senses: [['condom', 'a thin sheath worn over the penis during sex']],
  },
  {
    file: 'garden-3022-to-prevent',
    alt: 'ngăn ngừa',
    senses: [['to prevent', 'to stop from happening']],
  },
  {
    file: 'garden-3023-to-contract',
    alt: 'mắc phải',
    senses: [['to contract', 'to get or acquire, as by exposure to something contagious']],
  },
  {
    file: 'garden-3024-72-hour-pill',
    alt: 'thuốc tránh thai 72 giờ',
    senses: [
      ['72 hour pill', 'a pill taken immediately or within 72 hours of having unprotected sex'],
    ],
  },
  {
    file: 'garden-1413-phoney',
    alt: 'giả tạo',
    senses: [['phoney', 'not true, fake or false']],
  },
  {
    file: 'garden-1414-in-over-your-head',
    alt: 'quá sức mình',
    senses: [['in over your head', 'too much to handle']],
  },
  {
    file: 'garden-1415-behind-schedule',
    alt: 'trễ tiến độ',
    senses: [['behind schedule', 'later than expected']],
  },
  {
    file: 'garden-1416-procrastination',
    alt: 'sự trì hoãn',
    senses: [['procrastination', "the action of delaying one's work"]],
  },
  {
    file: 'garden-1417-fabricate',
    alt: 'bịa ra',
    senses: [['fabricate', 'to create an untrue story']],
  },
  {
    file: 'garden-1418-justify',
    alt: 'biện minh',
    senses: [['justify', 'to give the reasons why you did something wrong']],
  },
  {
    file: 'garden-1419-tardiness',
    alt: 'thói đi muộn',
    senses: [['tardiness', 'the quality of being late often']],
  },
  {
    file: 'garden-1420-let-s-talk-it-over',
    alt: 'nói cho ra chuyện đi',
    senses: [["let's talk it over", "let's talk about this problem and solve it"]],
  },
  {
    file: 'garden-1421-come-clean',
    alt: 'thú thật',
    senses: [['come clean', 'confess, tell the truth']],
  },
  {
    file: 'garden-1422-time-and-again',
    alt: 'hết lần này lần khác',
    senses: [['time and again', 'many times']],
  },
  {
    file: 'garden-1423-deceive',
    alt: 'lừa dối',
    senses: [['deceive', 'To cause to believe what is not true; mislead.']],
  },
  {
    file: 'garden-1424-kidding',
    alt: 'giỡn',
    senses: [['kidding', 'fool or joke']],
  },
  {
    file: 'garden-1425-forthright',
    alt: 'thẳng thắn',
    senses: [['forthright', 'direct; honest; with no lies']],
  },
  {
    file: 'garden-1426-undying',
    alt: 'bất diệt',
    senses: [['undying', 'endless, lasting forever']],
  },
  {
    file: 'garden-1427-devoted',
    alt: 'một lòng',
    senses: [['devoted', 'showing or feeling strong loyalty or love']],
  },
  {
    file: 'garden-1428-cherish',
    alt: 'trân trọng',
    senses: [['cherish', 'to treat with affection and tenderness']],
  },
  {
    file: 'garden-4625-attack',
    alt: 'cuộc tấn công, sự tấn công',
    senses: [['attack', 'a violent act against someone']],
  },
  {
    file: 'garden-4626-receive',
    alt: 'nhận, nhận được',
    senses: [['receive', 'get something given or sent to you']],
  },
  {
    file: 'garden-4627-health',
    alt: 'sức khỏe',
    senses: [['health', 'the condition of your body']],
  },
  {
    file: 'garden-4628-due',
    alt: 'do, vì',
    senses: [['due', 'because of (in "due to")']],
  },
  {
    file: 'garden-4629-baby',
    alt: 'em bé, trẻ sơ sinh',
    senses: [['baby', 'a very young child']],
  },
  {
    file: 'garden-4630-apply',
    alt: 'nộp đơn, xin',
    senses: [['apply', 'make a formal request for something']],
  },
  {
    file: 'garden-4631-personal',
    alt: 'cá nhân, riêng tư',
    senses: [['personal', 'about your private life']],
  },
  {
    file: 'garden-4632-word',
    alt: 'từ, chữ',
    senses: [['word', 'a single unit of language']],
  },
  {
    file: 'garden-4633-dollar',
    alt: 'đô la',
    senses: [['dollar', 'US money worth 100 cents']],
  },
  {
    file: 'garden-4634-anyway',
    alt: 'dù sao, dù gì đi nữa',
    senses: [['anyway', 'despite that; in any case']],
  },
  {
    file: 'garden-4635-produce',
    alt: 'sản xuất, tạo ra',
    senses: [['produce', 'make or grow something']],
  },
  {
    file: 'garden-4636-laugh',
    alt: 'cười',
    senses: [['laugh', 'make sounds because something is funny']],
  },
  {
    file: 'garden-4637-mark',
    alt: 'dấu, vết',
    senses: [['mark', 'a small sign, spot or symbol']],
  },
  {
    file: 'garden-4638-center',
    alt: 'trung tâm, chính giữa',
    senses: [['center', 'the middle part of something']],
  },
  {
    file: 'garden-4639-trip',
    alt: 'chuyến đi',
    senses: [['trip', 'a journey to a place and back']],
  },
  {
    file: 'garden-4640-sleep',
    alt: 'ngủ, giấc ngủ',
    senses: [['sleep', 'rest with your eyes closed']],
  },
  {
    file: 'garden-4641-mother',
    alt: 'mẹ',
    senses: [['mother', 'a female parent']],
  },
  {
    file: 'garden-4642-hair',
    alt: 'tóc',
    senses: [['hair', 'the strands that grow on your head']],
  },
  {
    file: 'garden-4643-seat',
    alt: 'chỗ ngồi, ghế',
    senses: [['seat', 'a place to sit']],
  },
  {
    file: 'garden-4644-instead',
    alt: 'thay vào đó',
    senses: [['instead', 'in place of someone or something']],
  },
  {
    file: 'garden-4645-staff',
    alt: 'nhân viên',
    senses: [['staff', 'the people who work for a company']],
  },
  {
    file: 'garden-4646-stuff',
    alt: 'đồ, đồ đạc, mấy thứ',
    senses: [['stuff', 'things in general']],
  },
  {
    file: 'garden-4647-throw',
    alt: 'ném, quăng',
    senses: [['throw', 'send something through the air with your hand']],
  },
  {
    file: 'garden-4648-value',
    alt: 'giá trị',
    senses: [['value', 'how much something is worth']],
  },
  {
    file: 'garden-4649-address',
    alt: 'địa chỉ',
    senses: [['address', 'where someone lives or works']],
  },
  {
    file: 'garden-4650-develop',
    alt: 'phát triển',
    senses: [['develop', 'grow or make something grow']],
  },
  {
    file: 'garden-4651-doctor',
    alt: 'bác sĩ',
    senses: [['doctor', 'a person who treats sick people']],
  },
  {
    file: 'garden-4652-fill',
    alt: 'đổ đầy, làm đầy',
    senses: [['fill', 'make something full']],
  },
  {
    file: 'garden-4653-condition',
    alt: 'tình trạng',
    senses: [['condition', 'the state something or someone is in']],
  },
  {
    file: 'garden-4654-share',
    alt: 'chia sẻ, dùng chung',
    senses: [['share', 'have or use something together']],
  },
  {
    file: 'garden-4655-welcome',
    alt: 'chào mừng',
    senses: [['welcome', 'a word to greet a guest']],
  },
  {
    file: 'garden-4656-table',
    alt: 'cái bàn',
    senses: [['table', 'furniture with a flat top and legs']],
  },
  {
    file: 'garden-4657-wish',
    alt: 'ước, mong',
    senses: [['wish', 'want something that may not happen']],
  },
  {
    file: 'garden-4658-wall',
    alt: 'bức tường',
    senses: [['wall', 'the side of a room or building']],
  },
  {
    file: 'garden-4659-form',
    alt: 'mẫu đơn, tờ khai',
    senses: [['form', 'a paper with spaces to write in']],
  },
  {
    file: 'garden-4660-main',
    alt: 'chính',
    senses: [['main', 'most important; biggest']],
  },
  {
    file: 'garden-4661-clean',
    alt: 'dọn dẹp, lau chùi',
    senses: [['clean', 'remove dirt from something']],
  },
  {
    file: 'garden-4662-development',
    alt: 'sự phát triển',
    senses: [['development', 'the process of growing or improving']],
  },
  {
    file: 'garden-4663-rise',
    alt: 'tăng, lên',
    senses: [['rise', 'go up; increase']],
  },
  {
    file: 'garden-4664-remain',
    alt: 'ở lại, vẫn còn',
    senses: [['remain', 'stay in the same place or state']],
  },
  {
    file: 'garden-4665-bill',
    alt: 'hóa đơn',
    senses: [['bill', 'a paper showing how much you must pay']],
  },
  {
    file: 'garden-4666-reach',
    alt: 'đến được, đạt tới',
    senses: [['reach', 'get to a place or point']],
  },
  {
    file: 'garden-4667-standard',
    alt: 'tiêu chuẩn, thông thường',
    senses: [['standard', 'normal; not special']],
  },
  {
    file: 'garden-4668-player',
    alt: 'người chơi, cầu thủ',
    senses: [['player', 'a person who plays a game or sport']],
  },
  {
    file: 'garden-4669-create',
    alt: 'tạo ra',
    senses: [['create', 'make something new']],
  },
  {
    file: 'garden-4670-fly',
    alt: 'bay, đi máy bay',
    senses: [['fly', 'travel by plane']],
  },
  {
    file: 'garden-4671-space',
    alt: 'chỗ, khoảng trống',
    senses: [['space', 'an empty area that can be used']],
  },
  {
    file: 'garden-4672-public',
    alt: 'công cộng; trước công chúng',
    senses: [['public', 'for or about everyone']],
  },
  {
    file: 'garden-4673-cold',
    alt: 'lạnh',
    senses: [['cold', 'having a low temperature']],
  },
  {
    file: 'garden-4674-fun',
    alt: 'niềm vui, sự vui vẻ',
    senses: [['fun', 'enjoyment; a good time']],
  },
  {
    file: 'garden-4675-raise',
    alt: 'giơ lên, nâng lên',
    senses: [['raise', 'lift or move something up']],
  },
  {
    file: 'garden-4676-president',
    alt: 'tổng thống, chủ tịch',
    senses: [['president', 'the leader of a country or company']],
  },
  {
    file: 'garden-4677-front',
    alt: 'phía trước, đằng trước',
    senses: [['front', 'the part that faces forward']],
  },
  {
    file: 'garden-4678-fire',
    alt: 'lửa, đám cháy',
    senses: [['fire', 'flames that burn things']],
  },
  {
    file: 'garden-4679-choice',
    alt: 'sự lựa chọn',
    senses: [['choice', 'the act of choosing; an option']],
  },
  {
    file: 'garden-4680-final',
    alt: 'cuối cùng',
    senses: [['final', 'last; coming at the end']],
  },
  {
    file: 'garden-4681-total',
    alt: 'tổng cộng',
    senses: [['total', 'the whole amount']],
  },
  {
    file: 'garden-4682-hot',
    alt: 'nóng',
    senses: [['hot', 'having a high temperature']],
  },
  {
    file: 'garden-4683-perhaps',
    alt: 'có lẽ',
    senses: [['perhaps', 'possibly; maybe']],
  },
  {
    file: 'garden-4684-employee',
    alt: 'nhân viên',
    senses: [['employee', 'a person who works for a company']],
  },
  {
    file: 'garden-4685-relationship',
    alt: 'mối quan hệ',
    senses: [['relationship', 'a romantic or close connection']],
  },
  {
    file: 'garden-4686-machine',
    alt: 'máy, máy móc',
    senses: [['machine', 'a device that does work for you']],
  },
  {
    file: 'garden-4687-foot',
    alt: 'bàn chân',
    senses: [['foot', 'the part of the leg you stand on']],
  },
  {
    file: 'garden-4688-skill',
    alt: 'kỹ năng',
    senses: [['skill', 'the ability to do something well']],
  },
  {
    file: 'garden-2897-bookworm',
    alt: 'con mọt sách',
    senses: [['bookworm', 'a person who likes reading and studying']],
  },
  {
    file: 'garden-2898-pay-off',
    alt: 'gặt kết quả',
    senses: [['pay off', 'to effect positively']],
  },
  {
    file: 'garden-2899-extra-curricular',
    alt: 'ngoại khóa',
    senses: [['extra-curricular', 'extra activities']],
  },
  {
    file: 'garden-2900-keen-on',
    alt: 'hăng hái với',
    senses: [['keen on', 'willing or eager to do something']],
  },
  {
    file: 'garden-2901-volunteer',
    alt: 'tình nguyện',
    senses: [['volunteer', 'want to do something without being forced or pay']],
  },
  {
    file: 'garden-2902-involve',
    alt: 'bao gồm',
    senses: [['involve', 'contain']],
  },
  {
    file: 'garden-2903-fulfilling',
    alt: 'thấy đầy ý nghĩa',
    senses: [['fulfilling', 'full of happiness and satisfaction']],
  },
  {
    file: 'garden-2904-push-sb',
    alt: 'thúc ai',
    senses: [['push sb.', 'to encourage or persuade (someone) to do something']],
  },
  {
    file: 'garden-2905-validictorian',
    alt: 'thủ khoa đọc lời từ biệt',
    senses: [['validictorian', 'a distinction given to the top graduate']],
  },
  {
    file: 'garden-2906-admiration',
    alt: 'sự nể phục',
    senses: [['admiration', 'to have respect for a person']],
  },
  {
    file: 'garden-2907-over-achiever',
    alt: 'người luôn vươn quá mức',
    senses: [['over achiever', 'a person who strives to be the best']],
  },
  {
    file: 'garden-2908-honors',
    alt: 'bằng loại ưu',
    senses: [['honors', 'a distinction given when graduating with high marks']],
  },
  {
    file: 'garden-2909-class-ring',
    alt: 'nhẫn khóa học',
    senses: [['class ring', 'a ring signifying the school and year graduated']],
  },
  {
    file: 'garden-2910-tricky',
    alt: 'khó nhằn',
    senses: [['tricky', 'requiring skill or caution']],
  },
  {
    file: 'garden-2911-scale',
    alt: 'gam nhạc',
    senses: [['scale', 'a series of musical notes']],
  },
  {
    file: 'garden-2912-tempo',
    alt: 'nhịp độ',
    senses: [['tempo', 'the speed at which a musical piece is played']],
  },
  {
    file: 'garden-2913-by-leaps-and-bounds',
    alt: 'nhanh như thổi',
    senses: [['by leaps and bounds', 'very quickly']],
  },
  {
    file: 'garden-2914-musicianship',
    alt: 'tay nghề âm nhạc',
    senses: [['musicianship', 'the skill of performing music']],
  },
  {
    file: 'garden-2915-note',
    alt: 'nốt nhạc',
    senses: [['note', 'a specific musical tone']],
  },
  {
    file: 'garden-2916-dynamics',
    alt: 'sắc thái to nhỏ',
    senses: [['dynamics', 'changes in how loudly a piece of music is played']],
  },
  {
    file: 'garden-2917-key',
    alt: 'phím đàn',
    senses: [['key', 'A button depressed with fingers to produce sounds']],
  },
  {
    file: 'garden-2918-hammer',
    alt: 'búa gõ dây',
    senses: [['hammer', 'a wooden piece which strikes the strings']],
  },
  {
    file: 'garden-2919-string',
    alt: 'dây đàn',
    senses: [['string', 'wires that when hit by the hammer produces sounds']],
  },
  {
    file: 'garden-2920-plate',
    alt: 'khung gang',
    senses: [['plate', 'the iron frame which holds the strings in place']],
  },
  {
    file: 'garden-2921-hitch-pin',
    alt: 'chốt neo dây',
    senses: [['hitch pin', 'a metal screw that holds one end of the string']],
  },
  {
    file: 'garden-2922-grand-piano',
    alt: 'đại dương cầm',
    senses: [['grand piano', 'a specific type of piano']],
  },
  {
    file: 'garden-2923-package',
    alt: 'gói dịch vụ',
    senses: [['package', 'a group of services']],
  },
  {
    file: 'garden-2924-round-trip',
    alt: 'khứ hồi',
    senses: [['round-trip', 'travel both to the place and back again']],
  },
  {
    file: 'garden-2925-complimentary',
    alt: 'khen ngợi',
    senses: [['complimentary', 'expressing a compliment']],
  },
  {
    file: 'garden-2926-accommodate',
    alt: 'sắp chỗ cho',
    senses: [['accommodate', 'to provide room for (someone)']],
  },
  {
    file: 'garden-2927-restore',
    alt: 'phục hồi',
    senses: [['restore', 'to return (something) to an original condition']],
  },
  {
    file: 'garden-2928-be-sold',
    alt: 'thấy thuyết phục quá',
    senses: [['be sold', 'be persuaded to recognize the worth of']],
  },
  {
    file: 'garden-2929-getaway',
    alt: 'chuyến đi nghỉ',
    senses: [['getaway', 'A place appropriate for a vacation.']],
  },
  {
    file: 'garden-2930-itenerary',
    alt: 'hành trình',
    senses: [['itenerary', 'a written plan of events']],
  },
  {
    file: 'garden-2931-hotel-suite',
    alt: 'phòng suite',
    senses: [['hotel suite', 'a luxury room above a standard room']],
  },
  {
    file: 'garden-2932-all-inclusive',
    alt: 'bao trọn gói',
    senses: [['all inclusive', 'a term used for everything provided free of charge']],
  },
  {
    file: 'garden-2933-first-class',
    alt: 'hạng nhất',
    senses: [['first class', 'to travel in the luxury seating area']],
  },
  {
    file: 'garden-2934-king-sized-bed',
    alt: 'giường cỡ king',
    senses: [['king sized bed', 'the largest bed one can request in a hotel']],
  },
  {
    file: 'garden-2935-end-up',
    alt: 'rồi hóa ra',
    senses: [['end up', 'turned out or result in']],
  },
  {
    file: 'garden-2936-in-charge-of',
    alt: 'phụ trách',
    senses: [['in charge of', 'be responsible for']],
  },
  {
    file: 'garden-2937-manage-to',
    alt: 'xoay xở làm được',
    senses: [['manage to', 'be able to']],
  },
  {
    file: 'garden-2938-step-down',
    alt: 'giảm bậc',
    senses: [['step down', 'a decrease or reduction in size or amount']],
  },
  {
    file: 'garden-2939-prospect',
    alt: 'triển vọng',
    senses: [['prospect', 'a mental picture of something to come']],
  },
  {
    file: 'garden-2940-priority',
    alt: 'việc ưu tiên',
    senses: [['priority', 'to place importance over different objectives']],
  },
  {
    file: 'garden-2941-career',
    alt: 'con đường sự nghiệp',
    senses: [['career', 'the specific area of work a person pursues']],
  },
  {
    file: 'garden-2942-quit',
    alt: 'bỏ, thôi',
    senses: [['quit', 'to stop doing an activity']],
  },
  {
    file: 'garden-2943-unemployed',
    alt: 'thất nghiệp',
    senses: [['unemployed', 'to not have a job']],
  },
  {
    file: 'garden-2944-employable',
    alt: 'có thể tuyển được',
    senses: [['employable', 'the ability to be employed']],
  },
  {
    file: 'garden-2945-subscription',
    alt: 'gói đăng ký dài hạn',
    senses: [['subscription', 'a purchase by prepayment for goods or services']],
  },
  {
    file: 'garden-2946-if-you-could-spare',
    alt: 'nếu anh/chị dành cho',
    senses: [['if you could spare', 'do you have, can you offer']],
  },
  {
    file: 'garden-2947-quarterly',
    alt: 'theo quý',
    senses: [['quarterly', 'at three month intervals']],
  },
  {
    file: 'garden-2948-issue',
    alt: 'số báo',
    senses: [['issue', 'a final publication such as a magazine']],
  },
  {
    file: 'garden-2949-pet-sitter',
    alt: 'người trông vật nuôi',
    senses: [['pet sitter', "person who takes care of pets in owner's absence"]],
  },
  {
    file: 'garden-2950-cable-tv',
    alt: 'truyền hình cáp',
    senses: [['cable tv', 'tv channels which are purchased for a monthly fee']],
  },
  {
    file: 'garden-2951-internet-service',
    alt: 'dịch vụ internet',
    senses: [['internet service', 'service that provides internet access for a fee']],
  },
  {
    file: 'garden-2952-gym-membership',
    alt: 'thẻ tập gym',
    senses: [['gym membership', 'paid membership that provides access to the gym']],
  },
  {
    file: 'garden-2953-vogue',
    alt: 'tạp chí Vogue',
    senses: [['Vogue', 'a magazine that is delivered monthly']],
  },
  {
    file: 'garden-2954-ny-times',
    alt: 'báo NY Times',
    senses: [['NY Times', 'a newspaper printed daily']],
  },
  {
    file: 'garden-2955-one-way-ticket',
    alt: 'vé một chiều',
    senses: [['one way ticket', 'a ticket that allows you only to go to a certain destination']],
  },
  {
    file: 'garden-2956-depart',
    alt: 'khởi hành',
    senses: [['depart', 'to leave, start a voyage']],
  },
  {
    file: 'garden-2957-platform',
    alt: 'sân ke tàu',
    senses: [['platform', 'A flat elevated portion of ground']],
  },
  {
    file: 'garden-2958-on-the-dot',
    alt: 'đúng boong',
    senses: [['on the dot', 'on time, precisely at a certain time']],
  },
  {
    file: 'garden-2959-scheduled-departure-time',
    alt: 'giờ khởi hành theo lịch',
    senses: [['scheduled departure time', 'planned at a specific time to leave']],
  },
  {
    file: 'garden-2960-round-trip-ticket',
    alt: 'vé khứ hồi',
    senses: [['round-trip ticket', 'a ticket to travel to and from your destination']],
  },
  {
    file: 'garden-1589-be-in-your-shoes',
    alt: 'ở vào vị trí của bạn',
    senses: [['be in your shoes', 'to be in the place of someone']],
  },
  {
    file: 'garden-1590-sleepover',
    alt: 'ngủ lại nhà bạn',
    senses: [['sleepover', "An instance of spending the night as a guest at another's home."]],
  },
  {
    file: 'garden-1591-hypothetical',
    alt: 'giả định',
    senses: [['hypothetical', 'Suppositional; uncertain']],
  },
  {
    file: 'garden-1592-gossip',
    alt: 'chuyện bàn tán',
    senses: [['gossip', 'Rumor or talk of a personal, sensational, or intimate nature.']],
  },
  {
    file: 'garden-1593-daydream',
    alt: 'mơ mộng giữa ban ngày',
    senses: [['daydream', 'To have dreamlike musings or fantasies while awake.']],
  },
  {
    file: 'garden-1594-spew',
    alt: 'phun trào',
    senses: [['spew', 'to flow out of something in a fast and forceful way']],
  },
  {
    file: 'garden-1595-die-on',
    alt: 'chết máy giữa đường',
    senses: [['die on', 'to stop working or running while in use by someone']],
  },
  {
    file: 'garden-1596-busted',
    alt: 'tan tành',
    senses: [['busted', 'broken']],
  },
  {
    file: 'garden-1597-take-apart',
    alt: 'tháo rời',
    senses: [['take apart', 'to remove all the pieces']],
  },
  {
    file: 'garden-1598-how-about',
    alt: 'hay là',
    senses: [['how about', 'introduces request or suggestion']],
  },
  {
    file: 'garden-1599-gearbox',
    alt: 'hộp số',
    senses: [['gearbox', 'the metal casing enclosing a set of gears in a motor vehicle']],
  },
  {
    file: 'garden-1600-muffler',
    alt: 'ống giảm âm',
    senses: [
      [
        'muffler',
        'a tubular acoustic device inserted in the exhaust system that is designed to reduce noise',
      ],
    ],
  },
  {
    file: 'garden-1601-cruise-control',
    alt: 'ga tự động',
    senses: [['cruise control', 'control mechanism for keeping an automobile at a set speed']],
  },
  {
    file: 'garden-1602-overtake',
    alt: 'vượt xe',
    senses: [['overtake', 'To pass after catching up with another vehcile on the road']],
  },
  {
    file: 'garden-1603-boot',
    alt: 'khóa bánh xe',
    senses: [
      [
        'boot',
        'a device that is locked on the wheel of a car by the police to prevent it from moving',
      ],
    ],
  },
  {
    file: 'garden-1604-dye',
    alt: 'nhuộm',
    senses: [['dye', 'to change the color of (something, such as hair or clothing']],
  },
  {
    file: 'garden-1605-contraption',
    alt: 'cái máy kỳ khôi',
    senses: [['contraption', 'machine']],
  },
  {
    file: 'garden-1606-do-the-trick',
    alt: 'thế là xong việc',
    senses: [['do the trick', 'accomplish the desired task']],
  },
  {
    file: 'garden-1607-dry-clean',
    alt: 'giặt khô',
    senses: [['dry clean', 'a way to clean clothes without water.']],
  },
  {
    file: 'garden-1608-laundromat',
    alt: 'tiệm giặt tự động',
    senses: [
      [
        'laundromat',
        'place with washing machines and dryers, usually coin-operated and self-service',
      ],
    ],
  },
  {
    file: 'garden-1609-iron',
    alt: 'ủi',
    senses: [['iron', 'To press and smooth clothes with a heated iron']],
  },
  {
    file: 'garden-1610-starch',
    alt: 'hồ vải',
    senses: [['starch', 'to stiffen clothes with a chemical compund']],
  },
  {
    file: 'garden-1611-clothesline',
    alt: 'dây phơi',
    senses: [['clothesline', 'A cord, rope, or wire on which clothes may be hung to dry or air']],
  },
  {
    file: 'garden-1612-clothes-hamper',
    alt: 'giỏ đồ giặt',
    senses: [['clothes hamper', 'basket or space where dirty clothes are put']],
  },
  {
    file: 'garden-1613-appreciate',
    alt: 'biết ơn',
    senses: [['appreciate', 'to be grateful for (something)']],
  },
  {
    file: 'garden-1614-upgrade',
    alt: 'nâng cấp',
    senses: [['upgrade', 'get something better, more modern, more useful']],
  },
  {
    file: 'garden-1615-hook-up',
    alt: 'gắn nối',
    senses: [['hook up', 'connect']],
  },
  {
    file: 'garden-1616-set-me-back',
    alt: 'tốn của tôi',
    senses: [['set me back', 'cost']],
  },
  {
    file: 'garden-1617-the-works',
    alt: 'đủ bộ xịn nhất',
    senses: [['the works', 'the best things offered']],
  },
  {
    file: 'garden-1618-projector',
    alt: 'máy chiếu',
    senses: [['projector', 'A machine for projecting an image onto a screen or other surface.']],
  },
  {
    file: 'garden-1619-plug-in',
    alt: 'cắm điện',
    senses: [['plug in', 'To connect (an appliance) to an electrical outlet.']],
  },
  {
    file: 'garden-1620-speaker',
    alt: 'loa',
    senses: [
      [
        'speaker',
        'a device that converts electrical signals into sounds loud enough to be heard at a distance',
      ],
    ],
  },
  {
    file: 'garden-1621-remote-control',
    alt: 'điều khiển từ xa',
    senses: [
      ['remote control', 'A device used to control an apparatus or machine from a distance.'],
    ],
  },
  {
    file: 'garden-1622-cable-television',
    alt: 'truyền hình cáp',
    senses: [
      [
        'cable television',
        "a television service in which the subscriber's television is connected to a central receiver by cable",
      ],
    ],
  },
  {
    file: 'garden-1623-down',
    alt: 'xuống tinh thần',
    senses: [['down', 'sad or unhappy']],
  },
  {
    file: 'garden-1624-stress-out',
    alt: 'căng thẳng quá',
    senses: [['stress out', 'to feel very worried or anxious']],
  },
  {
    file: 'garden-1625-nerve-wracking',
    alt: 'khiến ruột gan lộn nhào',
    senses: [['nerve wracking', 'causing a person to feel very nervous']],
  },
  {
    file: 'garden-1626-brush-me-off',
    alt: 'gạt tôi đi',
    senses: [['brush me off', 'refuse to talk about something with someone']],
  },
  {
    file: 'garden-1627-cheer-up',
    alt: 'làm vui lên',
    senses: [['cheer up', 'to make (someone) happier']],
  },
  {
    file: 'garden-1628-down-in-the-dumps',
    alt: 'buồn thiu',
    senses: [['down in the dumps', 'feeling sad, not happy']],
  },
  {
    file: 'garden-1629-have-the-blues',
    alt: 'đang mang tâm trạng buồn',
    senses: [['have the blues', 'having sad feelings or emotions']],
  },
  {
    file: 'garden-1630-rattled',
    alt: 'bị rúng',
    senses: [['rattled', 'to fluster, unnerve']],
  },
  {
    file: 'garden-1631-grinds-my-gears',
    alt: 'làm tôi điên tiết',
    senses: [['grinds my gears', 'makes me angry, upsets me']],
  },
  {
    file: 'garden-1632-pissed-off',
    alt: 'tức điên',
    senses: [['pissed off', 'upset, very angry']],
  },
  {
    file: 'garden-1633-legalize',
    alt: 'hợp pháp hóa',
    senses: [['legalize', 'to make (something) legal']],
  },
  {
    file: 'garden-1634-vice',
    alt: 'tệ nạn',
    senses: [['vice', 'bad or immoral behavior or habits']],
  },
  {
    file: 'garden-1635-exploitation',
    alt: 'sự bóc lột',
    senses: [['exploitation', 'using someone for something unfairly']],
  },
  {
    file: 'garden-1636-sole-purpose',
    alt: 'mục đích duy nhất',
    senses: [['sole purpose', 'only reason']],
  },
  {
    file: 'garden-1637-monetary',
    alt: 'về tiền tệ',
    senses: [['monetary', 'about money']],
  },
  {
    file: 'garden-1638-gambling',
    alt: 'cờ bạc',
    senses: [['gambling', 'the practice of risking money in a game or bet']],
  },
  {
    file: 'garden-1639-casino',
    alt: 'sòng bạc',
    senses: [['casino', 'a building or room that has games you can bet on']],
  },
  {
    file: 'garden-1640-bookie',
    alt: 'nhà cái',
    senses: [['bookie', 'a person who organizes bets (informal)']],
  },
  {
    file: 'garden-1641-addicted',
    alt: 'nghiện',
    senses: [['addicted', 'unable to stop doing something that is harmful']],
  },
  {
    file: 'garden-1642-texas-hold-em',
    alt: "trò Texas Hold'em",
    senses: [
      [
        "Texas Hold'em",
        'a variation of poker where there are five community cards and each player has two personal cards.',
      ],
    ],
  },
  {
    file: 'garden-1643-slot-machine',
    alt: 'máy đánh xèng',
    senses: [
      [
        'slot machine',
        'a machine featuring an electronic game on which to gamble, worked by placing a coin in a slot',
      ],
    ],
  },
  {
    file: 'garden-1644-roulette',
    alt: 'trò roulette',
    senses: [
      [
        'roulette',
        'A gambling game in which the players bet on which slot of a rotating disk a small ball will come to rest in.',
      ],
    ],
  },
  {
    file: 'garden-1645-odds',
    alt: 'tỷ lệ cược',
    senses: [
      ['odds', 'the probability, expressed as a ratio, that something will or will not happen'],
    ],
  },
  {
    file: 'garden-1646-online-gambling',
    alt: 'cá cược trên mạng',
    senses: [
      [
        'online gambling',
        'a form to gamble via the interet visiting web sites and using a credit card',
      ],
    ],
  },
  {
    file: 'garden-1647-download',
    alt: 'tải xuống',
    senses: [['download', 'act of transferring data between computers']],
  },
  {
    file: 'garden-1648-someone-s-needs',
    alt: 'nhu cầu của ai',
    senses: [["(someone's) needs", "an individual's necessary requirements"]],
  },
  {
    file: 'garden-1649-wireless',
    alt: 'không dây',
    senses: [['wireless', 'not using wires to send and receive data']],
  },
  {
    file: 'garden-1650-firewall',
    alt: 'tường lửa',
    senses: [['firewall', 'device used to protect a computer against intruders']],
  },
  {
    file: 'garden-1651-broadband-internet',
    alt: 'internet băng rộng',
    senses: [['broadband internet', 'fast internet connection']],
  },
  {
    file: 'garden-1652-throw-in',
    alt: 'tặng thêm',
    senses: [['throw in', 'to offer for free']],
  },
  {
    file: 'garden-1397-pain-killers',
    alt: 'thuốc giảm đau',
    senses: [['pain killers', 'medicine you take to cure a headache']],
  },
  {
    file: 'garden-1398-i-feel-like-death',
    alt: 'tôi thấy như chết đi',
    senses: [['I feel like death', 'I feel very bad']],
  },
  {
    file: 'garden-1399-hair-of-the-dog',
    alt: 'uống giải rượu',
    senses: [['hair of the dog', 'drink alcohol when you have a hangover to cure it']],
  },
  {
    file: 'garden-1400-tantamount',
    alt: 'ngang như',
    senses: [['tantamount', 'same as, equivalent to']],
  },
  {
    file: 'garden-1401-fairly-significant',
    alt: 'khá đáng kể',
    senses: [['fairly significant', 'very important or very relevant']],
  },
  {
    file: 'garden-1402-essentially',
    alt: 'về cơ bản',
    senses: [['essentially', 'in essence, basically']],
  },
  {
    file: 'garden-1403-as-a-crutch',
    alt: 'làm cái cớ tựa vào',
    senses: [['as a crutch', 'used to indicate you justify failure with excuses']],
  },
  {
    file: 'garden-1404-rationalize',
    alt: 'bào chữa cho hợp lý',
    senses: [
      [
        'rationalize',
        'to explain bad behavior in a way that (falsely) makes it seem proper or better',
      ],
    ],
  },
  {
    file: 'garden-1405-impact',
    alt: 'ảnh hưởng tới',
    senses: [['impact', 'to have an effect on something']],
  },
  {
    file: 'garden-1406-move-forward',
    alt: 'tiến lên',
    senses: [['move forward', 'continue, go on']],
  },
  {
    file: 'garden-1407-unexpected',
    alt: 'bất ngờ',
    senses: [['unexpected', 'coming without warning']],
  },
  {
    file: 'garden-1408-last-minute',
    alt: 'nước đến chân',
    senses: [['last minute', 'at the last moment']],
  },
  {
    file: 'garden-1409-procrastinate',
    alt: 'chần chừ',
    senses: [['procrastinate', 'leave tasks or duties for a later time']],
  },
  {
    file: 'garden-1410-pass-the-buck',
    alt: 'đẩy trách nhiệm',
    senses: [['pass the buck', 'blame someone else, pass on the responsibility']],
  },
  {
    file: 'garden-1411-ultimately',
    alt: 'sau cùng',
    senses: [['ultimately', 'at last; in the end; eventually.']],
  },
  {
    file: 'garden-1412-on-my-plate',
    alt: 'việc đầy trên vai',
    senses: [['on my plate', 'another way of saying I have many things to do']],
  },
  {
    file: 'garden-1461-haunt',
    alt: 'ám nơi nào',
    senses: [['haunt', '(a ghost) lives or visit a place']],
  },
  {
    file: 'garden-1462-investigate',
    alt: 'điều tra',
    senses: [['investigate', 'to try and get information about something']],
  },
  {
    file: 'garden-1463-mansion',
    alt: 'dinh thự',
    senses: [['mansion', 'a very large house']],
  },
  {
    file: 'garden-1464-terrifying',
    alt: 'kinh hoàng',
    senses: [['terrifying', 'extremly scary']],
  },
  {
    file: 'garden-1465-creepy',
    alt: 'gờm gớm',
    senses: [['creepy', 'strange or scary (informal)']],
  },
  {
    file: 'garden-1466-creep-someone-out',
    alt: 'làm ai rợn người',
    senses: [['creep (someone) out', 'make someone scared and uncomfortable']],
  },
  {
    file: 'garden-1467-chilling',
    alt: 'lạnh sống lưng',
    senses: [['chilling', 'very disturbing or frightening']],
  },
  {
    file: 'garden-1468-gruesome',
    alt: 'rùng rợn',
    senses: [['gruesome', 'causes horror or disgust']],
  },
  {
    file: 'garden-1469-square-off',
    alt: 'vào thế đối đầu',
    senses: [['square off', 'to prepare to fight']],
  },
  {
    file: 'garden-1470-land',
    alt: 'đánh trúng',
    senses: [['land', 'land']],
  },
  {
    file: 'garden-1471-dodges',
    alt: 'né',
    senses: [['dodges', 'avoid being hit by something']],
  },
  {
    file: 'garden-1472-pounded',
    alt: 'bị nện tơi tả',
    senses: [['pounded', 'hit hard multiple times']],
  },
  {
    file: 'garden-1473-mouth-guard',
    alt: 'miếng bảo vệ răng',
    senses: [
      ['mouth guard', 'a plastic protective piece placed inside the mouth to protect the teeth'],
    ],
  },
  {
    file: 'garden-1474-trunks',
    alt: 'quần đùi thể thao',
    senses: [['trunks', 'shorts worn for swimming or athletics']],
  },
  {
    file: 'garden-1475-jock-strap',
    alt: 'quần bảo hộ nam',
    senses: [
      [
        'jock strap',
        'an elasticated belt with a pouch to support the genitals, worn by male athletes',
      ],
    ],
  },
  {
    file: 'garden-1476-head-butt',
    alt: 'húc đầu',
    senses: [['head butt', 'a quick strong blow with the head']],
  },
  {
    file: 'garden-1477-low-blow',
    alt: 'cú đánh dưới đai',
    senses: [['low blow', 'an ilegal blow below the waist']],
  },
  {
    file: 'garden-1478-tenuous',
    alt: 'mong manh',
    senses: [['tenuous', 'flimsy, weak, or uncertain']],
  },
  {
    file: 'garden-1479-solemn',
    alt: 'trang nghiêm',
    senses: [['solemn', 'serious, formal']],
  },
  {
    file: 'garden-1480-vest',
    alt: 'trao quyền',
    senses: [['vest', 'to give (someone) the legal right or power to do something']],
  },
  {
    file: 'garden-1481-godspeed',
    alt: 'chúc thượng lộ bình an',
    senses: [['Godspeed', 'used to wish success to someone who is going away']],
  },
  {
    file: 'garden-1482-resolution',
    alt: 'nghị quyết',
    senses: [['resolution', 'a formal statement of agreement']],
  },
  {
    file: 'garden-1483-congress',
    alt: 'Quốc hội Mỹ',
    senses: [
      [
        'Congress',
        'The national legislative body of the United States, consisting of the Senate and the House of Representatives.',
      ],
    ],
  },
  {
    file: 'garden-1484-capitol-hill',
    alt: 'Đồi Capitol',
    senses: [
      [
        'Capitol Hill',
        'a hill in Washington, D.C., where the Capitol Building sits and Congress meets',
      ],
    ],
  },
  {
    file: 'garden-1485-bestow',
    alt: 'ban tặng',
    senses: [['Bestow', 'To present as a gift or an honor; confer:']],
  },
  {
    file: 'garden-1486-arduous',
    alt: 'gian nan',
    senses: [['Arduous', 'difficult to accomplish; strenuous']],
  },
  {
    file: 'garden-1487-prosperity',
    alt: 'sự phồn vinh',
    senses: [['Prosperity', 'an economic state of growth with rising profits and full employment']],
  },
  {
    file: 'garden-1488-it-is-just-not-my-day',
    alt: 'hôm nay xui thật',
    senses: [['it is just not my day', 'a lot of bad things happened to me today']],
  },
  {
    file: 'garden-1489-cash-back',
    alt: 'rút tiền khi thanh toán',
    senses: [['cash back', 'charging more money to your card in order to receive cash back']],
  },
  {
    file: 'garden-1490-cut-me-some-slack',
    alt: 'thông cảm cho tôi chút',
    senses: [['cut me some slack', "don't be so strict, bend the rules"]],
  },
  {
    file: 'garden-1491-expire',
    alt: 'hết hạn',
    senses: [['expire', 'to no longer be valid after a period of time']],
  },
  {
    file: 'garden-1492-check-out-lane',
    alt: 'quầy thanh toán',
    senses: [['check-out lane', 'the place you line up to pay for the things you want']],
  },
  {
    file: 'garden-1493-stock',
    alt: 'nhập hàng',
    senses: [['Stock', 'To supply (a shop) with merchandise.']],
  },
  {
    file: 'garden-1494-warehouse',
    alt: 'nhà kho',
    senses: [['Warehouse', 'a place where goods are stored prior to their sale or distribution']],
  },
  {
    file: 'garden-1495-poultry',
    alt: 'gia cầm',
    senses: [
      [
        'Poultry',
        'Domestic birds, such as chickens, turkeys, ducks, or geese, raised for meat or eggs.',
      ],
    ],
  },
  {
    file: 'garden-1496-bag-boy',
    alt: 'nhân viên đóng túi',
    senses: [
      [
        'Bag boy',
        'A person, usually a teenager that works at a supermarket and places groceries that a person buys in plastic or paper bags',
      ],
    ],
  },
  {
    file: 'garden-1497-bar-code',
    alt: 'mã vạch',
    senses: [
      [
        'Bar code',
        'an arrangement of numbers and parallel lines on a package, which can be electronically scanned at a checkout to give the price of the goods',
      ],
    ],
  },
  {
    file: 'garden-1498-mad-props',
    alt: 'ngả mũ bái phục',
    senses: [['mad props', 'recognition (informal)']],
  },
  {
    file: 'garden-1499-tripping',
    alt: 'quá khích',
    senses: [['tripping', 'being agitated, upset']],
  },
  {
    file: 'garden-1500-bounce',
    alt: 'đi thôi',
    senses: [['bounce', "informal of saying let's go"]],
  },
  {
    file: 'garden-1501-go-postal',
    alt: 'nổi cơn hung',
    senses: [['go postal', 'to act violently or aggressively']],
  },
  {
    file: 'garden-1502-i-was-like',
    alt: 'tôi kiểu như',
    senses: [['I was like', 'an informal way to introduce a piece of dialogue']],
  },
  {
    file: 'garden-1503-what-s-up',
    alt: 'sao rồi',
    senses: [["What's up", "What's up (informal)"]],
  },
  {
    file: 'garden-1504-all-that-and-a-bag-a-chips',
    alt: 'nhất rồi còn hơn thế',
    senses: [['All that and a bag a chips', "Slang way of saying; I'm the best and more"]],
  },
  {
    file: 'garden-1505-bling-bling',
    alt: 'vàng bạc lấp lánh',
    senses: [['Bling-Bling', 'wearing gold or precious stones']],
  },
  {
    file: 'garden-1506-the-bomb',
    alt: 'số một',
    senses: [['The Bomb', "Something is cool, it's great"]],
  },
  {
    file: 'garden-1507-my-bad',
    alt: 'lỗi tôi',
    senses: [['My Bad', "Expression used to say my mistake or I'm sorry"]],
  },
  {
    file: 'garden-1508-i-m-down-with-that',
    alt: 'tôi ok đó',
    senses: [["I'm down with that", 'That sounds good to me, I agree']],
  },
  {
    file: 'garden-1509-to-give-one-hundred-and-ten-percent',
    alt: 'dốc hết sức',
    senses: [['to give one hundred and ten percent', 'to try your best']],
  },
  {
    file: 'garden-1510-two-by-four',
    alt: 'thanh gỗ 2x4',
    senses: [['two-by-four', 'a piece of wood that is 2 inches thick and 4 inche']],
  },
  {
    file: 'garden-1511-take-pride-in-your-work',
    alt: 'tự hào với việc mình làm',
    senses: [['take pride in your work', 'let your effort be a reflection of your skill']],
  },
  {
    file: 'garden-1512-plans',
    alt: 'bản vẽ, kế hoạch',
    senses: [['plans', 'set of actions to complete a task']],
  },
  {
    file: 'garden-1513-measuring-tape',
    alt: 'thước dây',
    senses: [['measuring tape', 'a tool used to measure how long something is']],
  },
  {
    file: 'garden-1514-table-saw',
    alt: 'máy cưa bàn',
    senses: [
      [
        'table saw',
        'a circular saw mounted under a table or bench so that large pieces of wood could be cut',
      ],
    ],
  },
  {
    file: 'garden-1515-moulding',
    alt: 'nẹp trang trí',
    senses: [
      ['moulding', 'a decorative strip used for ornamentation or finishing on the edges of a wall'],
    ],
  },
  {
    file: 'garden-1516-drywall',
    alt: 'tấm thạch cao',
    senses: [
      [
        'drywall',
        'A wall or ceiling constructed of a prefabricated material, such as plasterboard or paneling.',
      ],
    ],
  },
  {
    file: 'garden-1517-contractor',
    alt: 'nhà thầu',
    senses: [
      ['contractor', 'a person or firm that supplies materials or labour for other companies'],
    ],
  },
  {
    file: 'garden-1518-carpenter',
    alt: 'thợ mộc',
    senses: [['carpenter', 'a person who makes or repairs wooden structures']],
  },
  {
    file: 'garden-1519-pack-of-smokes',
    alt: 'bao thuốc',
    senses: [['pack of smokes', 'a box of cigarettes']],
  },
  {
    file: 'garden-1520-urge',
    alt: 'cơn thèm',
    senses: [['urge', 'a strong impulse, inner drive, or yearning']],
  },
  {
    file: 'garden-1521-light-up',
    alt: 'châm một điếu',
    senses: [['light up', 'to start smoking a cigarette']],
  },
  {
    file: 'garden-1522-willpower',
    alt: 'ý chí',
    senses: [['willpower', 'the strength of mind to carry out a decision']],
  },
  {
    file: 'garden-1523-nicotine-chewing-gum',
    alt: 'kẹo cao su nicotine',
    senses: [['nicotine chewing gum', 'gum that slowly releases nicotine into the body']],
  },
  {
    file: 'garden-1524-crack-down',
    alt: 'siết chặt',
    senses: [['crack down', 'To act more forcefully to regulate or repress']],
  },
  {
    file: 'garden-1429-at-the-drop-of-a-hat',
    alt: 'ngay tức khắc',
    senses: [['at the drop of a hat', 'soon, in this very instant']],
  },
  {
    file: 'garden-1430-foundation',
    alt: 'nền tảng',
    senses: [['foundation', 'the base of a structure']],
  },
  {
    file: 'garden-1431-integrity',
    alt: 'sự chính trực',
    senses: [['integrity', 'the quality of being honest and fair']],
  },
  {
    file: 'garden-1432-cry-wolf',
    alt: 'báo động giả',
    senses: [['cry wolf', 'make people think there is danger when there is none']],
  },
  {
    file: 'garden-1433-be-straight-with-someone',
    alt: 'nói thẳng với ai',
    senses: [['be straight with someone', 'be honest with someone']],
  },
  {
    file: 'garden-1434-level-with-someone',
    alt: 'nói thật với ai',
    senses: [['level with someone', 'speak honestly']],
  },
  {
    file: 'garden-1435-give-you-the-lowdown',
    alt: 'kể hết ngọn ngành',
    senses: [['give you the lowdown', 'tell you true information; tell you the facts']],
  },
  {
    file: 'garden-1436-doo-doo',
    alt: 'cục ị',
    senses: [['doo-doo', 'solid waste discharged from body (informal)']],
  },
  {
    file: 'garden-1437-up',
    alt: 'thức',
    senses: [['up', 'awake']],
  },
  {
    file: 'garden-1438-your-turn',
    alt: 'tới lượt anh/chị',
    senses: [['your turn', 'an opportunity or responsibility to do something']],
  },
  {
    file: 'garden-1439-widdle',
    alt: 'bé bé',
    senses: [['widdle', 'little (baby talk)']],
  },
  {
    file: 'garden-1440-icky',
    alt: 'ghê ghê',
    senses: [['icky', 'gross, disgusting (baby talk)']],
  },
  {
    file: 'garden-1441-diaper',
    alt: 'tã',
    senses: [['diaper', 'a piece of cloth used as underwear that holds body waste']],
  },
  {
    file: 'garden-1442-jammies',
    alt: 'bộ đồ ngủ',
    senses: [['jammies', 'pajamas (informal)']],
  },
  {
    file: 'garden-1443-tinkle',
    alt: 'tè',
    senses: [['tinkle', 'to urinate (informal)']],
  },
  {
    file: 'garden-1444-wee-wee',
    alt: 'nước tè',
    senses: [['wee wee', 'urine (informal)']],
  },
  {
    file: 'garden-4689-amount',
    alt: 'lượng, khoản (tiền)',
    senses: [['amount', 'how much of something there is']],
  },
  {
    file: 'garden-4690-research',
    alt: 'nghiên cứu, tìm hiểu',
    senses: [['research', 'careful study to find facts']],
  },
  {
    file: 'garden-4691-paper',
    alt: 'giấy',
    senses: [['paper', 'thin material for writing or wrapping']],
  },
  {
    file: 'garden-4692-project',
    alt: 'dự án',
    senses: [['project', 'a planned piece of work']],
  },
  {
    file: 'garden-4693-serious',
    alt: 'nghiêm túc, nói thật',
    senses: [['serious', 'not joking; meaning what you say']],
  },
  {
    file: 'garden-4694-round',
    alt: 'tròn',
    senses: [['round', 'shaped like a circle or ball']],
  },
  {
    file: 'garden-4695-fight',
    alt: 'cãi nhau, đánh nhau',
    senses: [['fight', 'argue or hit each other']],
  },
  {
    file: 'garden-4696-design',
    alt: 'thiết kế, kiểu dáng',
    senses: [['design', 'the way something is planned and made']],
  },
  {
    file: 'garden-4697-sport',
    alt: 'thể thao, môn thể thao',
    senses: [['sport', 'a game played for exercise or fun']],
  },
  {
    file: 'garden-4698-park',
    alt: 'công viên',
    senses: [['park', 'a public green area in a town']],
  },
  {
    file: 'garden-4699-force',
    alt: 'ép, bắt buộc',
    senses: [['force', 'make someone do something']],
  },
  {
    file: 'garden-4700-decision',
    alt: 'quyết định',
    senses: [['decision', 'a choice you make after thinking']],
  },
  {
    file: 'garden-4701-afternoon',
    alt: 'buổi chiều',
    senses: [['afternoon', 'the time between noon and evening']],
  },
  {
    file: 'garden-4702-describe',
    alt: 'mô tả, miêu tả',
    senses: [['describe', 'say what something is like']],
  },
  {
    file: 'garden-4703-popular',
    alt: 'được yêu thích, phổ biến',
    senses: [['popular', 'liked by many people']],
  },
  {
    file: 'garden-4704-police',
    alt: 'cảnh sát, công an',
    senses: [['police', 'the people whose job is to keep order']],
  },
  {
    file: 'garden-4705-dress',
    alt: 'váy, đầm',
    senses: [['dress', "a one-piece piece of women's clothing"]],
  },
  {
    file: 'garden-4706-theory',
    alt: 'lý thuyết, giả thuyết',
    senses: [['theory', 'an idea that tries to explain something']],
  },
  {
    file: 'garden-4707-stage',
    alt: 'sân khấu',
    senses: [['stage', 'a raised area where people perform']],
  },
  {
    file: 'garden-4708-simply',
    alt: 'đơn giản là, chỉ là',
    senses: [['simply', 'just; only; really']],
  },
  {
    file: 'garden-4709-future',
    alt: 'tương lai',
    senses: [['future', 'the time that will come']],
  },
  {
    file: 'garden-4710-data',
    alt: 'dữ liệu, số liệu',
    senses: [['data', 'facts and numbers']],
  },
  {
    file: 'garden-4711-perfect',
    alt: 'hoàn hảo, tuyệt',
    senses: [['perfect', 'as good as it can be']],
  },
  {
    file: 'garden-4712-action',
    alt: 'hành động',
    senses: [['action', 'something you do']],
  },
  {
    file: 'garden-4713-increase',
    alt: 'sự gia tăng',
    senses: [['increase', 'a rise in amount or number']],
  },
  {
    file: 'garden-4714-board',
    alt: 'lên (máy bay, tàu)',
    senses: [['board', 'get on a plane, train or ship']],
  },
  {
    file: 'garden-4715-result',
    alt: 'kết quả',
    senses: [['result', 'what happens because of something']],
  },
  {
    file: 'garden-4716-social',
    alt: 'xã hội, giao tiếp',
    senses: [['social', 'about meeting and being with people']],
  },
  {
    file: 'garden-4717-credit',
    alt: 'tín dụng, mua chịu',
    senses: [['credit', 'buying now and paying later']],
  },
  {
    file: 'garden-4718-history',
    alt: 'lịch sử',
    senses: [['history', 'past events, or the study of them']],
  },
  {
    file: 'garden-4719-ring',
    alt: 'chiếc nhẫn',
    senses: [['ring', 'a metal circle worn on a finger']],
  },
  {
    file: 'garden-4720-door',
    alt: 'cửa, cánh cửa',
    senses: [['door', 'what you open to go in or out']],
  },
  {
    file: 'garden-4721-fish',
    alt: 'cá, con cá',
    senses: [['fish', 'an animal that lives in water']],
  },
  {
    file: 'garden-4722-hotel',
    alt: 'khách sạn',
    senses: [['hotel', 'a building where you pay to stay']],
  },
  {
    file: 'garden-4723-box',
    alt: 'cái hộp, cái thùng',
    senses: [['box', 'a container with flat sides']],
  },
  {
    file: 'garden-4724-summer',
    alt: 'mùa hè',
    senses: [['summer', 'the hottest season of the year']],
  },
  {
    file: 'garden-4725-complete',
    alt: 'hoàn thành',
    senses: [['complete', 'finish something']],
  },
  {
    file: 'garden-4726-require',
    alt: 'cần, yêu cầu',
    senses: [['require', 'need or demand']],
  },
  {
    file: 'garden-4727-represent',
    alt: 'đại diện cho',
    senses: [['represent', 'act or speak for someone']],
  },
  {
    file: 'garden-4728-ground',
    alt: 'mặt đất',
    senses: [['ground', 'the surface of the earth']],
  },
  {
    file: 'garden-4729-husband',
    alt: 'chồng',
    senses: [['husband', 'the man you are married to']],
  },
  {
    file: 'garden-4730-restaurant',
    alt: 'nhà hàng',
    senses: [['restaurant', 'a place where you buy and eat meals']],
  },
  {
    file: 'garden-4731-manager',
    alt: 'người quản lý',
    senses: [['manager', 'a person in charge of a team or business']],
  },
  {
    file: 'garden-4732-treat',
    alt: 'đối xử',
    senses: [['treat', 'behave toward someone in a certain way']],
  },
  {
    file: 'garden-4733-improve',
    alt: 'cải thiện, tiến bộ',
    senses: [['improve', 'make or become better']],
  },
  {
    file: 'garden-4734-member',
    alt: 'thành viên',
    senses: [['member', 'a person who belongs to a group']],
  },
  {
    file: 'garden-4735-ahead',
    alt: 'phía trước, về phía trước',
    senses: [['ahead', 'forward; in front']],
  },
  {
    file: 'garden-4736-rule',
    alt: 'quy tắc, luật lệ',
    senses: [['rule', 'something that says what is allowed']],
  },
  {
    file: 'garden-4737-section',
    alt: 'phần, khu, mục',
    senses: [['section', 'one part of something']],
  },
  {
    file: 'garden-4738-contact',
    alt: 'liên lạc, liên hệ',
    senses: [['contact', 'communication with someone']],
  },
  {
    file: 'garden-4739-depend',
    alt: 'tùy thuộc, phụ thuộc',
    senses: [['depend', 'be decided by something else']],
  },
  {
    file: 'garden-4740-worker',
    alt: 'người lao động, công nhân',
    senses: [['worker', 'a person who does a job']],
  },
  {
    file: 'garden-4741-law',
    alt: 'luật, pháp luật',
    senses: [['law', 'rules made by a government']],
  },
  {
    file: 'garden-4742-mine',
    alt: 'của tôi',
    senses: [['mine', 'belonging to me']],
  },
  {
    file: 'garden-4743-road',
    alt: 'đường, con đường',
    senses: [['road', 'a way for cars to travel on']],
  },
  {
    file: 'garden-4744-prepare',
    alt: 'chuẩn bị',
    senses: [['prepare', 'make ready']],
  },
  {
    file: 'garden-4745-option',
    alt: 'lựa chọn',
    senses: [['option', 'something you can choose']],
  },
  {
    file: 'garden-4746-activity',
    alt: 'hoạt động',
    senses: [['activity', 'something you do for fun or a purpose']],
  },
  {
    file: 'garden-4747-industry',
    alt: 'ngành, ngành công nghiệp',
    senses: [['industry', 'a type of business or trade']],
  },
  {
    file: 'garden-4748-pull',
    alt: 'kéo, nhổ',
    senses: [['pull', 'move something toward you']],
  },
  {
    file: 'garden-4749-item',
    alt: 'món, món hàng, mục',
    senses: [['item', 'a single thing in a list or group']],
  },
  {
    file: 'garden-4750-rather',
    alt: 'khá, hơi',
    senses: [['rather', 'fairly; quite']],
  },
  {
    file: 'garden-4751-management',
    alt: 'sự quản lý',
    senses: [['management', 'controlling or organizing something']],
  },
  {
    file: 'garden-4752-cool',
    alt: 'hay, ngầu, tuyệt',
    senses: [['cool', 'very good, great (informal)']],
  },
  {
    file: 'garden-4161-money-press',
    alt: 'máy in tiền',
    senses: [['Money Press', 'Machine that prints and produces bills']],
  },
  {
    file: 'garden-4162-bistro',
    alt: 'quán bistro',
    senses: [['bistro', 'mid-priced restaurant']],
  },
  {
    file: 'garden-4163-fully-booked',
    alt: 'kín chỗ',
    senses: [['fully booked', 'all sold out or full of reservations']],
  },
  {
    file: 'garden-4164-attend',
    alt: 'tới dự',
    senses: [['attend', 'go to']],
  },
  {
    file: 'garden-4165-reservation',
    alt: 'chỗ đã giữ',
    senses: [['reservation', 'Something that is kept back or withheld']],
  },
  {
    file: 'garden-4166-steakhouse',
    alt: 'nhà hàng bít tết',
    senses: [['steakhouse', 'a restaurant that specializes in beef steaks.']],
  },
  {
    file: 'garden-4167-diner',
    alt: 'quán ăn bình dân',
    senses: [
      [
        'diner',
        'A place that offers a wide range of foods, mostly American, a casual atmosphere and late operating hours.',
      ],
    ],
  },
  {
    file: 'garden-4168-soup-kitchen',
    alt: 'bếp ăn từ thiện',
    senses: [
      [
        'Soup Kitchen',
        'a place where food is offered to the hungry for free or at a reasonably low price',
      ],
    ],
  },
  {
    file: 'garden-4169-saltshaker',
    alt: 'lọ rắc muối',
    senses: [['saltshaker', 'a container with a perforated top for sprinkling salt']],
  },
  {
    file: 'garden-4170-cutlery',
    alt: 'bộ đồ ăn',
    senses: [['Cutlery', 'Utensils such as knives, forks, and spoons used as tableware']],
  },
  {
    file: 'garden-4171-text',
    alt: 'nhắn tin',
    senses: [['text', 'act of sending a text message via a mobile phone']],
  },
  {
    file: 'garden-4172-sms',
    alt: 'tin nhắn SMS',
    senses: [['SMS', 'abbreviation for Short Message Service']],
  },
  {
    file: 'garden-4173-credit',
    alt: 'tiền trong tài khoản',
    senses: [['credit', 'amount of money that you have available to make ca']],
  },
  {
    file: 'garden-4174-use-it-up',
    alt: 'dùng hết sạch',
    senses: [['use it up', 'to completely finish or extinguish something']],
  },
  {
    file: 'garden-4175-unlimited',
    alt: 'không giới hạn',
    senses: [['unlimited', 'without limits or restrictions']],
  },
  {
    file: 'garden-4176-voicemail',
    alt: 'hộp thư thoại',
    senses: [['voicemail', 'A service that allows you to leave a recorded message']],
  },
  {
    file: 'garden-4177-calling-card',
    alt: 'thẻ gọi',
    senses: [['calling card', 'A prepaid card that allows you to make international phone calls']],
  },
  {
    file: 'garden-4178-pay-as-you-go',
    alt: 'trả trước dùng dần',
    senses: [
      [
        'pay as you go',
        'Credit purchased in advance in order to make phone calls on a mobile phone',
      ],
    ],
  },
  {
    file: 'garden-4179-coverage',
    alt: 'vùng phủ sóng',
    senses: [
      [
        'coverage',
        'The area that the mobile phone operator covers or allows for making phone calls',
      ],
    ],
  },
  {
    file: 'garden-4180-drop-a-call',
    alt: 'rớt cuộc gọi',
    senses: [['drop a call', 'To lose connection of a call']],
  },
  {
    file: 'garden-4181-get-robbed',
    alt: 'bị cướp',
    senses: [['get robbed', 'to be victim of a robbery, something stolen']],
  },
  {
    file: 'garden-4182-wire',
    alt: 'chuyển khoản',
    senses: [['wire', 'to send money electronically']],
  },
  {
    file: 'garden-4183-dodgy',
    alt: 'ám muội',
    senses: [['dodgy', 'questionable, suspicious']],
  },
  {
    file: 'garden-4184-hack',
    alt: 'xâm nhập trái phép',
    senses: [['hack', 'to gain access illegally or without authorization']],
  },
  {
    file: 'garden-4185-scam',
    alt: 'lừa đảo',
    senses: [['scam', 'to swindle (someone) by means of a trick']],
  },
  {
    file: 'garden-4186-con-artist',
    alt: 'tay lừa chuyên nghiệp',
    senses: [['con artist', 'a swindler who exploits the confidence of his vict']],
  },
  {
    file: 'garden-4187-swindle',
    alt: 'bịp lấy tiền',
    senses: [['swindle', 'To cheat or defraud of money or property']],
  },
  {
    file: 'garden-4188-ponzi-scheme',
    alt: 'mô hình Ponzi',
    senses: [
      [
        'Ponzi Scheme',
        'is an investment fraud that involves the payment of purported returns to existing investors from funds contributed by new investors.',
      ],
    ],
  },
  {
    file: 'garden-4189-con',
    alt: 'lừa',
    senses: [['con', 'to persuade by deception']],
  },
  {
    file: 'garden-4190-fraud',
    alt: 'kẻ giả mạo',
    senses: [['Fraud', 'a person who makes deceitful pretenses']],
  },
  {
    file: 'garden-4191-pirate',
    alt: 'kẻ ăn cắp bản quyền',
    senses: [
      [
        'Pirate',
        'a person who uses or reproduces the work or invention of another without authorization.',
      ],
    ],
  },
  {
    file: 'garden-4192-black-market',
    alt: 'chợ đen',
    senses: [['black market', 'any system in which goods are sold and bought ille']],
  },
  {
    file: 'garden-4193-gullible',
    alt: 'dễ tin',
    senses: [['gullible', 'easily believing something that is not true']],
  },
  {
    file: 'garden-4194-urban-legend',
    alt: 'giai thoại thành thị',
    senses: [['urban legend', 'stories that are exaggerated or not true']],
  },
  {
    file: 'garden-4195-make-up',
    alt: 'bịa ra',
    senses: [['make up', 'invent']],
  },
  {
    file: 'garden-4196-subliminal',
    alt: 'tác động ngầm',
    senses: [['subliminal', 'something that persuades in a sub conscious way']],
  },
  {
    file: 'garden-4197-satanic',
    alt: 'thuộc về quỷ dữ',
    senses: [['satanic', 'relating to Satan or the devil']],
  },
  {
    file: 'garden-4198-naive',
    alt: 'ngây thơ',
    senses: [['naive', 'having or showing a lack of experience, judgment,']],
  },
  {
    file: 'garden-4199-far-fetched',
    alt: 'xa vời khó tin',
    senses: [['far fetched', 'improbable; not naturally pertinent']],
  },
  {
    file: 'garden-4200-myth',
    alt: 'chuyện hoang đường',
    senses: [['Myth', 'an untrue story']],
  },
  {
    file: 'garden-4201-boogie-man',
    alt: 'ông ba bị',
    senses: [['boogie man', 'a fictional being that scares children']],
  },
  {
    file: 'garden-4202-cynical',
    alt: 'hoài nghi đời',
    senses: [['cynical', 'a person who believes that only selfishness motivates human actions']],
  },
  {
    file: 'garden-4203-grounded',
    alt: 'vững vàng',
    senses: [['grounded', 'quality of not letting emotions or impulses get the best of you']],
  },
  {
    file: 'garden-4204-realist',
    alt: 'người thực tế',
    senses: [['realist', 'a person who tends to view or represent things as they really are.']],
  },
  {
    file: 'garden-4205-salad',
    alt: 'xà lách trộn',
    senses: [['salad', 'mixed vegetables served cold']],
  },
  {
    file: 'garden-4206-french-fries',
    alt: 'khoai tây chiên',
    senses: [['french fries', 'deep fired strips of potato']],
  },
  {
    file: 'garden-4207-hamburger',
    alt: 'bánh hamburger',
    senses: [['hamburger', 'a type of sandwich with a beef patty']],
  },
  {
    file: 'garden-4208-junk-food',
    alt: 'đồ ăn vặt kém lành',
    senses: [['junk food', 'food that is not healthy']],
  },
  {
    file: 'garden-4209-clog',
    alt: 'làm tắc',
    senses: [['clog', 'to block or get in the way of something']],
  },
  {
    file: 'garden-4210-cholesterol',
    alt: 'cholesterol',
    senses: [['cholesterol', 'a fatty substance found in animal tissue']],
  },
  {
    file: 'garden-4211-pizza',
    alt: 'bánh pizza',
    senses: [['pizza', 'bread with tomato sauce and cheese on top']],
  },
  {
    file: 'garden-4212-fried-chicken',
    alt: 'gà rán',
    senses: [['fried chicken', 'chicken pieces cooked in hot oil']],
  },
  {
    file: 'garden-4213-hot-dog',
    alt: 'bánh mì kẹp xúc xích',
    senses: [['hot dog', 'a food with bread and a sausage in the middle']],
  },
  {
    file: 'garden-4214-lost-cause',
    alt: 'trường hợp hết thuốc chữa',
    senses: [['lost cause', 'a useless or hopeless situation']],
  },
  {
    file: 'garden-4215-tofu',
    alt: 'đậu phụ',
    senses: [
      [
        'tofu',
        'A protein-rich food coagulated from an extract of soybeans and used in salads and various cooked foods.',
      ],
    ],
  },
  {
    file: 'garden-4216-msg',
    alt: 'bột ngọt',
    senses: [['MSG', 'a flavor enhancer used in food']],
  },
  {
    file: 'garden-4217-greasy',
    alt: 'nhiều dầu mỡ',
    senses: [['greasy', 'Having a lot of grease or oil']],
  },
  {
    file: 'garden-4218-take-out',
    alt: 'mang đi',
    senses: [['Take out', 'Taking food away or having it delivered,']],
  },
  {
    file: 'garden-4219-doggy-bag',
    alt: 'túi đựng đồ ăn thừa',
    senses: [['doggy bag', 'a bag or box used to take left over food home from a restaurant']],
  },
  {
    file: 'garden-4220-anxious',
    alt: 'lo âu',
    senses: [['anxious', 'worried or nervous of what may happen']],
  },
  {
    file: 'garden-4221-mood-swing',
    alt: 'thay đổi tâm trạng',
    senses: [['mood swing', 'rapid or successive change of your mood']],
  },
  {
    file: 'garden-4222-ecstatic',
    alt: 'ngất ngây',
    senses: [['ecstatic', 'feeling very excited or happy']],
  },
  {
    file: 'garden-4223-blue',
    alt: 'buồn rầu',
    senses: [['blue', 'feeling sad, depressed']],
  },
  {
    file: 'garden-4224-detached',
    alt: 'dửng dưng',
    senses: [['detached', 'feeling of showing lack of emotional involvement']],
  },
  {
    file: 'garden-3089-staff',
    alt: 'nhân viên',
    senses: [['staff', 'employees']],
  },
  {
    file: 'garden-3090-used-to',
    alt: 'đã quen với',
    senses: [['used to', 'accustomed or habituated to']],
  },
  {
    file: 'garden-3091-on-call',
    alt: 'trực sẵn',
    senses: [['on call', 'to be available to work at any time']],
  },
  {
    file: 'garden-3092-nine-to-five',
    alt: 'giờ hành chính',
    senses: [['nine to five', '9AM-5PM']],
  },
  {
    file: 'garden-3093-overtime',
    alt: 'làm ngoài giờ',
    senses: [['overtime', 'to work more than your normal working schedule']],
  },
  {
    file: 'garden-3094-policy',
    alt: 'quy định nội bộ',
    senses: [['policy', 'a set of rules or procedures in a company']],
  },
  {
    file: 'garden-3095-dress-code',
    alt: 'quy định trang phục',
    senses: [['dress code', 'rules regarding how one should dress']],
  },
  {
    file: 'garden-3096-pay-slip',
    alt: 'phiếu lương',
    senses: [['pay slip', 'a receipt with information about your salary, deductions and taxes.']],
  },
  {
    file: 'garden-3097-hr',
    alt: 'phòng nhân sự',
    senses: [['HR', 'Human Resources']],
  },
  {
    file: 'garden-3098-shooting-range',
    alt: 'trường bắn',
    senses: [['shooting range', 'a specified place to practice shooting']],
  },
  {
    file: 'garden-3099-target',
    alt: 'bia bắn',
    senses: [['target', 'object to be aimed at in shooting practice']],
  },
  {
    file: 'garden-3100-revolver',
    alt: 'súng ổ quay',
    senses: [['revolver', 'a small gun with a container for bullets']],
  },
  {
    file: 'garden-3101-inspect',
    alt: 'kiểm tra',
    senses: [['inspect', 'to look at (something) carefully']],
  },
  {
    file: 'garden-3102-rifle',
    alt: 'súng trường',
    senses: [
      [
        'rifle',
        'a shoulder firearm with spiral grooves cut in the inner surface of the gun barrel',
      ],
    ],
  },
  {
    file: 'garden-3103-scope',
    alt: 'ống ngắm',
    senses: [['scope', 'instrument on a gun for viewing and aiming at the target']],
  },
  {
    file: 'garden-3104-magazine',
    alt: 'băng đạn',
    senses: [
      [
        'magazine',
        'a metal receptacle for a number of cartridges, inserted into certain types of automatic weapons',
      ],
    ],
  },
  {
    file: 'garden-3105-round',
    alt: 'một viên đạn',
    senses: [['round', 'ammunition for a single shot']],
  },
  {
    file: 'garden-3106-barrel',
    alt: 'nòng súng',
    senses: [
      ['barrel', 'the metal, cylindrical part of a firearm through which the bullet travels'],
    ],
  },
  {
    file: 'garden-3107-dimple',
    alt: 'má lúm',
    senses: [['dimple', 'a small natural indentation in the flesh']],
  },
  {
    file: 'garden-3108-mole',
    alt: 'nốt ruồi',
    senses: [['mole', "a small, dark brown spot on a person's skin"]],
  },
  {
    file: 'garden-3109-freckle',
    alt: 'nốt tàn nhang',
    senses: [['freckle', "a small, brownish spot on someone's skin"]],
  },
  {
    file: 'garden-3110-oval',
    alt: 'bầu, hình trứng',
    senses: [['oval', 'having the shape of an egg']],
  },
  {
    file: 'garden-3111-cheeks',
    alt: 'gò má',
    senses: [['cheeks', 'the fleshy side of the face']],
  },
  {
    file: 'garden-3112-nostrils',
    alt: 'lỗ mũi',
    senses: [['nostrils', 'the holes in the nose that allow the pass of air']],
  },
  {
    file: 'garden-3113-forehead',
    alt: 'vầng trán',
    senses: [['forehead', 'a part of the face above the eyes']],
  },
  {
    file: 'garden-3114-eyelash',
    alt: 'lông mi',
    senses: [['eyelash', 'the hair on the eyelid that protects the eye']],
  },
  {
    file: 'garden-3115-chin',
    alt: 'cằm',
    senses: [['chin', 'the lower portion of the face including the jaw']],
  },
  {
    file: 'garden-3116-spring-to-mind',
    alt: 'chợt nhớ ra',
    senses: [['spring to mind', 'be remembered; comes to mind']],
  },
  {
    file: 'garden-3117-hesitate',
    alt: 'ngần ngừ',
    senses: [['hesitate', 'to stop before you do something']],
  },
  {
    file: 'garden-3118-expect',
    alt: 'dự là',
    senses: [['expect', 'think something will probably happen']],
  },
  {
    file: 'garden-3119-shortlist',
    alt: 'danh sách ngắn',
    senses: [['shortlist', 'list of people or items most likely to be chosen']],
  },
  {
    file: 'garden-3120-how-does-that-sound',
    alt: 'anh/chị thấy vậy được không',
    senses: [['How does that sound?', 'Does that seem good to you?']],
  },
  {
    file: 'garden-3121-you-can-reach-me-by',
    alt: 'anh/chị liên lạc với tôi qua',
    senses: [
      ['you can reach me by', 'you can get in contact with me by (method of communication)'],
    ],
  },
  {
    file: 'garden-3122-round',
    alt: 'vòng phỏng vấn',
    senses: [
      ['round', 'one interview in a series of interviews that a candidate has to go through'],
    ],
  },
  {
    file: 'garden-3123-group-interview',
    alt: 'phỏng vấn nhóm',
    senses: [
      [
        'group interview',
        'an interview involving more than one candidate in which the candidates have to work together',
      ],
    ],
  },
  {
    file: 'garden-3124-status',
    alt: 'kết quả xét',
    senses: [['status', 'acceptance or rejection (of an application)']],
  },
  {
    file: 'garden-3125-contract',
    alt: 'hợp đồng',
    senses: [
      [
        'contract',
        'an agreement between two or more parties, especially one that is written and enforceable by law',
      ],
    ],
  },
  {
    file: 'garden-3126-united-nations',
    alt: 'Liên Hợp Quốc',
    senses: [['United Nations', 'an international political organization']],
  },
  {
    file: 'garden-3127-array',
    alt: 'dàn, loạt',
    senses: [['array', 'a large group or quantity of people or things']],
  },
  {
    file: 'garden-3128-language-barrier',
    alt: 'rào cản ngôn ngữ',
    senses: [['language barrier', 'trouble communicating because speak different languages']],
  },
  {
    file: 'garden-3129-stay-the-course',
    alt: 'theo tới cùng',
    senses: [['stay the course', 'remain or persevere to the end']],
  },
  {
    file: 'garden-3130-dutch',
    alt: 'người Hà Lan',
    senses: [['Dutch', 'relating to the people of Netherlands']],
  },
  {
    file: 'garden-3131-finn',
    alt: 'người Phần Lan',
    senses: [['Finn', 'A person from Finland']],
  },
  {
    file: 'garden-3132-dane',
    alt: 'người Đan Mạch',
    senses: [['Dane', 'A person from Denmark']],
  },
  {
    file: 'garden-3133-naturalize',
    alt: 'nhập tịch',
    senses: [['naturalize', 'process by which a person becomes a citizen of another country']],
  },
  {
    file: 'garden-3134-ethnic',
    alt: 'thuộc sắc tộc',
    senses: [
      [
        'ethnic',
        'relating to groups of people that have common racial, tribal or religious traits',
      ],
    ],
  },
  {
    file: 'garden-3135-swollen',
    alt: 'sưng phồng',
    senses: [['swollen', 'increase in size with liquid or internal pressure']],
  },
  {
    file: 'garden-3136-wisdom-tooth',
    alt: 'răng khôn',
    senses: [['wisdom tooth', 'one of four rearmost molars on each side of both jaws']],
  },
  {
    file: 'garden-3137-to-experience',
    alt: 'trải qua',
    senses: [['to experience', 'have the experience of; undergo; feel']],
  },
  {
    file: 'garden-3138-that-is-what-one-gets-for',
    alt: 'đáng đời vì',
    senses: [['that is what one gets for', 'that is what one deserves for']],
  },
  {
    file: 'garden-3139-to-brush',
    alt: 'chải, đánh',
    senses: [['to brush', 'to clean with a brush']],
  },
  {
    file: 'garden-3140-to-administer',
    alt: 'cho dùng',
    senses: [['to administer', 'to give or apply as a remedy or relief']],
  },
  {
    file: 'garden-3141-fluoride',
    alt: 'nước fluor',
    senses: [['fluoride', 'a mouthwash given by the dentist that contains fluoride']],
  },
  {
    file: 'garden-3142-root-canal',
    alt: 'lấy tủy răng',
    senses: [
      [
        'root canal',
        'a dental operation to save a tooth by removing the diseased contents from the canal of the root of the tooth and filling it with a protective substance',
      ],
    ],
  },
  {
    file: 'garden-3143-rinse-your-mouth',
    alt: 'súc miệng',
    senses: [
      ['rinse your mouth', "put water in one's mouth, swish it around and spit it back out"],
    ],
  },
  {
    file: 'garden-3144-gums',
    alt: 'nướu',
    senses: [
      [
        'gums',
        'the firm, fleshy tissue that covers the inside of the jaws and that surrounds the bases of the teeth',
      ],
    ],
  },
  {
    file: 'garden-3145-molar',
    alt: 'răng hàm',
    senses: [
      [
        'molar',
        'a type of tooth at the back of the mouth with a rounded or flattened surface for grinding food',
      ],
    ],
  },
  {
    file: 'garden-3146-exterminator',
    alt: 'người diệt sâu bọ',
    senses: [['exterminator', 'a professional who kills pests']],
  },
  {
    file: 'garden-3147-pest',
    alt: 'sinh vật gây hại',
    senses: [['pest', 'an annoying and harmful insect or animal']],
  },
  {
    file: 'garden-3148-fumigate',
    alt: 'phun xông khử trùng',
    senses: [['fumigate', 'to spray with smoke or other chemicals']],
  },
  {
    file: 'garden-3149-can-t-handle',
    alt: 'không kham nổi',
    senses: [["can't handle", 'not be able to deal with']],
  },
  {
    file: 'garden-3150-just',
    alt: 'chỉ là',
    senses: [['just', 'simply']],
  },
  {
    file: 'garden-3151-pesticide',
    alt: 'thuốc diệt sâu',
    senses: [['pesticide', 'strong chemical used to kill bugs and pests']],
  },
  {
    file: 'garden-3152-flea',
    alt: 'con bọ chét',
    senses: [['flea', 'a small insect that is usually found in hairy animals like cats and dogs']],
  },
  {
    file: 'garden-1653-installation',
    alt: 'việc lắp đặt',
    senses: [['installation', 'process of making ready for use']],
  },
  {
    file: 'garden-1654-lag',
    alt: 'độ trễ',
    senses: [['lag', 'a delay']],
  },
  {
    file: 'garden-1655-online',
    alt: 'trên mạng',
    senses: [['online', 'over the internet']],
  },
  {
    file: 'garden-1656-cable-internet',
    alt: 'internet qua cáp',
    senses: [
      [
        'cable Internet',
        'form of broadband internet service delivered over cable television network, relatively fast',
      ],
    ],
  },
  {
    file: 'garden-1657-digital-subscriber-line',
    alt: 'đường DSL',
    senses: [
      [
        'digital subscriber line',
        'form of broadband internet service delivered over telephone network, relatively slow',
      ],
    ],
  },
  {
    file: 'garden-1658-modem',
    alt: 'modem',
    senses: [
      [
        'modem',
        'a device that allows data to be transferred between individual computers and networks',
      ],
    ],
  },
  {
    file: 'garden-1659-antivirus-software',
    alt: 'phần mềm diệt virus',
    senses: [['antivirus software', 'software which detects harmful viruses on a computer']],
  },
  {
    file: 'garden-1660-make-a-reservation',
    alt: 'đặt chỗ trước',
    senses: [['make a reservation', 'to make an arrangement to hold something for later']],
  },
  {
    file: 'garden-1661-have-no',
    alt: 'không còn cái nào',
    senses: [['have no', 'to not have any']],
  },
  {
    file: 'garden-1662-run-out',
    alt: 'hết',
    senses: [['run out', 'to have no more']],
  },
  {
    file: 'garden-1663-you-better',
    alt: 'tốt nhất anh/chị nên',
    senses: [['you better', 'you should']],
  },
  {
    file: 'garden-1664-beat-the-hell-out-of',
    alt: 'quần cho tơi tả',
    senses: [['beat the hell out of', 'to purposefully abuse something']],
  },
  {
    file: 'garden-1665-mid-size-vehicle',
    alt: 'xe cỡ trung',
    senses: [['mid-size vehicle', 'a medium sized car']],
  },
  {
    file: 'garden-1666-at-the-moment',
    alt: 'hiện giờ',
    senses: [['at the moment', 'at the present time']],
  },
  {
    file: 'garden-1667-compact',
    alt: 'xe cỡ nhỏ',
    senses: [['compact', 'a small car']],
  },
  {
    file: 'garden-1668-suv',
    alt: 'xe SUV',
    senses: [['SUV', 'sport utility vehicle']],
  },
  {
    file: 'garden-1669-insurance',
    alt: 'bảo hiểm',
    senses: [['insurance', 'protection from costs of accidental damage']],
  },
  {
    file: 'garden-1670-rental-agreement',
    alt: 'hợp đồng thuê xe',
    senses: [['rental agreement', 'contract signed with details of car rental']],
  },
  {
    file: 'garden-1671-daily-rate',
    alt: 'giá theo ngày',
    senses: [['daily rate', 'the amount of money to be paid per day the car is rented']],
  },
  {
    file: 'garden-1672-book',
    alt: 'đặt trước',
    senses: [['book', 'to make arrangements for later']],
  },
  {
    file: 'garden-1673-coverage',
    alt: 'phạm vi bảo hiểm',
    senses: [['coverage', 'the protection that is offered by an insurance policy']],
  },
  {
    file: 'garden-1674-leave-a-deposit',
    alt: 'đặt cọc',
    senses: [
      [
        'leave a deposit',
        'to leave money when you rent a car and that you get back if you return the car in good condition',
      ],
    ],
  },
  {
    file: 'garden-1675-diagonally',
    alt: 'theo đường chéo',
    senses: [['diagonally', 'on a diagonal, forward and to the left or right']],
  },
  {
    file: 'garden-1676-set-up',
    alt: 'dàn ra, bày sẵn',
    senses: [['set up', 'make ready for use']],
  },
  {
    file: 'garden-1677-valuable',
    alt: 'quý giá',
    senses: [['valuable', 'very useful or helpful']],
  },
  {
    file: 'garden-1678-capture',
    alt: 'bắt lấy',
    senses: [['capture', 'to take']],
  },
  {
    file: 'garden-1679-pawn',
    alt: 'quân tốt',
    senses: [['pawn', 'the weakest piece in chess; a person or group without much power']],
  },
  {
    file: 'garden-1680-boring',
    alt: 'nhàm',
    senses: [['boring', 'not interesting']],
  },
  {
    file: 'garden-1681-check-mate',
    alt: 'hết nước, chiếu bí',
    senses: [['Check Mate', 'describes situation in which king cannot move']],
  },
  {
    file: 'garden-1682-queen',
    alt: 'quân hậu',
    senses: [['queen', 'a very powerful piece in chess']],
  },
  {
    file: 'garden-1683-knight',
    alt: 'quân mã',
    senses: [['knight', 'a useful piece in chess']],
  },
  {
    file: 'garden-1684-bishop',
    alt: 'quân tượng',
    senses: [['bishop', 'a piece in chess that can only move diagonally']],
  },
  {
    file: 'garden-1685-king',
    alt: 'quân vua',
    senses: [['king', 'the final and most important piece in chess']],
  },
  {
    file: 'garden-1686-chess',
    alt: 'cờ vua',
    senses: [
      [
        'chess',
        "a game in which each player moves 16 pieces across a board and tries to capture the opponent's king",
      ],
    ],
  },
  {
    file: 'garden-1687-rook',
    alt: 'quân xe',
    senses: [['rook', 'a piece in chess that can only move along straight lines']],
  },
  {
    file: 'garden-1688-i-have-no-idea',
    alt: 'tôi chẳng biết gì',
    senses: [['I have no idea', 'to be completely unaware of something']],
  },
  {
    file: 'garden-1689-freeze',
    alt: 'treo máy',
    senses: [['freeze', 'to suddenly stop functioning']],
  },
  {
    file: 'garden-1690-where-something-is-going',
    alt: 'chuyện này đi đến đâu',
    senses: [['where (something) is going', 'the direction of an event']],
  },
  {
    file: 'garden-1691-ever-changing',
    alt: 'luôn thay đổi',
    senses: [['ever changing', 'always becoming different']],
  },
  {
    file: 'garden-1692-obsolete',
    alt: 'lỗi thời',
    senses: [['obsolete', 'no longer useful']],
  },
  {
    file: 'garden-1693-program',
    alt: 'chương trình',
    senses: [['program', 'a computer application']],
  },
  {
    file: 'garden-1694-gigabyte',
    alt: 'gigabyte',
    senses: [['gigabyte', "unit to measure a computer's storage capacity"]],
  },
  {
    file: 'garden-1695-random-access-memory',
    alt: 'bộ nhớ RAM',
    senses: [['random access memory', 'part of computer that temporarily stores informati']],
  },
  {
    file: 'garden-1696-hard-disk',
    alt: 'ổ cứng',
    senses: [['hard disk', 'part of computer that stores data']],
  },
  {
    file: 'garden-1697-gigahertz',
    alt: 'gigahertz',
    senses: [['gigahertz', 'measurement of computer processor speed']],
  },
  {
    file: 'garden-1698-processor',
    alt: 'vi xử lý',
    senses: [['processor', 'device in a computer that manages operations']],
  },
  {
    file: 'garden-1699-crash',
    alt: 'sập',
    senses: [['crash', 'to suddenly stop functioning']],
  },
  {
    file: 'garden-1700-guarantee',
    alt: 'bảo đảm',
    senses: [['guarantee', 'to make a written promise']],
  },
  {
    file: 'garden-1701-warranty',
    alt: 'giấy bảo hành',
    senses: [
      ['warranty', 'a written promise that a seller will repair a product if a problem arises'],
    ],
  },
  {
    file: 'garden-1702-laptop',
    alt: 'máy tính xách tay',
    senses: [['laptop', 'a portable computer']],
  },
  {
    file: 'garden-1703-network',
    alt: 'mạng',
    senses: [['network', 'a system for communicating between computers']],
  },
  {
    file: 'garden-1704-evolve',
    alt: 'tiến hóa',
    senses: [['evolve', 'to change into a more advanced state']],
  },
  {
    file: 'garden-1705-wireless-modem',
    alt: 'modem không dây',
    senses: [['wireless modem', 'a device that allows computers to communicate without wires']],
  },
  {
    file: 'garden-1706-turn-out',
    alt: 'hóa thành',
    senses: [['turn out', 'to end up like']],
  },
  {
    file: 'garden-1707-wonder',
    alt: 'nghĩ ngợi',
    senses: [['wonder', 'to think about']],
  },
  {
    file: 'garden-1708-now-that-i-think-of-it',
    alt: 'giờ nghĩ lại',
    senses: [['now that I think of it', 'used to express a realization']],
  },
  {
    file: 'garden-1709-regret',
    alt: 'hối tiếc',
    senses: [['regret', 'to feel sad or sorry about something']],
  },
  {
    file: 'garden-1710-good-life',
    alt: 'đời sống sung túc',
    senses: [['good life', 'a happy and relaxed life']],
  },
  {
    file: 'garden-1711-could-have-been',
    alt: 'lẽ ra đã có thể',
    senses: [['could have been', 'an alternative scenario']],
  },
  {
    file: 'garden-1712-architecture',
    alt: 'kiến trúc',
    senses: [['architecture', 'the art and science of designing buildings']],
  },
  {
    file: 'garden-1713-accident',
    alt: 'tai nạn',
    senses: [['accident', 'a sudden event that is not planned']],
  },
  {
    file: 'garden-1714-architect',
    alt: 'kiến trúc sư',
    senses: [['architect', 'a person who designs buildings']],
  },
  {
    file: 'garden-1715-wreck',
    alt: 'làm tan nát',
    senses: [['wreck', 'to ruin or destroy something (like a car)']],
  },
  {
    file: 'garden-1716-remorse',
    alt: 'sự ăn năn',
    senses: [['remorse', 'a feeling of guilt']],
  },
  {
    file: 'garden-4225-lonely',
    alt: 'cô đơn',
    senses: [['lonely', 'sad from being apart from other people']],
  },
  {
    file: 'garden-4226-confident',
    alt: 'tự tin',
    senses: [['confident', 'assurance: freedom from doubt']],
  },
  {
    file: 'garden-4227-brave',
    alt: 'dũng cảm',
    senses: [['brave', 'Not feeling any fear']],
  },
  {
    file: 'garden-4228-maniac-depressive',
    alt: 'rối loạn lưỡng cực',
    senses: [
      [
        'maniac depressive',
        'suffering from a disorder characterized by alternating mania and depression',
      ],
    ],
  },
  {
    file: 'garden-4229-anxiety',
    alt: 'sự lo âu',
    senses: [['anxiety', 'An abnormal sense of fear, nervousness, and apprehension']],
  },
  {
    file: 'garden-4230-self-esteem',
    alt: 'lòng tự trọng',
    senses: [['self esteem', 'Personal feelings or opinions of oneself']],
  },
  {
    file: 'garden-4231-emotional',
    alt: 'thiên về cảm xúc',
    senses: [['emotional', 'determined or actuated by emotion rather than reason']],
  },
  {
    file: 'garden-4232-overwhelming',
    alt: 'áp đảo',
    senses: [['overwhelming', 'overpowering in effect or force']],
  },
  {
    file: 'garden-4233-girlfriend',
    alt: 'bạn gái',
    senses: [['girlfriend', 'a female romantic partner']],
  },
  {
    file: 'garden-4234-man-up',
    alt: 'ra dáng đàn ông đi',
    senses: [['man up', 'take responsibility for your actions']],
  },
  {
    file: 'garden-4235-crap',
    alt: 'nhảm nhí',
    senses: [['crap', 'an unpolite way of saying something is foolish']],
  },
  {
    file: 'garden-4236-momma-s-boy',
    alt: 'cậu ấm bám mẹ',
    senses: [["momma's boy", 'A grown male still dependent on his mother']],
  },
  {
    file: 'garden-4237-move-out',
    alt: 'dọn ra riêng',
    senses: [['move out', 'change the place where you live, leave a house']],
  },
  {
    file: 'garden-4238-wimp',
    alt: 'kẻ nhu nhược',
    senses: [['wimp', 'a weak, cowardly, or ineffectual person']],
  },
  {
    file: 'garden-4239-pamper',
    alt: 'chiều quá mức',
    senses: [['pamper', 'To treat with excessive care, attention or indulgence']],
  },
  {
    file: 'garden-4240-mooch',
    alt: 'kẻ chực chờ xin',
    senses: [['Mooch', 'someone that tries to get something free']],
  },
  {
    file: 'garden-3713-pollen',
    alt: 'phấn hoa',
    senses: [
      [
        'pollen',
        'the fertilizing element of flowering plants, consisting of fine, powdery, yellowish grains or spores',
      ],
    ],
  },
  {
    file: 'garden-3714-desensitize',
    alt: 'giảm mẫn cảm',
    senses: [['desensitize', 'to lessen the sensitiveness of']],
  },
  {
    file: 'garden-3715-allergic',
    alt: 'bị dị ứng',
    senses: [['allergic', 'have allergy towards something']],
  },
  {
    file: 'garden-3716-affect',
    alt: 'ảnh hưởng tới',
    senses: [['affect', 'to act on; produce an effect or change in']],
  },
  {
    file: 'garden-3717-dust',
    alt: 'bụi',
    senses: [['dust', 'dry fine powdery material, such as particles of dirt, earth or pollen']],
  },
  {
    file: 'garden-3718-anaphylactic-shock',
    alt: 'sốc phản vệ',
    senses: [
      [
        'anaphylactic shock',
        'severe and sometimes fatal allergic reaction to a foreign substance such as bee venom',
      ],
    ],
  },
  {
    file: 'garden-3719-quarantine',
    alt: 'cách ly',
    senses: [['quarantine', 'a strict isolation imposed to prevent the spread of disease.']],
  },
  {
    file: 'garden-3720-sneeze',
    alt: 'hắt hơi',
    senses: [['sneeze', 'to expel air and nasal secretions from the nose involuntarily']],
  },
  {
    file: 'garden-3721-hayfever',
    alt: 'viêm mũi dị ứng',
    senses: [['hayfever', 'an allergic reaction to pollen, dust']],
  },
  {
    file: 'garden-3722-reaction',
    alt: 'phản ứng',
    senses: [['reaction', 'action in response to some influence']],
  },
  {
    file: 'garden-3723-contagious',
    alt: 'dễ lây',
    senses: [
      [
        'contagious',
        'capable of being transmitted by bodily contact with an infected person or object',
      ],
    ],
  },
  {
    file: 'garden-3724-soak',
    alt: 'ướt sũng',
    senses: [['soak', 'to be thoroughly wet']],
  },
  {
    file: 'garden-3725-rush',
    alt: 'vội',
    senses: [['rush', 'in a hurry']],
  },
  {
    file: 'garden-3726-personally',
    alt: 'về phần tôi',
    senses: [['personally', 'as regards oneself']],
  },
  {
    file: 'garden-3727-suggestion',
    alt: 'lời gợi ý',
    senses: [['suggestion', 'idea about what someone should do']],
  },
  {
    file: 'garden-3728-mention',
    alt: 'nhắc tới',
    senses: [['mention', 'talk about something briefly']],
  },
  {
    file: 'garden-3729-drench',
    alt: 'làm ướt đẫm',
    senses: [['drench', 'to wet thoroughly']],
  },
  {
    file: 'garden-3730-scrumptios',
    alt: 'ngon tuyệt',
    senses: [['scrumptios', 'very pleasing']],
  },
  {
    file: 'garden-3731-haste',
    alt: 'sự vội vã',
    senses: [['haste', 'urgent need of quick action']],
  },
  {
    file: 'garden-3732-corporate',
    alt: 'thuộc doanh nghiệp',
    senses: [['corporate', 'related to business']],
  },
  {
    file: 'garden-3733-management',
    alt: 'việc quản trị',
    senses: [['management', 'the action of controlling an area of a business']],
  },
  {
    file: 'garden-3734-graduate',
    alt: 'người tốt nghiệp',
    senses: [['graduate', 'person who finished university']],
  },
  {
    file: 'garden-3735-gmat',
    alt: 'kỳ thi GMAT',
    senses: [['GMAT', 'Graduate Management Admissions Test']],
  },
  {
    file: 'garden-3736-analytical',
    alt: 'mang tính phân tích',
    senses: [['analytical', 'pertaining to or proceeding by analysis']],
  },
  {
    file: 'garden-3737-quantitative',
    alt: 'định lượng',
    senses: [['quantitative', 'type of information based in quantities']],
  },
  {
    file: 'garden-3738-verbal',
    alt: 'bằng ngôn từ',
    senses: [['verbal', 'consisting of or in the form of words']],
  },
  {
    file: 'garden-3739-mba',
    alt: 'bằng MBA',
    senses: [['MBA', 'Master of Business Administration']],
  },
  {
    file: 'garden-3740-fat-cat',
    alt: 'tay lắm tiền',
    senses: [['fat cat', 'A wealthy and privileged person']],
  },
  {
    file: 'garden-3741-greed',
    alt: 'lòng tham',
    senses: [['greed', 'excessive desire, as for wealth or power']],
  },
  {
    file: 'garden-3742-wizard',
    alt: 'bậc kỳ tài',
    senses: [['wizard', 'a person of amazing skill or accomplishment']],
  },
  {
    file: 'garden-3743-market',
    alt: 'thương trường',
    senses: [['market', 'the field of trade or business']],
  },
  {
    file: 'garden-3744-thesis',
    alt: 'luận văn',
    senses: [
      ['thesis', 'a dissertation on a particular subject in which one has done original research'],
    ],
  },
  {
    file: 'garden-3745-professor',
    alt: 'giáo sư',
    senses: [['professor', 'a teacher of the highest academic rank in a college or university']],
  },
  {
    file: 'garden-3746-combination',
    alt: 'sự kết hợp',
    senses: [['combination', 'the result of mixing two or more things together']],
  },
  {
    file: 'garden-3747-stuff',
    alt: 'no căng',
    senses: [['stuff', 'filled with food; no longer hungry']],
  },
  {
    file: 'garden-3748-creative',
    alt: 'sáng tạo',
    senses: [['creative', 'having the ability to think of new ideas']],
  },
  {
    file: 'garden-3749-foreigner',
    alt: 'người nước ngoài',
    senses: [
      [
        'foreigner',
        'a person not native to or naturalized in the country or jurisdiction under consideration',
      ],
    ],
  },
  {
    file: 'garden-3750-delicious',
    alt: 'ngon',
    senses: [['delicious', 'tasty']],
  },
  {
    file: 'garden-3751-dish',
    alt: 'món ăn',
    senses: [['dish', 'food']],
  },
  {
    file: 'garden-3752-stir-fry',
    alt: 'xào',
    senses: [['Stir Fry', 'technique for cooking food in a wok while stirring it']],
  },
  {
    file: 'garden-3753-bitter',
    alt: 'đắng',
    senses: [['Bitter', 'Having or being a taste that is sharp, acrid, and unpleasan']],
  },
  {
    file: 'garden-3754-sour',
    alt: 'chua',
    senses: [
      ['Sour', 'Having a taste characteristic of that produced by acids; sharp, tart, or tangy'],
    ],
  },
  {
    file: 'garden-3755-fishcake',
    alt: 'chả cá',
    senses: [
      [
        'Fishcake',
        'A food consisting of a filleted fish and potato patty sometimes coated in breadcrumbs or batter',
      ],
    ],
  },
  {
    file: 'garden-3756-tangy',
    alt: 'thanh the',
    senses: [['Tangy', 'A distinctively sharp taste, flavor, or odor, as that of orange juice.']],
  },
  {
    file: 'garden-3757-tourist',
    alt: 'khách du lịch',
    senses: [['tourist', 'a person who is traveling']],
  },
  {
    file: 'garden-3758-amazing',
    alt: 'tuyệt vời',
    senses: [['amazing', 'causing wonder or astonishment']],
  },
  {
    file: 'garden-3759-modern',
    alt: 'hiện đại',
    senses: [['modern', 'high-tech']],
  },
  {
    file: 'garden-3760-originally',
    alt: 'vốn dĩ',
    senses: [['originally', 'originally']],
  },
  {
    file: 'garden-3761-peaceful',
    alt: 'yên bình',
    senses: [['peaceful', 'calm or tranquil']],
  },
  {
    file: 'garden-3762-imagine',
    alt: 'hình dung',
    senses: [['imagine', 'to form a mental image of']],
  },
  {
    file: 'garden-3763-exciting',
    alt: 'thú vị',
    senses: [['exciting', 'excite']],
  },
  {
    file: 'garden-3764-ego',
    alt: 'cái tôi',
    senses: [['ego', 'self-importance']],
  },
  {
    file: 'garden-3765-vain',
    alt: 'tự phụ',
    senses: [
      [
        'vain',
        "excessively proud of or concerned about one's own appearance, qualities, achievements",
      ],
    ],
  },
  {
    file: 'garden-3766-historic',
    alt: 'có tính lịch sử',
    senses: [['historic', 'well-known or important in history']],
  },
  {
    file: 'garden-3767-seclude',
    alt: 'tách biệt',
    senses: [['seclude', 'sheltered or screened from general activity']],
  },
  {
    file: 'garden-3768-off-the-beaten-track',
    alt: 'ngoài lối mòn',
    senses: [['off the beaten track', 'out of the way']],
  },
  {
    file: 'garden-3769-reservation',
    alt: 'việc đặt chỗ',
    senses: [['reservation', 'an arrangement to secure accommodations at a restaurant or hotel']],
  },
  {
    file: 'garden-3770-cancel',
    alt: 'hủy',
    senses: [['cancel', 'to decide that something will not happen']],
  },
  {
    file: 'garden-3771-inconvenience',
    alt: 'sự bất tiện',
    senses: [['inconvenience', 'he quality or state of being inconvenient.']],
  },
  {
    file: 'garden-3772-urgent',
    alt: 'gấp',
    senses: [['urgent', 'important']],
  },
  {
    file: 'garden-3773-route',
    alt: 'tuyến đường',
    senses: [['route', 'a customary or regular line of passage or travel']],
  },
  {
    file: 'garden-3774-diversion',
    alt: 'việc đổi hướng',
    senses: [['diversion', 'the act of diverting or turning aside, as from a course or purpose']],
  },
  {
    file: 'garden-3775-delay',
    alt: 'hoãn lại',
    senses: [['delay', 'to put off to a later time']],
  },
  {
    file: 'garden-3776-depart',
    alt: 'khởi hành',
    senses: [['depart', 'to go away, leave']],
  },
  {
    file: 'garden-3969-reheat',
    alt: 'hâm nóng lại',
    senses: [['reheat', 'to make hot or warm again']],
  },
  {
    file: 'garden-3970-refrigerate',
    alt: 'bỏ tủ lạnh',
    senses: [['refrigerate', 'to make or keep cold']],
  },
  {
    file: 'garden-3971-sanitary',
    alt: 'hợp vệ sinh',
    senses: [['sanitary', 'of or pertaining to health or the conditions affecting health']],
  },
  {
    file: 'garden-3972-microwave',
    alt: 'quay lò vi sóng',
    senses: [['microwave', 'to cook, defrost, or otherwise prepare in a microwave oven']],
  },
  {
    file: 'garden-3973-soap',
    alt: 'xà phòng',
    senses: [['soap', 'a substance used for washing and cleansing purposes']],
  },
  {
    file: 'garden-3974-contaminate',
    alt: 'làm nhiễm bẩn',
    senses: [
      [
        'contaminate',
        'to make impure or unsuitable by contact or mixture with something unclean, bad',
      ],
    ],
  },
  {
    file: 'garden-3975-teacher',
    alt: 'giáo viên',
    senses: [['teacher', 'a person who teaches or instructs']],
  },
  {
    file: 'garden-3976-insight',
    alt: 'sự thấu hiểu',
    senses: [['insight', 'an instance of apprehending the true nature of a thing']],
  },
  {
    file: 'garden-3977-struggle',
    alt: 'chật vật',
    senses: [['struggle', 'try very hard to do something that is difficult']],
  },
  {
    file: 'garden-3978-compliment',
    alt: 'lời khen',
    senses: [['compliment', 'an expression of praise']],
  },
  {
    file: 'garden-3979-tutor',
    alt: 'gia sư',
    senses: [
      [
        'tutor',
        'a person employed to instruct another in some branch or branches of learning, esp. a private instructor.',
      ],
    ],
  },
  {
    file: 'garden-3980-tution',
    alt: 'học phí',
    senses: [['tution', 'the charge or fee for instruction']],
  },
  {
    file: 'garden-3981-overdue',
    alt: 'quá hạn',
    senses: [['overdue', 'past due']],
  },
  {
    file: 'garden-3982-repeat',
    alt: 'học lại',
    senses: [['repeat', 'to go through or undergo again']],
  },
  {
    file: 'garden-3983-excel',
    alt: 'vượt trội',
    senses: [['excel', 'to surpass others or be superior in some respect or area']],
  },
  {
    file: 'garden-3984-bully',
    alt: 'kẻ bắt nạt',
    senses: [['bully', 'a person who intimidates smaller or weaker people.']],
  },
  {
    file: 'garden-3985-fee',
    alt: 'khoản phí',
    senses: [['fee', 'a sum paid or charged for a privilege']],
  },
  {
    file: 'garden-3986-accomplish',
    alt: 'hoàn thành',
    senses: [['accomplish', 'to bring to its goal or conclusion']],
  },
  {
    file: 'garden-3987-volunteer',
    alt: 'người tình nguyện',
    senses: [['volunteer', 'a person who performs a service willingly and without pay']],
  },
  {
    file: 'garden-3988-tradition',
    alt: 'truyền thống',
    senses: [['tradition', 'special way of doing things that is accepted by a majority']],
  },
  {
    file: 'garden-3989-resolution',
    alt: 'bản quyết tâm',
    senses: [['resolution', 'a formal document stating the wishes of someone']],
  },
  {
    file: 'garden-3990-new-year',
    alt: 'năm mới',
    senses: [['new year', '1st January']],
  },
  {
    file: 'garden-3991-goal',
    alt: 'mục tiêu',
    senses: [['goal', 'the result or achievement toward which effort is directed']],
  },
  {
    file: 'garden-3992-evening',
    alt: 'buổi tối',
    senses: [['evening', 'the latter part of the day and early part of the night.']],
  },
  {
    file: 'garden-3993-promise',
    alt: 'lời hứa',
    senses: [['promise', 'a declaration that something will or will not be done']],
  },
  {
    file: 'garden-3994-fireworks',
    alt: 'pháo hoa',
    senses: [
      [
        'fireworks',
        'combustible or explosive device for producing a striking display of light or a loud noise',
      ],
    ],
  },
  {
    file: 'garden-3995-bake',
    alt: 'nướng bánh',
    senses: [['bake', 'bake']],
  },
  {
    file: 'garden-3996-apron',
    alt: 'tạp dề',
    senses: [['apron', 'apron']],
  },
  {
    file: 'garden-3997-preheat',
    alt: 'làm nóng lò trước',
    senses: [['preheat', 'preheat']],
  },
  {
    file: 'garden-3998-desired',
    alt: 'như mong muốn',
    senses: [['desired', 'desired']],
  },
  {
    file: 'garden-3999-consistency',
    alt: 'độ sánh đặc',
    senses: [['consistency', 'consistency']],
  },
  {
    file: 'garden-4000-sift',
    alt: 'rây bột',
    senses: [['sift', 'sift']],
  },
  {
    file: 'garden-4001-grease',
    alt: 'bôi trơn khuôn',
    senses: [['grease', 'grease']],
  },
  {
    file: 'garden-4002-class',
    alt: 'sang',
    senses: [['class', 'high class']],
  },
  {
    file: 'garden-4003-marinated',
    alt: 'đã ướp',
    senses: [['marinated', 'To leave something to be soaked in a sauce for its flavour']],
  },
  {
    file: 'garden-4004-starter',
    alt: 'món khai vị',
    senses: [['starter', 'as the first step or part']],
  },
  {
    file: 'garden-4005-platter',
    alt: 'đĩa thập cẩm',
    senses: [
      [
        'platter',
        'a course of a meal, usually consisting of a variety of foods served on the same plate.',
      ],
    ],
  },
  {
    file: 'garden-4006-clams',
    alt: 'nghêu',
    senses: [['clams', 'Edible sea creature that buries it self in the sand.']],
  },
  {
    file: 'garden-4007-scallops',
    alt: 'sò điệp',
    senses: [
      [
        'scallops',
        'Edible sea creature similar to oysters that move in the water by opening and closing their shell.',
      ],
    ],
  },
  {
    file: 'garden-4008-squid',
    alt: 'mực ống',
    senses: [['squid', 'a sea creature having a having a torpedo-shaped body']],
  },
  {
    file: 'garden-4009-mussels',
    alt: 'vẹm',
    senses: [['mussels', 'Edible sea creature that attaches it to something such as a rock']],
  },
  {
    file: 'garden-4010-calamari',
    alt: 'mực cắt khoanh',
    senses: [['calamari', 'cooked squid cut into rings.']],
  },
  {
    file: 'garden-4011-eel',
    alt: 'lươn, cá chình',
    senses: [['eel', 'a creature with a long snakelike body, a smooth slimy skin']],
  },
  {
    file: 'garden-4012-sushi',
    alt: 'sushi',
    senses: [
      [
        'sushi',
        'cold boiled rice moistened with rice vinegar, usually shaped into bite-size pieces and topped with raw seafood',
      ],
    ],
  },
  {
    file: 'garden-4013-dodgy',
    alt: 'đáng ngờ',
    senses: [['dodgy', 'something not good']],
  },
  {
    file: 'garden-4014-crab',
    alt: 'cua',
    senses: [['crab', 'A hard shelled sea creature']],
  },
  {
    file: 'garden-4015-buffet',
    alt: 'tiệc tự chọn',
    senses: [
      ['buffet', 'a meal laid out on a table or sideboard so that guests may serve themselves'],
    ],
  },
  {
    file: 'garden-4016-availablity',
    alt: 'tình trạng còn chỗ',
    senses: [['availablity', 'the quality of being at hand when needed']],
  },
  {
    file: 'garden-4017-check-in',
    alt: 'làm thủ tục nhận phòng',
    senses: [['check in', 'confirm details at at front desk']],
  },
  {
    file: 'garden-4018-superior',
    alt: 'hạng cao hơn',
    senses: [['superior', 'better than others']],
  },
  {
    file: 'garden-4019-suite',
    alt: 'phòng suite',
    senses: [['suite', 'a connected series of rooms to be used together']],
  },
  {
    file: 'garden-4020-reserve',
    alt: 'giữ chỗ',
    senses: [['reserve', 'to keep back or save for future use']],
  },
  {
    file: 'garden-4021-room-service',
    alt: 'phục vụ tại phòng',
    senses: [['room service', 'Food and beverages served to a guest in his or her hotel room.']],
  },
  {
    file: 'garden-4022-concierge',
    alt: 'nhân viên hỗ trợ khách',
    senses: [
      [
        'concierge',
        'some one who handles luggage and mail, makes reservations, and arranges tours',
      ],
    ],
  },
  {
    file: 'garden-4023-maid',
    alt: 'nhân viên dọn phòng',
    senses: [['maid', 'A woman servant employed in cleaning.']],
  },
  {
    file: 'garden-4024-chauffeur',
    alt: 'tài xế riêng',
    senses: [['chauffeur', 'To serve as a driver for another person']],
  },
  {
    file: 'garden-4025-gym',
    alt: 'phòng tập',
    senses: [['gym', 'a place where you go to exercise']],
  },
  {
    file: 'garden-4026-personal-trainer',
    alt: 'huấn luyện viên riêng',
    senses: [['personal trainer', 'professional who educates people about physical fitness.']],
  },
  {
    file: 'garden-4027-case',
    alt: 'lý lẽ',
    senses: [['case', 'argument']],
  },
  {
    file: 'garden-4028-obligate',
    alt: 'thấy phải làm',
    senses: [['obligate', 'do something because you feel it is the right thing to do']],
  },
  {
    file: 'garden-4029-to-work-out',
    alt: 'nghĩ ra cách',
    senses: [['to work out', 'to find a solution or create a plan by thinking']],
  },
  {
    file: 'garden-4030-muscle',
    alt: 'cơ bắp',
    senses: [
      ['muscle', 'tissue composed of fibers capable of contracting to effect bodily movement'],
    ],
  },
  {
    file: 'garden-4031-muscle-tone',
    alt: 'độ săn chắc',
    senses: [['muscle tone', 'strength or firmness of muscles and skin']],
  },
  {
    file: 'garden-4032-abdominals',
    alt: 'cơ bụng',
    senses: [['abdominals', 'muscles of the front area of the stomach']],
  },
  {
    file: 'garden-4881-touch',
    alt: 'chạm, sờ, đụng vào',
    senses: [['touch', 'put your hand on something']],
  },
  {
    file: 'garden-4882-situation',
    alt: 'tình huống, hoàn cảnh',
    senses: [['situation', 'what is happening at a time']],
  },
  {
    file: 'garden-4883-weather',
    alt: 'thời tiết',
    senses: [['weather', 'conditions like rain, sun, or wind']],
  },
  {
    file: 'garden-4884-dark',
    alt: 'tối',
    senses: [['dark', 'with little or no light']],
  },
  {
    file: 'garden-4885-daughter',
    alt: 'con gái',
    senses: [['daughter', 'your female child']],
  },
  {
    file: 'garden-4886-trust',
    alt: 'tin, tin tưởng',
    senses: [['trust', 'believe someone is honest']],
  },
  {
    file: 'garden-4887-event',
    alt: 'sự kiện',
    senses: [['event', 'something important that happens']],
  },
  {
    file: 'garden-4888-store',
    alt: 'cửa hàng, tiệm',
    senses: [['store', 'a shop']],
  },
  {
    file: 'garden-4889-peace',
    alt: 'sự yên bình, hòa bình',
    senses: [['peace', 'calm and quiet; no fighting']],
  },
  {
    file: 'garden-4890-smoke',
    alt: 'hút thuốc',
    senses: [['smoke', 'breathe in tobacco smoke']],
  },
  {
    file: 'garden-4891-count',
    alt: 'đếm',
    senses: [['count', 'say numbers in order; add up']],
  },
  {
    file: 'garden-4892-consumer',
    alt: 'người tiêu dùng',
    senses: [['consumer', 'a person who buys goods']],
  },
  {
    file: 'garden-4893-global',
    alt: 'toàn cầu',
    senses: [['global', 'of the whole world']],
  },
  {
    file: 'garden-4894-certain',
    alt: 'chắc chắn',
    senses: [['certain', 'completely sure']],
  },
  {
    file: 'garden-4895-wide',
    alt: 'rộng',
    senses: [['wide', 'large from side to side']],
  },
  {
    file: 'garden-4896-green',
    alt: 'màu xanh lá',
    senses: [['green', 'the color of grass']],
  },
  {
    file: 'garden-4897-package',
    alt: 'bưu kiện, gói hàng',
    senses: [['package', 'a box or parcel sent by mail']],
  },
  {
    file: 'garden-4898-cell',
    alt: 'điện thoại di động',
    senses: [['cell', 'a mobile phone']],
  },
  {
    file: 'garden-4899-heat',
    alt: 'hơi nóng; lò sưởi',
    senses: [['heat', 'warmth from a heater or the sun']],
  },
  {
    file: 'garden-4900-himself',
    alt: 'chính anh ấy, tự mình',
    senses: [['himself', 'him (the same man)']],
  },
  {
    file: 'garden-4901-foreign',
    alt: 'nước ngoài, ngoại quốc',
    senses: [['foreign', 'from another country']],
  },
  {
    file: 'garden-4902-club',
    alt: 'câu lạc bộ',
    senses: [['club', 'a group with a shared interest']],
  },
  {
    file: 'garden-4903-surprise',
    alt: 'sự bất ngờ, điều ngạc nhiên',
    senses: [['surprise', 'something unexpected']],
  },
  {
    file: 'garden-4904-feature',
    alt: 'tính năng, đặc điểm',
    senses: [['feature', 'an important part or quality']],
  },
  {
    file: 'garden-4905-quarter',
    alt: 'một phần tư',
    senses: [['quarter', 'one of four equal parts']],
  },
  {
    file: 'garden-4906-meal',
    alt: 'bữa ăn',
    senses: [['meal', 'food eaten at one time']],
  },
  {
    file: 'garden-4907-affect',
    alt: 'ảnh hưởng, tác động',
    senses: [['affect', 'change or influence something']],
  },
  {
    file: 'garden-4908-statement',
    alt: 'lời tuyên bố, lời khai',
    senses: [['statement', 'something said or written formally']],
  },
  {
    file: 'garden-4909-lay',
    alt: 'đặt, để xuống',
    senses: [['lay', 'put something down carefully']],
  },
  {
    file: 'garden-4910-plus',
    alt: 'cộng',
    senses: [['plus', 'added to (+)']],
  },
  {
    file: 'garden-4911-garden',
    alt: 'khu vườn, vườn',
    senses: [['garden', 'an area for growing plants']],
  },
  {
    file: 'garden-4912-opinion',
    alt: 'ý kiến, quan điểm',
    senses: [['opinion', 'what you think about something']],
  },
  {
    file: 'garden-4913-amaze',
    alt: 'làm kinh ngạc, làm sửng sốt',
    senses: [['amaze', 'surprise someone very much']],
  },
  {
    file: 'garden-4914-career',
    alt: 'sự nghiệp, nghề nghiệp',
    senses: [['career', 'the work you do over your life']],
  },
  {
    file: 'garden-4915-economic',
    alt: '(thuộc về) kinh tế',
    senses: [['economic', 'related to money and the economy']],
  },
  {
    file: 'garden-4916-crime',
    alt: 'tội ác, tội phạm',
    senses: [['crime', 'an illegal act']],
  },
  {
    file: 'garden-4917-profit',
    alt: 'lợi nhuận, tiền lãi',
    senses: [['profit', 'money earned after costs']],
  },
  {
    file: 'garden-4918-claim',
    alt: 'khẳng định, cho là',
    senses: [['claim', 'say something is true']],
  },
  {
    file: 'garden-4919-necessary',
    alt: 'cần thiết',
    senses: [['necessary', 'needed; required']],
  },
  {
    file: 'garden-4920-wonderful',
    alt: 'tuyệt vời',
    senses: [['wonderful', 'very good; delightful']],
  },
  {
    file: 'garden-4921-loss',
    alt: 'sự mất mát, thua lỗ',
    senses: [['loss', 'losing someone or something']],
  },
  {
    file: 'garden-4922-view',
    alt: 'quang cảnh, tầm nhìn',
    senses: [['view', 'what you can see from a place']],
  },
  {
    file: 'garden-4923-modern',
    alt: 'hiện đại',
    senses: [['modern', 'new and up to date']],
  },
  {
    file: 'garden-4924-treatment',
    alt: 'sự điều trị, liệu trình',
    senses: [['treatment', 'medical care for an illness']],
  },
  {
    file: 'garden-4925-funny',
    alt: 'buồn cười, hài hước',
    senses: [['funny', 'making you laugh']],
  },
  {
    file: 'garden-4926-income',
    alt: 'thu nhập',
    senses: [['income', 'money you earn regularly']],
  },
  {
    file: 'garden-4927-concern',
    alt: 'mối lo, điều lo ngại',
    senses: [['concern', 'a feeling of worry']],
  },
  {
    file: 'garden-4928-medium',
    alt: 'cỡ vừa, trung bình',
    senses: [['medium', 'average in size']],
  },
  {
    file: 'garden-4929-tire',
    alt: '(làm) mệt, mệt mỏi',
    senses: [['tire', 'make or become tired']],
  },
  {
    file: 'garden-4930-stock',
    alt: 'hàng trong kho, hàng có sẵn',
    senses: [['stock', 'goods a shop has to sell']],
  },
  {
    file: 'garden-4931-imagine',
    alt: 'tưởng tượng, hình dung',
    senses: [['imagine', 'picture something in your mind']],
  },
  {
    file: 'garden-4932-ship',
    alt: 'tàu, thuyền lớn',
    senses: [['ship', 'a large boat']],
  },
  {
    file: 'garden-4933-investment',
    alt: 'khoản đầu tư, sự đầu tư',
    senses: [['investment', 'money put in to make a profit']],
  },
  {
    file: 'garden-4934-double',
    alt: 'đôi',
    senses: [['double', 'made for two people']],
  },
  {
    file: 'garden-4935-therefore',
    alt: 'do đó, vì vậy',
    senses: [['therefore', 'for that reason']],
  },
  {
    file: 'garden-4936-pleasure',
    alt: 'niềm vui, hân hạnh',
    senses: [['pleasure', 'a feeling of happiness or enjoyment']],
  },
  {
    file: 'garden-4937-effect',
    alt: 'tác dụng, ảnh hưởng',
    senses: [['effect', 'a change caused by something']],
  },
  {
    file: 'garden-4938-insurance',
    alt: 'bảo hiểm',
    senses: [['insurance', 'protection against costs of loss or damage']],
  },
  {
    file: 'garden-4939-professional',
    alt: 'chuyên nghiệp',
    senses: [['professional', 'skilled and behaving well at work']],
  },
  {
    file: 'garden-4940-file',
    alt: 'tệp, tập tin',
    senses: [['file', 'a document stored on a computer']],
  },
  {
    file: 'garden-4941-speed',
    alt: 'tốc độ',
    senses: [['speed', 'how fast something moves']],
  },
  {
    file: 'garden-4942-determine',
    alt: 'xác định, quyết định',
    senses: [['determine', 'find out or decide exactly']],
  },
  {
    file: 'garden-4943-itself',
    alt: 'chính nó, tự nó',
    senses: [['itself', 'used for a thing already mentioned']],
  },
  {
    file: 'garden-4944-fail',
    alt: 'thất bại, trượt',
    senses: [['fail', 'not succeed; not pass a test']],
  },
  {
    file: 'garden-3029-weakness',
    alt: 'điểm yếu',
    senses: [['weakness', 'a personal defect or failing']],
  },
  {
    file: 'garden-3030-to-pinpoint',
    alt: 'chỉ đúng ra',
    senses: [['to pinpoint', 'to locate or describe exactly or precisely']],
  },
  {
    file: 'garden-3031-go-someone-s-way',
    alt: 'diễn ra như mình muốn',
    senses: [["go someone's way", "proceed according to one's plans or wishes"]],
  },
  {
    file: 'garden-3032-get-someone-down',
    alt: 'làm ai chùng xuống',
    senses: [['get someone down', 'to exhaust, discourage, or depress someone']],
  },
  {
    file: 'garden-3033-to-shirk',
    alt: 'né việc',
    senses: [['to shirk', 'to avoid or neglect']],
  },
  {
    file: 'garden-3034-frustrated',
    alt: 'bực bối',
    senses: [['frustrated', 'upset']],
  },
  {
    file: 'garden-3035-honest',
    alt: 'thật thà',
    senses: [['honest', 'to tell the truth']],
  },
  {
    file: 'garden-3036-workaholic',
    alt: 'người nghiện việc',
    senses: [['workaholic', 'a person who is obsessed with their work']],
  },
  {
    file: 'garden-3037-professional',
    alt: 'chuyên nghiệp',
    senses: [['professional', 'to still behave accordingly even if unhappy']],
  },
  {
    file: 'garden-3038-over-achiever',
    alt: 'người luôn vươn quá mức',
    senses: [['over-achiever', 'to strive to be the best']],
  },
  {
    file: 'garden-3039-temper-tantrum',
    alt: 'cơn nổi tam bành',
    senses: [['temper tantrum', 'to throw a fit if things do no go your way']],
  },
  {
    file: 'garden-3040-brunch',
    alt: 'bữa sáng muộn',
    senses: [['brunch', 'a meal that serves as both breakfast and lunch']],
  },
  {
    file: 'garden-3041-kind-of',
    alt: 'hơi hơi',
    senses: [['kind of', 'to some extent; somewhat; rather; sort of']],
  },
  {
    file: 'garden-3042-pancake',
    alt: 'bánh kếp',
    senses: [['pancake', 'a thin, flat cake of batter fried on both sides']],
  },
  {
    file: 'garden-3043-to-go-all-out',
    alt: 'làm tới bến',
    senses: [['to go all out', "with maximum effort; using all one's resources"]],
  },
  {
    file: 'garden-3044-jam',
    alt: 'mứt trái cây',
    senses: [['jam', 'a preserve of whole fruit, slightly crushed, boiled with sugar']],
  },
  {
    file: 'garden-3045-oatmeal',
    alt: 'cháo yến mạch',
    senses: [['oatmeal', 'a meal made from oats softened by boiling water']],
  },
  {
    file: 'garden-3046-bacon',
    alt: 'thịt xông khói',
    senses: [['bacon', 'a strip of fat and meat usually made from pork']],
  },
  {
    file: 'garden-3047-cap-n-crunch',
    alt: "ngũ cốc Cap'n Crunch",
    senses: [["Cap'n Crunch", 'a breakfast cereal brand in America']],
  },
  {
    file: 'garden-3048-waffles',
    alt: 'bánh waffle',
    senses: [['waffles', 'a pancake like breakfast made in squares rather than circles']],
  },
  {
    file: 'garden-3049-eggs-benedict',
    alt: 'trứng benedict',
    senses: [
      ['eggs benedict', 'a poached egg on half of a english muffin with a hollandaise sauce'],
    ],
  },
  {
    file: 'garden-3054-wall',
    alt: 'thành, vách',
    senses: [['wall', 'the outermost layer defining the physical limits of an object']],
  },
  {
    file: 'garden-3060-remuneration-package',
    alt: 'gói lương thưởng',
    senses: [['remuneration package', 'money and benefits given to someone for the work']],
  },
  {
    file: 'garden-3061-per-annum',
    alt: 'mỗi năm',
    senses: [['per annum', 'each year']],
  },
  {
    file: 'garden-3062-housing-allowance',
    alt: 'phụ cấp nhà ở',
    senses: [['housing allowance', 'money that a company provides for rent of a house']],
  },
  {
    file: 'garden-3063-flexible',
    alt: 'linh động',
    senses: [['flexible', 'able to change or to do different things']],
  },
  {
    file: 'garden-3064-go-through',
    alt: 'xem lại từng phần',
    senses: [['go through', 'to study or look at (something) in a careful way']],
  },
  {
    file: 'garden-3065-gross',
    alt: 'tổng gộp',
    senses: [['Gross', 'Overall sum excluding tax and any deductions']],
  },
  {
    file: 'garden-3066-net',
    alt: 'thực nhận',
    senses: [['Net', 'Free from all charges or deductions']],
  },
  {
    file: 'garden-3067-income-tax',
    alt: 'thuế thu nhập',
    senses: [['Income Tax', 'A tax on the amount of money you earn']],
  },
  {
    file: 'garden-3068-stock-options',
    alt: 'quyền mua cổ phiếu',
    senses: [
      ['Stock Options', 'A benefit offered by a company to purchase stock for a fixed price'],
    ],
  },
  {
    file: 'garden-3069-bonus',
    alt: 'tiền thưởng',
    senses: [['Bonus', 'An additional payment or reward given for good work or performance']],
  },
  {
    file: 'garden-1445-hold-still',
    alt: 'nằm yên nào',
    senses: [['hold still', "don't move"]],
  },
  {
    file: 'garden-1446-yucky',
    alt: 'ghê quá',
    senses: [['yucky', 'gross, disgusting (informal)']],
  },
  {
    file: 'garden-1447-nana',
    alt: 'bà',
    senses: [['nana', 'grandma (informal)']],
  },
  {
    file: 'garden-1448-i-could-just-eat-something-up',
    alt: 'thương muốn ăn luôn',
    senses: [['I could just eat (something) up', 'to enjoy something greatly (informal)']],
  },
  {
    file: 'garden-1449-beddy-bye',
    alt: 'đi ngủ nhé',
    senses: [['beddy-bye', 'go to sleep (informal)']],
  },
  {
    file: 'garden-1450-oopsie-daisy',
    alt: 'ui da',
    senses: [['oopsie-daisy', 'oops; (an informal interjection when a mistake is']],
  },
  {
    file: 'garden-1451-din-din',
    alt: 'bữa cơm chiều',
    senses: [['din-din', 'dinner (informal; childish)']],
  },
  {
    file: 'garden-1452-binkie',
    alt: 'núm vú giả',
    senses: [
      ['binkie', "soother; pacifier; a thing you put in a baby's mouth for it to suck (childish)"],
    ],
  },
  {
    file: 'garden-1453-booboo',
    alt: 'chỗ đau đau',
    senses: [['booboo', 'a small injury; something that hurts (informal, childish)']],
  },
  {
    file: 'garden-1454-potty',
    alt: 'bô',
    senses: [['potty', 'toilet (informal; childish)']],
  },
  {
    file: 'garden-1455-baba',
    alt: 'bình sữa',
    senses: [['baba', 'bottle (informal; childish)']],
  },
  {
    file: 'garden-1456-spooky',
    alt: 'rờn rợn',
    senses: [['spooky', 'strange and a little frightening']],
  },
  {
    file: 'garden-1457-scary-looking',
    alt: 'trông đáng sợ',
    senses: [['scary looking', 'frightening in appearance']],
  },
  {
    file: 'garden-1458-scaredy-cat',
    alt: 'thỏ đế',
    senses: [['scaredy cat', 'someone who is always scared of things']],
  },
  {
    file: 'garden-1459-coward',
    alt: 'kẻ nhát gan',
    senses: [['coward', 'someone who is too afraid to do what is right']],
  },
  {
    file: 'garden-1460-goosebumps',
    alt: 'da nổi gai ốc',
    senses: [['goosebumps', 'small bumps on your skin caused by fear, cold, exc']],
  },
  {
    file: 'garden-1717-ponder',
    alt: 'ngẫm nghĩ',
    senses: [['ponder', 'to think deeply about something']],
  },
  {
    file: 'garden-1718-reminisce',
    alt: 'hồi tưởng',
    senses: [['reminisce', 'to think fondly about the past']],
  },
  {
    file: 'garden-1719-dinner-party',
    alt: 'bữa tiệc tối',
    senses: [['dinner party', "an event where you eat at a friend's house"]],
  },
  {
    file: 'garden-1720-hemline',
    alt: 'viền gấu áo',
    senses: [['hemline', 'the line formed by the lower edge of clothing']],
  },
  {
    file: 'garden-1721-fashion-sense',
    alt: 'gu thời trang',
    senses: [['fashion sense', 'an idea for what clothing looks good']],
  },
  {
    file: 'garden-1722-checkered',
    alt: 'kẻ ô vuông',
    senses: [['checkered', 'a pattern with alternating squares']],
  },
  {
    file: 'garden-1723-striped',
    alt: 'kẻ sọc',
    senses: [['striped', 'having stripes or bands of color']],
  },
  {
    file: 'garden-1724-sandal',
    alt: 'xăng-đan',
    senses: [['sandal', 'a type of footwear with open toes']],
  },
  {
    file: 'garden-1725-cut',
    alt: 'kiểu cắt',
    senses: [['cut', 'the shape and style of a piece of clothing']],
  },
  {
    file: 'garden-1726-corduroy',
    alt: 'vải nhung tăm',
    senses: [['corduroy', 'a ribbed cotton clothing material']],
  },
  {
    file: 'garden-1727-sneakers',
    alt: 'giày thể thao',
    senses: [['sneakers', 'casual tennis shoes']],
  },
  {
    file: 'garden-1728-polka-dot',
    alt: 'họa tiết bi tròn',
    senses: [['polka dot', 'a fabric pattern with many circles']],
  },
  {
    file: 'garden-1729-denim',
    alt: 'vải bò',
    senses: [['denim', 'a type of fabric used to make jeans']],
  },
  {
    file: 'garden-1730-out-of-fashion',
    alt: 'hết mốt',
    senses: [['out of fashion', 'used to describe something that is no longer popular']],
  },
  {
    file: 'garden-1731-tailor',
    alt: 'thợ may',
    senses: [['tailor', 'a person who makes clothes, adjusts the fit']],
  },
  {
    file: 'garden-1732-ground-beef',
    alt: 'thịt bò xay',
    senses: [['ground beef', 'beef that has been put through a grinder']],
  },
  {
    file: 'garden-1733-if-you-know-what-i-mean',
    alt: 'anh/chị hiểu ý tôi mà',
    senses: [
      [
        'if you know what I mean',
        'used to express the listener is aware of something that is assumed to be known',
      ],
    ],
  },
  {
    file: 'garden-1734-lean',
    alt: 'nạc',
    senses: [['lean', 'having a low fat content']],
  },
  {
    file: 'garden-1735-pork-chop',
    alt: 'sườn heo cốt lết',
    senses: [['pork chop', 'a cut of pork in a individual size']],
  },
  {
    file: 'garden-1736-chicken-breast',
    alt: 'ức gà',
    senses: [['chicken breast', 'the meaty breast portion of a chicken']],
  },
  {
    file: 'garden-1737-boneless',
    alt: 'đã lọc xương',
    senses: [['boneless', 'with the bones removed']],
  },
  {
    file: 'garden-1738-chicken-thigh',
    alt: 'đùi gà',
    senses: [['chicken thigh', 'the upper leg portion of meat on a chicken']],
  },
  {
    file: 'garden-1739-smoked-ham',
    alt: 'giăm bông xông khói',
    senses: [['smoked ham', 'a ham which has been seasoned with smoke']],
  },
  {
    file: 'garden-1740-cold-cuts',
    alt: 'thịt nguội',
    senses: [['cold cuts', 'cold cooked meat, used for sandwiches']],
  },
  {
    file: 'garden-1741-salami',
    alt: 'xúc xích salami',
    senses: [['salami', 'spicy dry sausage']],
  },
  {
    file: 'garden-1742-bologna',
    alt: 'xúc xích bologna',
    senses: [['bologna', 'wide sausage that is sliced']],
  },
  {
    file: 'garden-1743-t-bone',
    alt: 'thịt bò xương chữ T',
    senses: [['T-bone', 'a thick piece of beef with a T shaped bone in it']],
  },
  {
    file: 'garden-1744-rib-eye',
    alt: 'thịt bò rib eye',
    senses: [['rib eye', 'a tender cut of beef from the outer side of the ri']],
  },
  {
    file: 'garden-1745-slaughter-house',
    alt: 'lò mổ',
    senses: [['slaughter house', 'the place where animals are killed for their meat']],
  },
  {
    file: 'garden-1746-sirloin',
    alt: 'thịt thăn lưng',
    senses: [['sirloin', 'a piece of beef from lower back of the cow']],
  },
  {
    file: 'garden-1747-steak',
    alt: 'miếng bít tết',
    senses: [['steak', 'a slice of beef']],
  },
  {
    file: 'garden-1748-turkey',
    alt: 'thịt gà tây',
    senses: [['turkey', 'a type of meat from a large bird, similar to chicken']],
  },
  {
    file: 'garden-1749-hot-dog',
    alt: 'xúc xích hot dog',
    senses: [['hot dog', 'a type of small sausage']],
  },
  {
    file: 'garden-1750-cleaver',
    alt: 'dao phay',
    senses: [['cleaver', 'a type of knife a butcher uses']],
  },
  {
    file: 'garden-1751-chopping-block',
    alt: 'thớt chặt',
    senses: [['chopping block', 'the table that a butcher works on']],
  },
  {
    file: 'garden-1752-butcher-paper',
    alt: 'giấy gói thịt',
    senses: [['butcher paper', 'the waxy paper a butcher uses to wrap meat in']],
  },
  {
    file: 'garden-1753-death-penalty',
    alt: 'án tử hình',
    senses: [['death penalty', 'the punishment of death']],
  },
  {
    file: 'garden-1754-prison-sentence',
    alt: 'án tù',
    senses: [['prison sentence', 'the amount of time to keep criminals in jail']],
  },
  {
    file: 'garden-1755-juvenile-offender',
    alt: 'người phạm tội vị thành niên',
    senses: [['juvenile offender', 'underage criminals']],
  },
  {
    file: 'garden-1756-draconian',
    alt: 'hà khắc',
    senses: [['Draconian', 'very strict and severe']],
  },
  {
    file: 'garden-1757-miscarriage-of-justice',
    alt: 'án oan',
    senses: [['miscarriage of justice', 'an unjust legal decision']],
  },
  {
    file: 'garden-1758-capital-punishment',
    alt: 'hình phạt tử hình',
    senses: [['capital punishment', 'punishment of death']],
  },
  {
    file: 'garden-1759-fabricate',
    alt: 'dựng chuyện',
    senses: [['fabricate', 'to make something up to trick people']],
  },
  {
    file: 'garden-1760-deterrent',
    alt: 'sự răn đe',
    senses: [['deterrent', 'something that prevents people from doing something']],
  },
  {
    file: 'garden-1761-divert',
    alt: 'chuyển hướng',
    senses: [['divert', 'to move resources from one thing to another']],
  },
  {
    file: 'garden-1762-dictator',
    alt: 'nhà độc tài',
    senses: [['dictator', 'someone who rules with absolute power']],
  },
  {
    file: 'garden-1763-diversion',
    alt: 'sự chuyển hướng',
    senses: [['diversion', 'the act of changing the direction or use of something']],
  },
  {
    file: 'garden-1764-authoritarian',
    alt: 'độc đoán',
    senses: [['authoritarian', 'expecting or requiring people to obey rules or laws']],
  },
  {
    file: 'garden-1765-divisive-topic',
    alt: 'đề tài gây chia rẽ',
    senses: [
      [
        'divisive topic',
        'an issue that causes disagreement between people and causes them to separate into different groups',
      ],
    ],
  },
  {
    file: 'garden-1766-recidivist',
    alt: 'kẻ tái phạm',
    senses: [
      [
        'recidivist',
        'a person who continues to commit crimes even after being caught and punished',
      ],
    ],
  },
  {
    file: 'garden-1767-rehabilitate',
    alt: 'cải tạo',
    senses: [
      ['rehabilitate', 'to teach (a criminal in prison) to live a normal and productive life'],
    ],
  },
  {
    file: 'garden-1768-scratch',
    alt: 'gãi',
    senses: [['scratch', 'to rub your skin to stop an itch']],
  },
  {
    file: 'garden-1769-itchy',
    alt: 'ngứa ngáy',
    senses: [['itchy', 'an unpleasant feeling on your skin, makes you want to scratch']],
  },
  {
    file: 'garden-1770-come-down-with-something',
    alt: 'nhiễm bệnh',
    senses: [['come down with (something)', 'to become ill']],
  },
  {
    file: 'garden-1771-lightheaded',
    alt: 'choáng đầu',
    senses: [['lightheaded', 'to feel dizzy']],
  },
  {
    file: 'garden-1772-chicken-pox',
    alt: 'bệnh thủy đậu',
    senses: [['chicken pox', 'a childhood disease that leaves red spots on the skin']],
  },
  {
    file: 'garden-1773-contagious',
    alt: 'lây được',
    senses: [['contagious', 'having a sickness that can be passed to someone else']],
  },
  {
    file: 'garden-1774-rash',
    alt: 'nốt mẩn',
    senses: [['rash', 'a skin irritation']],
  },
  {
    file: 'garden-1775-allergy',
    alt: 'dị ứng',
    senses: [
      [
        'allergy',
        'medical condition that causes someone to become sick after eating, touching, or breathing something',
      ],
    ],
  },
  {
    file: 'garden-1776-in-the-meantime',
    alt: 'trong lúc đó',
    senses: [['in the meantime', 'for the present time']],
  },
  {
    file: 'garden-1777-biohazard',
    alt: 'chất nguy hại sinh học',
    senses: [['biohazard', 'a harmful substance']],
  },
  {
    file: 'garden-1778-blow-something-out-of-proportion',
    alt: 'thổi phồng',
    senses: [['blow (something) out of proportion', 'to make something seem more serious']],
  },
  {
    file: 'garden-1779-flu',
    alt: 'bệnh cúm',
    senses: [['flu', 'influenza, a contagious virus']],
  },
  {
    file: 'garden-1780-cold',
    alt: 'cảm lạnh',
    senses: [['cold', 'a contagious common sickness']],
  },
  {
    file: 'garden-3070-to-kick-off',
    alt: 'khai màn',
    senses: [['to kick off', 'to officially begin something']],
  },
  {
    file: 'garden-3071-stage',
    alt: 'chặng, giai đoạn',
    senses: [['stage', 'a step in a process']],
  },
  {
    file: 'garden-3072-sissy',
    alt: 'đồ con gái',
    senses: [['sissy', 'something only appropriate for girls or women']],
  },
  {
    file: 'garden-3073-match',
    alt: 'trận đấu',
    senses: [['match', 'game']],
  },
  {
    file: 'garden-3074-host',
    alt: 'nước chủ nhà',
    senses: [['host', 'one who provides services, etc as for a convention']],
  },
  {
    file: 'garden-3075-rival',
    alt: 'đối thủ',
    senses: [['rival', 'a person or team who above everyone else attempts to win against you']],
  },
  {
    file: 'garden-3076-disinterest',
    alt: 'sự không quan tâm',
    senses: [['disinterest', 'to not have interest in something']],
  },
  {
    file: 'garden-3077-competition',
    alt: 'cuộc tranh tài',
    senses: [['competition', 'a match between two teams or persons']],
  },
  {
    file: 'garden-3078-oblivious',
    alt: 'chẳng hay biết',
    senses: [['oblivious', 'to be unaware']],
  },
  {
    file: 'garden-3079-qualify',
    alt: 'đủ điều kiện vào tiếp',
    senses: [['qualify', 'to show an ability to progress in a competition']],
  },
  {
    file: 'garden-3080-curfew',
    alt: 'giờ giới nghiêm',
    senses: [['curfew', 'order requiring one to be indoors at a certain time']],
  },
  {
    file: 'garden-3081-allowance',
    alt: 'tiền tiêu hằng tuần',
    senses: [['allowance', 'money given on a regular basis for personal use']],
  },
  {
    file: 'garden-3082-ground',
    alt: 'cấm cửa, phạt ở nhà',
    senses: [['ground', "to restrict one's activities, esp. of a child"]],
  },
  {
    file: 'garden-3083-drop-one-off',
    alt: 'thả xuống',
    senses: [['drop one off', 'to unload someone as from a car, ship etc.']],
  },
  {
    file: 'garden-3084-furious',
    alt: 'giận sôi',
    senses: [['furious', 'overly angry or upset']],
  },
  {
    file: 'garden-3085-punish',
    alt: 'trừng phạt',
    senses: [['punish', 'to be reprimanded']],
  },
  {
    file: 'garden-4817-nation',
    alt: 'quốc gia, dân tộc',
    senses: [['nation', 'a country and its people']],
  },
  {
    file: 'garden-4818-expensive',
    alt: 'đắt, đắt tiền',
    senses: [['expensive', 'costing a lot of money']],
  },
  {
    file: 'garden-4819-century',
    alt: 'thế kỷ',
    senses: [['century', 'a period of 100 years']],
  },
  {
    file: 'garden-4820-handle',
    alt: 'xử lý, đối phó, chịu được',
    senses: [['handle', 'deal with a person or problem']],
  },
  {
    file: 'garden-4821-role',
    alt: 'vai trò, vai',
    senses: [['role', 'the job or part someone has']],
  },
  {
    file: 'garden-4822-fix',
    alt: 'sửa',
    senses: [['fix', 'repair something broken']],
  },
  {
    file: 'garden-4823-previous',
    alt: 'trước, trước đó',
    senses: [['previous', 'coming before; earlier']],
  },
  {
    file: 'garden-4824-yesterday',
    alt: 'hôm qua',
    senses: [['yesterday', 'the day before today']],
  },
  {
    file: 'garden-4825-lady',
    alt: 'quý bà, phụ nữ',
    senses: [['lady', 'a woman (polite word)']],
  },
  {
    file: 'garden-4826-ball',
    alt: 'quả bóng, trái banh',
    senses: [['ball', 'a round object used in games']],
  },
  {
    file: 'garden-4827-pair',
    alt: 'đôi, cặp',
    senses: [['pair', 'two things used together']],
  },
  {
    file: 'garden-4828-alone',
    alt: 'một mình',
    senses: [['alone', 'without other people']],
  },
  {
    file: 'garden-4829-approach',
    alt: 'cách tiếp cận, cách làm',
    senses: [['approach', 'a way of dealing with something']],
  },
  {
    file: 'garden-4830-teacher',
    alt: 'giáo viên, thầy cô',
    senses: [['teacher', 'a person who teaches']],
  },
  {
    file: 'garden-4831-arm',
    alt: 'cánh tay, tay',
    senses: [['arm', 'the upper limb of the body']],
  },
  {
    file: 'garden-4832-shoot',
    alt: 'bắn',
    senses: [['shoot', 'fire a gun or launch something']],
  },
  {
    file: 'garden-4833-review',
    alt: 'bài đánh giá, nhận xét',
    senses: [['review', 'an opinion of a film, product, etc.']],
  },
  {
    file: 'garden-4834-race',
    alt: 'cuộc đua',
    senses: [['race', 'a competition of speed']],
  },
  {
    file: 'garden-4835-attend',
    alt: 'tham dự, đi dự',
    senses: [['attend', 'go to an event']],
  },
  {
    file: 'garden-4836-window',
    alt: 'cửa sổ',
    senses: [['window', 'an opening in a wall with glass']],
  },
  {
    file: 'garden-4837-factor',
    alt: 'yếu tố, nhân tố',
    senses: [['factor', 'something that affects a result']],
  },
  {
    file: 'garden-4838-organization',
    alt: 'tổ chức',
    senses: [['organization', 'a group with a shared purpose']],
  },
  {
    file: 'garden-4839-safe',
    alt: 'an toàn',
    senses: [['safe', 'not in danger']],
  },
  {
    file: 'garden-4840-coffee',
    alt: 'cà phê',
    senses: [['coffee', 'a hot drink made from roasted beans']],
  },
  {
    file: 'garden-4841-art',
    alt: 'nghệ thuật, mỹ thuật',
    senses: [['art', 'painting, drawing, and other creative work']],
  },
  {
    file: 'garden-4842-mix',
    alt: 'trộn, pha trộn',
    senses: [['mix', 'combine things together']],
  },
  {
    file: 'garden-4843-suffer',
    alt: 'chịu đựng, bị',
    senses: [['suffer', 'experience pain or something bad']],
  },
  {
    file: 'garden-4844-strategy',
    alt: 'chiến lược',
    senses: [['strategy', 'a plan to achieve a goal']],
  },
  {
    file: 'garden-4845-fund',
    alt: 'quỹ, tiền quỹ',
    senses: [['fund', 'money saved for a purpose']],
  },
  {
    file: 'garden-4846-page',
    alt: 'trang',
    senses: [['page', 'one side of a sheet of paper']],
  },
  {
    file: 'garden-4847-deep',
    alt: 'sâu',
    senses: [['deep', 'going far down']],
  },
  {
    file: 'garden-4848-straight',
    alt: 'thẳng, ngay',
    senses: [['straight', 'directly, without delay']],
  },
  {
    file: 'garden-4849-kill',
    alt: 'giết, làm chết',
    senses: [['kill', 'cause someone to die']],
  },
  {
    file: 'garden-4850-international',
    alt: 'quốc tế',
    senses: [['international', 'between different countries']],
  },
  {
    file: 'garden-4851-challenge',
    alt: 'thử thách',
    senses: [['challenge', 'something difficult to do']],
  },
  {
    file: 'garden-4852-tonight',
    alt: 'tối nay',
    senses: [['tonight', 'this evening or night']],
  },
  {
    file: 'garden-4853-suit',
    alt: 'bộ vest, bộ com-lê',
    senses: [['suit', 'a matching jacket and trousers']],
  },
  {
    file: 'garden-4854-wine',
    alt: 'rượu vang',
    senses: [['wine', 'an alcoholic drink made from grapes']],
  },
  {
    file: 'garden-4855-strike',
    alt: 'đánh, đập, va vào',
    senses: [['strike', 'hit someone or something hard']],
  },
  {
    file: 'garden-4856-egg',
    alt: 'quả trứng',
    senses: [['egg', 'an egg eaten as food']],
  },
  {
    file: 'garden-4857-style',
    alt: 'kiểu, phong cách',
    senses: [['style', 'a particular way or design']],
  },
  {
    file: 'garden-4858-push',
    alt: 'đẩy',
    senses: [['push', 'move something away with force']],
  },
  {
    file: 'garden-4859-simple',
    alt: 'đơn giản, dễ',
    senses: [['simple', 'easy to understand or do']],
  },
  {
    file: 'garden-4860-average',
    alt: 'trung bình, bình thường',
    senses: [['average', 'typical or ordinary']],
  },
  {
    file: 'garden-4861-dance',
    alt: 'nhảy, khiêu vũ',
    senses: [['dance', 'move your body to music']],
  },
  {
    file: 'garden-4862-responsibility',
    alt: 'trách nhiệm',
    senses: [['responsibility', 'a duty to deal with something']],
  },
  {
    file: 'garden-4863-university',
    alt: 'trường đại học',
    senses: [['university', 'a place for higher education']],
  },
  {
    file: 'garden-4864-separate',
    alt: 'riêng, riêng biệt',
    senses: [['separate', 'not joined; different']],
  },
  {
    file: 'garden-4865-hang',
    alt: 'treo',
    senses: [['hang', 'attach from the top, e.g. on a hook']],
  },
  {
    file: 'garden-4866-policy',
    alt: 'chính sách, quy định',
    senses: [['policy', 'a set of rules or plans']],
  },
  {
    file: 'garden-4867-further',
    alt: 'thêm, hơn nữa',
    senses: [['further', 'more; additional']],
  },
  {
    file: 'garden-4868-glass',
    alt: 'cái ly, cốc',
    senses: [['glass', 'a container for drinking']],
  },
  {
    file: 'garden-4869-natural',
    alt: 'tự nhiên, bình thường',
    senses: [['natural', 'normal or expected']],
  },
  {
    file: 'garden-4870-express',
    alt: 'bày tỏ, diễn đạt',
    senses: [['express', 'show a feeling or opinion']],
  },
  {
    file: 'garden-4871-ride',
    alt: 'đi (xe), cưỡi',
    senses: [['ride', 'travel on a bike, horse, or vehicle']],
  },
  {
    file: 'garden-4872-protect',
    alt: 'bảo vệ',
    senses: [['protect', 'keep safe from harm']],
  },
  {
    file: 'garden-4873-dry',
    alt: 'khô',
    senses: [['dry', 'not wet']],
  },
  {
    file: 'garden-4874-bag',
    alt: 'túi, cặp, giỏ',
    senses: [['bag', 'a container to carry things']],
  },
  {
    file: 'garden-4875-exist',
    alt: 'tồn tại, có thật',
    senses: [['exist', 'be real; be present']],
  },
  {
    file: 'garden-4876-remove',
    alt: 'lấy ra, bỏ đi, tháo',
    senses: [['remove', 'take something away from a place']],
  },
  {
    file: 'garden-4877-score',
    alt: 'điểm số, tỉ số',
    senses: [['score', 'the points in a game or test']],
  },
  {
    file: 'garden-4878-basic',
    alt: 'cơ bản',
    senses: [['basic', 'simple and most important']],
  },
  {
    file: 'garden-4879-direct',
    alt: 'thẳng, trực tiếp',
    senses: [['direct', 'going straight, with no stops']],
  },
  {
    file: 'garden-4880-potential',
    alt: 'tiềm năng',
    senses: [['potential', 'possible in the future']],
  },
  {
    file: 'garden-4945-prefer',
    alt: 'thích hơn',
    senses: [['prefer', 'like one thing more than another']],
  },
  {
    file: 'garden-4946-risk',
    alt: 'rủi ro, nguy cơ',
    senses: [['risk', 'chance something bad may happen']],
  },
  {
    file: 'garden-4947-rain',
    alt: 'mưa',
    senses: [['rain', 'fall as water from clouds']],
  },
  {
    file: 'garden-4948-busy',
    alt: 'bận, bận rộn',
    senses: [['busy', 'having a lot to do']],
  },
  {
    file: 'garden-4949-goal',
    alt: 'mục tiêu',
    senses: [['goal', 'something you want to achieve']],
  },
  {
    file: 'garden-4950-success',
    alt: 'sự thành công',
    senses: [['success', 'achieving what you wanted']],
  },
  {
    file: 'garden-4951-lack',
    alt: 'thiếu',
    senses: [['lack', 'not have enough of something']],
  },
  {
    file: 'garden-4952-sister',
    alt: 'chị gái, em gái',
    senses: [['sister', 'a girl with the same parents']],
  },
  {
    file: 'garden-4953-society',
    alt: 'xã hội',
    senses: [['society', 'people living together in a community']],
  },
  {
    file: 'garden-4954-technology',
    alt: 'công nghệ',
    senses: [['technology', 'scientific tools and machines']],
  },
  {
    file: 'garden-4955-department',
    alt: 'phòng, ban',
    senses: [['department', 'a section of a company']],
  },
  {
    file: 'garden-4956-language',
    alt: 'ngôn ngữ, tiếng',
    senses: [['language', 'the words people of a country speak']],
  },
  {
    file: 'garden-4957-gain',
    alt: 'tăng, có thêm',
    senses: [['gain', 'get more of something']],
  },
  {
    file: 'garden-4958-culture',
    alt: 'văn hóa',
    senses: [['culture', 'customs and beliefs of a group']],
  },
  {
    file: 'garden-4959-sing',
    alt: 'hát',
    senses: [['sing', 'make music with your voice']],
  },
  {
    file: 'garden-4960-dad',
    alt: 'bố, ba',
    senses: [['dad', 'father (informal)']],
  },
  {
    file: 'garden-4961-demand',
    alt: 'đòi, yêu cầu',
    senses: [['demand', 'ask for something firmly']],
  },
  {
    file: 'garden-4962-church',
    alt: 'nhà thờ',
    senses: [['church', 'a building for Christian worship']],
  },
  {
    file: 'garden-4963-achieve',
    alt: 'đạt được',
    senses: [['achieve', 'succeed in reaching a goal']],
  },
  {
    file: 'garden-4964-shape',
    alt: 'vóc dáng, thể trạng',
    senses: [['shape', 'condition, especially of fitness']],
  },
  {
    file: 'garden-4965-prove',
    alt: 'chứng minh, chứng tỏ',
    senses: [['prove', 'show something is true']],
  },
  {
    file: 'garden-4966-unfortunately',
    alt: 'thật không may, tiếc là',
    senses: [['unfortunately', "sadly; I'm sorry to say"]],
  },
  {
    file: 'garden-4967-glad',
    alt: 'vui, mừng',
    senses: [['glad', 'happy and pleased']],
  },
  {
    file: 'garden-4968-cent',
    alt: 'xu',
    senses: [['cent', 'one hundredth of a dollar']],
  },
  {
    file: 'garden-4969-search',
    alt: 'tìm kiếm',
    senses: [['search', 'look carefully for something']],
  },
  {
    file: 'garden-4970-excellent',
    alt: 'xuất sắc, tuyệt vời',
    senses: [['excellent', 'extremely good']],
  },
  {
    file: 'garden-4971-central',
    alt: 'trung tâm, ở giữa',
    senses: [['central', 'in the middle or main part']],
  },
  {
    file: 'garden-4972-similar',
    alt: 'giống, tương tự',
    senses: [['similar', 'almost the same']],
  },
  {
    file: 'garden-4973-officer',
    alt: 'sĩ quan, cảnh sát',
    senses: [['officer', 'a police officer']],
  },
  {
    file: 'garden-4974-political',
    alt: '(thuộc) chính trị',
    senses: [['political', 'relating to government and power']],
  },
  {
    file: 'garden-4975-earth',
    alt: 'Trái Đất',
    senses: [['earth', 'the planet we live on']],
  },
  {
    file: 'garden-4976-shoe',
    alt: 'giày',
    senses: [['shoe', 'a covering worn on your foot']],
  },
  {
    file: 'garden-4977-introduce',
    alt: 'giới thiệu',
    senses: [['introduce', 'present one person to another']],
  },
  {
    file: 'garden-4978-waste',
    alt: 'sự lãng phí',
    senses: [['waste', 'using something badly or for nothing']],
  },
  {
    file: 'garden-4979-appear',
    alt: 'xuất hiện, hiện ra',
    senses: [['appear', 'come into sight']],
  },
  {
    file: 'garden-4980-ticket',
    alt: 'vé',
    senses: [['ticket', 'paper that lets you travel or enter']],
  },
  {
    file: 'garden-4981-entire',
    alt: 'toàn bộ, cả',
    senses: [['entire', 'whole; complete']],
  },
  {
    file: 'garden-4982-relax',
    alt: 'thư giãn, bình tĩnh',
    senses: [['relax', 'rest and become calm']],
  },
  {
    file: 'garden-4983-individual',
    alt: 'cá nhân, riêng từng người',
    senses: [['individual', 'for one single person']],
  },
  {
    file: 'garden-4984-settle',
    alt: 'giải quyết, dàn xếp',
    senses: [['settle', 'resolve an argument or problem']],
  },
  {
    file: 'garden-4985-release',
    alt: 'công bố, phát hành',
    senses: [['release', 'make public or available']],
  },
  {
    file: 'garden-4986-fresh',
    alt: 'tươi, trong lành, mới',
    senses: [['fresh', 'new, clean, or just made']],
  },
  {
    file: 'garden-4987-fear',
    alt: 'nỗi sợ, sự sợ hãi',
    senses: [['fear', 'the feeling of being afraid']],
  },
  {
    file: 'garden-4988-aim',
    alt: 'mục đích, mục tiêu',
    senses: [['aim', 'a purpose; what you want to achieve']],
  },
  {
    file: 'garden-4989-aware',
    alt: 'biết, nhận thức được',
    senses: [['aware', 'knowing that something exists']],
  },
  {
    file: 'garden-4990-payment',
    alt: 'khoản thanh toán, tiền trả',
    senses: [['payment', 'money paid for something']],
  },
  {
    file: 'garden-4991-television',
    alt: 'ti vi, truyền hình',
    senses: [['television', 'a TV set or TV programs']],
  },
  {
    file: 'garden-4992-target',
    alt: 'mục tiêu, đối tượng',
    senses: [['target', 'a person or thing you aim at']],
  },
  {
    file: 'garden-4993-access',
    alt: 'truy cập, vào được',
    senses: [['access', 'get into or use']],
  },
  {
    file: 'garden-4994-relate',
    alt: 'đồng cảm, thấu hiểu',
    senses: [['relate', "understand someone's feelings"]],
  },
  {
    file: 'garden-4995-dead',
    alt: 'chết',
    senses: [['dead', 'no longer alive']],
  },
  {
    file: 'garden-4996-official',
    alt: 'chính thức',
    senses: [['official', 'approved by those in charge']],
  },
  {
    file: 'garden-4997-pressure',
    alt: 'áp lực',
    senses: [['pressure', 'stress caused by demands']],
  },
  {
    file: 'garden-4998-chair',
    alt: 'ghế',
    senses: [['chair', 'a seat for one person']],
  },
  {
    file: 'garden-4999-hate',
    alt: 'ghét',
    senses: [['hate', 'dislike very much']],
  },
  {
    file: 'garden-5000-video',
    alt: 'video, đoạn phim',
    senses: [['video', 'recorded moving pictures']],
  },
  {
    file: 'garden-5001-hurt',
    alt: 'đau, làm đau',
    senses: [['hurt', 'cause or feel pain']],
  },
  {
    file: 'garden-5002-rock',
    alt: 'đá, tảng đá',
    senses: [['rock', 'hard stone from the ground']],
  },
  {
    file: 'garden-5003-definitely',
    alt: 'chắc chắn, nhất định',
    senses: [['definitely', 'certainly; without doubt']],
  },
  {
    file: 'garden-5004-community',
    alt: 'cộng đồng',
    senses: [['community', 'people living in one area or group']],
  },
  {
    file: 'garden-5005-contain',
    alt: 'chứa, bao gồm',
    senses: [['contain', 'have something inside']],
  },
  {
    file: 'garden-5006-schedule',
    alt: 'lịch trình, thời khóa biểu',
    senses: [['schedule', 'a plan of times for things']],
  },
  {
    file: 'garden-5007-camera',
    alt: 'máy ảnh',
    senses: [['camera', 'a device for taking photos']],
  },
  {
    file: 'garden-5008-gift',
    alt: 'quà, món quà',
    senses: [['gift', 'something you give to someone']],
  },
  {
    file: 'garden-3086-unexcusable',
    alt: 'không thể tha',
    senses: [['unexcusable', 'have no reason or excuse']],
  },
  {
    file: 'garden-3087-unreliable',
    alt: 'không đáng tin',
    senses: [['unreliable', 'a person who cannot be trusted to do something']],
  },
  {
    file: 'garden-3088-dissappointed',
    alt: 'thất vọng',
    senses: [['dissappointed', 'to be angry or sad when an expectation is not met']],
  },
  {
    file: 'garden-3153-mouse-trap',
    alt: 'bẫy chuột',
    senses: [['mouse trap', 'device used to catch or kill mice']],
  },
  {
    file: 'garden-3154-fly-swatter',
    alt: 'vỉ đập ruồi',
    senses: [['fly swatter', 'a hand-held device for swatting flies and other insects']],
  },
  {
    file: 'garden-3155-roach-motel',
    alt: 'bẫy gián',
    senses: [['roach motel', 'small device where cockroaches can enter and eat poisoned food']],
  },
  {
    file: 'garden-3156-afraid',
    alt: 'e là',
    senses: [['afraid', 'scared']],
  },
  {
    file: 'garden-3157-drizzle',
    alt: 'mưa phùn',
    senses: [['drizzle', 'a light fall of rain']],
  },
  {
    file: 'garden-3158-thunderstorm',
    alt: 'mưa dông',
    senses: [['thunderstorm', 'fall of rain accompanied by lightning and thunder']],
  },
  {
    file: 'garden-3159-chance',
    alt: 'khả năng',
    senses: [['chance', 'probability']],
  },
  {
    file: 'garden-3160-hail',
    alt: 'mưa đá',
    senses: [['hail', 'rain that is frozen into chunks of ice']],
  },
  {
    file: 'garden-3161-tornado',
    alt: 'lốc xoáy',
    senses: [['tornado', 'a violent, rotating column of air']],
  },
  {
    file: 'garden-3162-hurricane',
    alt: 'bão lớn',
    senses: [['hurricane', 'a powerful, spiraling storm that brings heavy winds and rain']],
  },
  {
    file: 'garden-3163-blizzard',
    alt: 'bão tuyết',
    senses: [
      [
        'blizzard',
        'a severe storm condition characterized by low temperatures, strong winds, and heavy snow.',
      ],
    ],
  },
  {
    file: 'garden-3164-blackout',
    alt: 'mất điện',
    senses: [['blackout', 'Loss of lighting or communication. Power outage']],
  },
  {
    file: 'garden-3165-heatwave',
    alt: 'đợt nắng nóng',
    senses: [
      [
        'heatwave',
        'a prolonged period of excessively hot weather, which may be accompanied by high humidity',
      ],
    ],
  },
  {
    file: 'garden-1781-fever',
    alt: 'sốt',
    senses: [['fever', 'a high body temperature caused by illness']],
  },
  {
    file: 'garden-1782-nauseous',
    alt: 'buồn nôn',
    senses: [['nauseous', 'feelings of upset stomach and dizziness caused by illness']],
  },
  {
    file: 'garden-1783-allergic',
    alt: 'bị dị ứng',
    senses: [['allergic', 'having allergies to something']],
  },
  {
    file: 'garden-1784-civil-rights',
    alt: 'quyền công dân',
    senses: [['civil rights', 'the rights people have']],
  },
  {
    file: 'garden-1785-vulnerable',
    alt: 'dễ tổn thương',
    senses: [['vulnerable', 'easily hurt or harmed']],
  },
  {
    file: 'garden-1786-defenseless',
    alt: 'không tự vệ được',
    senses: [['defenseless', 'defenseless']],
  },
  {
    file: 'garden-1787-at-the-mercy-of',
    alt: 'phó mặc cho',
    senses: [['at the mercy of', 'in a position where you can be harmed']],
  },
  {
    file: 'garden-1788-transgression',
    alt: 'sự vi phạm',
    senses: [['transgression', 'something that is not allowed']],
  },
  {
    file: 'garden-1789-apples-and-oranges',
    alt: 'so trứng với đá',
    senses: [['apples and oranges', 'an unfair comparison of two different things']],
  },
  {
    file: 'garden-1790-poach',
    alt: 'săn trộm',
    senses: [['poach', 'to illegally hunt protected animals']],
  },
  {
    file: 'garden-1791-synthetic',
    alt: 'nhân tạo',
    senses: [['synthetic', 'not natural']],
  },
  {
    file: 'garden-1792-do-your-part',
    alt: 'làm phần của mình',
    senses: [['do your part', 'to help accomplish a goal']],
  },
  {
    file: 'garden-1793-biodegradable',
    alt: 'phân hủy sinh học được',
    senses: [['biodegradable', 'capable of being decomposed by natural means']],
  },
  {
    file: 'garden-1794-drought',
    alt: 'đợt hạn',
    senses: [['drought', 'a prolonged period of time during which no rain falls']],
  },
  {
    file: 'garden-1795-famine',
    alt: 'nạn đói',
    senses: [['famine', 'a severe shortage of food']],
  },
  {
    file: 'garden-1796-biosphere',
    alt: 'sinh quyển',
    senses: [
      ['biosphere', "the part of the earth's surface and atmosphere inhabited by living things"],
    ],
  },
  {
    file: 'garden-1797-cloning',
    alt: 'nhân bản',
    senses: [
      [
        'cloning',
        'a general term for the research activity that creates a copy of some biological entity',
      ],
    ],
  },
  {
    file: 'garden-1798-chick-flick',
    alt: 'phim cho phái nữ',
    senses: [['chick flick', 'a film that appeals to women']],
  },
  {
    file: 'garden-1799-sarcastic',
    alt: 'châm chọc',
    senses: [['sarcastic', 'the use of words to show irritation']],
  },
  {
    file: 'garden-1800-in-touch-with',
    alt: 'gần gũi với',
    senses: [['in touch with', 'to be in close contact with']],
  },
  {
    file: 'garden-1801-one-night-stand',
    alt: 'qua đêm một lần',
    senses: [['one-night-stand', 'a random and temporary romantic encounter']],
  },
  {
    file: 'garden-1802-criticize',
    alt: 'chỉ trích',
    senses: [['criticize', 'to express disapproval']],
  },
  {
    file: 'garden-1803-unbearable',
    alt: 'không chịu nổi',
    senses: [['unbearable', 'too bad to be accepted or endured']],
  },
  {
    file: 'garden-1804-intolerable',
    alt: 'quá sức chịu đựng',
    senses: [['intolerable', 'too bad to be accepted or endured']],
  },
  {
    file: 'garden-1805-chauvinist',
    alt: 'kẻ tự tôn phái mình',
    senses: [
      ['chauvinist', "Prejudiced belief in the superiority of one's own gender, group, or kind"],
    ],
  },
  {
    file: 'garden-1806-make-fun-of',
    alt: 'lấy ra làm trò cười',
    senses: [['make fun of', 'To mock; ridicule.']],
  },
  {
    file: 'garden-1807-brag',
    alt: 'khoe mẽ',
    senses: [['brag', 'to speak arrogantly and boastfully']],
  },
  {
    file: 'garden-1808-discuss',
    alt: 'bàn bạc',
    senses: [['discuss', 'to consider (something) by talking it over']],
  },
  {
    file: 'garden-1809-sicko',
    alt: 'kẻ bệnh hoạn',
    senses: [['sicko', 'A deranged, psychotic, or morbidly obsessed person']],
  },
  {
    file: 'garden-1810-red-handed',
    alt: 'quả tang',
    senses: [['red handed', 'doing something wrong or illegal']],
  },
  {
    file: 'garden-1811-invade',
    alt: 'xâm phạm',
    senses: [['invade', 'to affect in an unwanted way']],
  },
  {
    file: 'garden-1812-paranoid',
    alt: 'hoang tưởng bị hại',
    senses: [['paranoid', 'having an feeling that people will harm you']],
  },
  {
    file: 'garden-1813-need-to-know-basis',
    alt: 'chỉ biết phần cần biết',
    senses: [['need to know basis', 'situation where you have only the information you need']],
  },
  {
    file: 'garden-1814-schizophrenia',
    alt: 'bệnh tâm thần phân liệt',
    senses: [
      [
        'schizophrenia',
        'a psychotic disorder characterized by withdrawal from reality, hallucinations, or emotional instability',
      ],
    ],
  },
  {
    file: 'garden-1815-the-grid',
    alt: 'mạng lưới theo dõi',
    senses: [
      [
        'the grid',
        'informal way of describing the network of information that can be used to keep track of someone',
      ],
    ],
  },
  {
    file: 'garden-1816-trace',
    alt: 'truy ra',
    senses: [['trace', 'To locate or discover by searching or researching evidence']],
  },
  {
    file: 'garden-1817-peeping-tom',
    alt: 'kẻ nhìn trộm',
    senses: [
      ['peeping tom', 'A person who gets pleasure, from secretly watching others; a voyeur.'],
    ],
  },
  {
    file: 'garden-1818-delusion',
    alt: 'ảo tưởng',
    senses: [
      [
        'delusion',
        'A false belief strongly held in spite of invalidating evidence, especially as a symptom of mental illness',
      ],
    ],
  },
  {
    file: 'garden-1819-lease',
    alt: 'hợp đồng thuê',
    senses: [['lease', 'A contract granting use of property']],
  },
  {
    file: 'garden-1820-renew',
    alt: 'gia hạn',
    senses: [['renew', 'to cause something to continue to be effective']],
  },
  {
    file: 'garden-1821-pack',
    alt: 'gói lại',
    senses: [['pack', 'wrap up']],
  },
  {
    file: 'garden-1822-pack',
    alt: 'đóng thùng',
    senses: [['pack', 'to put articles in a case or container for moving']],
  },
  {
    file: 'garden-1823-place',
    alt: 'chỗ, nơi',
    senses: [['place', 'A building or an area']],
  },
  {
    file: 'garden-1824-storage',
    alt: 'kho chứa',
    senses: [['storage', 'A space for storing goods']],
  },
  {
    file: 'garden-1825-make-way-for',
    alt: 'nhường chỗ cho',
    senses: [['make way for', 'to create space for something else']],
  },
  {
    file: 'garden-1826-decent',
    alt: 'tạm ổn, tử tế',
    senses: [['decent', 'good']],
  },
  {
    file: 'garden-1827-moving-truck',
    alt: 'xe tải chuyển nhà',
    senses: [
      [
        'moving truck',
        'a big truck that can be hired or rented to carry furniture and boxes to another place',
      ],
    ],
  },
  {
    file: 'garden-1828-bubble-wrap',
    alt: 'xốp bong bóng',
    senses: [
      ['bubble wrap', 'transparent plastic material commonly used for packing fragile items'],
    ],
  },
  {
    file: 'garden-1829-real-estate-agent',
    alt: 'người môi giới nhà đất',
    senses: [['real estate agent', 'One that is autohirzed to sell land or property']],
  },
  {
    file: 'garden-1830-deposit',
    alt: 'tiền cọc',
    senses: [
      ['deposit', 'A sum of money given as security for an item acquired for temporary use.'],
    ],
  },
  {
    file: 'garden-1831-movers',
    alt: 'nhân viên chuyển dọn',
    senses: [
      [
        'movers',
        'One that transports household or office goods from one location to another as an occupation',
      ],
    ],
  },
  {
    file: 'garden-1832-scratch',
    alt: 'cào xước',
    senses: [['scratch', 'to rub your skin with something sharp']],
  },
  {
    file: 'garden-1833-sneaky',
    alt: 'gian, lén lút',
    senses: [['sneaky', 'behaving in a secret and usually dishonest manner']],
  },
  {
    file: 'garden-1834-put-up-with',
    alt: 'cam chịu',
    senses: [['put up with', 'to allow to exist or happen']],
  },
  {
    file: 'garden-1835-bug-spray',
    alt: 'thuốc xịt chống muỗi',
    senses: [['bug spray', 'a liquid used to prevent being bitten by bugs']],
  },
  {
    file: 'garden-1836-mosquito',
    alt: 'con muỗi',
    senses: [['mosquito', 'a small flying insect that bites the skin']],
  },
  {
    file: 'garden-1837-mosquito-net',
    alt: 'mùng, màn chống muỗi',
    senses: [
      [
        'mosquito net',
        'a net placed usually around a bed to prevent somone sleeping from being bitten',
      ],
    ],
  },
  {
    file: 'garden-1838-rash',
    alt: 'mẩn đỏ',
    senses: [['rash', 'an outbreak of spots or patches on the skin, caused by illness or allergy']],
  },
  {
    file: 'garden-1839-malaria',
    alt: 'bệnh sốt rét',
    senses: [
      [
        'malaria',
        'a disease with recurring attacks of fever, caused by the bite of some types of mosquito',
      ],
    ],
  },
  {
    file: 'garden-1840-bug-zapper',
    alt: 'đèn bắt muỗi',
    senses: [
      ['bug zapper', 'a device that attracts and kills insects that are attracted by light'],
    ],
  },
  {
    file: 'garden-1841-pesticide',
    alt: 'thuốc trừ sâu',
    senses: [['pesticide', 'a chemical used to destroy pests, esp. insects']],
  },
  {
    file: 'garden-1842-sick-and-tired',
    alt: 'chán tận cổ',
    senses: [['sick and tired', 'bored or annoyed']],
  },
  {
    file: 'garden-1843-at-odds-with',
    alt: 'bất đồng với',
    senses: [['at odds with', 'in a state of disagreement']],
  },
  {
    file: 'garden-1844-coherent',
    alt: 'mạch lạc',
    senses: [['coherent', 'logical and consistent']],
  },
  {
    file: 'garden-3166-urgent',
    alt: 'gấp',
    senses: [['urgent', 'important, needing immediate attention']],
  },
  {
    file: 'garden-3167-take-one-through',
    alt: 'hướng dẫn từng bước',
    senses: [['take one through', 'guide someone along the process']],
  },
  {
    file: 'garden-3168-procedure',
    alt: 'quy trình',
    senses: [['procedure', 'a series of actions']],
  },
  {
    file: 'garden-3169-transaction',
    alt: 'giao dịch',
    senses: [
      ['transaction', 'an occurrence in which money is transfered from one account to another'],
    ],
  },
  {
    file: 'garden-3170-overdue',
    alt: 'quá hạn',
    senses: [['overdue', 'not paid at an expected or required time, missing the deadline']],
  },
  {
    file: 'garden-3171-vault',
    alt: 'hầm két',
    senses: [['vault', 'a large solid steel box used to keep money or valuables']],
  },
  {
    file: 'garden-3172-atm',
    alt: 'máy ATM',
    senses: [['ATM', 'Automatic Teller Machine']],
  },
  {
    file: 'garden-3173-letter-of-credit',
    alt: 'thư tín dụng',
    senses: [
      [
        'Letter of Credit',
        'a trade document used primarily in trade finance, which usually provides an irrevocable payment undertaking.',
      ],
    ],
  },
  {
    file: 'garden-3174-travelers-cheque',
    alt: 'chi phiếu du lịch',
    senses: [
      [
        'travelers cheque',
        'a preprinted, fixed-amount cheque designed to allow the person signing it to make an unconditional payment to someone else',
      ],
    ],
  },
  {
    file: 'garden-3175-withdrawal',
    alt: 'việc rút ra',
    senses: [['withdrawal', 'removal from a place of deposit or investment']],
  },
  {
    file: 'garden-3176-suitable',
    alt: 'phù hợp',
    senses: [['suitable', 'having the right qualities']],
  },
  {
    file: 'garden-3177-assured',
    alt: 'chắc chắn',
    senses: [['assured', 'to be sure, certain']],
  },
  {
    file: 'garden-3178-long-run',
    alt: 'về lâu dài',
    senses: [['long run', 'phrase used to express a long period of time.']],
  },
  {
    file: 'garden-3179-contract',
    alt: 'hợp đồng',
    senses: [['contract', 'a formal written agreement between two or more people']],
  },
  {
    file: 'garden-3180-negotiate',
    alt: 'thương lượng',
    senses: [['negotiate', 'to reach an agreement on money, terms, etc']],
  },
  {
    file: 'garden-3181-sole',
    alt: 'duy nhất',
    senses: [['sole', 'unique. One and only']],
  },
  {
    file: 'garden-1845-minimize',
    alt: 'giảm tối đa',
    senses: [['minimize', 'to make something as small as possible']],
  },
  {
    file: 'garden-1846-full-of-holes',
    alt: 'đầy lỗ hổng',
    senses: [['full of holes', 'including many faults']],
  },
  {
    file: 'garden-1847-academy',
    alt: 'học viện',
    senses: [['academy', 'a school that provides training in special subject']],
  },
  {
    file: 'garden-1848-natural-selection',
    alt: 'chọn lọc tự nhiên',
    senses: [['natural selection', 'a process by which best creatures survive']],
  },
  {
    file: 'garden-1849-conundrum',
    alt: 'nan đề',
    senses: [['conundrum', 'a confusing or difficult problem']],
  },
  {
    file: 'garden-1850-creationism',
    alt: 'thuyết sáng thế',
    senses: [
      [
        'creationism',
        'Belief in the literal interpretation of the account of the creation of the universe and of all living things related in the Bible.',
      ],
    ],
  },
  {
    file: 'garden-1851-naturalism',
    alt: 'chủ nghĩa duy nhiên',
    senses: [
      [
        'naturalism',
        'the doctrine that the world can be understood in scientific terms without recourse to spiritual or supernatural explanations',
      ],
    ],
  },
  {
    file: 'garden-1852-transmutation',
    alt: 'sự biến đổi',
    senses: [
      ['transmutation', 'the process or act of change, especially from one thing to another'],
    ],
  },
  {
    file: 'garden-1853-cut-that-out',
    alt: 'thôi ngay đi',
    senses: [['cut that out', 'tell sb to stop']],
  },
  {
    file: 'garden-1854-you-ve-got-to-be-kidding-me',
    alt: 'anh nói giỡn chắc',
    senses: [["You 've got to be kidding me", 'You must be making jokes with me']],
  },
  {
    file: 'garden-1855-shoot-the-breeze',
    alt: 'tán chuyện',
    senses: [['shoot the breeze', 'chat']],
  },
  {
    file: 'garden-1856-accumulated',
    alt: 'dồn lại',
    senses: [['accumulated', 'gathered']],
  },
  {
    file: 'garden-1857-let-off-steam',
    alt: 'xả bớt hơi',
    senses: [['let off steam', 'to release excess energy, emotion etc']],
  },
  {
    file: 'garden-1858-keep-up',
    alt: 'cứ tiếp tục',
    senses: [['keep up', 'carry on']],
  },
  {
    file: 'garden-1859-forgive-and-forget',
    alt: 'tha rồi cho qua',
    senses: [['forgive and forget', 'stop feeling anger and decide to let it go']],
  },
  {
    file: 'garden-1860-call-a-truce',
    alt: 'ngưng chiến',
    senses: [['call a truce', 'stop fighting']],
  },
  {
    file: 'garden-1861-considerate',
    alt: 'biết nghĩ cho người khác',
    senses: [['considerate', 'thinking about the feelings of other people']],
  },
  {
    file: 'garden-1862-slurp',
    alt: 'ăn uống chèm chẹp',
    senses: [['slurp', 'eat or drink (something) noisily']],
  },
  {
    file: 'garden-1863-homesick',
    alt: 'nhớ nhà',
    senses: [['homesick', 'sad because you are away from home']],
  },
  {
    file: 'garden-1864-afford',
    alt: 'gánh nổi chi phí',
    senses: [['afford', 'bear the cost of']],
  },
  {
    file: 'garden-1865-longing-for',
    alt: 'khao khát',
    senses: [['longing for', 'showing a strong desire for something']],
  },
  {
    file: 'garden-1866-nostalgic',
    alt: 'bồi hồi nhớ quê',
    senses: [['nostalgic', 'homesick']],
  },
  {
    file: 'garden-1867-bummed-out',
    alt: 'xuống tinh thần',
    senses: [['bummed out', 'disappointed']],
  },
  {
    file: 'garden-1868-instrument',
    alt: 'nhạc cụ',
    senses: [['instrument', 'a device that is used to make music']],
  },
  {
    file: 'garden-1869-a-thousand-times',
    alt: 'cả nghìn lần',
    senses: [['a thousand times', 'many times']],
  },
  {
    file: 'garden-1870-form',
    alt: 'lập ra',
    senses: [['form', 'create,organize']],
  },
  {
    file: 'garden-1871-audition',
    alt: 'thử vai, thử giọng',
    senses: [['audition', 'to take part in a trial performance']],
  },
  {
    file: 'garden-1872-we-are-set',
    alt: 'thế là đủ bộ',
    senses: [['we are set', 'we are ready']],
  },
  {
    file: 'garden-1873-you-will-never-guess',
    alt: 'đoán không ra đâu',
    senses: [['you will never guess', "You won't believe"]],
  },
  {
    file: 'garden-1874-best-man',
    alt: 'bạn thân của chú rể',
    senses: [['best man', 'the principal groomsman at a wedding']],
  },
  {
    file: 'garden-1875-you-will-never-gues',
    alt: 'không đoán nổi đâu',
    senses: [['You will never gues', "You don't know what news I have"]],
  },
  {
    file: 'garden-1876-bachelor-party',
    alt: 'tiệc chia tay đời độc thân',
    senses: [['bachelor party', 'a party held for a man that is getting married']],
  },
  {
    file: 'garden-1877-groomsmen',
    alt: 'phù rể',
    senses: [['groomsmen', 'a male friend who attends a bridegroom at his wedd']],
  },
  {
    file: 'garden-1878-wacky',
    alt: 'tưng tửng',
    senses: [['wacky', 'absurdly or amusingly eccentric or irrational']],
  },
  {
    file: 'garden-1879-gag-gift',
    alt: 'món quà chọc cười',
    senses: [['gag gift', 'funny or adult type toys or gifts']],
  },
  {
    file: 'garden-1880-over-the-top',
    alt: 'quá lố',
    senses: [['over the top', 'extreme, excessive']],
  },
  {
    file: 'garden-1881-bachelorette',
    alt: 'cô gái độc thân',
    senses: [['bachelorette', 'an unmarried woman']],
  },
  {
    file: 'garden-1882-going-away-party',
    alt: 'tiệc tiễn',
    senses: [['going away party', 'a party held for someone who is leaving home or the country']],
  },
  {
    file: 'garden-1883-drinking-binge',
    alt: 'chè chén cho say',
    senses: [
      [
        'drinking binge',
        'drinking alcoholic beverages with the primary intention of becoming intoxicated',
      ],
    ],
  },
  {
    file: 'garden-1884-passed-out',
    alt: 'ngất đi',
    senses: [['passed out', 'to become unconscious']],
  },
  {
    file: 'garden-1885-pull-an-all-nighter',
    alt: 'thức trắng đêm',
    senses: [['pull an all nighter', 'to do something all night, esp. party']],
  },
  {
    file: 'garden-1886-stag-party',
    alt: 'tiệc độc thân của chú rể',
    senses: [['stag party', 'a bachelor party']],
  },
  {
    file: 'garden-1887-give-out',
    alt: 'phát cho',
    senses: [['give out', 'to give for free, to give something']],
  },
  {
    file: 'garden-1888-trick-or-treat',
    alt: 'tục xin bánh Halloween',
    senses: [['trick-or - treat', "a children's Halloween practice of asking for trea"]],
  },
  {
    file: 'garden-1889-dress-up',
    alt: 'hóa trang',
    senses: [['dress up', 'attire in clothes suited to a particular role']],
  },
  {
    file: 'garden-1890-kidnapper',
    alt: 'kẻ bắt cóc',
    senses: [['kidnapper', 'to seize and detain or carry away by unlawful forc']],
  },
  {
    file: 'garden-1891-run-around',
    alt: 'chạy nhông',
    senses: [['run around', 'to go all over the place, to move quickly from one place to another']],
  },
  {
    file: 'garden-1892-goblin',
    alt: 'yêu tinh',
    senses: [
      [
        'Goblin',
        'in folklore and fairy tales, an ugly creature that does evil or mischief to humans.',
      ],
    ],
  },
  {
    file: 'garden-1893-haunted',
    alt: 'bị ma ám',
    senses: [['Haunted', 'inhabited or visited by ghosts.']],
  },
  {
    file: 'garden-1894-mummy',
    alt: 'xác ướp',
    senses: [
      [
        'Mummy',
        'a corpse preserved by embalming, esp. one embalmed and wrapped by or in the manner of the ancient Egyptians.',
      ],
    ],
  },
  {
    file: 'garden-1895-potion',
    alt: 'thuốc nước phù phép',
    senses: [
      [
        'Potion',
        'a mixture for drinking, esp. one that is supposed to have medicinal, magical, or poisonous effects.',
      ],
    ],
  },
  {
    file: 'garden-1896-jack-o-lantern',
    alt: 'đèn bí ngô',
    senses: [["jack-o'-lantern", 'A pumpkin that is carved to look scary']],
  },
  {
    file: 'garden-1897-all-soul-s-day',
    alt: 'Lễ Các Đẳng Linh Hồn',
    senses: [
      ["All Soul's Day", 'November 2 observed in some Christian churches as the day of the dead'],
    ],
  },
  {
    file: 'garden-1898-among',
    alt: 'giữa, trong số',
    senses: [['among', 'among']],
  },
  {
    file: 'garden-1899-honor',
    alt: 'tôn vinh',
    senses: [['honor', 'confer honor on']],
  },
  {
    file: 'garden-1900-the-departed',
    alt: 'người đã khuất',
    senses: [['the departed', 'the people who have passed away']],
  },
  {
    file: 'garden-1901-pass-away',
    alt: 'qua đời',
    senses: [['pass away', 'to die, to perish']],
  },
  {
    file: 'garden-1902-burial',
    alt: 'việc mai táng',
    senses: [['burial', 'the act of burying, esp the interment of a dead body']],
  },
  {
    file: 'garden-1903-wake',
    alt: 'lễ canh thức',
    senses: [
      [
        'wake',
        'A watch over the body of a deceased person before burial, sometimes accompanied by festivity. Also called regionally viewing.',
      ],
    ],
  },
  {
    file: 'garden-1904-funeral-procession',
    alt: 'đoàn đưa tang',
    senses: [
      [
        'funeral procession',
        'A group of persons, vehicles, or objects moving along a casket through the streets',
      ],
    ],
  },
  {
    file: 'garden-1905-cremate',
    alt: 'hỏa táng',
    senses: [['cremate', 'to burn up (something, esp a corpse) and reduce to ash']],
  },
  {
    file: 'garden-1906-occasion',
    alt: 'dịp',
    senses: [['occasion', 'occasion']],
  },
  {
    file: 'garden-1907-dozen',
    alt: 'một tá',
    senses: [['dozen', 'a word used to describe twelve units']],
  },
  {
    file: 'garden-1908-recommend',
    alt: 'gợi ý chọn',
    senses: [['recommend', 'say something deserves to be chosen']],
  },
  {
    file: 'garden-5009-particular',
    alt: 'cụ thể, đặc biệt',
    senses: [['particular', 'specific; this one and not others']],
  },
  {
    file: 'garden-5010-absolutely',
    alt: 'hoàn toàn, tuyệt đối',
    senses: [['absolutely', 'completely; totally']],
  },
  {
    file: 'garden-5011-cup',
    alt: 'cái cốc, tách',
    senses: [['cup', 'a small container for drinking']],
  },
  {
    file: 'garden-5012-wed',
    alt: 'cưới, kết hôn',
    senses: [['wed', 'marry someone (formal)']],
  },
  {
    file: 'garden-5013-plant',
    alt: 'cây, thực vật',
    senses: [['plant', 'a living thing that grows in soil']],
  },
  {
    file: 'garden-5014-paint',
    alt: 'sơn, vẽ',
    senses: [['paint', 'put color on something']],
  },
  {
    file: 'garden-5015-tend',
    alt: 'thường hay, có xu hướng',
    senses: [['tend', 'usually do something']],
  },
  {
    file: 'garden-5016-themselves',
    alt: 'chính họ, bản thân họ',
    senses: [['themselves', 'those same people, not others']],
  },
  {
    file: 'garden-5017-growth',
    alt: 'sự phát triển, sự tăng trưởng',
    senses: [['growth', 'the process of getting bigger']],
  },
  {
    file: 'garden-5018-magazine',
    alt: 'tạp chí',
    senses: [['magazine', 'a thin paper with articles and photos']],
  },
  {
    file: 'garden-5019-invest',
    alt: 'đầu tư',
    senses: [['invest', 'put money into something for profit']],
  },
  {
    file: 'garden-5020-star',
    alt: 'ngôi sao',
    senses: [['star', 'a bright point in the night sky']],
  },
  {
    file: 'garden-5021-owner',
    alt: 'chủ, chủ sở hữu',
    senses: [['owner', 'a person who owns something']],
  },
  {
    file: 'garden-5022-respect',
    alt: 'sự tôn trọng, kính trọng',
    senses: [['respect', 'a feeling of admiration for someone']],
  },
  {
    file: 'garden-5023-avoid',
    alt: 'tránh, né tránh',
    senses: [['avoid', 'stay away from someone or something']],
  },
  {
    file: 'garden-5024-corner',
    alt: 'góc, góc đường',
    senses: [['corner', 'the place where two streets or sides meet']],
  },
  {
    file: 'garden-5025-leg',
    alt: 'chân',
    senses: [['leg', 'the body part you walk on']],
  },
  {
    file: 'garden-5026-generation',
    alt: 'thế hệ',
    senses: [['generation', 'all people born around the same time']],
  },
  {
    file: 'garden-5027-land',
    alt: 'hạ cánh',
    senses: [['land', 'come down to the ground after flying']],
  },
  {
    file: 'garden-5028-quick',
    alt: 'nhanh, nhanh chóng',
    senses: [['quick', 'fast; taking little time']],
  },
  {
    file: 'garden-5029-appreciate',
    alt: 'cảm kích, biết ơn',
    senses: [['appreciate', 'be grateful for something']],
  },
  {
    file: 'garden-5030-indeed',
    alt: 'quả thật, đúng vậy',
    senses: [['indeed', 'used to agree or confirm strongly']],
  },
  {
    file: 'garden-5031-transfer',
    alt: 'chuyển, chuyển khoản',
    senses: [['transfer', 'move something from one place to another']],
  },
  {
    file: 'garden-5032-secret',
    alt: 'bí mật',
    senses: [['secret', 'something kept hidden from others']],
  },
  {
    file: 'garden-5033-economy',
    alt: 'nền kinh tế',
    senses: [['economy', "a country's money and business system"]],
  },
  {
    file: 'garden-5034-basically',
    alt: 'về cơ bản, nói chung là',
    senses: [['basically', 'in the most important way; essentially']],
  },
  {
    file: 'garden-5035-wind',
    alt: 'gió',
    senses: [['wind', 'air moving across the land']],
  },
  {
    file: 'garden-5036-concept',
    alt: 'khái niệm, ý tưởng',
    senses: [['concept', 'a general idea about something']],
  },
  {
    file: 'garden-5037-population',
    alt: 'dân số',
    senses: [['population', 'all the people living in a place']],
  },
  {
    file: 'garden-5038-federal',
    alt: 'thuộc liên bang',
    senses: [['federal', 'of the central national government']],
  },
  {
    file: 'garden-5039-environment',
    alt: 'môi trường',
    senses: [['environment', 'the natural world around us']],
  },
  {
    file: 'garden-5040-sun',
    alt: 'mặt trời, nắng',
    senses: [['sun', 'the star that gives Earth light']],
  },
  {
    file: 'garden-5041-prevent',
    alt: 'ngăn chặn, ngăn ngừa',
    senses: [['prevent', 'stop something from happening']],
  },
  {
    file: 'garden-5042-obviously',
    alt: 'rõ ràng là, hiển nhiên',
    senses: [['obviously', 'in a way that is easy to see']],
  },
  {
    file: 'garden-5043-topic',
    alt: 'chủ đề',
    senses: [['topic', 'a subject people talk about']],
  },
  {
    file: 'garden-5044-significant',
    alt: 'đáng kể, quan trọng',
    senses: [['significant', 'large or important enough to notice']],
  },
  {
    file: 'garden-5045-correct',
    alt: 'đúng, chính xác',
    senses: [['correct', 'right; without mistakes']],
  },
  {
    file: 'garden-5046-wash',
    alt: 'rửa, giặt, gội',
    senses: [['wash', 'clean something with water']],
  },
  {
    file: 'garden-5047-drug',
    alt: 'thuốc; ma túy',
    senses: [['drug', 'a medicine or illegal substance']],
  },
  {
    file: 'garden-5048-technical',
    alt: 'kỹ thuật',
    senses: [['technical', 'related to machines or special skills']],
  },
  {
    file: 'garden-5049-series',
    alt: 'loạt, chuỗi; bộ phim dài tập',
    senses: [['series', 'a number of similar things in order']],
  },
  {
    file: 'garden-5050-beat',
    alt: 'thắng, đánh bại',
    senses: [['beat', 'win against someone']],
  },
  {
    file: 'garden-5051-likely',
    alt: 'có khả năng, có thể',
    senses: [['likely', 'probably going to happen']],
  },
  {
    file: 'garden-5052-kitchen',
    alt: 'nhà bếp',
    senses: [['kitchen', 'the room where you cook']],
  },
  {
    file: 'garden-5053-resource',
    alt: 'nguồn lực',
    senses: [['resource', 'money, people or things available to use']],
  },
  {
    file: 'garden-5054-stress',
    alt: 'căng thẳng, áp lực',
    senses: [['stress', 'a feeling of worry and pressure']],
  },
  {
    file: 'garden-5055-tough',
    alt: 'khó khăn, vất vả',
    senses: [['tough', 'difficult to do or deal with']],
  },
  {
    file: 'garden-5056-hide',
    alt: 'giấu, trốn',
    senses: [['hide', 'put or keep out of sight']],
  },
  {
    file: 'garden-5057-useful',
    alt: 'hữu ích, có ích',
    senses: [['useful', 'helpful for doing something']],
  },
  {
    file: 'garden-5058-performance',
    alt: 'hiệu suất, thành tích; buổi biểu diễn',
    senses: [['performance', 'how well someone does something']],
  },
  {
    file: 'garden-5059-season',
    alt: 'mùa',
    senses: [['season', 'one of the four parts of the year']],
  },
  {
    file: 'garden-5060-spring',
    alt: 'mùa xuân',
    senses: [['spring', 'the season after winter']],
  },
  {
    file: 'garden-5061-sex',
    alt: 'giới tính',
    senses: [['sex', 'being male or female']],
  },
  {
    file: 'garden-5062-analysis',
    alt: 'sự phân tích',
    senses: [['analysis', 'a careful study of something']],
  },
  {
    file: 'garden-5063-newspaper',
    alt: 'báo, tờ báo',
    senses: [['newspaper', 'printed paper with daily news']],
  },
  {
    file: 'garden-5064-connection',
    alt: 'sự kết nối, kết nối mạng',
    senses: [['connection', 'a link between things or people']],
  },
  {
    file: 'garden-5065-strength',
    alt: 'sức mạnh; điểm mạnh',
    senses: [['strength', 'the quality of being strong']],
  },
  {
    file: 'garden-5066-common',
    alt: 'phổ biến, thông thường; chung',
    senses: [['common', 'happening often; shared by many']],
  },
  {
    file: 'garden-5067-cash',
    alt: 'tiền mặt',
    senses: [['cash', 'money in coins and notes']],
  },
  {
    file: 'garden-5068-collect',
    alt: 'thu thập, sưu tầm; đón',
    senses: [['collect', 'bring things together from different places']],
  },
  {
    file: 'garden-5069-taste',
    alt: 'vị, mùi vị',
    senses: [['taste', 'the flavor of food or drink']],
  },
  {
    file: 'garden-5070-highly',
    alt: 'rất, hết sức',
    senses: [['highly', 'very; to a high degree']],
  },
  {
    file: 'garden-5071-artist',
    alt: 'nghệ sĩ, họa sĩ',
    senses: [['artist', 'a person who paints or creates art']],
  },
  {
    file: 'garden-5072-effort',
    alt: 'nỗ lực, công sức',
    senses: [['effort', 'hard work used to do something']],
  },
  {
    file: 'garden-5073-link',
    alt: 'mối liên kết; đường dẫn',
    senses: [['link', 'a connection between two things']],
  },
  {
    file: 'garden-5074-advantage',
    alt: 'lợi thế, ưu điểm',
    senses: [['advantage', 'something that helps you succeed']],
  },
  {
    file: 'garden-5075-gas',
    alt: 'xăng; khí đốt',
    senses: [['gas', 'fuel for cars, heating or cooking']],
  },
  {
    file: 'garden-5076-afraid',
    alt: 'sợ, lo sợ',
    senses: [['afraid', 'feeling fear; worried']],
  },
  {
    file: 'garden-5077-band',
    alt: 'ban nhạc',
    senses: [['band', 'a group of musicians']],
  },
  {
    file: 'garden-5078-fee',
    alt: 'phí, lệ phí',
    senses: [['fee', 'money paid for a service']],
  },
  {
    file: 'garden-5079-current',
    alt: 'hiện tại, hiện nay',
    senses: [['current', 'happening or existing now']],
  },
  {
    file: 'garden-5080-daily',
    alt: 'hằng ngày',
    senses: [['daily', 'happening every day']],
  },
  {
    file: 'garden-5081-healthy',
    alt: 'lành mạnh, khỏe mạnh',
    senses: [['healthy', 'good for your body; not sick']],
  },
  {
    file: 'garden-5082-blow',
    alt: 'thổi',
    senses: [['blow', 'push air out of your mouth']],
  },
  {
    file: 'garden-5083-track',
    alt: 'theo dõi, lần theo',
    senses: [['track', 'follow or record where something goes']],
  },
  {
    file: 'garden-5084-cry',
    alt: 'khóc',
    senses: [['cry', 'have tears coming from your eyes']],
  },
  {
    file: 'garden-5085-solution',
    alt: 'giải pháp, cách giải quyết',
    senses: [['solution', 'a way to solve a problem']],
  },
  {
    file: 'garden-5086-capital',
    alt: 'thủ đô',
    senses: [['capital', 'the main city of a country']],
  },
  {
    file: 'garden-5087-beach',
    alt: 'bãi biển',
    senses: [['beach', 'land beside the sea']],
  },
  {
    file: 'garden-5088-progress',
    alt: 'sự tiến bộ, tiến triển',
    senses: [['progress', 'movement toward a better result']],
  },
  {
    file: 'garden-5089-legal',
    alt: 'hợp pháp; pháp lý',
    senses: [['legal', 'allowed by law; about the law']],
  },
  {
    file: 'garden-5090-slightly',
    alt: 'hơi, một chút',
    senses: [['slightly', 'a little; not much']],
  },
  {
    file: 'garden-5091-finger',
    alt: 'ngón tay',
    senses: [['finger', 'one of the five parts of your hand']],
  },
  {
    file: 'garden-5092-overall',
    alt: 'tổng thể, nhìn chung',
    senses: [['overall', 'including everything; in general']],
  },
  {
    file: 'garden-5093-conversation',
    alt: 'cuộc trò chuyện',
    senses: [['conversation', 'a talk between people']],
  },
  {
    file: 'garden-5094-poor',
    alt: 'nghèo',
    senses: [['poor', 'having little money']],
  },
  {
    file: 'garden-5095-slow',
    alt: 'chậm',
    senses: [['slow', 'not fast']],
  },
  {
    file: 'garden-5096-immediately',
    alt: 'ngay lập tức',
    senses: [['immediately', 'right now; without waiting']],
  },
  {
    file: 'garden-5097-hire',
    alt: 'thuê, tuyển dụng',
    senses: [['hire', 'give someone a job']],
  },
  {
    file: 'garden-5098-worth',
    alt: 'đáng giá, đáng',
    senses: [['worth', 'having a certain value']],
  },
  {
    file: 'garden-5099-apart',
    alt: 'cách nhau; rời ra',
    senses: [['apart', 'separated by distance or into pieces']],
  },
  {
    file: 'garden-5100-totally',
    alt: 'hoàn toàn',
    senses: [['totally', 'completely']],
  },
  {
    file: 'garden-5101-firm',
    alt: 'công ty, hãng',
    senses: [['firm', 'a business company']],
  },
  {
    file: 'garden-5102-traditional',
    alt: 'truyền thống',
    senses: [['traditional', 'following old customs']],
  },
  {
    file: 'garden-5103-article',
    alt: 'bài báo, bài viết',
    senses: [['article', 'a piece of writing in a newspaper']],
  },
  {
    file: 'garden-5104-dear',
    alt: 'thân mến, cưng',
    senses: [['dear', 'used to speak kindly to someone']],
  },
  {
    file: 'garden-5105-lovely',
    alt: 'dễ thương, đẹp, tuyệt',
    senses: [['lovely', 'very nice or beautiful']],
  },
  {
    file: 'garden-5106-favorite',
    alt: 'yêu thích nhất',
    senses: [['favorite', 'liked more than all others']],
  },
  {
    file: 'garden-5107-favor',
    alt: 'việc giúp đỡ, ân huệ',
    senses: [['favor', 'a kind thing you do for someone']],
  },
  {
    file: 'garden-5108-energy',
    alt: 'năng lượng, sức lực',
    senses: [['energy', 'the power to be active']],
  },
  {
    file: 'garden-5109-horse',
    alt: 'con ngựa',
    senses: [['horse', 'a large animal people ride']],
  },
  {
    file: 'garden-5110-request',
    alt: 'yêu cầu, đề nghị',
    senses: [['request', 'ask for something politely or formally']],
  },
  {
    file: 'garden-5111-budget',
    alt: 'ngân sách',
    senses: [['budget', 'the money you plan to spend']],
  },
  {
    file: 'garden-5112-network',
    alt: 'mạng lưới, mạng',
    senses: [['network', 'a group of connected people or computers']],
  },
  {
    file: 'garden-5113-blood',
    alt: 'máu',
    senses: [['blood', 'red liquid in your body']],
  },
  {
    file: 'garden-5114-pain',
    alt: 'cơn đau, sự đau đớn',
    senses: [['pain', 'the feeling of being hurt']],
  },
  {
    file: 'garden-5115-block',
    alt: 'chặn, làm tắc',
    senses: [['block', 'stop something from passing through']],
  },
  {
    file: 'garden-5116-brief',
    alt: 'ngắn gọn',
    senses: [['brief', 'short; lasting a short time']],
  },
  {
    file: 'garden-5117-scene',
    alt: 'hiện trường, cảnh',
    senses: [['scene', 'the place where something happens']],
  },
  {
    file: 'garden-5118-wake',
    alt: 'thức dậy, tỉnh giấc',
    senses: [['wake', 'stop sleeping']],
  },
  {
    file: 'garden-5119-normal',
    alt: 'bình thường',
    senses: [['normal', 'usual or ordinary']],
  },
  {
    file: 'garden-5120-south',
    alt: 'phía nam, hướng nam',
    senses: [['south', 'the direction toward the bottom of a map']],
  },
  {
    file: 'garden-5121-positive',
    alt: 'tích cực',
    senses: [['positive', 'good or hopeful']],
  },
  {
    file: 'garden-5122-hole',
    alt: 'cái lỗ, hố',
    senses: [['hole', 'an empty space or opening in something']],
  },
  {
    file: 'garden-5123-edge',
    alt: 'mép, rìa, cạnh',
    senses: [['edge', 'the outer side or end of something']],
  },
  {
    file: 'garden-5124-admit',
    alt: 'thừa nhận, công nhận',
    senses: [['admit', 'agree that something is true']],
  },
  {
    file: 'garden-5125-region',
    alt: 'vùng, khu vực',
    senses: [['region', 'an area of a country or the world']],
  },
  {
    file: 'garden-5126-various',
    alt: 'nhiều, khác nhau',
    senses: [['various', 'several different']],
  },
  {
    file: 'garden-5127-advertise',
    alt: 'quảng cáo',
    senses: [['advertise', 'promote a product publicly']],
  },
  {
    file: 'garden-5128-attempt',
    alt: 'cố gắng, thử',
    senses: [['attempt', 'try to do something']],
  },
  {
    file: 'garden-5129-text',
    alt: 'nhắn tin',
    senses: [['text', 'send a message by phone']],
  },
  {
    file: 'garden-5130-adult',
    alt: 'người lớn',
    senses: [['adult', 'a fully grown person']],
  },
  {
    file: 'garden-5131-heavy',
    alt: 'nặng',
    senses: [['heavy', 'weighing a lot']],
  },
  {
    file: 'garden-5132-pattern',
    alt: 'hoa văn, họa tiết',
    senses: [['pattern', 'a repeated design']],
  },
  {
    file: 'garden-5133-application',
    alt: 'ứng dụng',
    senses: [['application', 'a computer program']],
  },
  {
    file: 'garden-5134-establish',
    alt: 'thành lập, thiết lập',
    senses: [['establish', 'start or set up something']],
  },
  {
    file: 'garden-5135-seriously',
    alt: 'thật đấy, nói thật',
    senses: [['seriously', 'honestly; really']],
  },
  {
    file: 'garden-5136-brand',
    alt: 'thương hiệu, nhãn hiệu',
    senses: [['brand', "a company's name for its products"]],
  },
  {
    file: 'garden-3182-supplier',
    alt: 'nhà cung cấp',
    senses: [['supplier', 'person or company who sells you goods']],
  },
  {
    file: 'garden-3183-the-long-run',
    alt: 'đường dài',
    senses: [['the long run', 'a long period of time']],
  },
  {
    file: 'garden-3184-lead-time',
    alt: 'thời gian chờ hàng',
    senses: [['lead time', 'time needed to ship or manufacture goods']],
  },
  {
    file: 'garden-3185-payment-terms',
    alt: 'điều khoản thanh toán',
    senses: [['payment terms', 'terms or conditions for payment']],
  },
  {
    file: 'garden-3186-backorder',
    alt: 'đơn chờ hàng',
    senses: [['backorder', 'order which cannot be taken or filled now']],
  },
  {
    file: 'garden-3187-wholesale',
    alt: 'bán buôn',
    senses: [['wholesale', 'sale of goods and services to retailers']],
  },
  {
    file: 'garden-3188-buyer',
    alt: 'chuyên viên mua hàng',
    senses: [
      [
        'buyer',
        'Professional purchaser specializing in a specific group of materials, goods, or services',
      ],
    ],
  },
  {
    file: 'garden-3189-devalue',
    alt: 'giảm giá trị',
    senses: [['devalue', 'reduce in value']],
  },
  {
    file: 'garden-3190-discerning',
    alt: 'tinh tường',
    senses: [['discerning', 'Showing insight and understanding']],
  },
  {
    file: 'garden-3191-state-of-the-art',
    alt: 'tối tân',
    senses: [['state-of-the-art', 'the latest and most advanced in technology']],
  },
  {
    file: 'garden-3192-awareness',
    alt: 'sự nhận biết',
    senses: [['awareness', 'showing realization and perception']],
  },
  {
    file: 'garden-3193-undermine',
    alt: 'làm xói mòn',
    senses: [['undermine', 'to subvert or weaken insidiously or secretly']],
  },
  {
    file: 'garden-3194-product-placement',
    alt: 'quảng cáo lồng ghép',
    senses: [
      [
        'Product Placement',
        'also called "embedded marketing", where a company\'s products are placed in strategic places in film, television, or other forms of media',
      ],
    ],
  },
  {
    file: 'garden-3195-downturn',
    alt: 'giai đoạn đi xuống',
    senses: [['Downturn', 'a recession ; when things are not going very well']],
  },
  {
    file: 'garden-3196-value-proposition',
    alt: 'tuyên bố giá trị',
    senses: [
      [
        'Value Proposition',
        'an analysis of the total cost and benefits of a product that a company can deliver its customers',
      ],
    ],
  },
  {
    file: 'garden-3197-r-d',
    alt: 'nghiên cứu và phát triển',
    senses: [['R&D', 'Research and development']],
  },
  {
    file: 'garden-3198-excel',
    alt: 'xuất sắc ở',
    senses: [
      ['Excel', 'to be very good at doing something, to do something better than anyone else'],
    ],
  },
  {
    file: 'garden-3199-lifestyle-segmentation',
    alt: 'phân khúc theo lối sống',
    senses: [
      [
        'Lifestyle Segmentation',
        'when the population is divided up into different categories based upon hobbies, interests, spending habits, etc.',
      ],
    ],
  },
  {
    file: 'garden-3200-word-of-mouth',
    alt: 'truyền miệng',
    senses: [
      [
        'Word of Mouth',
        'advertisement that is spread through positive reviews from consumers, instead of from print or TV commercials',
      ],
    ],
  },
  {
    file: 'garden-1909-fragrance',
    alt: 'hương',
    senses: [['fragrance', 'a scent or smell']],
  },
  {
    file: 'garden-1910-chubby',
    alt: 'tròn trịa',
    senses: [['chubby', 'more polite way of calling someone fat']],
  },
  {
    file: 'garden-1911-vase',
    alt: 'bình hoa',
    senses: [['vase', 'a container for holding flowers, usually made of glass or porcelain']],
  },
  {
    file: 'garden-1912-bouquet',
    alt: 'bó hoa',
    senses: [['bouquet', 'a bunch of flowers tied together']],
  },
  {
    file: 'garden-1913-greenery',
    alt: 'lá phụ trong bó hoa',
    senses: [
      ['greenery', 'the green plants in a bouquet that are not flowers, such as large leaves'],
    ],
  },
  {
    file: 'garden-1914-centerpiece',
    alt: 'đồ trang trí giữa bàn',
    senses: [
      [
        'centerpiece',
        'a decorative object found at the center of a table, usually made of flowers',
      ],
    ],
  },
  {
    file: 'garden-1915-to-suck-up',
    alt: 'nịnh cho được lòng',
    senses: [
      [
        'to suck up',
        'to flatter someone excessively with words and gifts, in order to get on their good side',
      ],
    ],
  },
  {
    file: 'garden-1916-a-bit-of',
    alt: 'một chút',
    senses: [['a bit of', 'kind of']],
  },
  {
    file: 'garden-1917-jam',
    alt: 'thế khó',
    senses: [['jam', 'a problem or difficult situation']],
  },
  {
    file: 'garden-1918-look-into',
    alt: 'tìm hiểu',
    senses: [['look into', 'investigate']],
  },
  {
    file: 'garden-1919-health-maintenance-organization',
    alt: 'tổ chức bảo hiểm y tế HMO',
    senses: [['health maintenance organization', 'Health Maintenance Organization']],
  },
  {
    file: 'garden-1920-deductible',
    alt: 'mức tự chi trả',
    senses: [['deductible', 'a clause in an insurance policy that relieves the']],
  },
  {
    file: 'garden-1921-coverage',
    alt: 'phạm vi chi trả',
    senses: [['coverage', 'the extent of the protection provided by insurance']],
  },
  {
    file: 'garden-1922-when-it-comes-to',
    alt: 'nói về chuyện',
    senses: [['when it comes to', 'in terms of, about']],
  },
  {
    file: 'garden-1923-co-pay',
    alt: 'khoản cùng chi trả',
    senses: [['co-pay', 'a payment made everytime a medical service is need']],
  },
  {
    file: 'garden-1924-prescription',
    alt: 'thuốc theo đơn',
    senses: [['prescription', 'the medicine or remedy ordered by a physician for a patient']],
  },
  {
    file: 'garden-1925-exclusion',
    alt: 'mục loại trừ',
    senses: [
      ['exclusion', 'certain services that an insurance company will not cover in the plan'],
    ],
  },
  {
    file: 'garden-1926-healthcare',
    alt: 'chăm sóc sức khỏe',
    senses: [
      [
        'healthcare',
        'the prevention and treatment of illness and the preservation of well-being through the services offered by the health professions',
      ],
    ],
  },
  {
    file: 'garden-1927-premium',
    alt: 'phí bảo hiểm',
    senses: [['premium', 'the amount paid for an insurance policy, often in installments']],
  },
  {
    file: 'garden-1928-coinsurance',
    alt: 'phần đồng chi trả',
    senses: [
      [
        'coinsurance',
        'After the deductible is exceeded, it is when the insured must also pay a percentage of the total cost of services while the insurance company pays the rest. It can be used instead of or in addition to copays.',
      ],
    ],
  },
  {
    file: 'garden-1929-blow-someone-off',
    alt: 'bỏ mặc, xù hẹn',
    senses: [['blow someone off', 'to ignore someone or not appear to an appointment']],
  },
  {
    file: 'garden-1930-challenging',
    alt: 'thử thách mà thú',
    senses: [['challenging', 'difficult in an enjoyable way']],
  },
  {
    file: 'garden-1931-beat',
    alt: 'thắng, hạ',
    senses: [['beat', 'defeat']],
  },
  {
    file: 'garden-1932-hooked',
    alt: 'nghiện rồi',
    senses: [['hooked', 'addicted']],
  },
  {
    file: 'garden-1933-waste',
    alt: 'tốn vô ích',
    senses: [['waste', 'use more than necessary']],
  },
  {
    file: 'garden-1934-strategy',
    alt: 'chiến lược',
    senses: [['strategy', 'a plan to obtain a specific result']],
  },
  {
    file: 'garden-1935-simulation',
    alt: 'mô phỏng',
    senses: [['simulation', 'something that imitates reality to seem real']],
  },
  {
    file: 'garden-1936-real-time',
    alt: 'thời gian thực',
    senses: [['real-time', 'describes when a game is played live']],
  },
  {
    file: 'garden-1937-hardcore',
    alt: 'dốc hết mình',
    senses: [['hardcore', 'being extremely dedicated to something']],
  },
  {
    file: 'garden-1938-to-own',
    alt: 'nghiền đối thủ',
    senses: [['to own', 'to win a battle and take over the enemy in a game']],
  },
  {
    file: 'garden-1939-armistice',
    alt: 'hiệp định đình chiến',
    senses: [['armistice', 'an agreement to stop a war']],
  },
  {
    file: 'garden-1940-treaty',
    alt: 'hiệp ước',
    senses: [['treaty', 'agreement']],
  },
  {
    file: 'garden-1941-commemorate',
    alt: 'tưởng niệm',
    senses: [['commemorate', 'memorize']],
  },
  {
    file: 'garden-1942-flunk',
    alt: 'thi trượt',
    senses: [['flunk', 'fail in exams']],
  },
  {
    file: 'garden-1943-poppy',
    alt: 'hoa anh túc đỏ',
    senses: [
      [
        'poppy',
        'a red flower with a black center that grew on the graves of soldiers who died in WWI, worn to commemorate the dead in Commonwealth countries',
      ],
    ],
  },
  {
    file: 'garden-1944-to-pay-your-respects',
    alt: 'bày tỏ lòng thành kính',
    senses: [['to pay your respects', 'to show respect to someone you are grateful to']],
  },
  {
    file: 'garden-1945-a-moment-of-silence',
    alt: 'một phút mặc niệm',
    senses: [
      [
        'a moment of silence',
        "the time in a Veteran's Day ceremony when everyone is quiet for one minute as they pay their respects",
      ],
    ],
  },
  {
    file: 'garden-1946-salute',
    alt: 'nghi thức chào kính',
    senses: [['salute', 'to pay respect to or to honor by an outward act']],
  },
  {
    file: 'garden-1947-the-last-post',
    alt: 'khúc "The Last Post"',
    senses: [
      [
        'The Last Post',
        'the name of a famous salute, a trumpet solo played at most Remembrance Day ceremonies in Commonwealth countries',
      ],
    ],
  },
  {
    file: 'garden-1948-invest',
    alt: 'đầu tư',
    senses: [['invest', 'spend money on something in order to get back more']],
  },
  {
    file: 'garden-1949-social-security',
    alt: 'An sinh Xã hội',
    senses: [['Social Security', 'a US government program to protect certain groups']],
  },
  {
    file: 'garden-1950-pension',
    alt: 'lương hưu',
    senses: [
      [
        'pension',
        'money paid at regular intervals from the government or a previous employer to a person following retirement or to their surviving dependents',
      ],
    ],
  },
  {
    file: 'garden-1951-disability-income-insurance',
    alt: 'bảo hiểm thu nhập khi mất sức',
    senses: [
      [
        'disability income insurance',
        'financial assistance to people who acquire a disability so that they can maintain a certain income level',
      ],
    ],
  },
  {
    file: 'garden-1952-survivor-benefits',
    alt: 'trợ cấp tuất',
    senses: [['survivor benefits', 'financial assistance for the families of workers who die']],
  },
  {
    file: 'garden-1953-unemployment-benefits-compensation',
    alt: 'trợ cấp thất nghiệp',
    senses: [
      [
        'unemployment benefits/ compensation',
        'payments made to an unemployed worker by the goverment or employer during all or part of the period of unemployment',
      ],
    ],
  },
  {
    file: 'garden-1954-defined-benefit-plan',
    alt: 'gói hưu mức chi cố định',
    senses: [
      [
        'defined benefit plan',
        'a pension plan that pays a defined pension/benefit, but the amount invested may vary',
      ],
    ],
  },
  {
    file: 'garden-1955-defined-contribution-plan',
    alt: 'gói hưu mức góp cố định',
    senses: [
      [
        'defined contribution plan',
        'a pension plan that has a defined amount to invest, but whose pension/benefit depends on the success of those investments',
      ],
    ],
  },
  {
    file: 'garden-1956-interest-rate',
    alt: 'lãi suất',
    senses: [['interest rate', 'percentage of the money paid to you by the bank ou']],
  },
  {
    file: 'garden-1957-general-terms',
    alt: 'điều khoản chung',
    senses: [['general terms', 'common rules listed in an agreement']],
  },
  {
    file: 'garden-1958-calculate',
    alt: 'tính toán',
    senses: [['calculate', 'measure']],
  },
  {
    file: 'garden-1959-credit-score',
    alt: 'điểm tín dụng',
    senses: [['credit score', 'the score given to an individual to determine the']],
  },
  {
    file: 'garden-1960-mortgage',
    alt: 'thế chấp',
    senses: [
      [
        'mortgage',
        'the transfer of an interest in property from a borrower to a lender as a security for a loan of money',
      ],
    ],
  },
  {
    file: 'garden-1961-mortgage-broker',
    alt: 'người môi giới vay thế chấp',
    senses: [
      [
        'mortgage broker',
        'person who finds a lender for a homebuyer and brings them together with the goal of them originating a mortgage loan',
      ],
    ],
  },
  {
    file: 'garden-1962-mortgage-lender-banker',
    alt: 'bên cho vay thế chấp',
    senses: [['mortgage lender/banker', 'originates and services a loan with a borrower']],
  },
  {
    file: 'garden-1963-foreclosure',
    alt: 'việc siết nhà',
    senses: [
      [
        'foreclosure',
        'when a homeowner is unable to make payments on the mortgage so the lender can seize and sell the property as agreed upon in the mortgage contract',
      ],
    ],
  },
  {
    file: 'garden-1964-creditor',
    alt: 'chủ nợ',
    senses: [
      [
        'creditor',
        'someone who extends credit by giving permission for a loan if the borrower promises to pay it back at a later date',
      ],
    ],
  },
  {
    file: 'garden-1965-vain',
    alt: 'tự mê nhan sắc',
    senses: [['vain', 'too proud of good looks']],
  },
  {
    file: 'garden-1966-wrinkle',
    alt: 'nếp nhăn',
    senses: [['wrinkle', 'a fold, ridge or crease in the skin']],
  },
  {
    file: 'garden-1967-botox',
    alt: 'Botox',
    senses: [['Botox', 'a medical protein injected into facial muscles to']],
  },
  {
    file: 'garden-1968-cosmetic-surgery',
    alt: 'phẫu thuật thẩm mỹ',
    senses: [['cosmetic surgery', 'plastic surgery']],
  },
  {
    file: 'garden-1969-breast-implant',
    alt: 'nâng ngực',
    senses: [['breast implant', 'a plastic surgery on breasts to make them bigger']],
  },
  {
    file: 'garden-1970-injection',
    alt: 'mũi tiêm',
    senses: [['injection', 'the act of forcing a fluid into the body by means of a needle']],
  },
  {
    file: 'garden-1971-skin-graft',
    alt: 'ghép da',
    senses: [
      [
        'skin graft',
        'skin removed from a healthy area of the body and placed on an area with damaged skin in order to heal it',
      ],
    ],
  },
  {
    file: 'garden-1972-cosmetic-laser-surgery',
    alt: 'thẩm mỹ bằng laser',
    senses: [['cosmetic laser surgery', 'cosmetic surgery performed with the use of lasers']],
  },
  {
    file: 'garden-5137-station',
    alt: 'nhà ga, trạm',
    senses: [['station', 'a place where trains or buses stop']],
  },
  {
    file: 'garden-5138-driver',
    alt: 'tài xế, người lái xe',
    senses: [['driver', 'a person who drives a vehicle']],
  },
  {
    file: 'garden-5139-expand',
    alt: 'mở rộng',
    senses: [['expand', 'make or become bigger']],
  },
  {
    file: 'garden-5140-soft',
    alt: 'mềm, mềm mại',
    senses: [['soft', 'not hard; smooth to touch']],
  },
  {
    file: 'garden-5141-jump',
    alt: 'nhảy',
    senses: [['jump', 'push yourself off the ground']],
  },
  {
    file: 'garden-5142-confirm',
    alt: 'xác nhận',
    senses: [['confirm', 'say that something is definitely true']],
  },
  {
    file: 'garden-5143-comment',
    alt: 'bình luận, nhận xét',
    senses: [['comment', 'say what you think about something']],
  },
  {
    file: 'garden-5144-balance',
    alt: 'sự cân bằng, thăng bằng',
    senses: [['balance', 'the ability to stay steady']],
  },
  {
    file: 'garden-5145-basis',
    alt: 'cơ sở, theo kiểu',
    senses: [['basis', 'the way or schedule something is done']],
  },
  {
    file: 'garden-5146-fair',
    alt: 'công bằng, hợp lý',
    senses: [['fair', 'treating people equally; reasonable']],
  },
  {
    file: 'garden-5147-excuse',
    alt: 'xin lỗi, thứ lỗi',
    senses: [['excuse', 'politely ask pardon or attention']],
  },
  {
    file: 'garden-5148-survive',
    alt: 'sống sót, vượt qua',
    senses: [['survive', 'continue to live through danger']],
  },
  {
    file: 'garden-5149-property',
    alt: 'tài sản, bất động sản',
    senses: [['property', 'things or land someone owns']],
  },
  {
    file: 'garden-5150-background',
    alt: 'lý lịch, xuất thân, nền tảng',
    senses: [['background', "a person's past experience and education"]],
  },
  {
    file: 'garden-5151-strange',
    alt: 'lạ, kỳ lạ',
    senses: [['strange', 'unusual or odd']],
  },
  {
    file: 'garden-5152-clock',
    alt: 'đồng hồ',
    senses: [['clock', 'a device that shows the time']],
  },
  {
    file: 'garden-5153-perform',
    alt: 'thực hiện, làm',
    senses: [['perform', 'carry out a task or action']],
  },
  {
    file: 'garden-5154-object',
    alt: 'đồ vật, vật thể',
    senses: [['object', 'a thing you can see or touch']],
  },
  {
    file: 'garden-5155-method',
    alt: 'phương pháp, cách',
    senses: [['method', 'a way of doing something']],
  },
  {
    file: 'garden-5156-skin',
    alt: 'da',
    senses: [['skin', 'the outer layer of your body']],
  },
  {
    file: 'garden-5157-discussion',
    alt: 'cuộc thảo luận',
    senses: [['discussion', 'a talk about something']],
  },
  {
    file: 'garden-5158-wood',
    alt: 'gỗ',
    senses: [['wood', 'the hard material from trees']],
  },
  {
    file: 'garden-5159-variety',
    alt: 'sự đa dạng, nhiều loại',
    senses: [['variety', 'many different kinds']],
  },
  {
    file: 'garden-5160-sir',
    alt: 'thưa ông, thưa anh',
    senses: [['sir', 'polite way to address a man']],
  },
  {
    file: 'garden-5161-screen',
    alt: 'màn hình',
    senses: [['screen', 'the flat display on a TV or computer']],
  },
  {
    file: 'garden-5162-spot',
    alt: 'nhận ra, phát hiện',
    senses: [['spot', 'notice or see something']],
  },
  {
    file: 'garden-5163-ability',
    alt: 'khả năng, năng lực',
    senses: [['ability', 'being able to do something']],
  },
  {
    file: 'garden-5164-bird',
    alt: 'con chim',
    senses: [['bird', 'an animal with feathers and wings']],
  },
  {
    file: 'garden-5165-hospital',
    alt: 'bệnh viện',
    senses: [['hospital', 'a place where sick people are treated']],
  },
  {
    file: 'garden-5166-agreement',
    alt: 'sự thỏa thuận, hợp đồng',
    senses: [['agreement', 'a decision or deal both sides accept']],
  },
  {
    file: 'garden-5167-cross',
    alt: 'băng qua, đi qua',
    senses: [['cross', 'go from one side to the other']],
  },
  {
    file: 'garden-5168-sector',
    alt: 'lĩnh vực, ngành',
    senses: [['sector', 'a part of the economy or industry']],
  },
  {
    file: 'garden-5169-shot',
    alt: 'cú ném, cú sút, cú đánh',
    senses: [['shot', 'an attempt to hit or score']],
  },
  {
    file: 'garden-5170-mistake',
    alt: 'lỗi, sai lầm',
    senses: [['mistake', 'something done wrong']],
  },
  {
    file: 'garden-5171-guarantee',
    alt: 'bảo đảm, cam đoan',
    senses: [['guarantee', 'promise that something will happen']],
  },
  {
    file: 'garden-5172-terrible',
    alt: 'tệ, kinh khủng',
    senses: [['terrible', 'very bad']],
  },
  {
    file: 'garden-5173-currently',
    alt: 'hiện tại, hiện nay',
    senses: [['currently', 'at the present time']],
  },
  {
    file: 'garden-5174-movement',
    alt: 'sự chuyển động, cử động',
    senses: [['movement', 'the act of moving']],
  },
  {
    file: 'garden-5175-audience',
    alt: 'khán giả',
    senses: [['audience', 'people watching or listening to a show']],
  },
  {
    file: 'garden-5176-email',
    alt: 'thư điện tử, email',
    senses: [['email', 'a message sent over the internet']],
  },
  {
    file: 'garden-5177-powerful',
    alt: 'mạnh mẽ, có sức mạnh',
    senses: [['powerful', 'very strong']],
  },
  {
    file: 'garden-5178-struggle',
    alt: 'chật vật, gặp khó khăn',
    senses: [['struggle', 'have difficulty doing something']],
  },
  {
    file: 'garden-5179-online',
    alt: 'trên mạng',
    senses: [['online', 'on the internet']],
  },
  {
    file: 'garden-5180-fan',
    alt: 'người hâm mộ',
    senses: [['fan', 'a person who loves a team or star']],
  },
  {
    file: 'garden-5181-twice',
    alt: 'hai lần',
    senses: [['twice', 'two times']],
  },
  {
    file: 'garden-5182-exchange',
    alt: 'đổi, trao đổi',
    senses: [['exchange', 'give something and get another back']],
  },
  {
    file: 'garden-5183-mouth',
    alt: 'miệng',
    senses: [['mouth', 'the part of the face you eat with']],
  },
  {
    file: 'garden-5184-vote',
    alt: 'bỏ phiếu, bầu',
    senses: [['vote', 'choose someone or something officially']],
  },
  {
    file: 'garden-5185-gun',
    alt: 'súng',
    senses: [['gun', 'a weapon that fires bullets']],
  },
  {
    file: 'garden-5186-square',
    alt: 'hình vuông; vuông',
    senses: [['square', 'a shape with four equal sides']],
  },
  {
    file: 'garden-5187-somewhere',
    alt: 'ở đâu đó, đâu đó',
    senses: [['somewhere', 'in or to some place']],
  },
  {
    file: 'garden-5188-category',
    alt: 'loại, hạng mục',
    senses: [['category', 'a group of similar things']],
  },
  {
    file: 'garden-5189-presentation',
    alt: 'bài thuyết trình',
    senses: [['presentation', 'a talk showing information to a group']],
  },
  {
    file: 'garden-5190-invite',
    alt: 'mời',
    senses: [['invite', 'ask someone to come to an event']],
  },
  {
    file: 'garden-5191-ourselves',
    alt: 'chính chúng ta, bản thân mình',
    senses: [['ourselves', 'us, used after we']],
  },
  {
    file: 'garden-5192-weapon',
    alt: 'vũ khí',
    senses: [['weapon', 'something used to hurt or kill']],
  },
  {
    file: 'garden-5193-element',
    alt: 'yếu tố, thành phần',
    senses: [['element', 'one part of something']],
  },
  {
    file: 'garden-5194-advance',
    alt: 'tiến lên, tiến bộ',
    senses: [['advance', 'move forward or make progress']],
  },
  {
    file: 'garden-5195-winter',
    alt: 'mùa đông',
    senses: [['winter', 'the coldest season of the year']],
  },
  {
    file: 'garden-5196-lunch',
    alt: 'bữa trưa',
    senses: [['lunch', 'the meal in the middle of the day']],
  },
  {
    file: 'garden-5197-advice',
    alt: 'lời khuyên',
    senses: [['advice', 'an opinion about what someone should do']],
  },
  {
    file: 'garden-5198-limit',
    alt: 'giới hạn',
    senses: [['limit', 'the greatest amount allowed or possible']],
  },
  {
    file: 'garden-5199-grade',
    alt: 'lớp (năm học)',
    senses: [['grade', 'a school year level']],
  },
  {
    file: 'garden-5200-refer',
    alt: 'nhắc đến, ám chỉ',
    senses: [['refer', 'mention or talk about']],
  },
  {
    file: 'garden-3025-abortion',
    alt: 'phá thai',
    senses: [['abortion', 'the termination of a pregnancy']],
  },
  {
    file: 'garden-3026-planned-parenthood',
    alt: 'tổ chức Planned Parenthood',
    senses: [['planned parenthood', 'a clinic in America which deals with sexually active adults']],
  },
  {
    file: 'garden-3027-syphillis',
    alt: 'bệnh giang mai',
    senses: [['syphillis', 'one form of a sexually transmitted disease']],
  },
  {
    file: 'garden-3028-penicillum',
    alt: 'penicillin',
    senses: [['penicillum', 'an anti-biotic used to treat syphillis']],
  },
  {
    file: 'garden-3050-womb',
    alt: 'tử cung',
    senses: [['womb', 'the uterus of the human female']],
  },
  {
    file: 'garden-3051-ovulation',
    alt: 'sự rụng trứng',
    senses: [['ovulation', 'the discharge of a mature ovum from the ovary']],
  },
  {
    file: 'garden-3052-ejaculation',
    alt: 'sự xuất tinh',
    senses: [['ejaculation', 'the discharge of semen by the male reproductive organs']],
  },
  {
    file: 'garden-3053-embryo',
    alt: 'phôi',
    senses: [['embryo', 'in humans, the young in the early stages of development within the womb']],
  },
  {
    file: 'garden-3055-urethra',
    alt: 'niệu đạo',
    senses: [['urethra', 'the part of the male anatomy which transports semen']],
  },
  {
    file: 'garden-3056-vas-deferens',
    alt: 'ống dẫn tinh',
    senses: [['vas deferens', 'the specific tube which semen travel through']],
  },
  {
    file: 'garden-3057-scrotum',
    alt: 'bìu',
    senses: [['scrotum', 'a pouch with holds the testes']],
  },
  {
    file: 'garden-3058-pre-menstrual-syndrome',
    alt: 'hội chứng tiền kinh nguyệt',
    senses: [
      [
        'pre menstrual syndrome',
        "a disorder during a woman's menstrual cycle characterized by depression and stomach cramps",
      ],
    ],
  },
  {
    file: 'garden-3059-vagina',
    alt: 'âm đạo',
    senses: [['vagina', 'the female reproductive organ']],
  },
  {
    file: 'garden-1973-stretch-mark',
    alt: 'vết rạn da',
    senses: [['stretch mark', 'skin with off-colour scars caused by rapid stretching of the skin']],
  },
  {
    file: 'garden-1974-chemical-peel',
    alt: 'lột da bằng hóa chất',
    senses: [
      [
        'chemical peel',
        'a chemical solution used on the face that causes dead skin to fall off in order to improve the texture of the skin',
      ],
    ],
  },
  {
    file: 'garden-1975-grip',
    alt: 'nắm chắc',
    senses: [['grip', 'hold, reach']],
  },
  {
    file: 'garden-1976-clutch',
    alt: 'bàn đạp ly hợp',
    senses: [['clutch', 'the pedal that you press before you change gear']],
  },
  {
    file: 'garden-1977-sidewalk',
    alt: 'lề đường',
    senses: [['sidewalk', 'the part of the road where people walk']],
  },
  {
    file: 'garden-1978-steering-wheel',
    alt: 'vô lăng',
    senses: [['steering wheel', 'the wheel which the driver holds in a car']],
  },
  {
    file: 'garden-1979-pull-over',
    alt: 'tạt vào lề',
    senses: [['pull over', 'to move a car to the side of the road and stop']],
  },
  {
    file: 'garden-1980-seatbelt',
    alt: 'dây an toàn',
    senses: [
      [
        'seatbelt',
        'a belt in a car fastened around the midsection to keep the person safely secured against the seat',
      ],
    ],
  },
  {
    file: 'garden-1981-speed-limit',
    alt: 'giới hạn tốc độ',
    senses: [['speed limit', 'the maximum speed allowed on the road']],
  },
  {
    file: 'garden-1982-intersection',
    alt: 'giao lộ',
    senses: [['intersection', 'a place where two or more major roads meet']],
  },
  {
    file: 'garden-1983-traffic-light',
    alt: 'đèn giao thông',
    senses: [
      [
        'traffic light',
        'a set of electrically operated signal lights used to direct or control traffic at intersections',
      ],
    ],
  },
  {
    file: 'garden-1984-yield-sign',
    alt: 'biển nhường đường',
    senses: [
      [
        'yield sign',
        'a road sign in the shape of an upside-down triangle, meaning to slow down and prepare to stop if necessary',
      ],
    ],
  },
  {
    file: 'garden-1985-mashed-potatoes',
    alt: 'khoai tây nghiền',
    senses: [
      ['mashed potatoes', 'potatoes that are boiled and mashed, often with milk and butter'],
    ],
  },
  {
    file: 'garden-1986-gravy',
    alt: 'nước sốt thịt',
    senses: [['gravy', 'brown sauce made from the fat and juices of cooking meat']],
  },
  {
    file: 'garden-1987-stuffing',
    alt: 'nhân nhồi',
    senses: [
      [
        'stuffing',
        'a mixture made of bread, herbs, etc. that has been stuffed inside a turkey and cooked with the turkey',
      ],
    ],
  },
  {
    file: 'garden-1988-apple-cider',
    alt: 'nước táo ép',
    senses: [
      [
        'apple cider',
        'an unfiltered, unsweetened, and non-alcoholic drink made of apple juice, sometimes with spices such as cinnamon',
      ],
    ],
  },
  {
    file: 'garden-1989-corn-on-the-cob',
    alt: 'bắp nguyên trái',
    senses: [['corn on the cob', 'corn still on the ear that has been boiled or grilled']],
  },
  {
    file: 'garden-1990-settle-down',
    alt: 'bình tĩnh lại',
    senses: [['settle down', 'relax']],
  },
  {
    file: 'garden-1991-rip-off',
    alt: 'vụ chặt giá',
    senses: [['rip-off', 'the act of overcharging']],
  },
  {
    file: 'garden-1992-handle',
    alt: 'chịu được, xử được',
    senses: [['handle', 'deal with']],
  },
  {
    file: 'garden-1993-throw-up',
    alt: 'nôn',
    senses: [['throw up', 'vomit']],
  },
  {
    file: 'garden-1994-amusement',
    alt: 'sự giải trí',
    senses: [['amusement', 'entertainment']],
  },
  {
    file: 'garden-1995-loop-the-loop',
    alt: 'vòng lộn ngược',
    senses: [['loop-the-loop', 'a complete vertical loop']],
  },
  {
    file: 'garden-1996-steep',
    alt: 'dốc dựng',
    senses: [['steep', 'having a slope that is almost vertical']],
  },
  {
    file: 'garden-1997-lineup',
    alt: 'hàng người chờ',
    senses: [['lineup', 'a line of people waiting their turn']],
  },
  {
    file: 'garden-1998-safety-lap-bar',
    alt: 'thanh chắn an toàn',
    senses: [
      [
        'safety/lap bar',
        "a bar that goes across a passenger's lap in order to keep them from falling out of the car",
      ],
    ],
  },
  {
    file: 'garden-1999-harness',
    alt: 'dây đai an toàn',
    senses: [
      [
        'harness',
        "straps or a metal restraint that fit around a passenger's shoulders and mid-section in order to keep them from falling out of the car",
      ],
    ],
  },
  {
    file: 'garden-2000-wedding-party',
    alt: 'đoàn nhà cưới',
    senses: [['wedding party', 'a party of people at a wedding']],
  },
  {
    file: 'garden-5201-revenue',
    alt: 'doanh thu',
    senses: [['revenue', 'money a business earns']],
  },
  {
    file: 'garden-5202-successful',
    alt: 'thành công',
    senses: [['successful', 'achieving what you wanted']],
  },
  {
    file: 'garden-4753-doubt',
    alt: 'nghi ngờ, không chắc',
    senses: [['doubt', 'think something is unlikely']],
  },
  {
    file: 'garden-4754-manage',
    alt: 'xoay xở được, làm được',
    senses: [['manage', 'succeed in doing something difficult']],
  },
  {
    file: 'garden-4755-song',
    alt: 'bài hát',
    senses: [['song', 'music with words that you sing']],
  },
  {
    file: 'garden-4756-match',
    alt: 'trận đấu',
    senses: [['match', 'a sports game between two sides']],
  },
  {
    file: 'garden-4757-available',
    alt: 'có sẵn, còn (hàng, chỗ)',
    senses: [['available', 'able to be used or got']],
  },
  {
    file: 'garden-4758-dinner',
    alt: 'bữa tối',
    senses: [['dinner', 'the main meal of the evening']],
  },
  {
    file: 'garden-4759-promise',
    alt: 'hứa',
    senses: [['promise', 'say you will surely do something']],
  },
  {
    file: 'garden-4760-accept',
    alt: 'chấp nhận, nhận lời',
    senses: [['accept', 'agree to take or say yes to']],
  },
  {
    file: 'garden-4761-financial',
    alt: '(thuộc về) tài chính',
    senses: [['financial', 'relating to money']],
  },
  {
    file: 'garden-4762-trouble',
    alt: 'rắc rối, khó khăn',
    senses: [['trouble', 'problems or difficulty']],
  },
  {
    file: 'garden-4763-message',
    alt: 'tin nhắn, lời nhắn',
    senses: [['message', 'a short piece of written or spoken information']],
  },
  {
    file: 'garden-4764-weekend',
    alt: 'cuối tuần',
    senses: [['weekend', 'Saturday and Sunday']],
  },
  {
    file: 'garden-4765-quickly',
    alt: 'nhanh, nhanh chóng',
    senses: [['quickly', 'fast; in a short time']],
  },
  {
    file: 'garden-4766-private',
    alt: 'riêng, riêng tư',
    senses: [['private', 'for one person or group only']],
  },
  {
    file: 'garden-4767-difference',
    alt: 'sự khác biệt, chênh lệch',
    senses: [['difference', 'the way things are not the same']],
  },
  {
    file: 'garden-4768-completely',
    alt: 'hoàn toàn',
    senses: [['completely', 'totally; in every way']],
  },
  {
    file: 'garden-4769-tax',
    alt: 'thuế',
    senses: [['tax', 'money paid to the government']],
  },
  {
    file: 'garden-4770-draw',
    alt: 'vẽ',
    senses: [['draw', 'make a picture with a pen or pencil']],
  },
  {
    file: 'garden-4771-model',
    alt: 'mẫu, đời (xe, máy)',
    senses: [['model', 'a particular type of a product']],
  },
  {
    file: 'garden-4772-tree',
    alt: 'cây',
    senses: [['tree', 'a tall plant with a trunk and branches']],
  },
  {
    file: 'garden-4773-recommend',
    alt: 'gợi ý, giới thiệu',
    senses: [['recommend', 'suggest something as good']],
  },
  {
    file: 'garden-4774-clothes',
    alt: 'quần áo',
    senses: [['clothes', 'things you wear']],
  },
  {
    file: 'garden-4775-explain',
    alt: 'giải thích',
    senses: [['explain', 'make something clear or easy to understand']],
  },
  {
    file: 'garden-4776-holiday',
    alt: 'ngày lễ, kỳ nghỉ',
    senses: [['holiday', "a special day when people don't work"]],
  },
  {
    file: 'garden-4777-press',
    alt: 'nhấn, bấm',
    senses: [['press', 'push with your finger']],
  },
  {
    file: 'garden-4778-letter',
    alt: 'thư, lá thư',
    senses: [['letter', 'a written message sent to someone']],
  },
  {
    file: 'garden-4779-leader',
    alt: 'người lãnh đạo, người dẫn đầu',
    senses: [['leader', 'a person or group in charge or in first place']],
  },
  {
    file: 'garden-4780-street',
    alt: 'đường phố, phố',
    senses: [['street', 'a road in a town or city']],
  },
  {
    file: 'garden-4781-excite',
    alt: 'làm háo hức, làm phấn khích',
    senses: [['excite', 'make someone feel happy and eager']],
  },
  {
    file: 'garden-4782-death',
    alt: 'cái chết',
    senses: [['death', 'the end of life']],
  },
  {
    file: 'garden-4783-regard',
    alt: 'coi là, xem như',
    senses: [['regard', 'think of in a certain way']],
  },
  {
    file: 'garden-4784-voice',
    alt: 'giọng, giọng nói',
    senses: [['voice', 'the sound you make when you speak']],
  },
  {
    file: 'garden-4785-pound',
    alt: 'pao (đơn vị cân)',
    senses: [['pound', 'a unit of weight, about 454 grams']],
  },
  {
    file: 'garden-4786-involve',
    alt: 'bao gồm, liên quan đến',
    senses: [['involve', 'include as a necessary part']],
  },
  {
    file: 'garden-4787-period',
    alt: 'khoảng thời gian, giai đoạn',
    senses: [['period', 'a length of time']],
  },
  {
    file: 'garden-4788-mile',
    alt: 'dặm',
    senses: [['mile', 'a distance of about 1.6 km']],
  },
  {
    file: 'garden-4789-accord',
    alt: 'theo (according to)',
    senses: [['accord', "as said by (in 'according to')"]],
  },
  {
    file: 'garden-4790-oil',
    alt: 'dầu',
    senses: [['oil', 'a thick liquid used in cooking or as fuel']],
  },
  {
    file: 'garden-4791-education',
    alt: 'giáo dục, học vấn',
    senses: [['education', 'teaching and learning, especially at school']],
  },
  {
    file: 'garden-4792-production',
    alt: 'sự sản xuất',
    senses: [['production', 'making goods in large amounts']],
  },
  {
    file: 'garden-4793-contract',
    alt: 'hợp đồng',
    senses: [['contract', 'a written legal agreement']],
  },
  {
    file: 'garden-4794-weight',
    alt: 'cân nặng, trọng lượng',
    senses: [['weight', 'how heavy someone or something is']],
  },
  {
    file: 'garden-4795-national',
    alt: '(thuộc) quốc gia, toàn quốc',
    senses: [['national', 'of or for a whole country']],
  },
  {
    file: 'garden-4796-stick',
    alt: 'giữ đúng, bám theo',
    senses: [['stick', 'keep to a plan or promise (stick to)']],
  },
  {
    file: 'garden-4797-general',
    alt: 'chung, tổng quát',
    senses: [['general', 'not detailed; overall']],
  },
  {
    file: 'garden-4798-recently',
    alt: 'gần đây, mới đây',
    senses: [['recently', 'not long ago']],
  },
  {
    file: 'garden-4799-degree',
    alt: 'bằng (đại học)',
    senses: [['degree', 'a qualification from a university']],
  },
  {
    file: 'garden-4800-security',
    alt: 'an ninh, bảo vệ',
    senses: [['security', 'protection from danger or crime']],
  },
  {
    file: 'garden-4801-recent',
    alt: 'gần đây',
    senses: [['recent', 'happening a short time ago']],
  },
  {
    file: 'garden-4802-trade',
    alt: 'buôn bán, giao dịch',
    senses: [['trade', 'buy and sell goods or money']],
  },
  {
    file: 'garden-4803-purpose',
    alt: 'mục đích',
    senses: [['purpose', 'the reason for doing something']],
  },
  {
    file: 'garden-4804-conference',
    alt: 'hội nghị, hội thảo',
    senses: [['conference', 'a large formal meeting on a subject']],
  },
  {
    file: 'garden-4805-realize',
    alt: 'nhận ra',
    senses: [['realize', 'suddenly understand or notice']],
  },
  {
    file: 'garden-4806-college',
    alt: 'trường đại học, cao đẳng',
    senses: [['college', 'a school for study after high school']],
  },
  {
    file: 'garden-4807-single',
    alt: 'đơn, một',
    senses: [['single', 'only one; for one person']],
  },
  {
    file: 'garden-4808-extra',
    alt: 'thêm',
    senses: [['extra', 'more than usual']],
  },
  {
    file: 'garden-4809-notice',
    alt: 'để ý, nhận thấy',
    senses: [['notice', 'see or become aware of']],
  },
  {
    file: 'garden-4810-war',
    alt: 'chiến tranh',
    senses: [['war', 'fighting between countries']],
  },
  {
    file: 'garden-4811-organize',
    alt: 'sắp xếp, tổ chức',
    senses: [['organize', 'arrange or plan things in order']],
  },
  {
    file: 'garden-4812-material',
    alt: 'chất liệu, vật liệu',
    senses: [['material', 'what something is made from']],
  },
  {
    file: 'garden-4813-warm',
    alt: 'ấm, ấm áp',
    senses: [['warm', 'pleasantly a little hot']],
  },
  {
    file: 'garden-4814-middle',
    alt: 'giữa, chính giữa',
    senses: [['middle', 'the center point or part']],
  },
  {
    file: 'garden-4815-bar',
    alt: 'quán bar, quán rượu',
    senses: [['bar', 'a place where people buy and drink alcohol']],
  },
  {
    file: 'garden-4816-attention',
    alt: 'sự chú ý',
    senses: [['attention', 'watching, listening or thinking carefully']],
  },
]

const bySense = new Map<string, Illustration>()
for (const { file, alt, senses } of illustrations) {
  for (const [word, definition] of senses) {
    bySense.set(vocabKey(word, definition), { file, alt })
  }
}

export function findFlashcardIllustration(
  word: string,
  definition: string,
): Illustration | undefined {
  return bySense.get(vocabKey(word, definition))
}

// Used by Vite to publish independently cacheable lookup buckets.
export function flashcardIllustrationEntries() {
  return bySense.entries()
}
