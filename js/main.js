/**
 * Hanoi Editorial Website - Unified Vanilla JS Controller
 * Powers Homepage Hero/Carousel, 9 Landmarks, Culture & 12 Dishes, Real Leaflet Hanoi Map, and Contact Form.
 */

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';

const DESTINATIONS = {
  'hoan-kiem': {
    num: '01',
    index: '01 · Biểu tượng Thủ đô',
    title: 'Hồ Hoàn Kiếm & Đền Ngọc Sơn',
    english: 'Hoan Kiem Lake & The Huc Bridge',
    district: 'Trung tâm Quận Hoàn Kiếm',
    timing: '07:00 – 10:00 (Ngày 01 Sáng)',
    day: 'day1',
    coords: [21.0287, 105.8524],
    founded: 'Thế kỷ XV (Lê Thái Tổ) · Đền Ngọc Sơn xây 1841, tu bổ lớn năm 1865',
    significance: 'Di tích Lịch sử & Danh lam Thắng cảnh Quốc gia đặc biệt (2013)',
    image: '/images/real/hoan_kiem.jpg',
    alt: 'Ảnh chụp thực tế Cầu Thê Húc đỏ bắc qua Hồ Hoàn Kiếm, Hà Nội',
    summary:
      'Xưa vốn là một khúc uốn cổ của sông Hồng mang tên hồ Lục Thủy, nơi đây gắn liền với truyền thuyết vua Lê Lợi sau khi đánh thắng giặc Minh đã hoàn trả thanh bảo kiếm Thuận Thiên cho Rùa Vàng vào thế kỷ XV, từ đó mang danh xưng Hồ Hoàn Kiếm.',
    historyNote:
      'Năm 1865, danh sĩ Nguyễn Văn Siêu chủ trì tu bổ cụm kiến trúc Tháp Bút – Đài Nghiên – Cầu Thê Húc và Trấn Ba Đình. Giữa mặt hồ là Tháp Rùa ba tầng mang dáng vẻ giao thoa kiến trúc bản địa và vòm cuốn phương Tây cuối thế kỷ XIX.',
    highlights: [
      'Cụm Tháp Bút viết ba chữ "Tả Thanh Thiên" (Viết lên trời xanh) bằng đá tự nhiên.',
      'Cầu Thê Húc 15 nhịp gỗ sơn son cong hình con tôm dẫn ra đảo Ngọc.',
      'Điện thờ Văn Xương Đế Quân và Hưng Đạo Đại Vương Trần Quốc Tuấn trong Đền Ngọc Sơn.',
    ],
    tip: 'Cuối tuần tuyến phố quanh hồ trở thành không gian đi bộ hoàn toàn yên bình.',
    address: 'Khu vực trung tâm Quận Hoàn Kiếm, Hà Nội',
    hours: 'Không gian ven hồ mở cả ngày; Đền Ngọc Sơn đón khách ban ngày (nên kiểm tra giờ mở cửa chính thức trước khi đến).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hoan+Kiem+Lake+Hanoi',
    source: 'Cổng thông tin Du lịch Hà Nội (hanoigo.hanoi.gov.vn)',
  },
  'old-quarter': {
    num: '02',
    index: '02 · Di sản Đô thị',
    title: 'Phố Cổ Hà Nội – 36 Phố Phường',
    english: 'Hanoi Old Quarter & O Quan Chuong Gate',
    district: '36 Phố Phường · Hoàn Kiếm',
    timing: '10:30 – 13:30 & Tối (Ngày 01)',
    day: 'day1',
    coords: [21.0361, 105.8526],
    founded: 'Hình thành từ thế kỷ XI (Lý – Trần) · Ô Quan Chưởng dựng năm 1749',
    significance: 'Di tích Lịch sử Quốc gia (2004) · Quần thể Đô thị Thị dân Truyền thống',
    image: '/images/real/o_quan_chuong.jpg',
    alt: 'Ảnh chụp thực tế Ô Quan Chưởng – cửa ô cổ kính của khu Phố Cổ Hà Nội',
    summary:
      'Hình thành ngoài vòng Hoàng Thành từ thời Lý – Trần bên bến sông Hồng, khu vực từng mang tên Kẻ Chợ nơi các phường thợ thủ công từ đồng bằng Bắc Bộ quy tụ lập phố buôn bán theo từng mặt hàng: Hàng Bạc, Hàng Đào, Hàng Mã, Lãn Ông.',
    historyNote:
      'Trải qua nhiều thế kỷ, khu phố vẫn bảo tồn được mô hình nhà ống mặt tiền hẹp nhưng chiều sâu kéo dài nhiều lớp giếng trời lấy sáng, xen kẽ đình làng thờ tổ nghề và cửa Ô Quan Chưởng (Ô Đông Hà) dựng năm Cảnh Hưng thứ 10 (1749).',
    highlights: [
      'Ô Quan Chưởng — cửa ô duy nhất trong 21 cửa ô xưa của thành Thăng Long còn nguyên vẹn.',
      'Nhà cổ 87 Mã Mây phục dựng nguyên bản nếp sinh hoạt gia đình thương nhân Hà Nội xưa.',
      'Đình Kim Ngân (42 Hàng Bạc) nơi thờ tổ bách nghệ và lưu giữ nghề chạm bạc truyền thống.',
    ],
    tip: 'Nên đi bộ chậm qua Hàng Bạc – Hàng Buồm – Ô Quan Chưởng để quan sát kiến trúc nhà ống cổ.',
    address: 'Phía Bắc Hồ Hoàn Kiếm, Quận Hoàn Kiếm, Hà Nội',
    hours: 'Tham quan tự do cả ngày; phố đi bộ mở vào tối thứ Sáu đến Chủ Nhật.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=O+Quan+Chuong+Hanoi',
    source: 'Cục Du lịch Quốc gia Việt Nam (vietnam.travel)',
  },
  'van-mieu': {
    num: '03',
    index: '03 · Hiếu học Ngàn năm',
    title: 'Văn Miếu – Quốc Tử Giám',
    english: 'Temple of Literature',
    district: 'Số 58 Quốc Tử Giám · Đống Đa',
    timing: '14:30 – 16:30 (Ngày 01 Chiều)',
    day: 'day1',
    coords: [21.0276, 105.8355],
    founded: 'Văn Miếu xây năm 1070 (Lý Thánh Tông) · Quốc Tử Giám lập năm 1076',
    significance: 'Di tích Quốc gia đặc biệt · 82 Bia Tiến sĩ là Di sản Tư liệu Thế giới UNESCO (2011)',
    image: '/images/real/van_mieu.jpg',
    alt: 'Ảnh chụp thực tế Khuê Văn Các soi bóng trên Giếng Thiên Quang tại Văn Miếu Quốc Tử Giám',
    summary:
      'Khởi dựng vào năm Canh Tuất (1070) dưới triều Lý Thánh Tông và mở Quốc Tử Giám năm 1076 để đào tạo nhân tài cho triều đình, nơi đây trở thành trường đại học đầu tiên trong lịch sử Việt Nam suốt hơn bảy thế kỷ.',
    historyNote:
      'Quần thể bố cục theo năm lớp sân truyền thống dẫn từ Văn Miếu Môn vào Giếng Thiên Quang, Khuê Văn Các (xây năm 1805 tượng trưng cho sao Khuê tỏa sáng văn học), khu điện Đại Thành và đền Khải Thánh tôn vinh Chu Văn An.',
    highlights: [
      '82 tấm bia đá đặt trên lưng rùa ghi danh 1.304 vị Tiến sĩ các khoa thi từ năm 1442 đến 1779.',
      'Khuê Văn Các — biểu tượng kiến trúc chính thức của Thủ đô Hà Nội.',
      'Tượng danh sư Chu Văn An và không gian trải nghiệm đêm "Tinh hoa Đạo học".',
    ],
    tip: 'Nắng xiên buổi chiều rọi qua Khuê Văn Các và Giếng Thiên Quang rất đẹp để chụp ảnh.',
    address: 'Số 58 Phố Quốc Tử Giám, Quận Đống Đa, Hà Nội',
    hours: 'Tham khảo khung giờ ban ngày (vui lòng xác minh giờ mở cửa chính thức trước khi tham quan).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Temple+of+Literature+Hanoi',
    source: 'Cổng thông tin Du lịch Hà Nội (hanoigo.hanoi.gov.vn)',
  },
  'thang-long': {
    num: '04',
    index: '04 · Di sản Thế giới UNESCO',
    title: 'Hoàng Thành Thăng Long',
    english: 'Imperial Citadel of Thang Long',
    district: '19C Hoàng Diệu · Ba Đình',
    timing: '08:30 – 11:00 (Ngày 02 Sáng)',
    day: 'day2',
    coords: [21.0352, 105.8402],
    founded: 'Khởi lập năm 1010 (Lý Thái Tổ) trên nền thành Đại La thế kỷ VII–IX',
    significance: 'Di sản Văn hóa Thế giới UNESCO (2010) · Di tích Quốc gia đặc biệt',
    image: '/images/real/thang_long_citadel.jpg',
    alt: 'Ảnh chụp thực tế Đoan Môn thuộc Khu di tích trung tâm Hoàng Thành Thăng Long, Hà Nội',
    summary:
      'Trung tâm quyền lực chính trị liên tục suốt hơn 1.300 năm lịch sử của các triều đại Lý, Trần, Lê Sơ, Mạc, Lê Trung Hưng và thành Hà Nội thời Nguyễn — hiện tượng hiếm có trong lịch sử các kinh đô châu Á.',
    historyNote:
      'Cuộc khai quật khảo cổ học tại 18 Hoàng Diệu (từ năm 2002) đã phát lộ hàng triệu hiện vật gốm sứ ngự dụng, lá đề chim phượng, giếng cổ và móng cột cung điện chồng xếp qua nhiều tầng địa tầng không gián đoạn.',
    highlights: [
      'Đoan Môn — cổng thành vòm cuốn bằng đá và gạch vồ còn nguyên dấu ấn thế kỷ XV–XIX.',
      'Nền Điện Kính Thiên với đôi rồng đá chạm khắc tinh xảo niên đại năm 1467 thời Lê Thánh Tông.',
      'Hầm D67 và Khu khảo cổ 18 Hoàng Diệu nơi đọc trực tiếp mặt cắt địa tầng nghìn năm.',
    ],
    tip: 'Có thể kết hợp đi bộ sang Chùa Một Cột cách đó khoảng 10 phút qua đường Bắc Sơn.',
    address: 'Số 19C Hoàng Diệu, Quận Ba Đình, Hà Nội',
    hours: 'Tham khảo mở cửa ban ngày trừ thứ Hai (kiểm tra lịch đón khách chính thức trước khi đi).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Imperial+Citadel+of+Thang+Long+Hanoi',
    source: 'Cổng thông tin Du lịch Hà Nội (hanoigo.hanoi.gov.vn)',
  },
  'st-joseph': {
    num: '05 · Kiến trúc Gothic Phố cổ',
    title: 'Nhà Thờ Lớn Hà Nội',
    english: "St. Joseph's Cathedral",
    district: '40 Nhà Chung · Hoàn Kiếm',
    timing: '16:45 – 17:30 (Ngày 01 Chiều)',
    day: 'day1',
    coords: [21.0288, 105.8490],
    founded: 'Khởi công năm 1884 · Khánh thành dịp Giáng Sinh năm 1886',
    significance: 'Nhà thờ Chính tòa Tổng Giáo phận Hà Nội · Di sản Kiến trúc Đô thị Cuối thế kỷ XIX',
    image: '/images/real/st_joseph_cathedral.jpg',
    alt: 'Ảnh chụp thực tế mặt tiền Nhà Thờ Lớn Hà Nội với hai tháp chuông cổ kính',
    summary:
      'Được Giám mục Paul-François Puginier khởi xướng xây dựng trên khu đất từng thuộc chùa Báo Thiên thời Lý, Nhà thờ Lớn Hà Nội mô phỏng kiến trúc Gothic của Nhà thờ Đức Bà Paris nhưng sử dụng hoàn toàn vật liệu địa phương.',
    historyNote:
      'Các bức tường cao gần 31,5m của hai tháp chuông được xây bằng gạch đất nung, trát giấy bồi trộn mật mía và vôi vữa cổ truyền Việt Nam — tạo nên lớp rêu phong sẫm màu trầm mặc, tương phản thú vị với cửa kính màu rực rỡ bên trong.',
    highlights: [
      'Hai tháp chuông vuông cao 31,5m với năm quả chuông đồng lớn đúc tại Pháp năm 1888.',
      'Hệ thống cửa sổ hoa hồng bằng kính màu và cung thánh chạm trổ sơn son thếp vàng truyền thống Việt.',
      'Quảng trường Nhà Chung với tán xà cừ cổ thụ — điểm hẹn văn hóa quen thuộc của người Hà Nội.',
    ],
    tip: 'Ghé phố Ấu Triệu – Nhà Chung lúc chiều muộn để thưởng thức không gian kiến trúc bên hàng xà cừ.',
    address: 'Số 40 Phố Nhà Chung, Quận Hoàn Kiếm, Hà Nội',
    hours: 'Chiêm ngưỡng kiến trúc bên ngoài cả ngày; giờ mở cửa bên trong tùy theo lịch lễ nhà thờ.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=St+Joseph+Cathedral+Hanoi',
    source: 'Cục Du lịch Quốc gia Việt Nam (vietnam.travel)',
  },
  'opera-house': {
    num: '06 · Kiến trúc Tân Cổ điển',
    title: 'Nhà Hát Lớn Hà Nội',
    english: 'Hanoi Opera House',
    district: 'Số 1 Tràng Tiền · Hoàn Kiếm',
    timing: '19:00 – 20:00 (Ngày 01 Tối)',
    day: 'day1',
    coords: [21.0243, 105.8576],
    founded: 'Khởi công ngày 7/6/1901 · Hoàn thành năm 1911 (10 năm xây dựng)',
    significance: 'Di tích Kiến trúc Nghệ thuật & Lịch sử Quốc gia (2011)',
    image: '/assets/aistudio/1e5e3c28801daab4c17adf8caf50e259_2cf43e4f.jpg',
    alt: 'Ảnh chụp thực tế Nhà Hát Lớn Hà Nội rực sáng tại Quảng trường Cách mạng Tháng Tám',
    summary:
      'Do hai kiến trúc sư Broyer và Harlay thiết kế lấy cảm hứng từ Opéra Garnier tại Paris, công trình mất một thập kỷ thi công trên vùng đầm lầy xưa của làng Thạch Tần với hơn 35.000 cọc tre đóng sâu gia cố nền móng.',
    historyNote:
      'Không chỉ là thánh đường nghệ thuật hàn lâm với khán phòng 598 ghế bọc nhung đỏ và phòng gương mạ vàng, ban công tầng hai Nhà Hát Lớn còn là nơi diễn ra cuộc mít-tinh lịch sử ngày 17/8/1945 và nhiều kỳ họp đầu tiên của Quốc hội khóa I.',
    highlights: [
      'Mặt tiền Tân Cổ điển kết hợp thức cột Ionic, Corinthian và mái vòm lợp ngói đá phiến đen nhập từ Pháp.',
      'Cầu thang chữ T lát đá cẩm thạch Ý dẫn lên Phòng Gương trang trọng.',
      'Quảng trường Cách mạng Tháng Tám mở rộng — tâm điểm trục cảnh quan phố Tràng Tiền.',
    ],
    tip: 'Từ Hồ Hoàn Kiếm chỉ mất 5 phút đi bộ xuôi theo phố Tràng Tiền rợp bóng cây.',
    address: 'Số 1 Phố Tràng Tiền, Quận Hoàn Kiếm, Hà Nội',
    hours: 'Tham quan mặt tiền tự do; vào khán phòng theo lịch biểu diễn hoặc tour tham quan chính thức.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hanoi+Opera+House',
    source: 'Cổng thông tin Du lịch Hà Nội (hanoigo.hanoi.gov.vn)',
  },
  'long-bien': {
    num: '07 · Chứng nhân Sông Hồng',
    title: 'Cầu Long Biên',
    english: 'Long Bien Historical Bridge',
    district: 'Rìa Đông Phố Cổ · Sông Hồng',
    timing: '06:00 – 07:30 (Bình minh / Chiều muộn)',
    day: 'day2',
    coords: [21.0434, 105.8594],
    founded: 'Khởi công năm 1899 · Khánh thành ngày 28/2/1902 (mang tên cũ Cầu Doumer)',
    significance: 'Cây cầu thép đầu tiên bắc qua Sông Hồng · Chứng nhân Kiến trúc & Lịch sử Thế kỷ XX',
    image: '/assets/aistudio/5ca6953293e85f9a2250cc51001466fe_77f184da.jpg',
    alt: 'Đoàn tàu chạy qua nhịp cầu thép cổ kính trên Cầu Long Biên bắc qua Sông Hồng',
    summary:
      'Được chế tạo và lắp dựng bởi hãng Daydé & Pillé (Paris) từ năm 1899 đến 1902 với tổng chiều dài ban đầu 2.290m, Cầu Long Biên từng là một trong những cây cầu thép dầm hẫng lớn nhất châu Á đầu thế kỷ XX.',
    historyNote:
      'Trên phần đỉnh trụ cầu đến nay vẫn giữ dòng chữ khắc tên hãng xây dựng năm 1899. Cây cầu đi ngược chiều lưu thông (bên trái) là nét độc đáo còn lưu lại từ quy chuẩn đường sắt cũ và lối đi bộ bình yên nhìn xuống bãi giữa xanh ngát.',
    highlights: [
      'Kết cấu 19 nhịp dầm thép hình rồng uốn lượn nguyên bản cùng làn đường sắt đơn ở chính giữa.',
      'Góc nhìn toàn cảnh vùng bãi giữa sông Hồng và những chuyến tàu Bắc – Đông lăn bánh chậm.',
      'Ánh sáng bình minh và hoàng hôn tạo bóng đổ hình học ấn tượng dọc lan can thép cổ.',
    ],
    tip: 'Đi bộ từ đầu cầu Trần Nhật Duật theo lối đi bộ bên trái để ngắm toàn cảnh bãi giữa sông Hồng.',
    address: 'Nối Quận Hoàn Kiếm và Quận Long Biên, Hà Nội',
    hours: 'Mở cửa tự do cho người đi bộ, xe đạp và xe máy trên làn cầu riêng.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Long+Bien+Bridge+Hanoi',
    source: 'Cục Du lịch Quốc gia Việt Nam (vietnam.travel)',
  },
  'west-lake': {
    num: '08 · Mặt nước & Thiền tự',
    title: 'Hồ Tây & Chùa Trấn Quốc',
    english: 'West Lake & Tran Quoc Pagoda',
    district: 'Đường Thanh Niên · Tây Hồ',
    timing: '16:00 – 18:00 (Ngày 02 Chiều)',
    day: 'day2',
    coords: [21.0478, 105.8368],
    founded: 'Chùa Trấn Quốc khởi dựng năm 541 (Thời Tiền Lý) · Dời ra Kim Ngư năm 1615',
    significance: 'Hồ tự nhiên lớn nhất nội đô (500ha) · Cổ tự gần 1.500 năm tuổi',
    image: '/images/real/west_lake.jpg',
    alt: 'Ảnh chụp thực tế Chùa Trấn Quốc soi bóng bên mặt nước Hồ Tây, Hà Nội',
    summary:
      'Hình thành từ một khúc sông Hồng cổ bị bồi lấp, Hồ Tây rộng hơn 500ha với chu vi gần 17km là khoảng thở sinh thái lớn nhất của Thủ đô, bao quanh bởi các làng cổ Nghi Tàm, Quảng Bá, Nhật Tân, Trích Sài.',
    historyNote:
      'Trên gò Kim Ngư đường Thanh Niên là Chùa Trấn Quốc — khởi nguyên là chùa Khai Quốc lập năm 541 dưới triều Lý Nam Đế. Tòa Bảo tháp Lục độ đài sen 11 tầng rực đỏ in bóng xuống mặt hồ tạo nên một trong những khung hình kinh điển của Hà Nội.',
    highlights: [
      'Bảo tháp Lục độ đài sen cao 15m gồm 11 tầng với 66 pho tượng Phật A Di Đà bằng đá quý.',
      'Cây Bồ đề lớn được chiết từ cây Bồ đề thiêng tại Bodh Gaya (Ấn Độ) tặng năm 1959.',
      'Mùa sen Bách Diệp tháng 5–7 ven hồ Quảng An dùng để ướp thứ trà sen trứ danh Tràng An.',
    ],
    tip: 'Dạo xe đạp hoặc tản bộ dọc đường Thanh Niên nối giữa Hồ Tây và Hồ Trúc Bạch vào lúc hoàng hôn.',
    address: 'Đường Thanh Niên, Quận Tây Hồ, Hà Nội',
    hours: 'Ven hồ mở cả ngày; Chùa Trấn Quốc mở cửa ban ngày theo quy định nhà chùa.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tran+Quoc+Pagoda+West+Lake+Hanoi',
    source: 'Cổng thông tin Du lịch Hà Nội (hanoigo.hanoi.gov.vn)',
  },
  'one-pillar': {
    num: '09 · Kiến trúc Độc bản',
    title: 'Chùa Một Cột',
    english: 'One Pillar Pagoda',
    district: 'Phố Chùa Một Cột · Ba Đình',
    timing: '10:30 – 11:30 (Ngày 02 Sáng)',
    day: 'day2',
    coords: [21.0358, 105.8336],
    founded: 'Khởi dựng tháng 10 năm 1049 (Triều Lý Thái Tông) · Tên gốc Diên Hựu Tự',
    significance: 'Di tích Kiến trúc Nghệ thuật Quốc gia đặc biệt · Biểu tượng Độc bản châu Á',
    image: '/images/real/one_pillar_pagoda.jpg',
    alt: 'Ảnh chụp thực tế Chùa Một Cột dựng trên trụ đá giữa hồ sen tại Ba Đình, Hà Nội',
    summary:
      'Theo sử sách Đại Việt Sử ký Toàn thư, vào mùa đông năm Kỷ Sửu (1049), vua Lý Thái Tông cho dựng ngôi chùa gỗ mang tên Diên Hựu ("Phúc lành dài lâu") trên một trụ đá giữa hồ Linh Chiểu mô phỏng hình dáng đóa sen vươn khỏi mặt nước.',
    historyNote:
      'Toàn bộ đài Liên Hoa hình vuông mỗi cạnh khoảng 3m được nâng đỡ bằng hệ thống thanh kèo bằng gỗ lim vươn chéo như đài sen bung cánh từ một cột đá cao 4m (gồm hai khúc ghép khít), thể hiện đỉnh cao tư duy kết cấu mộc truyền thống thời Lý.',
    highlights: [
      'Cấu trúc cột trụ đơn bằng đá kết hợp bộ vì kèo "giá chiêng – rường cụt" nâng mái ngói cong.',
      'Hồ Linh Chiểu vuông vức trồng sen bốn mùa bao quanh bậc thang gạch cổ.',
      'Vị trí liền kề Quảng trường Ba Đình và khu vực Hoàng Thành Thăng Long.',
    ],
    tip: 'Nằm trong cùng quần thể di tích Ba Đình nên rất thuận tiện đi bộ nối tiếp từ Hoàng Thành Thăng Long.',
    address: 'Phố Chùa Một Cột, Quận Ba Đình, Hà Nội',
    hours: 'Đón khách tham quan ban ngày (nên kiểm tra giờ mở cửa khu di tích Ba Đình trước khi đến).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=One+Pillar+Pagoda+Hanoi',
    source: 'Cục Du lịch Quốc gia Việt Nam (vietnam.travel)',
  },
};

const DISHES = {
  'pho-hanoi': {
    index: '01 · Món chính · Biểu tượng Ẩm thực',
    title: 'Phở Bò Hà Nội',
    subtitle: 'Hanoi Traditional Beef Pho',
    image: '/assets/aistudio/811c03dd81e19882503267e1c06ce128_9b6b6ec6.jpg',
    alt: 'Bát phở bò Hà Nội nóng hổi cùng đĩa rau thơm và gia vị bàn ăn',
    story:
      'Ra đời đầu thế kỷ XX tại đồng bằng Bắc Bộ và kết tinh thành phong vị chuẩn mực tại Hà Nội, bát phở ngon nằm ở nồi nước dùng ninh xương ống bò từ 10–12 tiếng sao cho trong vắt, thơm dịu thảo mộc mà không gắt vị, ăn cùng bánh phở tráng mỏng mềm.',
    ingredients: [
      'Xương ống bò & nạm gầu',
      'Thịt thăn bò tái / chín',
      'Bánh phở gạo tẻ dẻo',
      'Gừng & hành khô nướng thơm',
      'Quế thanh, hoa hồi, thảo quả',
      'Nước mắm cốt, hành hoa, rau mùi',
    ],
    places: [
      {
        name: 'Phở Gia Truyền Bát Đàn',
        address: '49 Bát Đàn, Quận Hoàn Kiếm, Hà Nội',
        note: 'Nổi tiếng hàng chục năm với thói quen tự xếp hàng bưng bát.',
        url: 'https://www.google.com/maps/search/?api=1&query=Pho+Gia+Truyen+49+Bat+Dan+Hanoi',
      },
      {
        name: 'Phở Thìn Bờ Hồ',
        address: '61 Đinh Tiên Hoàng, Quận Hoàn Kiếm, Hà Nội',
        note: 'Mở từ năm 1955 trong con ngõ nhỏ nhìn ra Hồ Hoàn Kiếm.',
        url: 'https://www.google.com/maps/search/?api=1&query=Pho+Thin+Bo+Ho+61+Dinh+Tien+Hoang+Hanoi',
      },
      {
        name: 'Phở Ấu Triệu (Phở Tư Lùn)',
        address: '34 Ấu Triệu, Quận Hoàn Kiếm, Hà Nội',
        note: 'Đậm đà nước dùng ninh xương đục nhẹ, sát bên Nhà Thờ Lớn.',
        url: 'https://www.google.com/maps/search/?api=1&query=Pho+Au+Trieu+34+Au+Trieu+Hanoi',
      },
    ],
  },
  'bun-cha': {
    index: '02 · Món chính · Hương vị Phố cổ',
    title: 'Bún Chả Hà Nội',
    subtitle: 'Charcoal-Grilled Pork & Vermicelli',
    image: '/assets/aistudio/23d6cef7716e1a3719e71701aa952bd3_a1b8371c.jpg',
    alt: 'Mẹt bún chả nướng than hoa kèm bún rối và rau sống tươi trên bàn',
    story:
      'Mỗi độ trưa ngang qua phố cổ, mùi khói than hoa quạt chả miếng ba chỉ và chả băm lá xương sông lan tỏa khắp góc phố. Điểm quyết định linh hồn món ăn là bát nước chấm ấm vừa độ chua ngọt dịu từ giấm gạo, rắc chút hạt tiêu và đu đủ xanh giòn.',
    ingredients: [
      'Thịt ba chỉ & nạc vai băm nhuyễn',
      'Nước mắm, nước hàng, hành tỏi ướp',
      'Bún lá rối sợi mảnh',
      'Giấm gạo, đường phèn, tỏi ớt',
      'Đu đủ xanh & cà rốt tỉa ngâm giấm',
      'Xà lách, kinh giới, tía tô, húng Láng',
    ],
    places: [
      {
        name: 'Bún Chả Đắc Kim',
        address: '1 Hàng Mành, Quận Hoàn Kiếm, Hà Nội',
        note: 'Quán lâu đời từ thập niên 1960 ngay trung tâm phố cổ.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Cha+Dac+Kim+1+Hang+Manh+Hanoi',
      },
      {
        name: 'Bún Chả Hương Liên',
        address: '24 Lê Văn Hưu, Quận Hai Bà Trưng, Hà Nội',
        note: 'Gắn liền với bữa tối năm 2016 tại Hà Nội, nổi tiếng cả nem cua bể.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Cha+Huong+Lien+24+Le+Van+Huu+Hanoi',
      },
      {
        name: 'Bún Chả Tuyết',
        address: '34 Hàng Than, Quận Ba Đình, Hà Nội',
        note: 'Chả nướng mềm quyện nước chấm vừa miệng, được Michelin Bib Gourmand gợi ý.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Cha+Tuyet+34+Hang+Than+Hanoi',
      },
    ],
  },
  'cha-ca': {
    index: '03 · Món chính · Di sản Gia truyền',
    title: 'Chả Cá Lã Vọng',
    subtitle: 'Turmeric & Dill Sizzling Fish',
    image: '/assets/aistudio/98f63e614f767609b2bdfc49a97820e0_c2ae1748.jpg',
    alt: 'Chảo Chả Cá Lã Vọng vàng ươm thơm lừng thì là và hành hoa ăn cùng mắm tôm',
    story:
      'Món ăn mang tên cả một con phố ở Hà Nội (trước là phố Hàng Sơn) do gia tộc họ Đoàn sáng tạo từ thế kỷ XIX. Cá lăng tươi lọc xương tẩm riềng, nghệ, mẻ nướng sơ trên than rồi đảo nóng ngay tại bàn trong chảo mỡ ngập hành hoa, thì là.',
    ingredients: [
      'Cá lăng sông ít xương dăm',
      'Củ riềng già, nghệ tươi, cơm mẻ',
      'Mắm tôm ngon chưng dầu nóng & chanh',
      'Rau thì là & hành hoa chẻ cọng',
      'Lạc rang giòn tách vỏ',
      'Bún rối sợi nhỏ & vài giọt tinh dầu cà cuống',
    ],
    places: [
      {
        name: 'Chả Cá Thăng Long',
        address: '6B & 2D Đường Thành, Quận Hoàn Kiếm, Hà Nội',
        note: 'Địa chỉ quen thuộc giữ hương vị truyền thống, không gian kiến trúc phố cổ.',
        url: 'https://www.google.com/maps/search/?api=1&query=Cha+Ca+Thang+Long+6B+Duong+Thanh+Hanoi',
      },
      {
        name: 'Chả Cá Lã Vọng Truyền Thống',
        address: '14 Phố Chả Cá, Quận Hoàn Kiếm, Hà Nội',
        note: 'Căn nhà gỗ cổ gắn với lịch sử tên gọi con phố Chả Cá.',
        url: 'https://www.google.com/maps/search/?api=1&query=Cha+Ca+La+Vong+14+Cha+Ca+Hanoi',
      },
    ],
  },
  'banh-cuon': {
    index: '04 · Quà sáng · Thủ công Tinh tế',
    title: 'Bánh Cuốn Thanh Trì',
    subtitle: 'Thanh Tri Steamed Rice Rolls',
    image: '/assets/aistudio/0dbe5357b453520b7ab97d7c588e6fba_239fd6d3.jpg',
    alt: 'Đĩa bánh cuốn Thanh Trì mỏng mịn rắc hành phi giòn kèm chả và rau thơm Hà Nội',
    story:
      'Khác với bánh cuốn nhân thịt ở nhiều vùng, bánh cuốn Thanh Trì cổ truyền tráng bằng bột gạo tẻ xay nhuyễn trên khuôn vải căng hơi nước sao cho từng lá bánh mỏng tang, mềm mịn mà không nát, chỉ thoa mỡ hành thơm và ăn cùng chả quế.',
    ingredients: [
      'Gạo tẻ cũ ngâm kỹ xay bột nước',
      'Hành tím phi vàng giòn & mỡ hành',
      'Chả quế, chả lụa thái miếng',
      'Nước mắm pha nhẹ, chanh, ớt, cà cuống',
      'Rau mùi, húng bạc hà',
    ],
    places: [
      {
        name: 'Bánh Cuốn Bà Hoành',
        address: '66 Tô Hiến Thành, Quận Hai Bà Trưng, Hà Nội',
        note: 'Quán bánh cuốn Thanh Trì nổi tiếng hơn nửa thế kỷ ăn kèm chả quế, thịt nướng.',
        url: 'https://www.google.com/maps/search/?api=1&query=Banh+Cuon+Ba+Hoanh+66+To+Hien+Thanh+Hanoi',
      },
      {
        name: 'Bánh Cuốn Gia Truyền Bà Hanh',
        address: '26B Thọ Xương, Quận Hoàn Kiếm, Hà Nội',
        note: 'Nằm trong ngõ nhỏ cạnh Nhà Thờ Lớn với bánh tráng nóng tại chỗ.',
        url: 'https://www.google.com/maps/search/?api=1&query=Banh+Cuon+Ba+Hanh+26B+Tho+Xuong+Hanoi',
      },
    ],
  },
  'bun-thang': {
    index: '05 · Món chính · Tinh hoa Bếp Hà Nội',
    title: 'Bún Thang',
    subtitle: 'Five-Color Delicate Vermicelli Soup',
    image: '/assets/aistudio/5f4b334d86ca7378fdbde3cdf4d7adda_e8be33ef.jpg',
    alt: 'Bát bún thang Hà Nội với trứng tráng thái chỉ, giò lụa, thịt gà xé phay và nấm hương',
    story:
      'Được ví như thước đo sự khéo léo của người nội trợ Hà Thành xưa, một bát bún thang chuẩn mực hội tụ tới hàng chục nguyên liệu thái chỉ đều tăm tắp, xếp hình cánh hoa trên nền bún sợi mảnh chan nước dùng xương gà, tôm he và sá sùng ngọt thanh.',
    ingredients: [
      'Xương gà ta, tôm khô & sá sùng ninh nước dùng',
      'Trứng gà tráng mỏng như tờ giấy thái chỉ',
      'Giò lụa & thịt ức gà xé phay',
      'Nấm hương, củ cải khô dầm chua ngọt',
      'Lá rau răm & chút mắm tôm phẩy đầu đũa',
    ],
    places: [
      {
        name: 'Bún Thang Bà Đức',
        address: '48 Cầu Gỗ, Quận Hoàn Kiếm, Hà Nội',
        note: 'Quán gia truyền trong ngõ phố Cầu Gỗ nổi tiếng nước dùng thơm dịu buổi chiều tối.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Thang+Ba+Duc+48+Cau+Go+Hanoi',
      },
      {
        name: 'Bún Thang Thuận Lý',
        address: '33 Hàng Hòm, Quận Hoàn Kiếm, Hà Nội',
        note: 'Giữ lối nêm nếm tinh tế theo phong vị cổ truyền giữa phố cổ.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Thang+Thuan+Ly+33+Hang+Hom+Hanoi',
      },
    ],
  },
  'egg-coffee': {
    index: '06 · Thức uống · Sáng tạo từ 1946',
    title: 'Cà Phê Trứng',
    subtitle: 'Hanoi Whipped Egg Coffee',
    image: '/assets/aistudio/1998d24fa27d2f3aad9ef3bcc03f487a_32c48095.jpg',
    alt: 'Tách cà phê trứng nóng rắc cacao béo mịn tại quán cổ Hà Nội',
    story:
      'Ra đời năm 1946 bởi cụ Nguyễn Văn Giảng khi sữa tươi trở nên khan hiếm ở Hà Nội thời hậu chiến, thức uống độc đáo này thay thế sữa bằng lòng đỏ trứng gà đánh bông với đường và mật ong tạo thành lớp kem béo mịn phủ trên cốt cà phê đen đậm.',
    ingredients: [
      'Cốt cà phê Robusta pha phin đậm đặc',
      'Lòng đỏ trứng gà ta tươi',
      'Sữa đặc, đường cát & chút mật ong',
      'Bát nước nóng giữ ấm ly khi thưởng thức',
    ],
    places: [
      {
        name: 'Cà Phê Giảng (Cơ sở gốc)',
        address: '39 Nguyễn Hữu Huân, Quận Hoàn Kiếm, Hà Nội',
        note: 'Cái nôi ra đời món cà phê trứng từ năm 1946 qua nhiều thế hệ gìn giữ.',
        url: 'https://www.google.com/maps/search/?api=1&query=Cafe+Giang+39+Nguyen+Huu+Huan+Hanoi',
      },
      {
        name: 'Cà Phê Đinh',
        address: 'Tầng 2, số 13 Đinh Tiên Hoàng, Quận Hoàn Kiếm, Hà Nội',
        note: 'Ban công cổ nhìn thẳng ra Hồ Hoàn Kiếm do con gái cụ Giảng mở.',
        url: 'https://www.google.com/maps/search/?api=1&query=Cafe+Dinh+13+Dinh+Tien+Hoang+Hanoi',
      },
    ],
  },
  'com-lang-vong': {
    index: '07 · Quà mùa thu · Hương nếp non',
    title: 'Cốm & Xôi Cốm Làng Vòng',
    subtitle: 'Young Green Sticky Rice in Lotus Leaf',
    image: '/assets/aistudio/e0a86b1128427ca1ad5c44508988b446_e538c7a8.jpg',
    alt: 'Cốm xanh làng Vòng bọc lá kèm dừa bào và hạt sen',
    story:
      'Mỗi độ thu về từ tháng 8 đến tháng 10 âm lịch, người Làng Vòng (Dịch Vọng Hậu) lại gặt lúa nếp cái hoa vàng khi hạt còn ngậm sữa, rang chín bằng chảo gang rồi giã đều tay nhiều lần để hạt cốm dẻo xanh tự nhiên, gói kín trong lá sen tươi.',
    ingredients: [
      'Lúa nếp cái hoa vàng non ngậm sữa',
      'Lá sen tươi Hồ Tây & lạt rơm xanh buộc gói',
      'Đậu xanh đồ nhuyễn, hạt sen & dừa nạo sợi (cho Xôi cốm)',
      'Chuối tiêu chín trứng cuốc ăn kèm cốm tươi',
    ],
    places: [
      {
        name: 'Cốm Vòng Bà Cận',
        address: '19 Ngõ 85 Xuân Thủy, Quận Cầu Giấy, Hà Nội',
        note: 'Gia đình làm cốm truyền thống ngay tại làng Vòng cũ.',
        url: 'https://www.google.com/maps/search/?api=1&query=Com+Vong+Ba+Can+19+Ngo+85+Xuan+Thuy+Hanoi',
      },
      {
        name: 'Cốm Mộc Bà Hoản',
        address: '36 Ngõ 63 Xuân Thủy, Quận Cầu Giấy, Hà Nội',
        note: 'Chuyên cốm tươi dẻo, xôi cốm lá sen và chả cốm làm thủ công.',
        url: 'https://www.google.com/maps/search/?api=1&query=Com+Ba+Hoan+36+Ngo+63+Xuan+Thuy+Hanoi',
      },
    ],
  },
  'banh-tom': {
    index: '08 · Ăn nhẹ · Đặc sản Ven hồ',
    title: 'Bánh Tôm Hồ Tây',
    subtitle: 'West Lake Crispy Shrimp Fritters',
    image: '/assets/aistudio/35a366200239b22b754eb9f0ff5ed84a_a2d06f34.jpg',
    alt: 'Mẹt bánh tôm Hồ Tây chiên vàng giòn rụm ăn kèm rau sống và nước mắm đu đủ',
    story:
      'Gắn liền với dải đường Thanh Niên lộng gió từ thập niên 1930, bánh tôm Hồ Tây hấp dẫn ở lớp vỏ bột pha khoai lang thái chỉ chiên ngập dầu giòn xốp, bên trên nổi bật con tôm nước ngọt đỏ au, ăn kèm rau sống chấm nước mắm đu đủ.',
    ingredients: [
      'Tôm đồng / tôm đất tươi nguyên con',
      'Bột mì pha bột nghệ & khoai lang thái sợi',
      'Rau xà lách, kinh giới, rau mùi ta',
      'Nước mắm chua ngọt tỏi ớt & đu đủ xanh thái lát',
    ],
    places: [
      {
        name: 'Nhà hàng Bánh Tôm Hồ Tây',
        address: 'Số 1 Đường Thanh Niên, Quận Tây Hồ, Hà Nội',
        note: 'Điểm đến lịch sử bên bờ Hồ Tây sát cạnh Chùa Trấn Quốc.',
        url: 'https://www.google.com/maps/search/?api=1&query=Nha+Hang+Banh+Tom+Ho+Tay+1+Thanh+Nien+Hanoi',
      },
      {
        name: 'Bánh Tôm Hồng Luyến (Khu Phủ Tây Hồ)',
        address: '33 Phủ Tây Hồ, Quảng An, Quận Tây Hồ, Hà Nội',
        note: 'Quán quen của người Hà Nội khi ghé bán đảo Quảng An.',
        url: 'https://www.google.com/maps/search/?api=1&query=Banh+Tom+33+Phu+Tay+Ho+Hanoi',
      },
    ],
  },
  'xoi-xeo': {
    index: '09 · Quà sáng · Hạt nếp Hà Thành',
    title: 'Xôi Xéo & Xôi Truyền Thống',
    subtitle: 'Golden Mung Bean Sticky Rice & Hanoi Xoi',
    image: '/assets/aistudio/0213f2206968ebaa01391fe42d358793_c66d3c32.jpg',
    alt: 'Gói xôi xéo đỗ xanh rắc hành phi vàng ươm trên lá chuối tại Hà Nội',
    story:
      'Từ xôi gấc đỏ thắm trong dịp lễ Tết đến thúng xôi xéo mỡ hành nóng hổi bán sớm đầu ngõ phố cổ, các món xôi của Hà Nội luôn dùng nếp cái hoa vàng đồ hai lửa giúp từng hạt dẻo bóng, kết hợp đậu xanh đồ giã nhuyễn, hành phi giòn và thịt kho hoặc chả.',
    ingredients: [
      'Gạo nếp cái hoa vàng hạt tròn mẩy',
      'Thịt quả gấc chín đỏ & chút rượu trắng (cho Xôi gấc)',
      'Đậu xanh xéo nắm & hành khô phi vàng (cho Xôi xéo)',
      'Mỡ gà thắng thơm, chả lụa, ruốc bông hoặc thịt kho tàu',
    ],
    places: [
      {
        name: 'Xôi Yến (Nguyễn Hữu Huân)',
        address: '35B Nguyễn Hữu Huân, Quận Hoàn Kiếm, Hà Nội',
        note: 'Cửa hàng xôi xéo, xôi thập cẩm nổi tiếng nhất khu phố cổ từ 1997.',
        url: 'https://www.google.com/maps/search/?api=1&query=Xoi+Yen+35B+Nguyen+Huu+Huan+Hanoi',
      },
      {
        name: 'Xôi Cát Lâm (Đường Thành)',
        address: '24B Đường Thành, Quận Hoàn Kiếm, Hà Nội',
        note: 'Đậm hương vị xôi truyền thống với hành phi tự làm giòn rụm.',
        url: 'https://www.google.com/maps/search/?api=1&query=Xoi+Cat+Lam+24B+Duong+Thanh+Hanoi',
      },
    ],
  },
  'lotus-tea': {
    index: '10 · Thức uống · Tao nhã Tràng An',
    title: 'Trà Sen Hồ Tây',
    subtitle: 'West Lake Lotus-Scented Green Tea',
    image: '/assets/aistudio/465892f0213c3a0e4215cd872babce15_43b53519.jpg',
    alt: 'Ấm trà sen Bách Diệp Hồ Tây thơm thanh rót bên chén gốm mộc mạc',
    story:
      'Được mệnh danh là "thiên cổ đệ nhất trà" của đất kinh kỳ, nghệ nhân vùng Quảng An phải chèo thuyền hái hoa sen Bách Diệp Hồ Tây từ 5 giờ sáng khi nụ còn ngậm sương, tách từng hạt gạo sen trắng ngần ướp xen kẽ cùng trà Thái Nguyên qua 5–7 lượt ủ và sấy cách thủy.',
    ingredients: [
      'Trà móc câu / trà mạn Tân Cương hảo hạng',
      'Gạo sen Bách Diệp (khoảng 1.000–1.400 bông cho 1kg trà khô)',
      'Lá sen tươi dùng ủ trà xổi trong đêm hạ',
      'Nước suối hoặc nước giếng đun sôi để dịu nhiệt',
    ],
    places: [
      {
        name: 'Đầm Sen & Nghề Trà Quảng An (Trà Sen Hiền Xiêm)',
        address: 'Phường Quảng An, Quận Tây Hồ, Hà Nội',
        note: 'Tìm hiểu trực tiếp quy trình tách gạo sen và thưởng trà bên hồ.',
        url: 'https://www.google.com/maps/search/?api=1&query=Tra+Sen+Quang+An+Tay+Ho+Hanoi',
      },
      {
        name: 'Trường Xuân Trà Quán',
        address: '13 Ngô Tất Tố, Quận Đống Đa, Hà Nội',
        note: 'Không gian thưởng trà cổ truyền tĩnh lặng ngay gần Văn Miếu.',
        url: 'https://www.google.com/maps/search/?api=1&query=Truong+Xuan+Tea+13+Ngo+Tat+To+Hanoi',
      },
    ],
  },
  'bun-rieu': {
    index: '11 · Món chính · Hương vị Dân dã',
    title: 'Bún Riêu Cua Hà Nội',
    subtitle: 'Hanoi Freshwater Crab Noodle Soup',
    image: '/images/real/bun_rieu_cua.jpg',
    alt: 'Bát bún riêu cua Hà Nội với gạch cua đồng, đậu phụ rán vàng, cà chua và rau sống',
    story:
      'Nước dùng chua thanh từ cà chua, vị ngọt của cua đồng, ăn cùng đậu phụ và rau sống. Món ăn dân dã, quen thuộc trong đời sống ẩm thực Hà Nội.',
    ingredients: [
      'Cua đồng tươi giã lọc lấy riêu & gạch béo thơm',
      'Cà chua chín bổ múi cau & giấm bỗng nếp thanh dịu',
      'Đậu phụ mơ rán vàng giòn bên ngoài, mềm bên trong',
      'Bún rối sợi nhỏ, hành phi giòn & chút mắm tôm đánh bông',
      'Rau sống thái nhỏ: kinh giới, tía tô, xà lách & hoa chuối',
    ],
    places: [
      {
        name: 'Bún Riêu Hàng Bạc',
        address: '11 Hàng Bạc, Quận Hoàn Kiếm, Hà Nội',
        note: 'Quán nhỏ giữa phố cổ nổi tiếng với bát riêu cua thanh nhẹ, đầy đặn đậu rán và giò tai.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Rieu+11+Hang+Bac+Hanoi',
      },
      {
        name: 'Bún Riêu Quang Trung',
        address: '2F Quang Trung, Quận Hoàn Kiếm, Hà Nội',
        note: 'Giữ trọn phong vị riêu cua cổ truyền chuẩn vị giấm bỗng Hà Thành.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Rieu+2F+Quang+Trung+Hanoi',
      },
      {
        name: 'Bún Riêu Huyền Thu',
        address: '2F Nguyễn Siêu, Quận Hoàn Kiếm, Hà Nội',
        note: 'Thơm lừng hành phi và gạch cua đồng, rất được thực khách phố cổ ưa chuộng.',
        url: 'https://www.google.com/maps/search/?api=1&query=Bun+Rieu+Huyen+Thu+2F+Nguyen+Sieu+Hanoi',
      },
    ],
  },
  'banh-gio': {
    index: '12 · Quà chiều · Ấm áp Ngõ Phố',
    title: 'Bánh Giò Hà Nội',
    subtitle: 'Steamed Rice Pyramid Dumpling in Banana Leaf',
    image: '/images/real/banh_gio_vietnam.jpg',
    alt: 'Chiếc bánh giò Hà Nội bọc lá chuối xanh mở ra phần bột gạo mịn và nhân thịt băm mộc nhĩ',
    story:
      'Bánh bột gạo mềm mịn, gói trong lá chuối, nhân thịt băm và mộc nhĩ. Thường ăn nóng cùng giò, chả và tương ớt, rất quen thuộc với người Hà Nội.',
    ingredients: [
      'Bột gạo tẻ lọc kỹ quấy cùng nước ninh xương ống ngọt dịu',
      'Thịt nạc vai băm nhuyễn ướp hành khô & hạt tiêu bắc',
      'Mộc nhĩ (nấm mèo) thái nhỏ giòn thơm',
      'Lá chuối xanh rửa sạch gói chóp nón & hấp cách thủy',
      'Ăn kèm giò lụa, chả cốm, dưa góp và tương ớt Hà Nội',
    ],
    places: [
      {
        name: 'Bánh Giò Đông Các',
        address: '33 Đông Các, Quận Đống Đa, Hà Nội',
        note: 'Địa chỉ trứ danh với chiếc bánh giò đầy đặn ăn kèm giò lụa, chả cốm và thịt xiên.',
        url: 'https://www.google.com/maps/search/?api=1&query=Banh+Gio+Dong+Cac+33+Dong+Cac+Hanoi',
      },
      {
        name: 'Bánh Giò Cô Béo (Thụy Khuê)',
        address: '3 Thụy Khuê, Quận Tây Hồ, Hà Nội',
        note: 'Nổi tiếng lâu năm bên dốc Thụy Khuê với vỏ bánh dẻo mịn và nhân đậm đà.',
        url: 'https://www.google.com/maps/search/?api=1&query=Banh+Gio+3+Thuy+Khue+Hanoi',
      },
      {
        name: 'Bánh Giò Chợ Nguyễn Công Trứ',
        address: 'Khu tập thể Nguyễn Công Trứ, Quận Hai Bà Trưng, Hà Nội',
        note: 'Món quà chiều nóng hổi quen thuộc của nhiều thế hệ người Hà Nội.',
        url: 'https://www.google.com/maps/search/?api=1&query=Banh+Gio+Nguyen+Cong+Tru+Hanoi',
      },
    ],
  },
};

function initIntroCarousel() {
  const carousel = document.querySelector('[data-intro-carousel]');
  if (!carousel) return;

  const track = carousel.querySelector('[data-carousel-track]');
  const slides = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
  const prevBtn = carousel.querySelector('[data-carousel-prev]');
  const nextBtn = carousel.querySelector('[data-carousel-next]');
  const dots = Array.from(carousel.querySelectorAll('[data-carousel-dot]'));
  const statusEl = carousel.querySelector('[data-carousel-status]');
  if (!(track instanceof HTMLElement) || slides.length === 0) return;

  let currentIndex = 0;
  let autoTimer = 0;

  const goToSlide = (idx) => {
    currentIndex = (idx + slides.length) % slides.length;
    track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

    dots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    const activeSlide = slides[currentIndex];
    if (statusEl && activeSlide) {
      const label = activeSlide.getAttribute('data-slide-label') || '';
      statusEl.textContent = `0${currentIndex + 1} / 0${slides.length} · ${label}`;
    }
  };

  const resetAutoAdvance = () => {
    if (autoTimer) window.clearInterval(autoTimer);
    // Auto-slide every 60 seconds (1 minute)
    autoTimer = window.setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 60000);
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoAdvance();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoAdvance();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetAutoAdvance();
    });
  });

  // Touch swipe support for mobile/tablet users
  let touchStartX = 0;
  carousel.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
    },
    { passive: true }
  );
  carousel.addEventListener(
    'touchend',
    (e) => {
      const deltaX = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(deltaX) > 42) {
        goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
        resetAutoAdvance();
      }
    },
    { passive: true }
  );

  goToSlide(0);
  resetAutoAdvance();
}

const SAVED_STOPS_KEY = 'hanoi_saved_stops';

function getSavedStops() {
  try {
    const raw = window.localStorage.getItem(SAVED_STOPS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function toggleSavedStop(key) {
  const current = new Set(getSavedStops());
  if (current.has(key)) {
    current.delete(key);
  } else {
    current.add(key);
  }
  const next = Array.from(current);
  try {
    window.localStorage.setItem(SAVED_STOPS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  window.dispatchEvent(new CustomEvent('hanoi:bookmarks-change', { detail: { saved: next } }));
  return next;
}

function updateBookmarkButtonUI(btn, isSaved, savedLabel = 'Đã lưu vào Lịch trình', defaultLabel = 'Lưu vào Lịch trình') {
  if (!btn) return;
  btn.classList.toggle('is-saved', isSaved);
  btn.setAttribute('aria-pressed', String(isSaved));
  btn.innerHTML = `<span aria-hidden="true">${isSaved ? '★' : '☆'}</span> ${isSaved ? savedLabel : defaultLabel}`;
}

function initDestinationModal() {
  const modal = document.querySelector('[data-destination-modal]');
  const closeBtn = document.querySelector('[data-modal-close]');
  const triggers = document.querySelectorAll('[data-open-destination]');
  if (!modal) return;

  const titleEl = modal.querySelector('[data-modal-title]');
  const indexEl = modal.querySelector('[data-modal-index]');
  const subtitleEl = modal.querySelector('[data-modal-subtitle]');
  const imgEl = modal.querySelector('[data-modal-img]');
  const foundedEl = modal.querySelector('[data-modal-founded]');
  const significanceEl = modal.querySelector('[data-modal-significance]');
  const summaryEl = modal.querySelector('[data-modal-summary]');
  const historyNoteEl = modal.querySelector('[data-modal-history-note]');
  const highlightsEl = modal.querySelector('[data-modal-highlights]');
  const addressEl = modal.querySelector('[data-modal-address]');
  const hoursEl = modal.querySelector('[data-modal-hours]');
  const sourceEl = modal.querySelector('[data-modal-source]');
  const mapsLinkEl = modal.querySelector('[data-modal-maps]');

  const modalBookmarkBtn = modal.querySelector('[data-modal-bookmark]');
  let activeModalKey = '';
  let lastTriggerEl = null;

  const openModal = (key, triggerEl = null) => {
    const item = DESTINATIONS[key];
    if (!item) return;
    activeModalKey = key;
    lastTriggerEl = triggerEl;

    if (indexEl) indexEl.textContent = item.index;
    if (titleEl) titleEl.textContent = item.title;
    if (subtitleEl) subtitleEl.textContent = item.english;
    if (imgEl instanceof HTMLImageElement) {
      imgEl.src = item.image;
      imgEl.alt = item.alt;
    }
    if (foundedEl) foundedEl.textContent = item.founded || '';
    if (significanceEl) significanceEl.textContent = item.significance || '';
    if (summaryEl) summaryEl.textContent = item.summary;
    if (historyNoteEl) historyNoteEl.textContent = item.historyNote || '';
    if (highlightsEl) {
      highlightsEl.innerHTML = '';
      (item.highlights || []).forEach((line) => {
        const li = document.createElement('li');
        li.textContent = line;
        highlightsEl.appendChild(li);
      });
    }
    if (addressEl) addressEl.textContent = item.address;
    if (hoursEl) hoursEl.textContent = item.hours;
    if (sourceEl) sourceEl.textContent = item.source;
    if (mapsLinkEl instanceof HTMLAnchorElement) {
      mapsLinkEl.href = item.mapsUrl;
    }

    updateBookmarkButtonUI(modalBookmarkBtn, getSavedStops().includes(key));

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn instanceof HTMLElement) closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl instanceof HTMLElement) {
      lastTriggerEl.focus();
    }
  };

  if (modalBookmarkBtn) {
    modalBookmarkBtn.addEventListener('click', () => {
      if (!activeModalKey) return;
      const next = toggleSavedStop(activeModalKey);
      updateBookmarkButtonUI(modalBookmarkBtn, next.includes(activeModalKey));
    });
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open-destination');
      if (key) openModal(key, btn);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

function normalizeViText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function initCategoryFilter() {
  const buttons = document.querySelectorAll('[data-category-filter]');
  const items = document.querySelectorAll('[data-category-item]');
  const countEl = document.querySelector('[data-filter-count]');
  const searchInput = document.querySelector('[data-category-search]');
  const emptyNote = document.querySelector('[data-filter-empty]');
  if (!buttons.length || !items.length) return;

  let activeFilter = 'all';

  const applyFilterAndSearch = () => {
    const rawQuery = searchInput instanceof HTMLInputElement ? searchInput.value.trim() : '';
    const normQuery = normalizeViText(rawQuery);
    let visibleCount = 0;

    items.forEach((item) => {
      if (!(item instanceof HTMLElement)) return;
      const cats = (item.getAttribute('data-category-item') || '').split(/\s+/);
      const matchesCat = activeFilter === 'all' || cats.includes(activeFilter);
      const haystack = normalizeViText(item.textContent || '');
      const matchesQuery = !normQuery || haystack.includes(normQuery);
      const matches = matchesCat && matchesQuery;
      item.style.display = matches ? '' : 'none';
      if (matches) visibleCount += 1;
    });

    if (countEl) {
      const noun = countEl.getAttribute('data-count-noun') || 'mục';
      countEl.textContent = `Đang hiển thị ${visibleCount} / ${items.length} ${noun}`;
    }
    if (emptyNote instanceof HTMLElement) {
      emptyNote.hidden = visibleCount > 0;
    }
  };

  applyFilterAndSearch();

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-category-filter');
      if (!filter) return;
      activeFilter = filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      applyFilterAndSearch();
    });
  });

  if (searchInput instanceof HTMLInputElement) {
    searchInput.addEventListener('input', applyFilterAndSearch);
  }
}

function initItineraryPreviewTabs() {
  const tabs = document.querySelectorAll('[data-day-filter]');
  const rows = document.querySelectorAll('[data-day-row]');
  if (!tabs.length || !rows.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetDay = tab.getAttribute('data-day-filter');
      if (!targetDay) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });

      rows.forEach((row) => {
        if (!(row instanceof HTMLElement)) return;
        const rowDay = row.getAttribute('data-day-row');
        row.style.display = targetDay === 'all' || rowDay === targetDay ? '' : 'none';
      });
    });
  });
}

function initLeafletHanoiMap() {
  const mapEl = document.getElementById('hanoi-leaflet-map');
  const detailPanel = document.querySelector('[data-route-detail]');
  const pills = document.querySelectorAll('[data-route-stop]');
  const mapDayButtons = document.querySelectorAll('[data-map-day]');
  if (!mapEl) return;

  const badgeEl = detailPanel?.querySelector('[data-route-badge]');
  const titleEl = detailPanel?.querySelector('[data-route-title]');
  const districtEl = detailPanel?.querySelector('[data-route-district]');
  const timingEl = detailPanel?.querySelector('[data-route-timing]');
  const descEl = detailPanel?.querySelector('[data-route-desc]');
  const tipEl = detailPanel?.querySelector('[data-route-tip]');
  const linkEl = detailPanel?.querySelector('[data-route-link]');

  const map = L.map(mapEl, {
    center: [21.0355, 105.8475],
    zoom: 13.5,
    scrollWheelZoom: false,
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  }).addTo(map);

  const day1Order = ['hoan-kiem', 'old-quarter', 'van-mieu', 'st-joseph', 'opera-house'];
  const day2Order = ['thang-long', 'one-pillar', 'long-bien', 'west-lake'];

  let routePolyline = null;
  const markers = {};

  const drawRouteLine = (mode) => {
    if (routePolyline) {
      map.removeLayer(routePolyline);
      routePolyline = null;
    }
    const keys = mode === 'day1' ? day1Order : mode === 'day2' ? day2Order : [...day1Order, ...day2Order];
    const latLngs = keys.map((k) => DESTINATIONS[k]?.coords).filter(Boolean);
    routePolyline = L.polyline(latLngs, {
      color: mode === 'day2' ? '#183F58' : '#741F36',
      weight: 3,
      dashArray: '7 7',
      opacity: 0.78,
    }).addTo(map);
  };

  const routeBookmarkBtn = detailPanel?.querySelector('[data-route-bookmark]');
  const savedCounterEl = document.querySelector('[data-saved-counter]');
  const filterSavedBtn = document.querySelector('[data-filter-saved-only]');
  const clearSavedBtn = document.querySelector('[data-clear-saved]');
  const printBtn = document.querySelector('[data-print-itinerary]');
  let activeRouteKey = 'hoan-kiem';
  let savedOnlyMode = false;

  const syncBookmarkState = () => {
    const saved = getSavedStops();
    if (savedCounterEl) {
      savedCounterEl.textContent = `Danh sách yêu thích của bạn: ${saved.length} / 9 địa danh đã lưu`;
    }
    if (clearSavedBtn instanceof HTMLElement) {
      clearSavedBtn.hidden = saved.length === 0;
    }
    if (savedOnlyMode && saved.length === 0) {
      savedOnlyMode = false;
    }
    if (filterSavedBtn) {
      filterSavedBtn.classList.toggle('is-saved', savedOnlyMode);
      filterSavedBtn.setAttribute('aria-pressed', String(savedOnlyMode));
    }
    pills.forEach((p) => {
      const pKey = p.getAttribute('data-route-stop');
      const isSaved = Boolean(pKey && saved.includes(pKey));
      p.classList.toggle('is-bookmarked', isSaved);
      if (p instanceof HTMLElement) {
        p.style.display = savedOnlyMode && !isSaved ? 'none' : '';
      }
    });
    updateBookmarkButtonUI(
      routeBookmarkBtn,
      saved.includes(activeRouteKey),
      'Đã lưu điểm này',
      'Lưu điểm này'
    );
  };

  if (routeBookmarkBtn) {
    routeBookmarkBtn.addEventListener('click', () => {
      toggleSavedStop(activeRouteKey);
    });
  }

  if (filterSavedBtn) {
    filterSavedBtn.addEventListener('click', () => {
      const saved = getSavedStops();
      if (!savedOnlyMode && saved.length === 0) {
        if (savedCounterEl) {
          savedCounterEl.textContent = 'Chưa có điểm nào được lưu — hãy bấm "Lưu điểm này" bên dưới trước nhé!';
        }
        return;
      }
      savedOnlyMode = !savedOnlyMode;
      syncBookmarkState();
      if (savedOnlyMode && saved[0]) {
        selectStop(saved[0], true);
      }
    });
  }

  if (clearSavedBtn) {
    clearSavedBtn.addEventListener('click', () => {
      try {
        window.localStorage.setItem(SAVED_STOPS_KEY, '[]');
      } catch {
        // Ignore storage error
      }
      savedOnlyMode = false;
      window.dispatchEvent(new CustomEvent('hanoi:bookmarks-change', { detail: { saved: [] } }));
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  window.addEventListener('hanoi:bookmarks-change', syncBookmarkState);

  const selectStop = (key, panTo = true) => {
    const item = DESTINATIONS[key];
    if (!item) return;
    activeRouteKey = key;

    Object.entries(markers).forEach(([mKey, marker]) => {
      const el = marker.getElement()?.querySelector('.hanoi-map-pin');
      if (el) el.classList.toggle('is-active', mKey === key);
    });

    pills.forEach((b) => {
      const active = b.getAttribute('data-route-stop') === key;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    if (badgeEl) badgeEl.textContent = item.index;
    if (titleEl) titleEl.textContent = item.title;
    if (districtEl) districtEl.textContent = item.district;
    if (timingEl) timingEl.textContent = item.timing;
    if (descEl) descEl.textContent = item.summary;
    if (tipEl) tipEl.textContent = item.tip;
    if (linkEl instanceof HTMLAnchorElement) linkEl.href = item.mapsUrl;

    syncBookmarkState();

    if (panTo && markers[key]) {
      map.flyTo(item.coords, 15, { duration: 0.7 });
      markers[key].openPopup();
    }
  };

  const PIN_GLYPHS = {
    'hoan-kiem': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 16c2.5-2 4.5-2 7 0s4.5 2 7 0 2.5-1 4 0M6 12l6-7 6 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'old-quarter': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'van-mieu': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 10l9-6 9 6M5 10v9M19 10v9M9 19v-5h6v5M2 19h20" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'thang-long': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 20V8l4-3 4 3 4-3 4 3v12H4zM10 20v-5h4v5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'st-joseph': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 20V9l5-5 5 5v11M12 4v16M7 14h10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'opera-house': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 19h16M6 19v-7a6 6 0 0112 0v7M10 19v-4h4v4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'long-bien': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M2 15h20M4 15l4-7 4 7 4-7 4 7M5 19h14" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'west-lake': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 15c2.5-2 4.5-2 7 0s4.5 2 7 0 2.5-1 4 0M3 19c2.5-2 4.5-2 7 0s4.5 2 7 0 2.5-1 4 0M12 5a4 4 0 014 4H8a4 4 0 014-4z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'one-pillar': '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 11l7-6 7 6H5zM12 11v8M7 19h10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  const LABEL_META = {
    'hoan-kiem': { label: '01. Hồ Hoàn Kiếm', dir: 'right', offset: [10, 0] },
    'old-quarter': { label: '02. Phố Cổ', dir: 'top', offset: [0, -10] },
    'van-mieu': { label: '03. Văn Miếu', dir: 'bottom', offset: [0, 10] },
    'thang-long': { label: '04. Hoàng Thành', dir: 'right', offset: [10, 0] },
    'st-joseph': { label: '05. Nhà Thờ Lớn', dir: 'left', offset: [-10, 0] },
    'opera-house': { label: '06. Nhà Hát Lớn', dir: 'bottom', offset: [0, 10] },
    'long-bien': { label: '07. Cầu Long Biên', dir: 'right', offset: [10, 0] },
    'west-lake': { label: '08. Hồ Tây', dir: 'top', offset: [0, -10] },
    'one-pillar': { label: '09. Chùa Một Cột', dir: 'left', offset: [-10, 0] },
  };

  Object.entries(DESTINATIONS).forEach(([key, item]) => {
    const dayMod = item.day === 'day2' ? 'hanoi-map-pin--day2' : 'hanoi-map-pin--day1';
    const glyph = PIN_GLYPHS[key] || '';
    const icon = L.divIcon({
      className: 'hanoi-pin-wrapper',
      html: `<div class="hanoi-map-pin ${dayMod}${key === 'hoan-kiem' ? ' is-active' : ''}">${glyph}<span>${item.num}</span></div>`,
      iconSize: [44, 34],
      iconAnchor: [22, 17],
      popupAnchor: [0, -16],
    });

    const marker = L.marker(item.coords, { icon }).addTo(map);
    const labelCfg = LABEL_META[key];
    if (labelCfg) {
      marker.bindTooltip(labelCfg.label, {
        permanent: true,
        direction: labelCfg.dir,
        offset: labelCfg.offset,
        className: 'hanoi-map-label',
      });
    }

    marker.bindPopup(
      `<div style="min-width:195px;">
        <strong style="color:#741F36;font-size:0.95rem;">${item.num}. ${item.title}</strong>
        <p style="margin:4px 0 6px;font-size:0.78rem;color:#463E38;">${item.district}</p>
        <a href="${item.mapsUrl}" target="_blank" rel="noopener noreferrer" style="color:#183F58;font-weight:600;font-size:0.78rem;text-decoration:underline;">Mở chỉ đường →</a>
      </div>`
    );

    marker.on('click', () => selectStop(key, true));
    markers[key] = marker;
  });

  drawRouteLine('all');
  selectStop('hoan-kiem', false);

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.getAttribute('data-route-stop');
      if (key) selectStop(key, true);
    });
  });

  mapDayButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-map-day') || 'all';
      mapDayButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      drawRouteLine(mode);

      if (mode === 'day1') {
        selectStop('hoan-kiem', true);
      } else if (mode === 'day2') {
        selectStop('thang-long', true);
      } else {
        map.flyTo([21.0355, 105.8475], 13.5, { duration: 0.7 });
      }
    });
  });
}

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  const confirmation = document.querySelector('[data-form-confirmation]');
  if (!(form instanceof HTMLFormElement)) return;

  const setError = (name, message) => {
    const input = form.querySelector(`[name="${name}"]`);
    const errEl = form.querySelector(`[data-error-for="${name}"]`);
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errEl) errEl.textContent = message || '';
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const fullName = String(data.get('fullName') || '').trim();
    const email = String(data.get('email') || '').trim();
    const duration = String(data.get('duration') || '').trim();
    const message = String(data.get('message') || '').trim();
    const interests = data.getAll('interests').map((v) => String(v));

    let valid = true;

    if (fullName.length < 2) {
      setError('fullName', 'Vui lòng nhập họ tên tối thiểu 2 ký tự.');
      valid = false;
    } else {
      setError('fullName', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('email', 'Vui lòng nhập địa chỉ email hợp lệ.');
      valid = false;
    } else {
      setError('email', '');
    }

    if (!duration) {
      setError('duration', 'Vui lòng chọn thời lượng dự kiến.');
      valid = false;
    } else {
      setError('duration', '');
    }

    if (message.length < 10) {
      setError('message', 'Vui lòng chia sẻ thêm mong muốn trải nghiệm (tối thiểu 10 ký tự).');
      valid = false;
    } else {
      setError('message', '');
    }

    if (!valid) return;

    if (confirmation) {
      const nameSpan = confirmation.querySelector('[data-confirm-name]');
      const summarySpan = confirmation.querySelector('[data-confirm-summary]');
      if (nameSpan) nameSpan.textContent = fullName;
      if (summarySpan) {
        const picked = interests.length ? interests.join(', ') : 'Di sản, Kiến trúc & Ẩm thực';
        summarySpan.textContent = `Hành trình dự kiến (${duration}) tập trung vào: ${picked}. Bạn có thể mở ngay cẩm nang Lịch trình 2 Ngày 1 Đêm để lưu tuyến tham quan phù hợp.`;
      }
      confirmation.classList.add('is-visible');
      confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.reset();
  });
}

function initBilingualHeroToggle() {
  const applyLanguage = (lang) => {
    const isEn = lang === 'en';
    document.querySelectorAll('[data-vi][data-en]').forEach((el) => {
      const nextText = el.getAttribute(isEn ? 'data-en' : 'data-vi');
      if (nextText) el.textContent = nextText;
    });
  };

  window.addEventListener('hanoi:lang-change', (event) => {
    if (!(event instanceof CustomEvent)) return;
    applyLanguage(event.detail?.lang === 'en' ? 'en' : 'vi');
  });

  if (document.documentElement.getAttribute('data-ui-lang') === 'en') {
    applyLanguage('en');
  }
}

function initImageFallbacks() {
  document.querySelectorAll('img[data-fallback-title]').forEach((img) => {
    img.addEventListener('error', () => {
      const parent = img.parentElement;
      if (!parent) return;
      const title = img.getAttribute('data-fallback-title') || 'Hà Nội';
      const note = img.getAttribute('data-fallback-note') || 'Ảnh chụp thực tế';
      parent.innerHTML = `
        <div class="media-fallback">
          <span style="font-weight:700;">${title}</span>
          <span style="font-size:0.75rem;">${note}</span>
        </div>
      `;
    });
  });
}

function initCardBookmarks() {
  const cardTriggers = document.querySelectorAll('.editorial-card__footer [data-open-destination]');
  if (!cardTriggers.length) return;

  const buttons = [];
  cardTriggers.forEach((trigger) => {
    const key = trigger.getAttribute('data-open-destination');
    const footer = trigger.parentElement;
    if (!key || !footer) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bookmark-btn';
    btn.setAttribute('data-card-bookmark', key);
    btn.setAttribute('aria-label', 'Lưu địa danh vào lịch trình');
    footer.insertBefore(btn, trigger);
    buttons.push({ key, btn });

    btn.addEventListener('click', () => {
      toggleSavedStop(key);
    });
  });

  const syncCards = () => {
    const saved = getSavedStops();
    buttons.forEach(({ key, btn }) => {
      updateBookmarkButtonUI(btn, saved.includes(key), 'Đã lưu', 'Lưu');
    });
  };

  syncCards();
  window.addEventListener('hanoi:bookmarks-change', syncCards);
}

function initPhotoLightbox() {
  const images = document.querySelectorAll(
    '.culture-photo-card img, .culture-story-row__media img, .cuisine-photo-card img, .intro-carousel__slide img, .intro-thumb img'
  );
  if (!images.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'photo-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.setAttribute('aria-label', 'Xem ảnh phóng lớn');
  lightbox.innerHTML = `
    <div class="photo-lightbox__frame">
      <img src="" alt="" class="photo-lightbox__img" />
      <div class="photo-lightbox__bar">
        <p class="figure-caption" style="margin: 0;"></p>
        <button type="button" class="btn btn--secondary" style="min-height: 36px; padding: 0.35rem 1rem;" data-lightbox-close>
          Đóng (Esc)
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector('.photo-lightbox__img');
  const lbCaption = lightbox.querySelector('.figure-caption');
  const lbClose = lightbox.querySelector('[data-lightbox-close]');
  let prevFocus = null;

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (prevFocus instanceof HTMLElement) prevFocus.focus();
  };

  images.forEach((img) => {
    if (!(img instanceof HTMLImageElement)) return;
    img.classList.add('js-lightbox-trigger');
    img.addEventListener('click', () => {
      prevFocus = document.activeElement;
      const figure = img.closest('figure');
      const captionText =
        figure?.querySelector('figcaption')?.textContent?.trim() ||
        img.getAttribute('alt') ||
        'Hà Nội';

      if (lbImg instanceof HTMLImageElement) {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
      }
      if (lbCaption) lbCaption.textContent = captionText;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose instanceof HTMLElement) lbClose.focus();
    });
  });

  lbClose?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

const PREP_CHECKS_KEY = 'hanoi_prep_checks';

function initPrepChecklist() {
  const cards = document.querySelectorAll('[data-prep-item]');
  if (!cards.length) return;

  const readChecks = () => {
    try {
      const raw = window.localStorage.getItem(PREP_CHECKS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
    } catch {
      return [];
    }
  };

  const writeChecks = (arr) => {
    try {
      window.localStorage.setItem(PREP_CHECKS_KEY, JSON.stringify(arr));
    } catch {
      // Ignore storage error
    }
  };

  const renderAll = () => {
    const checked = new Set(readChecks());
    cards.forEach((card) => {
      const id = card.getAttribute('data-prep-item');
      const btn = card.querySelector('[data-prep-check]');
      const isChecked = Boolean(id && checked.has(id));
      card.classList.toggle('is-checked', isChecked);
      if (btn) {
        btn.setAttribute('aria-pressed', String(isChecked));
        btn.textContent = isChecked ? '✓ Đã chuẩn bị' : 'Đánh dấu chuẩn bị';
      }
    });
  };

  cards.forEach((card) => {
    const id = card.getAttribute('data-prep-item');
    const btn = card.querySelector('[data-prep-check]');
    if (!id || !btn) return;
    btn.addEventListener('click', () => {
      const checked = new Set(readChecks());
      if (checked.has(id)) {
        checked.delete(id);
      } else {
        checked.add(id);
      }
      writeChecks(Array.from(checked));
      renderAll();
    });
  });

  renderAll();
}

function initCopyItinerary() {
  const copyBtn = document.querySelector('[data-copy-itinerary]');
  const feedbackEl = document.querySelector('[data-copy-feedback]');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const saved = getSavedStops()
      .map((k) => DESTINATIONS[k])
      .filter(Boolean);

    const lines = [
      'HANOI – THE SOUL OF THOUSAND-YEAR-OLD CAPITAL (Lịch trình 2N1Đ)',
      '',
      saved.length
        ? `Các địa danh bạn đã lưu (${saved.length}):`
        : 'Tuyến gợi ý 2 Ngày 1 Đêm:',
      ...(saved.length
        ? saved.map((d) => `- ${d.num}. ${d.title} (${d.timing}) · ${d.district}`)
        : [
            '- Ngày 01 Sáng: Hồ Hoàn Kiếm & Đền Ngọc Sơn (07:30 – 10:00)',
            '- Ngày 01 Trưa: Phố Cổ, Hàng Bạc & Cà phê trứng (10:00 – 13:30)',
            '- Ngày 01 Chiều: Văn Miếu – Quốc Tử Giám & Nhà Thờ Lớn (14:30 – 17:00)',
            '- Ngày 01 Tối: Nhà Hát Lớn & Phố đi bộ Hồ Gươm (19:00 – 21:30)',
            '- Ngày 02 Sáng: Hoàng Thành Thăng Long & Chùa Một Cột (08:00 – 11:30)',
            '- Ngày 02 Chiều: Hồ Tây & Chùa Trấn Quốc ngắm hoàng hôn (16:00 – 18:00)',
          ]),
    ];

    const payload = lines.join('\n');
    try {
      await navigator.clipboard.writeText(payload);
      if (feedbackEl) {
        feedbackEl.textContent = 'Đã sao chép lịch trình vào bộ nhớ tạm!';
        window.setTimeout(() => {
          feedbackEl.textContent = '';
        }, 3500);
      }
    } catch {
      if (feedbackEl) {
        feedbackEl.textContent = 'Trình duyệt không hỗ trợ sao chép tự động — bạn có thể dùng nút In / Lưu PDF.';
      }
    }
  });
}

function initDishModal() {
  const modal = document.querySelector('[data-dish-modal]');
  const closeBtn = modal?.querySelector('[data-dish-close]');
  const triggers = document.querySelectorAll('[data-open-dish]');
  if (!modal || !triggers.length) return;

  const indexEl = modal.querySelector('[data-dish-index]');
  const titleEl = modal.querySelector('[data-dish-title]');
  const subtitleEl = modal.querySelector('[data-dish-subtitle]');
  const imgEl = modal.querySelector('[data-dish-img]');
  const storyEl = modal.querySelector('[data-dish-story]');
  const ingredientsEl = modal.querySelector('[data-dish-ingredients]');
  const placesEl = modal.querySelector('[data-dish-places]');
  let lastTriggerEl = null;

  const openDish = (key, triggerEl = null) => {
    const dish = DISHES[key];
    if (!dish) return;
    lastTriggerEl = triggerEl;

    if (indexEl) indexEl.textContent = dish.index;
    if (titleEl) titleEl.textContent = dish.title;
    if (subtitleEl) subtitleEl.textContent = dish.subtitle;
    if (imgEl instanceof HTMLImageElement) {
      imgEl.src = dish.image;
      imgEl.alt = dish.alt;
      imgEl.classList.remove('editorial-modal__img--contain');
    }
    if (storyEl) storyEl.textContent = dish.story;

    if (ingredientsEl) {
      ingredientsEl.innerHTML = '';
      dish.ingredients.forEach((ing) => {
        const li = document.createElement('li');
        li.className = 'dish-ingredient-item';
        li.textContent = ing;
        ingredientsEl.appendChild(li);
      });
    }

    if (placesEl) {
      placesEl.innerHTML = '';
      dish.places.forEach((place) => {
        const row = document.createElement('div');
        row.className = 'dish-place-row';

        const info = document.createElement('div');
        const nameEl = document.createElement('strong');
        nameEl.style.color = 'var(--color-burgundy)';
        nameEl.textContent = place.name;

        const addrEl = document.createElement('p');
        addrEl.className = 'meta-line';
        addrEl.style.margin = '2px 0 0';
        addrEl.textContent = `${place.address} · ${place.note}`;

        info.appendChild(nameEl);
        info.appendChild(addrEl);

        const link = document.createElement('a');
        link.href = place.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'btn btn--secondary';
        link.style.minHeight = '36px';
        link.style.padding = '0.35rem 0.95rem';
        link.textContent = 'Thông tin & Bản đồ →';

        row.appendChild(info);
        row.appendChild(link);
        placesEl.appendChild(row);
      });
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn instanceof HTMLElement) closeBtn.focus();
  };

  const closeDish = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.location.search.includes('dish=')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash || ''}`);
    }
    if (lastTriggerEl instanceof HTMLElement) lastTriggerEl.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open-dish');
      if (key) openDish(key, btn);
    });
  });

  closeBtn?.addEventListener('click', closeDish);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDish();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeDish();
  });

  const urlDish = new URLSearchParams(window.location.search).get('dish');
  if (urlDish && DISHES[urlDish]) {
    const cuisineEl = document.getElementById('cuisine');
    if (cuisineEl) {
      cuisineEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      openDish(urlDish, null);
    }, 260);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAnimations();
  initIntroCarousel();
  initDestinationModal();
  initDishModal();
  initCardBookmarks();
  initCategoryFilter();
  initItineraryPreviewTabs();
  initLeafletHanoiMap();
  initContactForm();
  initBilingualHeroToggle();
  initPhotoLightbox();
  initPrepChecklist();
  initCopyItinerary();
  initImageFallbacks();
});
