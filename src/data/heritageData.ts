export interface TranscriptSegment {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
}

export type HeritageRegion = 'Miền Bắc' | 'Miền Trung' | 'Miền Nam';
export type ArchivalMotif = 'temple' | 'citadel' | 'port' | 'memorial';

export interface HeritageExhibit {
  id: string;
  indexLabel: string;
  accessionNumber: string;
  title: string;
  subtitle: string;
  category: string;
  region: HeritageRegion;
  lat: number;
  lng: number;
  era: string;
  location: string;
  medium: string;
  dimensions: string;
  readTime: string;
  imageUrl?: string;
  imageAlt: string;
  plateMotif?: ArchivalMotif;
  figureCaption: string;
  leadQuote: string;
  paragraphs: string[];
  marginNoteTitle: string;
  marginNote: string;
  provenance: string;
  audioTitle: string;
  audioNarrator: string;
  audioDurationSec: number;
  transcript: TranscriptSegment[];
}

export interface HeritageRiddle {
  id: string;
  exhibitId: string;
  title: string;
  question: string;
  imageUrl: string;
  imageAlt: string;
  hints: [string, string];
  options: string[];
  correctIndex: number;
  explanation: string;
}

// Ordered strictly from North to South (lat descending: 23.36°N -> 8.68°N)
export const HERITAGE_EXHIBITS: HeritageExhibit[] = [
  {
    id: 'cot-co-lung-cu',
    indexLabel: '01',
    accessionNumber: 'ACC. 1787.01',
    title: 'Cột Cờ Lũng Cú — Cực Bắc Tổ Quốc',
    subtitle: 'Điểm tựa chủ quyền biên cương trên đỉnh núi Rồng',
    category: 'Di tích chủ quyền biên giới',
    region: 'Miền Bắc',
    lat: 23.362,
    lng: 105.317,
    era: 'Lịch sử từ thời Lý – Tây Sơn · Xây mới năm 2010',
    location: 'Huyện Đồng Văn, Hà Giang',
    medium: 'Tháp bát giác ốp đá xanh kèm 8 mặt phù điêu trống đồng Đông Sơn',
    dimensions: 'Độ cao 1.470 m so với mực nước biển · Thân cột cao 33,15 m',
    readTime: '3 phút đọc',
    plateMotif: 'memorial',
    imageAlt: 'Bản lưu trữ kiến trúc tháp bát giác Cột cờ Lũng Cú trên đỉnh núi Rồng',
    figureCaption: 'Bản lưu trữ 01 — Tháp bát giác Cột cờ Lũng Cú mô phỏng dáng Cột cờ Hà Nội.',
    leadQuote:
      'Lá cờ rộng 54 mét vuông trên đỉnh núi Rồng tượng trưng cho tình đoàn kết bền chặt của 54 dân tộc anh em.',
    paragraphs: [
      'Nằm trên đỉnh núi Rồng (Long Sơn) thuộc xã Lũng Cú, huyện Đồng Văn, tỉnh Hà Giang, Cột cờ Lũng Cú đánh dấu điểm cực Bắc thiêng liêng của Tổ quốc Việt Nam. Tương truyền từ thời Lý Thường Kiệt cho đến triều Tây Sơn năm 1787, nơi đây đã dựng cột cờ và đặt trống đồng trấn ải vùng biên viễn.',
      'Công trình hiện nay được xây dựng lại năm 2010 theo mô hình hình bát giác giống Cột cờ Hà Nội, chân cột gắn tám tấm phù điêu bằng đá xanh chạm khắc hoa văn Trống đồng Đông Sơn và sinh hoạt văn hóa vùng cao.',
      'Leo qua 839 bậc đá từ chân núi, du khách sẽ chạm tới đỉnh tháp nơi lá cờ đỏ sao vàng rộng 54 mét vuông kiêu hãnh tung bay giữa mây ngàn Cao nguyên đá Đồng Văn.'
    ],
    marginNoteTitle: 'Con số 54 mét vuông',
    marginNote:
      'Diện tích lá cờ trên đỉnh Lũng Cú được quy định đúng 54 m² (9 m × 6 m) để tôn vinh 54 dân tộc cùng chung sống trên dải đất hình chữ S.',
    provenance: 'Di tích Lịch sử & Danh thắng Quốc gia Cột cờ Lũng Cú, Hà Giang.',
    audioTitle: 'Thuyết minh: Cột cờ Lũng Cú nơi địa đầu Tổ quốc',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 42,
    transcript: [
      {
        id: 'lc-1',
        startSec: 0,
        endSec: 14,
        text: 'Trên đỉnh núi Rồng thuộc Cao nguyên đá Đồng Văn, Cột cờ Lũng Cú sừng sững đánh dấu vùng đất địa đầu cực Bắc của Việt Nam.'
      },
      {
        id: 'lc-2',
        startSec: 14,
        endSec: 28,
        text: 'Chân cột hình bát giác chạm khắc tám bức phù điêu trống đồng gợi nhắc dấu ấn trấn ải biên cương từ thời Lý và thời Quang Trung.'
      },
      {
        id: 'lc-3',
        startSec: 28,
        endSec: 42,
        text: 'Hình ảnh lá cờ năm mươi bốn mét vuông tung bay trong gió núi luôn mang lại niềm xúc động tự hào cho mỗi người đặt chân tới đây.'
      }
    ]
  },
  {
    id: 'dien-bien-phu',
    indexLabel: '02',
    accessionNumber: 'ACC. 1954.02',
    title: 'Di Tích Điện Biên Phủ — Hầm Đờ Cát & Đồi A1',
    subtitle: 'Chiến trường "lừng lẫy năm châu, chấn động địa cầu" năm 1954',
    category: 'Di tích lịch sử chiến dịch',
    region: 'Miền Bắc',
    lat: 21.388,
    lng: 103.016,
    era: 'Chiến dịch 13/03 – 07/05/1954',
    location: 'Thành phố Điện Biên Phủ, Điện Biên',
    medium: 'Hầm thép vòm nửa chìm, bao cát, giao thông hào và cứ điểm Đồi A1',
    dimensions: 'Lòng chảo Mường Thanh 20 km × 6 km · Hầm dài 20 m, rộng 8 m',
    readTime: '5 phút đọc',
    imageUrl: '/src/assets/images/landmark_dien_bien_phu_1797600467345.jpg',
    imageAlt: 'Hầm Đờ Cát tại cánh đồng Mường Thanh Điện Biên Phủ với mái vòm thép đắp đất và dãy núi Tây Bắc phía sau',
    figureCaption: 'Hình 02 — Hầm chỉ huy tập đoàn cứ điểm Điện Biên Phủ tại trung tâm cánh đồng Mường Thanh.',
    leadQuote:
      'Năm mươi sáu ngày đêm khoét núi, ngủ hầm, mưa dầm, cơm vắt giữa lòng chảo Mường Thanh đã viết nên bản anh hùng ca chấm dứt ách thực dân.',
    paragraphs: [
      'Nằm giữa thung lũng Mường Thanh bao bọc bởi núi rừng Tây Bắc trùng điệp, Quần thể Di tích Chiến trường Điện Biên Phủ lưu giữ hàng loạt điểm lịch sử gắn liền với 56 ngày đêm chiến đấu anh dũng mùa xuân năm 1954, tiêu biểu là Đồi A1, Cầu Mường Thanh, Sở chỉ huy Mường Phăng và Hầm Đờ Cát.',
      'Hầm Đờ Cát nằm ở trung tâm tập đoàn cứ điểm, cấu tạo bằng những tấm vỉ sắt ghi sân bay và vòm tôn uốn cong ghép khít, phía trên đắp bao cát và đất dày để chống đạn pháo. Xung quanh hầm vẫn còn hàng rào dây thép gai và giao thông hào lịch sử.',
      'Đúng 17 giờ 30 phút ngày 7 tháng 5 năm 1954, lá cờ "Quyết chiến Quyết thắng" tung bay trên nóc hầm Đờ Cát, đánh dấu thắng lợi hoàn toàn của Chiến dịch Điện Biên Phủ.'
    ],
    marginNoteTitle: 'Đồi A1 — Đường hầm khối bộc phá',
    marginNote:
      'Trên Đồi A1 vẫn bảo tồn hố bộc phá sâu do công binh đào đường hầm dài 49 m xuyên vào lòng đồi đặt 960 kg thuốc nổ đêm 6/5/1954.',
    provenance: 'Di tích Lịch sử Quốc gia Đặc biệt Chiến trường Điện Biên Phủ.',
    audioTitle: 'Thuyết minh: Ký ức 56 ngày đêm Điện Biên Phủ',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 47,
    transcript: [
      {
        id: 'dbp-1',
        startSec: 0,
        endSec: 16,
        text: 'Giữa lòng chảo Mường Thanh của tỉnh Điện Biên, cụm di tích lịch sử Điện Biên Phủ lưu giữ dấu ấn chiến thắng vang dội năm 1954.'
      },
      {
        id: 'dbp-2',
        startSec: 16,
        endSec: 32,
        text: 'Tại khu hầm Đờ Cát và cứ điểm Đồi A1, du khách vẫn có thể hình dung rõ hệ thống giao thông hào và cấu trúc công sự năm xưa.'
      },
      {
        id: 'dbp-3',
        startSec: 32,
        endSec: 47,
        text: 'Ngày 7 tháng 5 năm 1954 mãi đi vào lịch sử dân tộc và thế giới như biểu tượng sáng ngời của khát vọng độc lập.'
      }
    ]
  },
  {
    id: 'den-hung-phu-tho',
    indexLabel: '03',
    accessionNumber: 'ACC. -2000.03',
    title: 'Đền Hùng — Núi Nghĩa Lĩnh Đất Tổ',
    subtitle: 'Không gian thiêng liêng thờ các Vua Hùng dựng nước Văn Lang',
    category: 'Di tích cội nguồn',
    region: 'Miền Bắc',
    lat: 21.368,
    lng: 105.324,
    era: 'Thời đại Hùng Vương · Giỗ Tổ 10/3 Âm lịch',
    location: 'Thành phố Việt Trì, Phú Thọ',
    medium: 'Quần thể đền Hạ, đền Trung, đền Thượng và Lăng Vua Hùng',
    dimensions: 'Núi Nghĩa Lĩnh cao 175 m · Quần thể 845 ha',
    readTime: '4 phút đọc',
    plateMotif: 'temple',
    imageAlt: 'Bản đồ họa kiến trúc Đền Hùng trên đỉnh núi Nghĩa Lĩnh',
    figureCaption: 'Bản lưu trữ 03 — Trục hành hương qua đền Hạ, đền Trung lên đền Thượng trên đỉnh Nghĩa Lĩnh.',
    leadQuote:
      'Tín ngưỡng thờ cúng Hùng Vương là sợi dây tâm linh gắn kết cộng đồng người Việt suốt hàng ngàn năm lịch sử.',
    paragraphs: [
      'Nằm trên núi Nghĩa Lĩnh (núi Cả) cao 175 mét soi bóng xuống ngã ba sông Bạch Hạc, Khu Di tích Lịch sử Đền Hùng là nơi hội tụ những dấu tích linh thiêng gắn với buổi bình minh dựng nước Văn Lang của mười tám đời Vua Hùng.',
      'Con đường hành hương dẫn du khách bước qua hơn hai trăm bậc đá uốn lượn dưới tán rừng cổ thụ để lần lượt chiêm bái Đền Hạ, Đền Trung — nơi truyền thuyết kể rằng các Vua Hùng cùng Lạc Hầu, Lạc Tướng bàn việc nước — rồi lên tới Đền Thượng trên đỉnh núi.',
      'Ngày Giỗ Tổ Hùng Vương mùng 10 tháng 3 âm lịch hàng năm đã trở thành quốc lễ thiêng liêng, nhắc nhở truyền thống "Uống nước nhớ nguồn" của muôn triệu người con đất Việt.'
    ],
    marginNoteTitle: 'Tín ngưỡng thờ cúng Hùng Vương',
    marginNote:
      'Năm 2012, UNESCO chính thức vinh danh Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ là Di sản Văn hóa Phi vật thể đại diện của nhân loại.',
    provenance: 'Di tích Lịch sử Quốc gia Đặc biệt Đền Hùng, Phú Thọ.',
    audioTitle: 'Thuyết minh: Hành hương về Đất Tổ Nghĩa Lĩnh',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 44,
    transcript: [
      {
        id: 'dh-1',
        startSec: 0,
        endSec: 15,
        text: 'Trên đỉnh núi Nghĩa Lĩnh vùng trung du Phú Thọ, quần thể Đền Hùng từ lâu đã là biểu tượng cội nguồn thiêng liêng của dân tộc Việt Nam.'
      },
      {
        id: 'dh-2',
        startSec: 15,
        endSec: 30,
        text: 'Theo trục bậc đá cổ, người hành hương đi qua Đền Hạ, Đền Trung, Đền Thượng và Giếng Ngọc để tưởng nhớ công lao các Vua Hùng dựng nước Văn Lang.'
      },
      {
        id: 'dh-3',
        startSec: 30,
        endSec: 44,
        text: 'Câu ca "Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mùng mười tháng ba" vẫn ngân vang mãi trong tâm thức văn hóa Việt.'
      }
    ]
  },
  {
    id: 'thanh-co-loa',
    indexLabel: '04',
    accessionNumber: 'ACC. -0257.04',
    title: 'Thành Cổ Loa — Kinh Đô Nước Âu Lạc',
    subtitle: 'Tòa thành đất ba vòng xoáy ốc cổ xưa nhất Việt Nam',
    category: 'Thành cổ & truyền thuyết',
    region: 'Miền Bắc',
    lat: 21.112,
    lng: 105.875,
    era: 'Thế kỷ III trước Công nguyên · Thời An Dương Vương',
    location: 'Huyện Đông Anh, Hà Nội',
    medium: 'Thành đất đắp kết hợp hào nước tự nhiên và cụm đền thờ cổ',
    dimensions: 'Chu vi vòng ngoài 8 km · Diện tích bảo tồn gần 500 ha',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_co_loa_hanoi_1797600467668.jpg',
    imageAlt: 'Cổng tam quan rêu phong dưới tán đa cổ thụ tại Đền thờ An Dương Vương trong khu di tích Thành Cổ Loa',
    figureCaption: 'Hình 04 — Tam quan cổ kính Đền Thượng thờ An Dương Vương tại trung tâm Thành Nội.',
    leadQuote:
      'Ba vòng tường thành đắp đất uốn lượn như hình trôn ốc gắn liền với câu chuyện Nỏ Thần và mối tình bi tráng Mỵ Châu – Trọng Thủy.',
    paragraphs: [
      'Sau khi thống nhất các bộ tộc Lạc Việt và Âu Việt lập nên nhà nước Âu Lạc vào thế kỷ III trước Công nguyên, Thục Phán – An Dương Vương đã chọn vùng đất Phong Khê bên sông Hoàng Giang để xây dựng kinh đô Cổ Loa.',
      'Thành Cổ Loa là công trình quân sự cổ đại quy mô lớn nhất Việt Nam với ba vòng thành đất khép kín (Thành Ngoại, Thành Trung, Thành Nội) nối với nhau bởi các hào nước sâu có thể đưa thuyền chiến cơ động trực tiếp từ sông Hồng vào.',
      'Các cuộc khai quật tại Cổ Loa đã tìm thấy hàng vạn mũi tên đồng ba cạnh sắc bén tại Cầu Vực và trống đồng Cổ Loa, minh chứng cho trình độ đúc đồng và kỹ thuật chế tác vũ khí vượt bậc của người Việt cổ.'
    ],
    marginNoteTitle: 'Mũi tên đồng Cầu Vực',
    marginNote:
      'Hơn 10.000 mũi tên đồng ba cạnh đồng đều được phát hiện tại di chỉ Cầu Vực năm 1959 khẳng định cơ sở lịch sử của truyền thuyết Nỏ Liên Châu.',
    provenance: 'Di tích Lịch sử Kiến trúc Nghệ thuật & Khảo cổ Quốc gia Đặc biệt Cổ Loa.',
    audioTitle: 'Thuyết minh: Ba vòng thành đất Cổ Loa',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 46,
    transcript: [
      {
        id: 'cl-1',
        startSec: 0,
        endSec: 15,
        text: 'Thành Cổ Loa tại Đông Anh, Hà Nội là kinh đô của nhà nước Âu Lạc từ thế kỷ thứ ba trước Công nguyên dưới thời An Dương Vương.'
      },
      {
        id: 'cl-2',
        startSec: 15,
        endSec: 31,
        text: 'Ba vòng lũy đất đắp kết hợp hào nước uốn lượn tạo thành hệ thống phòng thủ vừa kiên cố vừa thuận tiện cho thủy quân.'
      },
      {
        id: 'cl-3',
        startSec: 31,
        endSec: 46,
        text: 'Kho mũi tên đồng hàng vạn chiếc tìm thấy tại đây là bằng chứng khảo cổ quý giá về sức sáng tạo của tổ tiên thời dựng nước.'
      }
    ]
  },
  {
    id: 'hoang-thanh-thang-long',
    indexLabel: '05',
    accessionNumber: 'ACC. 1010.05',
    title: 'Hoàng Thành Thăng Long — Cổng Đoan Môn',
    subtitle: 'Trung tâm quyền lực suốt hơn mười thế kỷ của các triều đại',
    category: 'Hoàng thành lịch sử',
    region: 'Miền Bắc',
    lat: 21.035,
    lng: 105.840,
    era: 'Thế kỷ XI – XIX · Lý, Trần, Lê, Nguyễn',
    location: 'Quận Ba Đình, Hà Nội',
    medium: 'Gạch vồ cổ, đá xanh chạm khắc và vôi vữa truyền thống',
    dimensions: 'Khu trung tâm 18.395 m² · Đoan Môn 5 cửa vòm',
    readTime: '5 phút đọc',
    imageUrl: '/src/assets/images/landmark_hoang_thanh_hanoi_1797600082192.jpg',
    imageAlt: 'Cổng Đoan Môn tại Khu di tích Hoàng thành Thăng Long Hà Nội với năm cửa vòm gạch đá rêu phong',
    figureCaption: 'Hình 05 — Đoan Môn, cổng chính dẫn vào khu vực Cấm thành Thăng Long xưa.',
    leadQuote:
      'Lớp lớp tầng văn hóa dưới lòng đất Hoàng thành Thăng Long là cuốn biên niên sử liên tục hiếm có kéo dài hơn một thiên niên kỷ.',
    paragraphs: [
      'Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư ra thành Đại La và đổi tên là Thăng Long, mở đầu kỷ nguyên phát triển rực rỡ của quốc gia Đại Việt. Hoàng thành Thăng Long giữ vai trò kinh đô suốt các triều Lý, Trần, Lê sơ, Mạc và Lê trung hưng trước khi triều Nguyễn đặt làm hành cung Bắc thành.',
      'Đoan Môn là cổng thành phía Nam dẫn thẳng vào Điện Kính Thiên trên trục chính tâm. Công trình hiện còn mang dáng dấp kiến trúc thời Lê – Nguyễn với năm cửa cuốn vòm bằng gạch đá vững chãi, chính giữa gắn tấm biển đá khắc hai chữ Đoan Môn.',
      'Các cuộc khai quật khảo cổ tại 18 Hoàng Diệu liền kề đã phát lộ hàng triệu di vật gốm sứ, đầu rồng đất nung thời Lý – Trần và hệ thống giếng cổ, cống thoát nước chồng xếp qua nhiều tầng thời gian.'
    ],
    marginNoteTitle: 'Tầng văn hóa khảo cổ',
    marginNote:
      'Tại hố khai quật Hoàng Diệu, các nhà khảo cổ ghi nhận tới 4–5 tầng kiến trúc chồng lên nhau từ thời Đại La thế kỷ VII đến thời Nguyễn thế kỷ XIX.',
    provenance: 'Khu Trung tâm Hoàng thành Thăng Long — Di sản Văn hóa Thế giới UNESCO (2010).',
    audioTitle: 'Thuyết minh: Đoan Môn và Kinh đô Thăng Long',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 48,
    transcript: [
      {
        id: 'ht-1',
        startSec: 0,
        endSec: 16,
        text: 'Hoàng thành Thăng Long được vua Lý Thái Tổ khởi lập từ năm 1010, đánh dấu bước chuyển mình vĩ đại của kinh đô Đại Việt.'
      },
      {
        id: 'ht-2',
        startSec: 16,
        endSec: 32,
        text: 'Cổng Đoan Môn với năm lối cuốn vòm đá gạch nằm trên trục thần đạo nối liền Cột cờ Hà Nội tới nền Điện Kính Thiên.'
      },
      {
        id: 'ht-3',
        startSec: 32,
        endSec: 48,
        text: 'Đây là di tích hiếm hoi trên thế giới chứng kiến sự tiếp nối liên tục của trung tâm quyền lực suốt hơn mười ba thế kỷ.'
      }
    ]
  },
  {
    id: 'chua-mot-cot',
    indexLabel: '06',
    accessionNumber: 'ACC. 1049.06',
    title: 'Chùa Một Cột — Liên Hoa Đài Thời Lý',
    subtitle: 'Đóa sen gỗ vươn lên từ mặt hồ Linh Chiểu gần một thiên niên kỷ',
    category: 'Di tích kiến trúc Phật giáo',
    region: 'Miền Bắc',
    lat: 21.036,
    lng: 105.833,
    era: 'Năm 1049 · Triều Lý Thái Tông',
    location: 'Quận Ba Đình, Hà Nội',
    medium: 'Gỗ lim chạm khắc, ngói mũi hài và trụ đá xanh ghép hai khúc',
    dimensions: 'Trụ đá cao 4 m (không tính phần chìm) · Đài sen vuông 3 m × 3 m',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_chua_mot_cot_1797600082039.jpg',
    imageAlt: 'Chùa Một Cột Hà Nội với ngôi chùa gỗ mái cong đặt trên một trụ đá giữa hồ sen',
    figureCaption: 'Hình 06 — Liên Hoa Đài đặt trên trụ đá giữa hồ Linh Chiểu thanh tịnh.',
    leadQuote:
      'Một cấu trúc gỗ bề thế nhưng chỉ đứng trên duy nhất một cột đá tạo cảm giác nhẹ bỗng như đóa sen đang nở trên mặt nước.',
    paragraphs: [
      'Theo sử sách, Chùa Một Cột (tên chữ là Diên Hựu Tự, nghĩa là "Phúc lành dài lâu") được vua Lý Thái Tông cho xây dựng vào năm 1049. Tương truyền nhà vua chiêm bao thấy Quan Thế Âm Bồ Tát ngự trên tòa sen dắt tay mình lên đài, nên khi tỉnh dậy đã cho dựng chùa theo dáng hoa sen giữa hồ vuông.',
      'Kỹ thuật kết cấu của Liên Hoa Đài rất độc đáo: hệ thống các thanh gỗ lim đan cài hình cánh sen xòe rộng từ đỉnh cột đá đường kính 1,2 mét, đỡ toàn bộ ngôi điện nhỏ phía trên mà vẫn đảm bảo độ cân bằng tuyệt đối.',
      'Trải qua nhiều lần trùng tu dưới các triều Trần, Lê, Nguyễn và phục dựng nguyên bản năm 1955, Chùa Một Cột trở thành một trong những biểu tượng kiến trúc giàu chất thơ nhất của văn hóa Việt Nam.'
    ],
    marginNoteTitle: 'Kết cấu rường cột',
    marginNote:
      'Tám thanh gỗ đỡ xòe chéo từ thân cột đá hoạt động như hệ thống cánh tay đòn phân tán đều trọng lực mái ngói xuống tâm trụ.',
    provenance: 'Di tích Lịch sử Văn hóa Quốc gia Đặc biệt · Kỷ lục Kiến trúc độc đáo châu Á.',
    audioTitle: 'Thuyết minh: Đóa sen gỗ Chùa Một Cột',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 45,
    transcript: [
      {
        id: 'mc-1',
        startSec: 0,
        endSec: 15,
        text: 'Khởi dựng năm 1049 dưới triều vua Lý Thái Tông, Chùa Một Cột mang tên chữ Diên Hựu với ước vọng phúc lành bền lâu cho quốc thái dân an.'
      },
      {
        id: 'mc-2',
        startSec: 15,
        endSec: 30,
        text: 'Toàn bộ ngôi điện gỗ tinh xảo được nâng đỡ bằng hệ thống thanh chống tỏa rộng trên đỉnh một cột đá duy nhất giữa lòng hồ sen vuông.'
      },
      {
        id: 'mc-3',
        startSec: 30,
        endSec: 45,
        text: 'Sự kết hợp hài hòa giữa hình vuông mặt hồ, hình tròn trụ đá và mái cong tạo nên tác phẩm kiến trúc độc nhất vô nhị.'
      }
    ]
  },
  {
    id: 'den-ngoc-son',
    indexLabel: '07',
    accessionNumber: 'ACC. 1865.07',
    title: 'Đền Ngọc Sơn & Cầu Thê Húc — Hồ Hoàn Kiếm',
    subtitle: 'Quần thể danh thắng văn chương giữa trái tim Thủ đô',
    category: 'Di tích văn hóa – danh thắng',
    region: 'Miền Bắc',
    lat: 21.031,
    lng: 105.853,
    era: 'Thế kỷ XIX · Tu bổ năm 1865 (Nguyễn Văn Siêu)',
    location: 'Quận Hoàn Kiếm, Hà Nội',
    medium: 'Cầu gỗ sơn son, cổng Nghi Môn gạch đá và Tháp Bút đá xanh',
    dimensions: 'Cầu Thê Húc dài 44 m gồm 15 nhịp · 32 chân cột gỗ',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_den_ngoc_son_1797600465710.jpg',
    imageAlt: 'Cầu Thê Húc sơn son đỏ cong mềm mại dẫn qua mặt hồ Hoàn Kiếm vào Đền Ngọc Sơn',
    figureCaption: 'Hình 07 — Cầu Thê Húc ("Nơi ánh nắng ban mai đậu lại") bắc ra đảo Ngọc.',
    leadQuote:
      'Ngọn Tháp Bút viết lên trời xanh, Đài Nghiên hứng ánh nhật nguyệt và cầu Thê Húc cong như dải lụa đỏ là bản tuyên ngôn về văn hiến Thăng Long.',
    paragraphs: [
      'Nằm trên đảo Ngọc giữa hồ Hoàn Kiếm, Đền Ngọc Sơn thờ Đức Thánh Trần Hưng Đạo cùng Văn Xương Đế Quân. Năm 1865, danh sĩ Nguyễn Văn Siêu đã chủ trì cuộc đại trùng tu, dựng thêm Tháp Bút, Đài Nghiên và nối liền bờ hồ với đảo bằng chiếc cầu gỗ sơn son mang tên Thê Húc.',
      'Cầu Thê Húc có nghĩa là "giọt ánh sáng ban mai đậu lại", uốn cong nhẹ với 15 nhịp gỗ vững chãi hướng về phía mặt trời mọc. Bước qua cầu là tới cổng Đắc Nguyệt Lâu rợp bóng cổ thụ trước khi vào điện chính.',
      'Trên đỉnh Tháp Bút bằng đá dựng ngoài bờ hồ khắc ba chữ lớn "Tả Thanh Thiên" (Viết lên trời xanh), thể hiện khí phách ngay thẳng và tinh thần trọng học của kẻ sĩ Bắc Hà.'
    ],
    marginNoteTitle: 'Tả Thanh Thiên',
    marginNote:
      'Tháp Bút cao 28 m gồm năm tầng đá xếp chồng trên núi Độc Tôn, đỉnh tháp tạc dáng ngòi bút lông hướng thẳng lên bầu trời.',
    provenance: 'Di tích Quốc gia Đặc biệt Hồ Hoàn Kiếm và Đền Ngọc Sơn, Hà Nội.',
    audioTitle: 'Thuyết minh: Đảo Ngọc và Cầu Thê Húc',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 45,
    transcript: [
      {
        id: 'ns-1',
        startSec: 0,
        endSec: 15,
        text: 'Giữa lòng hồ Hoàn Kiếm xanh biếc, cây cầu gỗ sơn son Thê Húc dẫn du khách bước qua mặt nước để vào không gian thanh tịnh của Đền Ngọc Sơn.'
      },
      {
        id: 'ns-2',
        startSec: 15,
        endSec: 30,
        text: 'Cụm kiến trúc Tháp Bút, Đài Nghiên và cầu Thê Húc do danh sĩ Nguyễn Văn Siêu kiến tạo năm 1865 mang đậm triết lý văn chương Thăng Long.'
      },
      {
        id: 'ns-3',
        startSec: 30,
        endSec: 45,
        text: 'Công trình từ lâu đã trở thành biểu tượng văn hóa thân thuộc, lưu giữ hồn thiêng sông núi giữa lòng Hà Nội.'
      }
    ]
  },
  {
    id: 'khue-van-cac',
    indexLabel: '08',
    accessionNumber: 'ACC. 1805.08',
    title: 'Khuê Văn Các — Văn Miếu Quốc Tử Giám',
    subtitle: 'Biểu tượng văn hiến và trường đại học đầu tiên của Việt Nam',
    category: 'Di tích giáo dục',
    region: 'Miền Bắc',
    lat: 21.028,
    lng: 105.835,
    era: 'Năm 1070 (Văn Miếu) · 1805 (Khuê Văn Các)',
    location: 'Quận Đống Đa, Hà Nội',
    medium: 'Gạch Bát Tràng, đá xanh và gỗ lim sơn son',
    dimensions: 'Mặt bằng vuông 6,8 m × 6,8 m · Cao 8,98 m',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/heritage_khue_van_cac_1797599512616.jpg',
    imageAlt: 'Khuê Văn Các với tầng gác gỗ sơn son bốn cửa tròn soi bóng qua hồ Thiên Quang',
    figureCaption: 'Hình 08 — Khuê Văn Các nhìn từ sân Đại Trung hướng thẳng ra giếng Thiên Quang.',
    leadQuote:
      'Hình tròn của cửa sổ gác Khuê Văn đặt trên nền vuông của đài gạch là ẩn dụ tinh tế cho triết lý Trời tròn – Đất vuông và ánh sáng tri thức.',
    paragraphs: [
      'Được Tổng trấn Bắc thành Nguyễn Văn Thành cho xây dựng vào năm 1805 trong khuôn viên Văn Miếu – Quốc Tử Giám (khởi lập năm 1070), Khuê Văn Các nằm ở vị trí trung tâm trên trục thần đạo. Dù quy mô không đồ sộ, công trình lại đạt đến sự cân bằng hiếm có về tỷ lệ kiến trúc cổ truyền.',
      'Tầng dưới gồm bốn trụ gạch vuông trổ hoa văn tinh giản tạo khoảng thông thoáng đón gió. Tầng trên là một cổ lâu bằng gỗ sơn đỏ, bốn mặt trổ cửa sổ tròn với những con tiện gỗ tỏa ra xung quanh tựa như những tia sáng phát ra từ chòm sao Khuê — ngôi sao chủ về văn chương và khoa bảng.',
      'Ngay phía sau Khuê Văn Các là giếng Thiên Quang hình vuông và hai dãy 82 tấm bia Tiến sĩ đặt trên lưng rùa đá khắc tên 1.304 vị đại khoa suốt ba thế kỷ.'
    ],
    marginNoteTitle: 'Bia Tiến sĩ UNESCO',
    marginNote:
      '82 tấm bia Tiến sĩ thời Lê – Mạc hai bên giếng Thiên Quang đã được UNESCO ghi danh là Di sản Tư liệu Thế giới nhờ giá trị lịch sử và nghệ thuật thư pháp.',
    provenance: 'Di tích Quốc gia Đặc biệt Văn Miếu – Quốc Tử Giám, Hà Nội.',
    audioTitle: 'Thuyết minh: Ánh sao Khuê tại Quốc Tử Giám',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 46,
    transcript: [
      {
        id: 'kv-1',
        startSec: 0,
        endSec: 15,
        text: 'Khuê Văn Các, xây dựng năm 1805, là công trình tiêu biểu mang biểu tượng văn hiến ngàn năm của mảnh đất Thăng Long – Hà Nội.'
      },
      {
        id: 'kv-2',
        startSec: 15,
        endSec: 31,
        text: 'Gác gỗ tầng trên mở bốn cửa sổ tròn có những thanh gỗ tỏa tia như ánh sáng của sao Khuê soi rọi xuống mặt nước vuông vức của giếng Thiên Quang.'
      },
      {
        id: 'kv-3',
        startSec: 31,
        endSec: 46,
        text: 'Công trình nhỏ nhắn nhưng cô đọng sâu sắc tinh thần hiếu học, trọng hiền tài và vẻ đẹp thanh nhã của kiến trúc truyền thống Việt Nam.'
      }
    ]
  },
  {
    id: 'nha-tu-hoa-lo',
    indexLabel: '09',
    accessionNumber: 'ACC. 1896.09',
    title: 'Di Tích Nhà Tù Hỏa Lò — Phố Hỏa Lò',
    subtitle: 'Chứng tích tinh thần bất khuất giữa lòng Thủ đô',
    category: 'Di tích lịch sử cách mạng',
    region: 'Miền Bắc',
    lat: 21.025,
    lng: 105.846,
    era: 'Xây năm 1896 · Giai đoạn 1896 – 1973',
    location: 'Quận Hoàn Kiếm, Hà Nội',
    medium: 'Tường đá dày, gạch nung và hệ thống xà lim bảo tồn nguyên trạng',
    dimensions: 'Diện tích bảo tồn 2.434 m² · Tường bao cao 4 m',
    readTime: '4 phút đọc',
    plateMotif: 'memorial',
    imageAlt: 'Bản đồ họa kiến trúc cổng vòm đá và đài tưởng niệm Nhà tù Hỏa Lò Hà Nội',
    figureCaption: 'Bản lưu trữ 09 — Khu cổng chính và cây bàng cổ thụ gắn liền với ký ức các chiến sĩ cách mạng.',
    leadQuote:
      'Trong chốn lao tù khắc nghiệt nhất, những bức tường đá Hỏa Lò lại chứng kiến sức sống bền bỉ của tình đồng chí và ý chí tự do.',
    paragraphs: [
      'Được thực dân Pháp xây dựng năm 1896 trên nền đất làng nghề làm ấm đất và lò nung Phủ Khánh (vì thế có tên dân gian là Hỏa Lò), đây từng là một trong những nhà giam kiên cố bậc nhất Đông Dương với tường đá cao bốn mét gắn mảnh thủy tinh và hệ thống cửa sắt nhập từ Pháp.',
      'Qua nhiều thập kỷ, hàng nghìn chiến sĩ yêu nước và nhà cách mạng tiền bối như Phan Bội Châu, Nguyễn Văn Cừ, Hoàng Văn Thụ, Trường Chinh, Đỗ Mười từng bị giam giữ tại đây nhưng vẫn biến nhà tù thành trường học lý luận và nơi xuất bản báo bí mật.',
      'Từ năm 1964 đến 1973, một phần khu giam còn là nơi quản lý các phi công Mỹ bị bắn rơi, trước khi được bảo tồn thành khu di tích giáo dục truyền thống và thông điệp hòa bình giữa trung tâm Hà Nội.'
    ],
    marginNoteTitle: 'Cây bàng Hỏa Lò',
    marginNote:
      'Cây bàng cổ thụ giữa sân trại giam từng che bóng mát, cung cấp lá và quả non giúp các tù nhân chính trị chống chọi bệnh tật trong thời kỳ bị giam cầm.',
    provenance: 'Di tích Lịch sử Quốc gia Nhà tù Hỏa Lò, Hà Nội.',
    audioTitle: 'Thuyết minh: Ký ức lịch sử tại Di tích Hỏa Lò',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 45,
    transcript: [
      {
        id: 'hl2-1',
        startSec: 0,
        endSec: 15,
        text: 'Xây dựng năm 1896 trên đất làng nghề làm hỏa lò xưa của Thăng Long, Di tích Nhà tù Hỏa Lò nằm ngay giữa trung tâm Hà Nội.'
      },
      {
        id: 'hl2-2',
        startSec: 15,
        endSec: 30,
        text: 'Bất chấp xiềng xích khắc nghiệt, nhiều thế hệ chiến sĩ yêu nước đã giữ vững khí tiết và truyền lửa đấu tranh ngay trong các phòng giam.'
      },
      {
        id: 'hl2-3',
        startSec: 30,
        endSec: 45,
        text: 'Ngày nay, không gian trưng bày tại Hỏa Lò là điểm đến giáo dục lịch sử sống động thu hút đông đảo du khách trong và ngoài nước.'
      }
    ]
  },
  {
    id: 'bai-coc-bach-dang',
    indexLabel: '10',
    accessionNumber: 'ACC. 1288.10',
    title: 'Khu Di Tích Bạch Đằng Giang & Bãi Cọc Yên Giang',
    subtitle: 'Ba lần đại phá thủy quân xâm lược trên cửa sông lịch sử',
    category: 'Di tích chiến trận thủy chiến',
    region: 'Miền Bắc',
    lat: 20.941,
    lng: 106.784,
    era: 'Các năm 938 · 981 · 1288',
    location: 'Thị xã Quảng Yên, Quảng Ninh & Hải Phòng',
    medium: 'Hàng trăm cọc gỗ lim đẽo nhọn đóng sâu xuống tầng đất sét lòng sông',
    dimensions: 'Cọc gỗ dài 2,6–3,2 m · Đường kính 20–30 cm',
    readTime: '4 phút đọc',
    plateMotif: 'port',
    imageAlt: 'Bản lưu trữ sơ đồ trận địa cọc gỗ lim trên cửa sông Bạch Đằng',
    figureCaption: 'Bản lưu trữ 10 — Mặt cắt trận địa cọc gỗ lim lợi dụng thủy triều cửa sông Bạch Đằng.',
    leadQuote:
      'Sông Bạch Đằng là bản anh hùng ca độc đáo về nghệ thuật lấy tự nhiên làm vũ khí: mượn con nước thủy triều nhấn chìm hạm đội đối phương.',
    paragraphs: [
      'Không có dòng sông nào trong lịch sử Việt Nam gắn liền với ba chiến công hiển hách trước thủy quân xâm lược như sông Bạch Đằng: chiến thắng của Ngô Quyền năm 938 chấm dứt hơn một nghìn năm Bắc thuộc, trận phá quân Tống của Lê Hoàn năm 981 và đại thắng Nguyên Mông của Hưng Đạo Đại Vương Trần Quốc Tuấn năm 1288.',
      'Bí quyết quân sự thiên tài là nắm chắc quy luật lên xuống của con nước thủy triều vùng cửa biển. Quân dân ta đẽo nhọn hàng nghìn thân gỗ lim, gỗ táu đóng sâu thành bãi cọc ngầm tại những khúc sông hiểm yếu như bãi cọc Yên Giang và Đồng Vạn Muối.',
      'Khi triều cường lên cao che khuất đầu cọc, đội thuyền nhẹ của ta nhử chiến thuyền giặc tiến sâu vào trận địa rồi chờ lúc nước rút nhanh để hạm đội đối phương mắc cạn, vỡ tan vào bãi cọc.'
    ],
    marginNoteTitle: 'Bãi cọc Yên Giang',
    marginNote:
      'Bãi cọc cổ phát hiện năm 1953 tại Yên Giang (Quảng Yên) bảo tồn nguyên trạng hàng trăm đầu cọc gỗ lim vẫn còn sắc nét dấu rìu đẽo từ thế kỷ XIII.',
    provenance: 'Di tích Lịch sử Quốc gia Đặc biệt Khu di tích Bạch Đằng.',
    audioTitle: 'Thuyết minh: Ba khúc tráng ca trên sông Bạch Đằng',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 45,
    transcript: [
      {
        id: 'bd-1',
        startSec: 0,
        endSec: 15,
        text: 'Dòng sông Bạch Đằng đổ ra vịnh Hạ Long là nơi chứng kiến ba trận thủy chiến lẫy lừng của Ngô Quyền, Lê Đại Hành và Trần Hưng Đạo.'
      },
      {
        id: 'bd-2',
        startSec: 15,
        endSec: 30,
        text: 'Lợi dụng con nước thủy triều lên xuống mạnh mẽ, cha ông ta đã dựng nên những bãi cọc gỗ lim vạt nhọn ẩn dưới lòng sông.'
      },
      {
        id: 'bd-3',
        startSec: 30,
        endSec: 45,
        text: 'Những đầu cọc gỗ lim còn nguyên vẹn tại bãi Yên Giang ngày nay là chứng tích chân thực cho trí tuệ quân sự kiệt xuất của dân tộc.'
      }
    ]
  },
  {
    id: 'co-do-hoa-lu',
    indexLabel: '11',
    accessionNumber: 'ACC. 0968.11',
    title: 'Cố Đô Hoa Lư — Đền Vua Đinh Tiên Hoàng',
    subtitle: 'Kinh đô đầu tiên của nhà nước phong kiến tập quyền Đại Cồ Việt',
    category: 'Cố đô lịch sử',
    region: 'Miền Bắc',
    lat: 20.285,
    lng: 105.907,
    era: 'Năm 968 · Triều Đinh – Tiền Lê',
    location: 'Huyện Hoa Lư, Ninh Bình',
    medium: 'Núi đá vôi tự nhiên kết hợp tường gạch cổ và điêu khắc đá xanh',
    dimensions: 'Quần thể rộng 300 ha · Long sàng đá nguyên khối',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_co_do_hoa_lu_1797600080992.jpg',
    imageAlt: 'Đền thờ Vua Đinh Tiên Hoàng tại Cố đô Hoa Lư Ninh Bình với long sàng đá chạm rồng trước dãy núi đá vôi',
    figureCaption: 'Hình 11 — Sân rồng và nghi môn Đền Vua Đinh Tiên Hoàng tựa lưng vào dãy núi Mã Yên.',
    leadQuote:
      'Dựa vào tường thành thiên nhiên của những dãy núi đá vôi trùng điệp, Đinh Bộ Lĩnh đã dựng nên kinh đô Hoa Lư thống nhất giang sơn sau loạn 12 sứ quân.',
    paragraphs: [
      'Năm 968, sau khi dẹp yên 12 sứ quân, Đinh Bộ Lĩnh lên ngôi Hoàng đế, đặt tên nước là Đại Cồ Việt và chọn vùng thung lũng Hoa Lư làm kinh đô. Nhờ địa thế núi đá vôi bao bọc như bình phong và sông Hoàng Long uốn lượn phía trước, Hoa Lư trở thành tòa thành tự nhiên bất khả xâm phạm.',
      'Tại trung tâm thành Nội xưa nay là Đền Vua Đinh Tiên Hoàng và Đền Vua Lê Đại Hành được trùng tu vào thế kỷ XVII theo kiểu "nội công ngoại quốc". Trước sân bái đường là hai chiếc long sàng bằng đá xanh nguyên khối chạm khắc hình rồng thời Lê trung hưng cực kỳ tinh xảo.',
      'Hoa Lư giữ vai trò kinh đô suốt 42 năm (968–1010) qua ba triều đại Đinh, Tiền Lê và đầu thời Lý, đặt nền móng vững chắc cho nền độc lập tự chủ lâu dài của dân tộc Việt Nam.'
    ],
    marginNoteTitle: 'Long sàng đá cổ',
    marginNote:
      'Long sàng trước sân Đền Vua Đinh được tạc từ một khối đá xanh liền mạch, mặt chạm nổi hình rồng uốn lượn giữa mây lửa và chim phượng.',
    provenance: 'Quần thể Danh thắng Tràng An – Hoa Lư — Di sản Thế giới UNESCO (2014).',
    audioTitle: 'Thuyết minh: Đất kinh kỳ đầu tiên Hoa Lư',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 47,
    transcript: [
      {
        id: 'hl-1',
        startSec: 0,
        endSec: 16,
        text: 'Năm 968, Đinh Tiên Hoàng Đế lập quốc hiệu Đại Cồ Việt và chọn vùng núi non hiểm trở Hoa Lư làm kinh đô đầu tiên của nước nhà thống nhất.'
      },
      {
        id: 'hl-2',
        startSec: 16,
        endSec: 32,
        text: 'Người xưa đã khéo léo đắp những đoạn tường thành nối liền các ngọn núi đá vôi, biến cả thung lũng thành một pháo đài thiên tạo.'
      },
      {
        id: 'hl-3',
        startSec: 32,
        endSec: 47,
        text: 'Ngôi đền cổ kính ngày nay cùng cặp long sàng đá xanh trước sân vẫn nhắc nhớ khí phách hào hùng của thế kỷ thứ X.'
      }
    ]
  },
  {
    id: 'thanh-nha-ho',
    indexLabel: '12',
    accessionNumber: 'ACC. 1397.12',
    title: 'Thành Nhà Hồ — Kỳ Quan Thành Đá Tây Đô',
    subtitle: 'Kỹ thuật ghép đá không vữa lớn bậc nhất Đông Nam Á',
    category: 'Thành lũy đá cổ',
    region: 'Miền Trung',
    lat: 20.078,
    lng: 105.605,
    era: 'Năm 1397 · Triều Hồ Quý Ly',
    location: 'Huyện Vĩnh Lộc, Thanh Hóa',
    medium: 'Đá vôi xanh nguyên khối đục đẽo thủ công ghép khớp',
    dimensions: 'Chu vi 3,5 km · Khối đá nặng tới 20 tấn',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_thanh_nha_ho_1797600081467.jpg',
    imageAlt: 'Cổng Nam Thành Nhà Hồ tại Thanh Hóa với ba cửa vòm ghép từ những tảng đá vôi khổng lồ',
    figureCaption: 'Hình 12 — Cổng Tiền (Cổng Nam) Thành Nhà Hồ dựng từ những phiến đá vôi nặng hàng chục tấn.',
    leadQuote:
      'Chỉ trong vòng ba tháng năm 1397, hàng vạn mét khối đá xanh đã được khai thác, vận chuyển và xếp khít thành bức tường thành bất hoại.',
    paragraphs: [
      'Thành Nhà Hồ (còn gọi là thành Tây Đô) do Hồ Quý Ly cho xây dựng vào năm 1397 làm kinh đô mới của nước Đại Ngu. Công trình nằm giữa vùng thung lũng trù phú được bao bọc bởi sông Mã, sông Bưởi và các dãy núi đá vôi tự nhiên tạo thế phòng thủ hiểm yếu.',
      'Điểm kỳ vĩ nhất của công trình là bốn cổng thành (Nam, Bắc, Đông, Tây) đều xây bằng những tảng đá vôi xám xanh khổng lồ đục đẽo vuông vức, xếp chồng khít lên nhau theo dạng vòm cuốn mà hoàn toàn không sử dụng chất kết dính vôi vữa.',
      'Cổng Nam là cửa chính uy nghi nhất với ba vòm cuốn cao rộng, từng khối đá vòm được vát hình múi bưởi để tự khóa lực nén xuống hai bên trụ thành, giúp công trình đứng vững qua hơn sáu thế kỷ.'
    ],
    marginNoteTitle: 'Bí ẩn vận chuyển đá',
    marginNote:
      'Các tảng đá nặng trung bình 10 đến 20 tấn được khai thác từ núi An Tôn cách đó 2 km và đẩy trên các con lăn bi đá tìm thấy quanh khu vực.',
    provenance: 'Thành Nhà Hồ — Di sản Văn hóa Thế giới UNESCO (2011).',
    audioTitle: 'Thuyết minh: Nghệ thuật ghép đá Thành Nhà Hồ',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 46,
    transcript: [
      {
        id: 'nh-1',
        startSec: 0,
        endSec: 15,
        text: 'Thành Nhà Hồ tại Vĩnh Lộc, Thanh Hóa được Hồ Quý Ly cho dựng năm 1397 với vật liệu chủ đạo là những khối đá vôi nặng hàng chục tấn.'
      },
      {
        id: 'nh-2',
        startSec: 15,
        endSec: 31,
        text: 'Điều đáng kinh ngạc là các nghệ nhân xưa đã ghép vòm cuốn đá hoàn toàn bằng trọng lực và khớp vát múi bưởi mà không cần bất kỳ loại vữa nào.'
      },
      {
        id: 'nh-3',
        startSec: 31,
        endSec: 46,
        text: 'Trải qua hơn sáu trăm năm mưa nắng, ba cửa vòm Cổng Nam vẫn giữ nguyên vẻ uy nghiêm giữa đồng bằng xứ Thanh.'
      }
    ]
  },
  {
    id: 'trong-dong-dong-son',
    indexLabel: '13',
    accessionNumber: 'ACC. -0500.13',
    title: 'Di Chỉ Đông Sơn & Trống Đồng Cổ',
    subtitle: 'Đỉnh cao kỹ thuật đúc đồng thời đại Hùng Vương bên sông Mã',
    category: 'Cổ vật & Di chỉ khảo cổ',
    region: 'Miền Trung',
    lat: 19.832,
    lng: 105.785,
    era: 'Thế kỷ V – I trước Công nguyên',
    location: 'Làng cổ Đông Sơn, TP. Thanh Hóa',
    medium: 'Hợp kim đồng thau pha chì và thiếc đúc khuôn hai mang',
    dimensions: 'Đường kính mặt 79 cm · Cao 63 cm',
    readTime: '5 phút đọc',
    imageUrl: '/src/assets/images/heritage_dongson_drum_1797599511064.jpg',
    imageAlt: 'Trống đồng Đông Sơn đặt trên bệ đá bảo tàng với hoa văn mặt trời và chim Lạc khắc tinh xảo',
    figureCaption: 'Hình 13 — Mặt trống đồng với ngôi sao 14 cánh ở tâm và các vành hoa văn sinh hoạt cộng đồng.',
    leadQuote:
      'Mỗi vòng hoa văn đồng tâm trên mặt trống là một trang sử bằng hình ảnh về đời sống nông nghiệp, lễ hội và vũ trụ quan của người Việt cổ.',
    paragraphs: [
      'Di chỉ khảo cổ Đông Sơn ven bờ sông Mã (Thanh Hóa) được phát hiện năm 1924 đã đặt tên cho cả một nền văn minh rực rỡ thời đại Hùng Vương. Trống đồng Đông Sơn là thành tựu luyện kim xuất sắc nhất của khu vực Đông Nam Á cổ đại với hàng trăm họa tiết nổi sắc nét đúc trong một lần rót đồng.',
      'Tại trung tâm mặt trống là hình mặt trời nhiều cánh tỏa sáng, biểu tượng cho nguồn năng lượng tối cao nuôi dưỡng mùa màng. Bao quanh là các vành băng chuyển động ngược chiều kim đồng hồ khắc họa cảnh giã gạo chày đôi, nhà sàn mái cong, thuyền chiến và đoàn người hóa trang lông chim múa lễ cầu mưa.',
      'Không chỉ là nhạc khí dùng trong lễ hội và nghi thức tế tự, trống đồng còn là biểu trưng quyền lực của các thủ lĩnh Lạc Việt.'
    ],
    marginNoteTitle: 'Chi tiết kỹ thuật',
    marginNote:
      'Các hình chim Lạc bay ngược chiều kim đồng hồ trên vành ngoài cùng thể hiện nhịp quay tuần hoàn của thời gian và bốn mùa trong năm.',
    provenance: 'Sưu tập hiện vật văn hóa Đông Sơn — Bảo vật Quốc gia Việt Nam.',
    audioTitle: 'Thuyết minh: Giải mã hoa văn Trống Đồng Đông Sơn',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 54,
    transcript: [
      {
        id: 'td-1',
        startSec: 0,
        endSec: 18,
        text: 'Trước mắt quý vị là Trống đồng Đông Sơn, kiệt tác luyện kim của cư dân Lạc Việt gắn với di chỉ làng cổ Đông Sơn bên bờ sông Mã.'
      },
      {
        id: 'td-2',
        startSec: 18,
        endSec: 36,
        text: 'Ở chính giữa mặt trống là ngôi sao nhiều cánh tượng trưng cho mặt trời, bao bọc bởi những vành hoa văn miêu tả cảnh giã gạo, nhà sàn và thuyền rồng vượt sóng.'
      },
      {
        id: 'td-3',
        startSec: 36,
        endSec: 54,
        text: 'Mọi họa tiết người và chim Lạc đều chuyển động ngược chiều kim đồng hồ, gửi gắm ước vọng mưa thuận gió hòa và sự trường tồn của cộng đồng.'
      }
    ]
  },
  {
    id: 'thanh-co-quang-tri',
    indexLabel: '14',
    accessionNumber: 'ACC. 1824.14',
    title: 'Thành Cổ Quảng Trị — Ký Ức 81 Ngày Đêm',
    subtitle: 'Tòa thành gạch thời Nguyễn và đài tưởng niệm bên sông Thạch Hãn',
    category: 'Di tích lịch sử chiến tranh',
    region: 'Miền Trung',
    lat: 16.753,
    lng: 107.185,
    era: 'Xây năm 1824 · Chiến dịch 1972',
    location: 'Thị xã Quảng Trị, Quảng Trị',
    medium: 'Thành đất & gạch nung hình vuông kiểu Vauban có hào nước bao quanh',
    dimensions: 'Chu vi tường thành 2.160 m · 4 pháo đài góc',
    readTime: '4 phút đọc',
    plateMotif: 'citadel',
    imageAlt: 'Bản lưu trữ kiến trúc hình vuông bốn góc pháo đài của Thành cổ Quảng Trị',
    figureCaption: 'Bản lưu trữ 14 — Sơ đồ mặt bằng kiến trúc Vauban hình vuông của Thành cổ Quảng Trị.',
    leadQuote:
      'Mỗi tấc đất bên trong Thành cổ Quảng Trị là chứng tích bi tráng của mùa hè đỏ lửa năm 1972 và khát vọng hòa bình.',
    paragraphs: [
      'Được xây dựng bằng đất năm 1809 và xây lại bằng gạch nung vào năm 1824 dưới triều vua Minh Mạng, Thành cổ Quảng Trị có bình đồ hình vuông chu vi hơn 2 km với bốn góc nhô ra làm pháo đài canh giữ bên bờ sông Thạch Hãn.',
      'Trong suốt 81 ngày đêm từ cuối tháng 6 đến tháng 9 năm 1972, tòa thành nhỏ bé này đã hứng chịu mật độ bom đạn khốc liệt bậc nhất lịch sử chiến tranh hiện đại, khiến gần như toàn bộ tường thành bị san phẳng chỉ còn lại nền móng và một số đoạn cổng gạch.',
      'Ngày nay, trung tâm thành là Đài Tưởng niệm chung bằng đồng và đá khắc họa hình tượng ngọn nến bất tử, nơi người dân cả nước đến thả hoa đăng trên dòng Thạch Hãn để tri ân những người con đã ngã xuống.'
    ],
    marginNoteTitle: 'Kiến trúc thành Vauban',
    marginNote:
      'Bốn cổng chính Tiền, Hậu, Tả, Hữu được mở ở giữa bốn cạnh tường thành, có cầu gạch bắc qua hào nước rộng 18 mét bao quanh.',
    provenance: 'Di tích Lịch sử Quốc gia Đặc biệt Thành cổ Quảng Trị.',
    audioTitle: 'Thuyết minh: Thành cổ Quảng Trị và dòng Thạch Hãn',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 45,
    transcript: [
      {
        id: 'qt-1',
        startSec: 0,
        endSec: 15,
        text: 'Thành cổ Quảng Trị được xây dựng đầu thế kỷ XIX theo kiểu thành lũy hình vuông bốn góc pháo đài bên bờ sông Thạch Hãn.'
      },
      {
        id: 'qt-2',
        startSec: 15,
        endSec: 30,
        text: 'Mùa hè năm 1972, nơi đây ghi dấu trận chiến 81 ngày đêm kiên cường giữ từng thước đất trong lịch sử hiện đại Việt Nam.'
      },
      {
        id: 'qt-3',
        startSec: 30,
        endSec: 45,
        text: 'Những mảng tường gạch còn sót lại và đài tưởng niệm giữa công viên xanh hôm nay là lời nhắc sâu sắc về giá trị của hòa bình.'
      }
    ]
  },
  {
    id: 'ngo-mon-hue',
    indexLabel: '15',
    accessionNumber: 'ACC. 1833.15',
    title: 'Ngọ Môn — Cổng Chính Kinh Thành Huế',
    subtitle: 'Kiến trúc vương triều Nguyễn bên dòng sông Hương',
    category: 'Kiến trúc cung đình',
    region: 'Miền Trung',
    lat: 16.469,
    lng: 107.578,
    era: 'Năm 1833 · Triều Minh Mạng',
    location: 'Thành phố Huế, Thừa Thiên Huế',
    medium: 'Đá thanh, gạch vồ, gỗ lim và ngói lưu ly hoàng gia',
    dimensions: '57,7 m × 27,6 m × cao 17 m',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/heritage_imperial_gate_1797599512171.jpg',
    imageAlt: 'Ngọ Môn Kinh Thành Huế vào buổi sớm bình minh với năm cửa vòm và Lầu Ngũ Phụng',
    figureCaption: 'Hình 15 — Mặt chính Ngọ Môn nhìn từ cầu Trung Đạo bắc qua hồ Thái Dịch.',
    leadQuote:
      'Ngọ Môn không đơn thuần là một cổng thành phòng thủ, mà là tuyên ngôn bằng đá và gỗ về trật tự vũ trụ phương Đông.',
    paragraphs: [
      'Được xây dựng vào năm Minh Mạng thứ 14 (1833) trong cuộc quy hoạch lại toàn bộ Hoàng thành Huế, Ngọ Môn quay mặt về hướng Nam — hướng của bậc đế vương theo kinh dịch và phong thủy cổ truyền. Cấu trúc gồm hai phần rõ rệt: phần đài thành bằng gạch đá vững chãi phía dưới và Lầu Ngũ Phụng hai tầng uy nghi phía trên.',
      'Đài thành hình chữ U mở ra năm lối đi mang tính phân cấp nghiêm ngặt: cửa chính giữa chỉ dành riêng cho nhà vua, hai cửa Giáp Tả và Giáp Hữu dành cho quan văn võ, còn hai cửa bên ngoài cùng ở hai cánh chữ U là lối đi của binh lính và voi ngựa hộ tống. Sự phân luồng này phản ánh trọn vẹn lễ nghi triều đình thế kỷ XIX.',
      'Trên nền đài là Lầu Ngũ Phụng với bộ khung gỗ lim sơn son thếp vàng, mái lợp ngói ống lưu ly vàng và xanh lục. Cái tên Ngũ Phụng bắt nguồn từ chín bộ mái phân tách khéo léo, tạo dáng như năm chim phụng đang xòe cánh bay lên giữa khoảng trời cố đô.'
    ],
    marginNoteTitle: 'Ghi chú bảo tồn',
    marginNote:
      'Hệ thống rầm gỗ và khớp mộng truyền thống tại Lầu Ngũ Phụng cho phép công trình chịu được bão gió miền Trung suốt gần hai thế kỷ mà không cần đến đinh sắt.',
    provenance: 'Quần thể Di tích Cố đô Huế — Di sản Văn hóa Thế giới UNESCO (1993).',
    audioTitle: 'Thuyết minh: Ngọ Môn và Lầu Ngũ Phụng',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 52,
    transcript: [
      {
        id: 'nm-1',
        startSec: 0,
        endSec: 17,
        text: 'Xin chào quý vị đến với điểm dừng Ngọ Môn, cổng chính phía Nam của Hoàng thành Huế, được khởi dựng năm 1833 dưới triều vua Minh Mạng.'
      },
      {
        id: 'nm-2',
        startSec: 17,
        endSec: 35,
        text: 'Phía dưới là đài thành chữ U trổ năm cửa theo lễ nghi cung đình: cửa giữa dành riêng cho hoàng đế, hai cửa kề bên cho quan lại, và hai cửa cánh cho binh lính cùng voi ngựa.'
      },
      {
        id: 'nm-3',
        startSec: 35,
        endSec: 52,
        text: 'Phía trên là Lầu Ngũ Phụng với hai tầng mái ngói lưu ly vàng xanh thanh thoát, nơi diễn ra lễ Truyền Lô xướng danh các tân khoa tiến sĩ thời Nguyễn.'
      }
    ]
  },
  {
    id: 'chua-thien-mu',
    indexLabel: '16',
    accessionNumber: 'ACC. 1601.16',
    title: 'Chùa Thiên Mụ — Tháp Phước Duyên Bên Sông Hương',
    subtitle: 'Ngôi cổ tự hơn bốn trăm năm tuổi trên đồi Hà Khê xứ Huế',
    category: 'Di tích kiến trúc Phật giáo',
    region: 'Miền Trung',
    lat: 16.453,
    lng: 107.545,
    era: 'Năm 1601 (Chúa Nguyễn Hoàng) · 1844 (Tháp Phước Duyên)',
    location: 'Đồi Hà Khê, Thành phố Huế',
    medium: 'Gạch vồ nung, đá thanh, vôi vữa truyền thống và gỗ lim',
    dimensions: 'Tháp Phước Duyên cao 21 m · 7 tầng hình bát giác',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_chua_thien_mu_1797600466142.jpg',
    imageAlt: 'Tháp Phước Duyên bảy tầng của Chùa Thiên Mụ bên dòng sông Hương thơ mộng',
    figureCaption: 'Hình 16 — Tháp Phước Duyên và bến đá Chùa Thiên Mụ nhìn xuống sông Hương.',
    leadQuote:
      'Tiếng chuông chùa Thiên Mụ ngân vang bên dòng Hương Giang từ đầu thế kỷ XVII đã trở thành âm thanh tâm thức của vùng đất Thuận Hóa – Phú Xuân.',
    paragraphs: [
      'Chùa Thiên Mụ (còn gọi là chùa Linh Mụ) được Chúa Tiên Nguyễn Hoàng cho khởi dựng vào năm 1601 trên ngọn đồi Hà Khê nhìn thẳng ra khúc uốn mềm mại của dòng sông Hương, mở đầu cho quá trình lập nghiệp dựng đô ở phương Nam của các chúa Nguyễn.',
      'Biểu tượng dễ nhận biết nhất của ngôi cổ tự là Tháp Phước Duyên được vua Thiệu Trị cho xây dựng vào năm 1844. Tháp cao 21 mét, mặt bằng hình bát giác gồm bảy tầng nhỏ dần từ dưới lên trên, bên trong có cầu thang xoắn ốc dẫn lên tận tầng đỉnh.',
      'Ngoài giá trị kiến trúc, chùa còn lưu giữ quả Đại Hồng Chung đúc năm 1710 nặng hơn hai tấn và tấm bia đá cổ tạc trên lưng rùa ghi lại công đức trùng tu ngôi chùa qua các triều đại.'
    ],
    marginNoteTitle: 'Đại Hồng Chung 1710',
    marginNote:
      'Chuông đồng đúc thời chúa Nguyễn Phúc Chu cao 2,5 m, nặng 3.285 cân (hơn 2 tấn), tiếng chuông vang xa hàng cây số dọc sông Hương.',
    provenance: 'Quần thể Di tích Cố đô Huế — Di sản Văn hóa Thế giới UNESCO (1993).',
    audioTitle: 'Thuyết minh: Chùa Thiên Mụ và Tháp Phước Duyên',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 46,
    transcript: [
      {
        id: 'tm-1',
        startSec: 0,
        endSec: 15,
        text: 'Tọa lạc trên đồi Hà Khê bên bờ Bắc sông Hương, Chùa Thiên Mụ là ngôi cổ tự linh thiêng được chúa Nguyễn Hoàng khởi dựng năm 1601.'
      },
      {
        id: 'tm-2',
        startSec: 15,
        endSec: 31,
        text: 'Nổi bật giữa nền trời cố đô là ngọn tháp Phước Duyên bảy tầng hình bát giác cao hai mươi mốt mét xây dựng dưới triều vua Thiệu Trị năm 1844.'
      },
      {
        id: 'tm-3',
        startSec: 31,
        endSec: 46,
        text: 'Trải qua hơn bốn thế kỷ, hình bóng ngôi chùa vẫn gắn bó sâu sắc với ca dao, thi ca và đời sống văn hóa xứ Huế.'
      }
    ]
  },
  {
    id: 'lang-khai-dinh',
    indexLabel: '17',
    accessionNumber: 'ACC. 1920.17',
    title: 'Lăng Khải Định — Ứng Lăng Xứ Huế',
    subtitle: 'Điểm giao thoa độc đáo giữa kiến trúc Á Đông và nghệ thuật sành sứ',
    category: 'Lăng tẩm triều Nguyễn',
    region: 'Miền Trung',
    lat: 16.399,
    lng: 107.590,
    era: 'Khởi công 1920 – Hoàn thành năm 1931',
    location: 'Núi Châu Chữ, Thị xã Hương Thủy, Thừa Thiên Huế',
    medium: 'Bê tông cốt thép kết hợp khảm sành sứ, thủy tinh màu và tranh trần Cửu Long',
    dimensions: 'Mặt bằng chữ nhật 117 m × 48,5 m · 127 bậc thang đá',
    readTime: '4 phút đọc',
    plateMotif: 'temple',
    imageAlt: 'Bản lưu trữ mặt đứng Ứng Lăng (Lăng Khải Định) trên triền núi Châu Chữ',
    figureCaption: 'Bản lưu trữ 17 — Tổ hợp năm tầng bậc thang và Cung Thiên Định tại Ứng Lăng.',
    leadQuote:
      'Khác với sự trầm mặc cổ điển của các lăng tẩm trước, Ứng Lăng là bức tranh khảm sành sứ rực rỡ bậc nhất mỹ thuật đầu thế kỷ XX.',
    paragraphs: [
      'Khởi công năm 1920 và hoàn tất năm 1931 sau 11 năm thi công, Lăng Khải Định (Ứng Lăng) tựa lưng vào sườn núi Châu Chữ với bố cục vươn cao qua 127 bậc thang. Đây là công trình lăng tẩm cuối cùng nhưng lại có phong cách kiến trúc khác biệt nhất trong hệ thống lăng vua Nguyễn.',
      'Bên ngoài công trình mang đường nét khỏe khoắn của bê tông và họa tiết giao thoa Ấn Độ giáo, Gothic và truyền thống Việt. Bước vào Điện Khải Thành và Cung Thiên Định bên trong là cả một không gian nghệ thuật ghép sành sứ và thủy tinh màu tinh xảo phủ kín từ cột, vách tường đến bửu tán.',
      'Đặc biệt trên trần nhà là bức họa "Cửu Long Ẩn Vân" tương truyền do nghệ nhân Phan Văn Tánh vẽ bằng cả tay và chân trong tư thế nằm ngửa suốt nhiều tháng.'
    ],
    marginNoteTitle: 'Nghệ thuật khảm sành sứ',
    marginNote:
      'Hàng vạn mảnh bát đĩa sứ, chai thủy tinh màu được cắt ghép thành các bức tranh Tứ Quý, Bát Bửu và hoa văn chữ Thọ nổi khối ba chiều sống động.',
    provenance: 'Quần thể Di tích Cố đô Huế — Di sản Văn hóa Thế giới UNESCO (1993).',
    audioTitle: 'Thuyết minh: Nghệ thuật khảm sành sứ tại Ứng Lăng',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 44,
    transcript: [
      {
        id: 'kd-1',
        startSec: 0,
        endSec: 15,
        text: 'Xây dựng từ năm 1920 đến năm 1931 trên triền núi Châu Chữ, Lăng Khải Định mang dấu ấn giao thoa kiến trúc Á – Âu độc đáo nhất xứ Huế.'
      },
      {
        id: 'kd-2',
        startSec: 15,
        endSec: 30,
        text: 'Bên trong cung Thiên Định, toàn bộ tường và cột đều được ghép khảm tỉ mỉ từ hàng vạn mảnh sành sứ và thủy tinh nhiều sắc màu.'
      },
      {
        id: 'kd-3',
        startSec: 30,
        endSec: 44,
        text: 'Bức tranh Cửu Long Ẩn Vân trên trần điện cùng tượng đồng mạ vàng tạo nên đỉnh cao mỹ thuật tạo hình đầu thế kỷ hai mươi.'
      }
    ]
  },
  {
    id: 'chua-cau-hoi-an',
    indexLabel: '18',
    accessionNumber: 'ACC. 1593.18',
    title: 'Chùa Cầu Hội An — Lai Viễn Kiều',
    subtitle: 'Chiếc cầu mái che biểu tượng giao thương Nhật – Việt – Hoa',
    category: 'Di tích kiến trúc cầu cổ',
    region: 'Miền Trung',
    lat: 15.877,
    lng: 108.326,
    era: 'Cuối thế kỷ XVI – Đầu XVII · Trùng tu năm 1719',
    location: 'Phố cổ Hội An, Quảng Nam',
    medium: 'Gỗ kiền kiền chạm trổ, trụ móng đá tự nhiên và ngói âm dương',
    dimensions: 'Dài 18 m · Rộng gần 3 m · Vắt qua lạch nước thông sông Thu Bồn',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_chua_cau_hoian_1797600465569.jpg',
    imageAlt: 'Chùa Cầu Hội An với kiến trúc cầu gỗ có mái ngói che cong vắt qua con lạch rêu phong',
    figureCaption: 'Hình 18 — Chùa Cầu (Lai Viễn Kiều) nối liền đường Nguyễn Thị Minh Khai và Trần Phú.',
    leadQuote:
      'Vừa là cầu giao thông, vừa là ngôi miếu thờ Bắc Đế Trấn Vũ cầu mưa thuận gió hòa — Chùa Cầu kết tinh trọn vẹn tình hữu nghị thương cảng xưa.',
    paragraphs: [
      'Được các thương nhân Nhật Bản sinh sống tại thương cảng Faifo góp công xây dựng vào khoảng cuối thế kỷ XVI – đầu thế kỷ XVII, Chùa Cầu bắc qua con lạch nhỏ đổ ra sông Thu Bồn. Đến năm 1719, chúa Nguyễn Phúc Chu thăm Hội An và ban tên cho cầu là "Lai Viễn Kiều" (Cầu đón bạn phương xa).',
      'Kiến trúc công trình thuộc dạng "thượng gia hạ kiều" (trên là nhà, dưới là cầu). Phần thân cầu bằng gỗ cong nhẹ như cầu vồng đặt trên hai mố trụ đá chắc chắn, bên trên lợp mái ngói âm dương uốn lượn mềm mại.',
      'Hai đầu cầu đặt cặp tượng linh vật Khỉ (Thân) và Chó (Tuất) bằng gỗ mít chạm khắc cổ kính, đánh dấu năm khởi công và hoàn thành công trình theo quan niệm dân gian.'
    ],
    marginNoteTitle: 'Thượng gia hạ kiều',
    marginNote:
      'Bên trong lòng cầu có gian thờ nhỏ thờ thần Bắc Đế Trấn Vũ — vị thần bảo hộ vùng sông nước, giúp thương nhân buôn bán bình an.',
    provenance: 'Đô thị cổ Hội An — Di sản Văn hóa Thế giới UNESCO (1999).',
    audioTitle: 'Thuyết minh: Lai Viễn Kiều — Chùa Cầu Hội An',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 45,
    transcript: [
      {
        id: 'ccau-1',
        startSec: 0,
        endSec: 15,
        text: 'Được dựng từ cuối thế kỷ XVI, Chùa Cầu là công trình kiến trúc duy nhất có nguồn gốc từ cộng đồng thương nhân Nhật Bản còn lại tại Hội An.'
      },
      {
        id: 'ccau-2',
        startSec: 15,
        endSec: 30,
        text: 'Tấm biển Lai Viễn Kiều do chúa Nguyễn Phúc Chu ban tặng năm 1719 mang ý nghĩa chiếc cầu đón những người bạn quý từ phương xa tới.'
      },
      {
        id: 'ccau-3',
        startSec: 30,
        endSec: 45,
        text: 'Kiểu nhà trên cầu độc đáo cùng hai tượng Khỉ và Chó ở hai đầu cầu tạo nên dấu ấn không thể trộn lẫn của phố Hội.'
      }
    ]
  },
  {
    id: 'pho-co-hoi-an',
    indexLabel: '19',
    accessionNumber: 'ACC. 1741.19',
    title: 'Phố Cổ Hội An — Thương Cảng Sông Hoài',
    subtitle: 'Giao lưu văn hóa Việt – Hoa – Nhật bên sông Thu Bồn',
    category: 'Đô thị cổ',
    region: 'Miền Trung',
    lat: 15.876,
    lng: 108.329,
    era: 'Thế kỷ XVI – XIX',
    location: 'Thành phố Hội An, Quảng Nam',
    medium: 'Gỗ kiền kiền, tường gạch vồ, ngói âm dương đất nung',
    dimensions: 'Khu bảo tồn 30 ha · Hơn 1.100 di tích kiến trúc',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/heritage_hoian_architecture_1797599513590.jpg',
    imageAlt: 'Dãy nhà cổ Hội An bằng gỗ chạm khắc tinh tế, mái ngói âm dương rêu phong và đèn lồng lụa',
    figureCaption: 'Hình 19 — Mặt tiền nhà cổ kết cấu khung gỗ truyền thống với hệ mái ngói âm dương.',
    leadQuote:
      'Phố cổ Hội An là bảo tàng sống về cấu trúc nhà ống thương mại thích ứng thông minh với khí hậu nhiệt đới và mùa lũ miền Trung.',
    paragraphs: [
      'Từ thế kỷ XVI đến XVIII, Hội An từng là thương cảng quốc tế sầm uất bậc nhất Đông Nam Á, nơi thuyền buôn Nhật Bản, Trung Hoa, Bồ Đào Nha và Hà Lan cập bến trao đổi tơ lụa, gốm sứ và trầm hương. Dấu ấn giao thoa ấy vẫn hiện diện rõ nét trên từng nếp nhà cổ chạy dọc bờ sông Hoài.',
      'Điểm đặc trưng của nhà cổ Hội An là kết cấu khung gỗ ba gian nối tiếp theo chiều sâu, ngăn cách bởi một sân thiên tỉnh (giếng trời) ở giữa. Khoảng sân nhỏ này giúp đón ánh sáng tự nhiên, điều hòa đối lưu không khí mát mẻ và thoát nước mưa nhanh chóng.',
      'Trên các vì kèo gỗ kiền kiền bền chắc, thợ mộc làng Kim Bồng đã chạm trổ các họa tiết dơi ngậm chữ Thọ, hoa sen và vân mây vừa mang phong cách bản địa xứ Quảng, vừa hài hòa với kết cấu chồng rường giả thủ.'
    ],
    marginNoteTitle: 'Mắt cửa Hội An',
    marginNote:
      'Phía trên cửa chính hầu hết các ngôi nhà cổ đều gắn cặp mắt cửa bằng gỗ chạm hình bát quái hoặc hoa cúc, tượng trưng cho sự che chở và minh bạch trong buôn bán.',
    provenance: 'Đô thị cổ Hội An — Di sản Văn hóa Thế giới UNESCO (1999).',
    audioTitle: 'Thuyết minh: Cấu trúc nhà cổ bên sông Hoài',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 48,
    transcript: [
      {
        id: 'ha-1',
        startSec: 0,
        endSec: 16,
        text: 'Dọc theo những con phố lát đá của thương cảng Hội An xưa là hàng trăm ngôi nhà cổ được gìn giữ gần như nguyên vẹn suốt hơn hai trăm năm qua.'
      },
      {
        id: 'ha-2',
        startSec: 16,
        endSec: 32,
        text: 'Mỗi ngôi nhà có mặt tiền hẹp để mở cửa hàng buôn bán, kéo dài sâu vào bên trong và lấy sáng nhờ khoảng giếng trời thoáng đãng ở chính giữa.'
      },
      {
        id: 'ha-3',
        startSec: 32,
        endSec: 48,
        text: 'Những hàng hiên gỗ chạm khắc bởi bàn tay tài hoa của nghệ nhân làng mộc Kim Bồng là minh chứng sinh động cho tinh thần giao lưu văn hóa cởi mở.'
      }
    ]
  },
  {
    id: 'vu-nu-champa',
    indexLabel: '20',
    accessionNumber: 'ACC. 0950.20',
    title: 'Thánh Địa Mỹ Sơn & Điêu Khắc Champa',
    subtitle: 'Nhịp điệu uyển chuyển trên chất liệu sa thạch và gạch nung cổ',
    category: 'Đền tháp & Điêu khắc',
    region: 'Miền Trung',
    lat: 15.764,
    lng: 108.124,
    era: 'Thế kỷ IV – XIII · Vương quốc Champa',
    location: 'Huyện Duy Xuyên, Quảng Nam',
    medium: 'Gạch nung không vữa và đá sa thạch màu nâu vàng chạm nổi',
    dimensions: 'Thung lũng rộng 2 km · Hơn 70 công trình đền tháp',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/heritage_cham_relief_1797599513838.jpg',
    imageAlt: 'Tác phẩm phù điêu đá sa thạch Champa khắc hình vũ nữ Apsara đang múa uyển chuyển trong vòm hoa',
    figureCaption: 'Hình 20 — Phù điêu vũ nữ Apsara phong cách Trà Kiệu với kỹ thuật tạc khối tròn mềm mại.',
    leadQuote:
      'Từ khối đá sa thạch thô ráp, nghệ nhân Champa đã thổi vào từng đường cong nhịp điệu sống động của âm nhạc và vũ đạo thiêng.',
    paragraphs: [
      'Thánh địa Mỹ Sơn nằm gọn trong thung lũng hẹp được bao bọc bởi núi đồi xanh thẳm, từng là trung tâm tôn giáo và hoàng gia quan trọng bậc nhất của vương quốc Champa cổ đại suốt gần chín thế kỷ.',
      'Trên những bệ thờ sa thạch đặt trong lòng tháp gạch, các nghệ nhân thế kỷ X đã tạc nên những bức phù điêu vũ nữ Apsara trong tư thế uốn lượn ba khúc (tribhanga): đầu nghiêng nhẹ, thân hình uyển chuyển và đôi chân nhấc bổng theo nhịp trống Paranưng.',
      'Kỹ thuật xây tháp bằng gạch nung mài khít gần như không lộ mạch vữa cùng hoa văn chạm khắc trực tiếp lên gạch sau khi dựng khối vẫn là đề tài nghiên cứu say mê của giới kiến trúc quốc tế.'
    ],
    marginNoteTitle: 'Kỹ thuật tạc sa thạch',
    marginNote:
      'Sa thạch hạt mịn vùng Quảng Nam có độ bền cao nhưng đủ độ dẻo để nghệ nhân xưa chạm được cả chuỗi hạt trang sức nhỏ li ti trên cổ và cánh tay vũ nữ.',
    provenance: 'Khu đền tháp Mỹ Sơn — Di sản Văn hóa Thế giới UNESCO (1999).',
    audioTitle: 'Thuyết minh: Vũ điệu trên đá sa thạch Champa',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 45,
    transcript: [
      {
        id: 'cp-1',
        startSec: 0,
        endSec: 15,
        text: 'Thánh địa Mỹ Sơn cùng nghệ thuật điêu khắc đá sa thạch là đại diện tiêu biểu cho đỉnh cao văn hóa vương quốc Champa tại miền Trung Việt Nam.'
      },
      {
        id: 'cp-2',
        startSec: 15,
        endSec: 30,
        text: 'Những vũ nữ Apsara được tạc trong dáng múa uốn lượn ba khúc mềm mại, đôi tay nâng hoa sen, xung quanh là những dải lụa bay bổng.'
      },
      {
        id: 'cp-3',
        startSec: 30,
        endSec: 45,
        text: 'Từng đường nét chạm nổi khéo léo đã biến khối đá vô tri thành bản hòa tấu sống động của ánh sáng và nhịp điệu di sản.'
      }
    ]
  },
  {
    id: 'ganh-da-dia-phu-yen',
    indexLabel: '21',
    accessionNumber: 'ACC. 1997.21',
    title: 'Gành Đá Đĩa — Kỳ Quan Địa Chất Bazan Phú Yên',
    subtitle: 'Hàng chục nghìn cột đá bazan lăng trụ xếp khít bên bờ biển Đông',
    category: 'Danh thắng địa chất quốc gia',
    region: 'Miền Trung',
    lat: 13.353,
    lng: 109.294,
    era: 'Kiến tạo núi lửa hàng triệu năm · Công nhận 1997',
    location: 'Huyện Tuy An, Phú Yên',
    medium: 'Đá bazan núi lửa kết tinh nứt dọc hình lục giác và ngũ giác tự nhiên',
    dimensions: 'Chiều rộng 50 m × Dài 200 m vươn ra biển',
    readTime: '3 phút đọc',
    plateMotif: 'citadel',
    imageAlt: 'Bản lưu trữ mặt cắt cấu trúc cột đá bazan lục giác xếp tầng tại Gành Đá Đĩa',
    figureCaption: 'Bản lưu trữ 21 — Cấu trúc trụ đá bazan lục giác hình thành từ dòng dung nham nguội nhanh.',
    leadQuote:
      'Tạo hóa như đã xếp đặt hàng vạn chiếc đĩa đá đen huyền chồng khít lên nhau tạo nên bậc thềm kỳ vĩ đón sóng biển miền Trung.',
    paragraphs: [
      'Gành Đá Đĩa (Ghềnh Đá Đĩa) nằm tại xã An Ninh Đông, huyện Tuy An, tỉnh Phú Yên là một trong số rất ít danh thắng địa chất đá bazan dạng cột tiêu biểu trên thế giới. Dòng dung nham phun trào từ cao nguyên Vân Hòa hàng triệu năm trước khi gặp nước biển lạnh đã đông đặc đột ngột và co rút theo các đường nứt hình lục giác đều đặn.',
      'Nhìn từ trên cao, hàng chục nghìn cột đá đen bóng dựng thẳng hoặc nghiêng nhẹ xếp khít vào nhau như một tổ ong khổng lồ vươn mình ra giữa làn nước xanh ngọc của vịnh Xuân Đài.',
      'Không chỉ mang giá trị khoa học địa chất, đá bazan vùng Tuy An còn từng được cư dân địa phương sử dụng làm chất liệu xây tường rào, nền nhà và đền đài cổ kính quanh vùng.'
    ],
    marginNoteTitle: 'Hiện tượng cột bazan',
    marginNote:
      'Cấu trúc tương tự trên thế giới chỉ xuất hiện ở một vài nơi hiếm hoi như Giant’s Causeway (Bắc Ireland) hay Fingal’s Cave (Scotland).',
    provenance: 'Di tích Danh thắng Quốc gia Đặc biệt Gành Đá Đĩa, Phú Yên.',
    audioTitle: 'Thuyết minh: Cấu trúc địa chất Gành Đá Đĩa',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 42,
    transcript: [
      {
        id: 'gd-1',
        startSec: 0,
        endSec: 14,
        text: 'Bên bờ biển Tuy An, tỉnh Phú Yên, Gành Đá Đĩa hiện lên như một công trình sắp đặt kỳ vĩ của tự nhiên qua hàng triệu năm địa chất.'
      },
      {
        id: 'gd-2',
        startSec: 14,
        endSec: 28,
        text: 'Dung nham núi lửa khi gặp nước biển lạnh đã nguội nhanh và nứt tách thành hàng vạn khối trụ bazan hình ngũ giác, lục giác xếp khít bên nhau.'
      },
      {
        id: 'gd-3',
        startSec: 28,
        endSec: 42,
        text: 'Danh thắng là niềm tự hào độc đáo của dải đất duyên hải Nam Trung Bộ, thu hút du khách và các nhà địa chất học đến chiêm ngưỡng.'
      }
    ]
  },
  {
    id: 'dia-dao-cu-chi',
    indexLabel: '22',
    accessionNumber: 'ACC. 1948.22',
    title: 'Địa Đạo Củ Chi — Thành Phố Ngầm Trong Lòng Đất',
    subtitle: 'Hệ thống công trình phòng thủ ngầm độc đáo vùng đất thép',
    category: 'Di tích cách mạng',
    region: 'Miền Nam',
    lat: 11.143,
    lng: 106.462,
    era: 'Năm 1948 – 1975',
    location: 'Huyện Củ Chi, Thành phố Hồ Chí Minh',
    medium: 'Đất sét pha đá ong tự nhiên đào sâu 3 tầng dưới lòng đất',
    dimensions: 'Tổng chiều dài hơn 200 km · Sâu tới 8–12 m',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_dia_dao_cu_chi_1797600081616.jpg',
    imageAlt: 'Cửa hầm ngụy trang và giao thông hào đất đỏ rêu phong tại khu di tích Địa đạo Củ Chi',
    figureCaption: 'Hình 22 — Lối xuống địa đạo và đoạn chiến hào được bảo tồn giữa rừng tre Củ Chi.',
    leadQuote:
      'Ẩn sâu dưới lớp đất sét pha đá ong bền chắc là cả một mạng lưới sinh hoạt, hội họp, quân y và chiến đấu dài hàng trăm cây số.',
    paragraphs: [
      'Bắt đầu được đào từ năm 1948 bằng những công cụ thô sơ như cuốc và ki xúc đất, Địa đạo Củ Chi dần phát triển thành một mê cung ngầm khổng lồ với tổng chiều dài hơn 200 km nối liền nhiều xã vùng ven phía Tây Bắc Sài Gòn.',
      'Nhờ đặc tính đất sét pha đá ong có độ kết dính cao lại khô ráo, quân và dân Củ Chi đã đào hệ thống hầm gồm ba tầng sâu từ 3 đến 12 mét, có đầy đủ phòng họp, bếp Hoàng Cầm giấu khói, xưởng chế tạo vũ khí và giếng nước ngầm.',
      'Miệng hầm lên xuống được ngụy trang khéo léo bằng nắp gỗ phủ lá khô và nối với hàng trăm lỗ thông hơi giả hình ụ mối tự nhiên, giúp công trình đứng vững trước mọi cuộc càn quét.'
    ],
    marginNoteTitle: 'Bếp Hoàng Cầm',
    marginNote:
      'Hệ thống đường dẫn khói dài qua nhiều hố đất ẩm giúp tản làn khói bếp thành hơi sương mỏng sát mặt đất, tránh bị phát hiện từ trên không.',
    provenance: 'Di tích Lịch sử Quốc gia Đặc biệt Địa đạo Củ Chi.',
    audioTitle: 'Thuyết minh: Huyền thoại đất thép Địa đạo Củ Chi',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 47,
    transcript: [
      {
        id: 'cc-1',
        startSec: 0,
        endSec: 16,
        text: 'Từ những đoạn hầm tránh đạn ban đầu năm 1948, Địa đạo Củ Chi đã mở rộng thành mạng lưới giao thông ngầm dài hơn hai trăm cây số.'
      },
      {
        id: 'cc-2',
        startSec: 16,
        endSec: 32,
        text: 'Cấu trúc đất sét pha đá ong cho phép đào ba tầng hầm vững chãi, tích hợp cả phòng phẫu thuật, kho lương thực và bếp Hoàng Cầm tản khói.'
      },
      {
        id: 'cc-3',
        startSec: 32,
        endSec: 47,
        text: 'Công trình là biểu tượng sinh động cho trí tuệ, sức sáng tạo và ý chí kiên cường của quân dân vùng đất thép thành đồng.'
      }
    ]
  },
  {
    id: 'nha-tho-duc-ba',
    indexLabel: '23',
    accessionNumber: 'ACC. 1880.23',
    title: 'Nhà Thờ Đức Bà Sài Gòn — Vương Cung Thánh Đường',
    subtitle: 'Kiệt tác kiến trúc gạch trần Roman – Gothic cuối thế kỷ XIX',
    category: 'Di tích kiến trúc đô thị',
    region: 'Miền Nam',
    lat: 10.779,
    lng: 106.699,
    era: 'Khởi công 1877 · Khánh thành năm 1880',
    location: 'Quận 1, Thành phố Hồ Chí Minh',
    medium: 'Gạch đất nung Marseille để trần không tô trát, đá hoa cương và kính màu',
    dimensions: 'Dài 93 m · Rộng 35,5 m · Hai tháp chuông cao 57,6 m',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_nha_tho_duc_ba_1797600467607.jpg',
    imageAlt: 'Nhà thờ Đức Bà Sài Gòn với hai tháp chuông vươn cao và mặt tiền gạch đỏ nổi bật giữa trung tâm thành phố',
    figureCaption: 'Hình 23 — Mặt chính Nhà thờ Đức Bà với gạch trần đỏ tươi qua hơn một thế kỷ.',
    leadQuote:
      'Toàn bộ tường gạch đỏ vận chuyển từ Marseille được xây để trần không trát vữa, giữ sắc hồng cam rực rỡ suốt gần 150 năm nắng gió phương Nam.',
    paragraphs: [
      'Khởi công năm 1877 và khánh thành vào lễ Phục Sinh năm 1880 theo thiết kế của kiến trúc sư J. Bourard, Nhà thờ Đức Bà Sài Gòn là công trình tôn giáo và kiến trúc nổi bật nhất của đô thị Sài Gòn – TP. Hồ Chí Minh.',
      'Toàn bộ vật liệu chính từ xi măng, sắt thép, ngói lợp đến từng viên gạch đất nung đều được chuyển bằng đường biển từ Pháp sang. Đặc biệt, loại gạch Marseille ép thủy lực có khả năng chống rêu mốc tự nhiên giúp bức tường giữ nguyên màu sắc ban đầu mà không cần sơn phủ.',
      'Bên trong hai tháp chuông vút cao là bộ sáu quả chuông đồng lớn có tổng trọng lượng gần 29 tấn phát âm theo hợp âm hòa tấu vang vọng khắp khu trung tâm.'
    ],
    marginNoteTitle: 'Kỹ thuật nền móng',
    marginNote:
      'Công trình không dùng cọc bê tông sâu mà được xây trên lớp móng gạch rộng chịu lực thiết kế theo sức tải riêng, giữ độ cân bằng vững chắc hơn một thế kỷ.',
    provenance: 'Vương cung Thánh đường Chính tòa Đức Mẹ Vô nhiễm Nguyên tội — TP. HCM.',
    audioTitle: 'Thuyết minh: Kiến trúc gạch đỏ Nhà thờ Đức Bà',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 44,
    transcript: [
      {
        id: 'db-1',
        startSec: 0,
        endSec: 15,
        text: 'Hoàn thành năm 1880 tại trung tâm Sài Gòn, Nhà thờ Đức Bà nổi bật với hai ngọn tháp chuông cao gần năm mươi tám mét vươn lên trời xanh.'
      },
      {
        id: 'db-2',
        startSec: 15,
        endSec: 30,
        text: 'Bức tường gạch trần nhập từ Marseille không hề tô trát nhưng vẫn giữ được sắc đỏ ấm áp và khả năng chống rêu mốc qua gần một trăm năm mươi năm.'
      },
      {
        id: 'db-3',
        startSec: 30,
        endSec: 44,
        text: 'Công trình là điểm hẹn văn hóa và di sản kiến trúc tiêu biểu không thể thiếu khi nhắc về Thành phố Hồ Chí Minh.'
      }
    ]
  },
  {
    id: 'dinh-doc-lap',
    indexLabel: '24',
    accessionNumber: 'ACC. 1966.24',
    title: 'Dinh Độc Lập — Hội Trường Thống Nhất',
    subtitle: 'Dấu mốc lịch sử 30/4/1975 và kiến trúc hiện đại bản địa',
    category: 'Di tích lịch sử hiện đại',
    region: 'Miền Nam',
    lat: 10.777,
    lng: 106.695,
    era: 'Khánh thành năm 1966 · Sự kiện lịch sử 1975',
    location: 'Quận 1, Thành phố Hồ Chí Minh',
    medium: 'Bê tông cốt thép, đá hoa cương và hệ lam rèm dáng trúc',
    dimensions: 'Khuôn viên 12 ha · Mặt tiền rộng 80 m · Cao 26 m',
    readTime: '4 phút đọc',
    imageUrl: '/src/assets/images/landmark_dinh_doc_lap_1797600080374.jpg',
    imageAlt: 'Mặt tiền Dinh Độc Lập TP. Hồ Chí Minh với hệ lam đá hình đốt trúc và thảm cỏ xanh phía trước',
    figureCaption: 'Hình 24 — Mặt chính Dinh Độc Lập do kiến trúc sư Ngô Viết Thụ thiết kế.',
    leadQuote:
      'Sự kết hợp giữa hình khối kiến trúc hiện đại với triết lý chữ Hán cổ điển đã tạo nên một công trình chứng nhân lịch sử giữa lòng Sài Gòn.',
    paragraphs: [
      'Dinh Độc Lập được khởi công xây dựng lại vào năm 1962 và hoàn thành năm 1966 theo đồ án của kiến trúc sư tài hoa Ngô Viết Thụ. Khi nhìn từ trên cao, tổng thể mặt bằng tòa nhà mang hình chữ Cát (吉) biểu trưng cho sự tốt lành, trong khi các đường nét mặt tiền lại gợi nhắc hình chữ Khẩu, chữ Trung và chữ Hưng.',
      'Điểm nhấn thẩm mỹ đặc sắc của công trình là hệ thống rèm hoa đá ở mặt tiền tầng hai và tầng ba được tạo hình cách điệu như những đốt trúc thanh tao, vừa che nắng gió nhiệt đới hiệu quả vừa tạo chiều sâu ánh sáng cho hành lang bên trong.',
      'Trưa ngày 30 tháng 4 năm 1975, hai chiếc xe tăng 843 và 390 tiến qua cổng chính Dinh Độc Lập, đánh dấu thời khắc thống nhất đất nước, kết thúc hơn hai thập kỷ chia cắt.'
    ],
    marginNoteTitle: 'Thông điệp kiến trúc',
    marginNote:
      'Hệ rèm đốt trúc vừa mang dáng dấp bình phong truyền thống Việt Nam, vừa cho phép người bên trong nhìn ra thảm cỏ rộng lớn mà không bị chói nắng.',
    provenance: 'Di tích Lịch sử Quốc gia Đặc biệt — TP. Hồ Chí Minh.',
    audioTitle: 'Thuyết minh: Kiến trúc & Thời khắc lịch sử tại Dinh Độc Lập',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 46,
    transcript: [
      {
        id: 'dl-1',
        startSec: 0,
        endSec: 15,
        text: 'Dinh Độc Lập, khánh thành năm 1966 theo thiết kế của kiến trúc sư Ngô Viết Thụ, là tác phẩm tiêu biểu kết hợp tư duy hiện đại và bản sắc Á Đông.'
      },
      {
        id: 'dl-2',
        startSec: 15,
        endSec: 31,
        text: 'Hàng rèm đá tạo dáng đốt trúc ở mặt tiền giúp điều hòa ánh sáng tự nhiên và gợi nhớ vẻ thanh tao của tre trúc làng quê Việt.'
      },
      {
        id: 'dl-3',
        startSec: 31,
        endSec: 46,
        text: 'Ngày 30 tháng 4 năm 1975, nơi đây đã chứng kiến giây phút lịch sử trọng đại mở ra kỷ nguyên hòa bình và thống nhất đất nước.'
      }
    ]
  },
  {
    id: 'ben-nha-rong',
    indexLabel: '25',
    accessionNumber: 'ACC. 1863.25',
    title: 'Bến Nhà Rồng — Hành Trình Tìm Đường Cứu Nước',
    subtitle: 'Thương cảng lịch sử bên ngã ba sông Sài Gòn – kênh Bến Nghé',
    category: 'Di tích lưu niệm lịch sử',
    region: 'Miền Nam',
    lat: 10.768,
    lng: 106.706,
    era: 'Xây năm 1863 · Sự kiện 05/06/1911',
    location: 'Quận 4, Thành phố Hồ Chí Minh',
    medium: 'Kiến trúc thuộc địa kết hợp mái ngói âm dương và lưỡng long chầu nguyệt',
    dimensions: 'Tòa nhà 2 tầng hành lang vòm · Cặp rồng sứ trên nóc mái',
    readTime: '4 phút đọc',
    plateMotif: 'port',
    imageAlt: 'Bản đồ họa kiến trúc Bến Nhà Rồng với cặp rồng chầu nguyệt trên mái',
    figureCaption: 'Bản lưu trữ 25 — Chi tiết mái ngói gắn cặp rồng đất nung tráng men đặc trưng của Bến Nhà Rồng.',
    leadQuote:
      'Từ bến cảng này ngày 5 tháng 6 năm 1911, người thanh niên Nguyễn Tất Thành đã xuống tàu Amiral Latouche-Tréville bắt đầu hành trình ba mươi năm bôn ba.',
    paragraphs: [
      'Được xây dựng vào năm 1863 làm trụ sở thương cảng của hãng tàu vận tải đường biển Pháp, tòa nhà gây ấn tượng bởi sự giao thoa kiến trúc Á – Âu độc đáo: thân nhà có hành lang vòm bán nguyệt kiểu phương Tây, nhưng trên nóc mái lại gắn cặp rồng lớn bằng đất nung tráng men xanh uốn lượn chầu mặt nguyệt theo mô-típ đình chùa Việt Nam.',
      'Chính vì hình ảnh hai con rồng nổi bật trên đỉnh mái hướng ra sông Sài Gòn mà người dân địa phương quen gọi nơi đây là Bến Nhà Rồng.',
      'Ngày 5 tháng 6 năm 1911, chàng thanh niên yêu nước Nguyễn Tất Thành (sau này là Chủ tịch Hồ Chí Minh) với tên gọi Văn Ba đã lên con tàu Amiral Latouche-Tréville rời Bến Nhà Rồng, mở đầu hành trình lịch sử tìm con đường giải phóng dân tộc.'
    ],
    marginNoteTitle: 'Giao thoa kiến trúc',
    marginNote:
      'Năm 1979, Bến Nhà Rồng được tôn tạo thành Bảo tàng Hồ Chí Minh chi nhánh TP. Hồ Chí Minh, lưu giữ hàng nghìn hiện vật quý về chặng đường 1911–1941.',
    provenance: 'Di tích Lịch sử Văn hóa Quốc gia — TP. Hồ Chí Minh.',
    audioTitle: 'Thuyết minh: Dấu chân năm 1911 tại Bến Nhà Rồng',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 44,
    transcript: [
      {
        id: 'nr-1',
        startSec: 0,
        endSec: 15,
        text: 'Tọa lạc tại ngã ba sông Sài Gòn và kênh Bến Nghé, Bến Nhà Rồng được dựng năm 1863 và mang tên gọi từ cặp rồng gốm trên nóc mái.'
      },
      {
        id: 'nr-2',
        startSec: 15,
        endSec: 30,
        text: 'Ngày 5 tháng 6 năm 1911, người thanh niên Nguyễn Tất Thành đã rời bến cảng này trên con tàu viễn dương để tìm đường cứu nước.'
      },
      {
        id: 'nr-3',
        startSec: 30,
        endSec: 44,
        text: 'Ngày nay, công trình trở thành không gian bảo tàng trang nghiêm lưu giữ những tư liệu lịch sử vô giá của dân tộc.'
      }
    ]
  },
  {
    id: 'con-dao-hang-duong',
    indexLabel: '26',
    accessionNumber: 'ACC. 1862.26',
    title: 'Di Tích Côn Đảo — Nghĩa Trang Hàng Dương',
    subtitle: 'Bản tráng ca bất tử về lòng yêu nước giữa biển khơi',
    category: 'Di tích lịch sử cách mạng',
    region: 'Miền Nam',
    lat: 8.685,
    lng: 106.609,
    era: 'Giai đoạn 1862 – 1975',
    location: 'Huyện Côn Đảo, Bà Rịa – Vũng Tàu',
    medium: 'Hệ thống trại giam đá san hô cổ và khuôn viên Nghĩa trang Hàng Dương',
    dimensions: 'Nghĩa trang rộng 20 ha · Hơn 1.900 phần mộ liệt sĩ',
    readTime: '4 phút đọc',
    plateMotif: 'memorial',
    imageAlt: 'Bản lưu trữ khuôn viên tưởng niệm Nghĩa trang Hàng Dương Côn Đảo',
    figureCaption: 'Bản lưu trữ 26 — Không gian đài tưởng niệm và hàng dương xanh tại Côn Đảo.',
    leadQuote:
      'Giữa trùng khơi sóng vỗ, Côn Đảo lưu giữ ký ức thiêng liêng về biết bao thế hệ chí sĩ đã ngã xuống cho độc lập tự do.',
    paragraphs: [
      'Trong suốt 113 năm (1862–1975), quần đảo Côn Sơn từng là nơi đặt hệ thống nhà tù khét tiếng nhất Đông Dương gồm Trại Phú Hải, Chuồng Cọp Pháp, Chuồng Cọp Mỹ và Cầu Tàu 914. Biết bao nhà yêu nước và chiến sĩ cách mạng như Nguyễn An Ninh, Lê Hồng Phong, Võ Thị Sáu đã từng bị giam cầm và hy sinh tại đây.',
      'Nghĩa trang Hàng Dương rộng gần 20 hecta dưới bóng rừng dương rì rào gió biển là nơi an nghỉ của hàng nghìn chiến sĩ cách mạng và đồng bào yêu nước, chia làm nhiều khu tưởng niệm trang nghiêm.',
      'Ngày nay, Di tích Côn Đảo không chỉ là địa chỉ đỏ giáo dục truyền thống mà còn hòa quyện cùng hệ sinh thái rừng biển nguyên sơ của Vườn Quốc gia Côn Đảo.'
    ],
    marginNoteTitle: 'Cầu Tàu 914',
    marginNote:
      'Con số 914 gắn với tên cầu tàu lịch sử ghi nhớ ước tính gần một nghìn người tù đã kiệt sức hy sinh trong quá trình khuân vác đá xây dựng bến cảng.',
    provenance: 'Di tích Lịch sử Quốc gia Đặc biệt Nhà tù Côn Đảo.',
    audioTitle: 'Thuyết minh: Đất thiêng Côn Đảo và Hàng Dương',
    audioNarrator: 'Ban Biên tập Di Sản Số · Giọng đọc tiếng Việt',
    audioDurationSec: 43,
    transcript: [
      {
        id: 'cd-1',
        startSec: 0,
        endSec: 15,
        text: 'Cách đất liền hơn một trăm tám mươi cây số, Di tích Nhà tù Côn Đảo và Nghĩa trang Hàng Dương ghi dấu trang sử bi tráng suốt một trăm mười ba năm.'
      },
      {
        id: 'cd-2',
        startSec: 15,
        endSec: 29,
        text: 'Từ Trại Phú Hải, Cầu Tàu 914 đến từng hàng mộ dưới bóng dương, nơi đây lưu giữ tinh thần kiên trung bất khuất của nhiều thế hệ.'
      },
      {
        id: 'cd-3',
        startSec: 29,
        endSec: 43,
        text: 'Mỗi chuyến ghé thăm Côn Đảo hôm nay là dịp lắng lòng tri ân và thêm trân trọng nền hòa bình hiện tại.'
      }
    ]
  }
];

export const HERITAGE_RIDDLES: HeritageRiddle[] = [
  {
    id: 'riddle-1',
    exhibitId: 'ngo-mon-hue',
    title: 'Câu đố 01 · Quy chế Ngọ Môn (Huế)',
    question:
      'Tại đài thành Ngọ Môn, lối đi nào được quy định chỉ dành riêng cho nhà vua ngự giá qua lại trong các đại lễ triều Nguyễn?',
    imageUrl: '/src/assets/images/heritage_imperial_gate_1797599512171.jpg',
    imageAlt: 'Ngọ Môn Kinh Thành Huế',
    hints: [
      'Đài thành Ngọ Môn có tổng cộng 5 lối đi phân cấp theo lễ nghi cung đình.',
      'Lối đi cao lớn nhất nằm ngay chính giữa trục thần đạo hướng thẳng vào điện Thái Hòa.'
    ],
    options: [
      'Cửa chính giữa (Ngọ Môn trung đạo)',
      'Hai cửa cánh ngoài cùng chữ U',
      'Cửa Giáp Tả phía bên trái',
      'Lối đi bộ trên Lầu Ngũ Phụng'
    ],
    correctIndex: 0,
    explanation:
      'Cửa chính giữa của Ngọ Môn chỉ mở khi nhà vua ngự giá. Quan văn võ đi qua cửa Giáp Tả và Giáp Hữu, còn binh lính và voi ngựa đi qua hai cửa ngoài cùng hai bên cánh.'
  },
  {
    id: 'riddle-2',
    exhibitId: 'hoang-thanh-thang-long',
    title: 'Câu đố 02 · Hoàng Thành Thăng Long',
    question:
      'Năm 1010, vị hoàng đế nào đã ban Chiếu dời đô từ Hoa Lư ra thành Đại La và đặt tên kinh đô mới là Thăng Long?',
    imageUrl: '/src/assets/images/landmark_hoang_thanh_hanoi_1797600082192.jpg',
    imageAlt: 'Cổng Đoan Môn Hoàng thành Thăng Long',
    hints: [
      'Nhà vua là vị khai quốc hoàng đế của vương triều nhà Lý.',
      'Tên húy của ngài là Lý Công Uẩn.'
    ],
    options: [
      'Vua Đinh Tiên Hoàng',
      'Vua Lý Thái Tổ (Lý Công Uẩn)',
      'Vua Trần Nhân Tông',
      'Vua Lê Thái Tổ (Lê Lợi)'
    ],
    correctIndex: 1,
    explanation:
      'Mùa thu năm Canh Tuất 1010, vua Lý Thái Tổ dời đô ra Đại La và thấy rồng vàng bay lên nên đặt tên là Thăng Long, mở đầu thời đại phát triển rực rỡ của Đại Việt.'
  },
  {
    id: 'riddle-3',
    exhibitId: 'thanh-nha-ho',
    title: 'Câu đố 03 · Kỹ thuật Thành Nhà Hồ',
    question:
      'Điểm kỳ diệu nhất trong kỹ thuật xây dựng bốn cổng vòm bằng đá vôi nặng hàng chục tấn ở Thành Nhà Hồ (Thanh Hóa) là gì?',
    imageUrl: '/src/assets/images/landmark_thanh_nha_ho_1797600081467.jpg',
    imageAlt: 'Cổng Nam Thành Nhà Hồ',
    hints: [
      'Hãy chú ý tới vật liệu liên kết giữa các tảng đá vôi khổng lồ.',
      'Các tảng đá vát hình múi bưởi tự chèn chặt vào nhau bằng trọng lực.'
    ],
    options: [
      'Sử dụng vữa mật mía trộn vỏ sò nung',
      'Ghép khớp đá hoàn toàn không dùng vữa kết dính',
      'Đúc khuôn bê tông đá vôi nguyên khối',
      'Nối các tảng đá bằng mộng đồng thau'
    ],
    correctIndex: 1,
    explanation:
      'Nghệ nhân thời Hồ đã đục đẽo đá hình múi bưởi để xếp thành vòm cuốn tự khóa lực nén, đứng vững hơn 600 năm mà không cần bất kỳ chất kết dính nào.'
  },
  {
    id: 'riddle-4',
    exhibitId: 'co-do-hoa-lu',
    title: 'Câu đố 04 · Cố Đô Hoa Lư (Ninh Bình)',
    question:
      'Quốc hiệu nước ta dưới thời Đinh Tiên Hoàng đóng đô tại Hoa Lư (từ năm 968) là gì?',
    imageUrl: '/src/assets/images/landmark_co_do_hoa_lu_1797600080992.jpg',
    imageAlt: 'Đền Vua Đinh ở Cố đô Hoa Lư',
    hints: [
      'Tên nước gồm ba chữ Hán-Việt mang ý nghĩa "Nước Việt rộng lớn hùng cường".',
      'Quốc hiệu Đại Việt ra đời sau đó vào thời Lý Thánh Tông năm 1054.'
    ],
    options: [
      'Văn Lang',
      'Âu Lạc',
      'Đại Cồ Việt',
      'Đại Ngu'
    ],
    correctIndex: 2,
    explanation:
      'Năm 968, sau khi dẹp loạn 12 sứ quân, Đinh Bộ Lĩnh lên ngôi Hoàng đế và đặt quốc hiệu là Đại Cồ Việt, chọn Hoa Lư làm kinh đô.'
  },
  {
    id: 'riddle-5',
    exhibitId: 'chua-mot-cot',
    title: 'Câu đố 05 · Chùa Một Cột (Hà Nội)',
    question:
      'Chùa Một Cột do vua Lý Thái Tông cho dựng năm 1049 lấy cảm hứng từ hình tượng nào giữa mặt hồ Linh Chiểu?',
    imageUrl: '/src/assets/images/landmark_chua_mot_cot_1797600082039.jpg',
    imageAlt: 'Chùa Một Cột Hà Nội',
    hints: [
      'Loài hoa gắn liền với biểu tượng thanh khiết trong Phật giáo.',
      'Tên chữ của đài chùa là "Liên Hoa Đài".'
    ],
    options: [
      'Đóa hoa sen vươn lên từ mặt nước',
      'Ngọn tháp chuông chín tầng',
      'Con thuyền rồng vượt sóng',
      'Mặt trống đồng đặt trên cột đá'
    ],
    correctIndex: 0,
    explanation:
      'Theo sử cũ, vua Lý Thái Tông dựng Liên Hoa Đài trên một cột đá giữa hồ vuông để mô phỏng đóa sen thanh khiết nâng tòa Phật điện.'
  },
  {
    id: 'riddle-6',
    exhibitId: 'chua-thien-mu',
    title: 'Câu đố 06 · Chùa Thiên Mụ (Huế)',
    question:
      'Ngọn tháp hình bát giác nổi tiếng đứng sừng sững trong khuôn viên Chùa Thiên Mụ nhìn ra sông Hương có tên là gì và gồm mấy tầng?',
    imageUrl: '/src/assets/images/landmark_chua_thien_mu_1797600466142.jpg',
    imageAlt: 'Tháp Phước Duyên Chùa Thiên Mụ',
    hints: [
      'Tháp được xây năm 1844 dưới triều vua Thiệu Trị.',
      'Tên tháp mang ý nghĩa "Phúc lành và nhân duyên", gồm số tầng lẻ quen thuộc trong Phật giáo.'
    ],
    options: [
      'Tháp Báo Thiên · 9 tầng',
      'Tháp Phước Duyên · 7 tầng',
      'Tháp Phổ Minh · 13 tầng',
      'Tháp Thiên Quang · 5 tầng'
    ],
    correctIndex: 1,
    explanation:
      'Tháp Phước Duyên cao 21 m gồm 7 tầng hình bát giác là biểu tượng kiến trúc tiêu biểu của Chùa Thiên Mụ và xứ Huế.'
  },
  {
    id: 'riddle-7',
    exhibitId: 'den-ngoc-son',
    title: 'Câu đố 07 · Cầu Thê Húc (Hà Nội)',
    question:
      'Tên gọi "Thê Húc" của chiếc cầu gỗ sơn son dẫn vào Đền Ngọc Sơn trên hồ Hoàn Kiếm mang ý nghĩa gì?',
    imageUrl: '/src/assets/images/landmark_den_ngoc_son_1797600465710.jpg',
    imageAlt: 'Cầu Thê Húc Hồ Hoàn Kiếm',
    hints: [
      'Cầu quay mặt về hướng Đông đón ánh mặt trời buổi sớm.',
      'Danh sĩ Nguyễn Văn Siêu đặt tên cầu gợi hình ảnh tia nắng đầu ngày.'
    ],
    options: [
      'Nơi rồng vàng hạ cánh',
      'Nơi ánh sáng ban mai đậu lại',
      'Chiếc cầu nối liền trời và đất',
      'Lối đi đón bạn phương xa'
    ],
    correctIndex: 1,
    explanation:
      '"Thê Húc" nghĩa là ngưng tụ hào quang, nơi ánh nắng ban mai đậu lại, hòa hợp cùng Tháp Bút và Đài Nghiên thành biểu tượng văn hiến Thăng Long.'
  },
  {
    id: 'riddle-8',
    exhibitId: 'chua-cau-hoi-an',
    title: 'Câu đố 08 · Chùa Cầu Hội An',
    question:
      'Chùa Cầu Hội An còn được chúa Nguyễn Phúc Chu ban tặng tấm biển khắc ba chữ Hán-Việt nào vào năm 1719?',
    imageUrl: '/src/assets/images/landmark_chua_cau_hoian_1797600465569.jpg',
    imageAlt: 'Chùa Cầu Hội An',
    hints: [
      'Tên gọi có ý nghĩa "Chiếc cầu đón tiếp bạn hiền từ phương xa đến".',
      'Chữ cuối cùng là "Kiều" (cầu).'
    ],
    options: [
      'Ngọc Thủy Kiều',
      'Lai Viễn Kiều',
      'Trường Tiền Kiều',
      'Bình Minh Kiều'
    ],
    correctIndex: 1,
    explanation:
      'Chúa Nguyễn Phúc Chu đặt tên cầu là Lai Viễn Kiều với hàm ý chào đón bạn bè phương xa đến giao thương bình an tại Hội An.'
  },
  {
    id: 'riddle-9',
    exhibitId: 'dien-bien-phu',
    title: 'Câu đố 09 · Chiến thắng Điện Biên Phủ',
    question:
      'Lá cờ "Quyết chiến Quyết thắng" tung bay trên nóc hầm Đờ Cát đánh dấu chiến thắng Điện Biên Phủ vào ngày tháng năm nào?',
    imageUrl: '/src/assets/images/landmark_dien_bien_phu_1797600467345.jpg',
    imageAlt: 'Hầm Đờ Cát Điện Biên Phủ',
    hints: [
      'Chiến dịch kéo dài 56 ngày đêm từ giữa tháng 3 đến đầu tháng 5 năm 1954.',
      'Sự kiện diễn ra vào buổi chiều ngày 7 tháng 5.'
    ],
    options: [
      'Ngày 19 tháng 8 năm 1945',
      'Ngày 07 tháng 5 năm 1954',
      'Ngày 10 tháng 10 năm 1954',
      'Ngày 30 tháng 4 năm 1975'
    ],
    correctIndex: 1,
    explanation:
      'Chiều 07/05/1954, quân đội ta làm chủ hoàn toàn sở chỉ huy tập đoàn cứ điểm Điện Biên Phủ, kết thúc thắng lợi chiến dịch lịch sử.'
  },
  {
    id: 'riddle-10',
    exhibitId: 'thanh-co-loa',
    title: 'Câu đố 10 · Thành Cổ Loa (Âu Lạc)',
    question:
      'Kinh đô Cổ Loa thời An Dương Vương nổi tiếng với cấu trúc thành đất đắp theo hình dạng độc đáo nào?',
    imageUrl: '/src/assets/images/landmark_co_loa_hanoi_1797600467668.jpg',
    imageAlt: 'Đền Cổ Loa Đông Anh',
    hints: [
      'Tên gọi "Cổ Loa" bắt nguồn từ chính hình dáng uốn lượn của các vòng thành.',
      'Công trình gồm ba vòng thành khép kín tựa hình vỏ ốc.'
    ],
    options: [
      'Hình vuông bốn góc pháo đài',
      'Hình tròn xoáy ốc ba vòng (Loa thành)',
      'Hình chữ U hướng về phương Nam',
      'Hình ngôi sao tám cánh đối xứng'
    ],
    correctIndex: 1,
    explanation:
      'Thành Cổ Loa được đắp theo ba vòng thành đất uốn lượn như hình trôn ốc (Thành Ngoại, Thành Trung, Thành Nội) kết hợp hào nước sâu.'
  },
  {
    id: 'riddle-11',
    exhibitId: 'dinh-doc-lap',
    title: 'Câu đố 11 · Dinh Độc Lập (TP. HCM)',
    question:
      'Hệ thống rèm hoa đá đặc trưng ở mặt tiền Dinh Độc Lập được kiến trúc sư Ngô Viết Thụ tạo hình cách điệu theo loài cây truyền thống nào?',
    imageUrl: '/src/assets/images/landmark_dinh_doc_lap_1797600080374.jpg',
    imageAlt: 'Dinh Độc Lập TP. Hồ Chí Minh',
    hints: [
      'Đây là loài cây gắn với hình ảnh người quân tử và làng quê Việt Nam.',
      'Các thanh đứng chia đốt đều đặn giống thân cây này.'
    ],
    options: [
      'Đốt tre, đốt trúc',
      'Cánh hoa sen nở',
      'Thân cây cau kiểng',
      'Lá dừa nước Nam Bộ'
    ],
    correctIndex: 0,
    explanation:
      'Hệ lam rèm hình đốt trúc ở mặt tiền Dinh Độc Lập vừa che nắng nóng phương Nam hiệu quả, vừa mang lại vẻ thanh nhã đậm chất văn hóa Việt.'
  },
  {
    id: 'riddle-12',
    exhibitId: 'dia-dao-cu-chi',
    title: 'Câu đố 12 · Địa Đạo Củ Chi',
    question:
      'Sáng kiến nào tại Địa đạo Củ Chi giúp bộ đội và người dân nấu ăn dưới lòng đất mà không để lộ cột khói lên mặt rừng?',
    imageUrl: '/src/assets/images/landmark_dia_dao_cu_chi_1797600081616.jpg',
    imageAlt: 'Địa đạo Củ Chi',
    hints: [
      'Loại bếp này mang tên một chiến sĩ anh hùng đã phát minh ra nó trong kháng chiến.',
      'Khói được dẫn qua nhiều hố đất ẩm để làm nguội và tản mỏng như sương.'
    ],
    options: [
      'Lò nung Gốm Bát Tràng',
      'Bếp Hoàng Cầm',
      'Hầm hơi nước áp suất',
      'Ống thông gió gò mối'
    ],
    correctIndex: 1,
    explanation:
      'Bếp Hoàng Cầm dùng hệ thống rãnh dẫn khói qua các hố ẩm phủ lá cây, khiến khói bốc lên chỉ còn là làn hơi nước mỏng tan nhanh sát mặt đất.'
  },
  {
    id: 'riddle-13',
    exhibitId: 'trong-dong-dong-son',
    title: 'Câu đố 13 · Hoa văn Trống Đồng',
    question:
      'Các hình khắc người, thuyền và chim Lạc trên vành hoa văn mặt Trống đồng Đông Sơn thường xoay theo chiều nào?',
    imageUrl: '/src/assets/images/heritage_dongson_drum_1797599511064.jpg',
    imageAlt: 'Mặt trống đồng Đông Sơn',
    hints: [
      'Hãy quan sát hướng mỏ và đôi cánh của đàn chim Lạc trên vành ngoài cùng.',
      'Chuyển động này trùng với hướng nhìn biểu kiến từ Đông sang Tây của mặt trời ở Bắc bán cầu.'
    ],
    options: [
      'Thuận chiều kim đồng hồ',
      'Ngược chiều kim đồng hồ',
      'Hướng tâm vào ngôi sao ở giữa',
      'Chia làm hai nửa đối xứng nhau'
    ],
    correctIndex: 1,
    explanation:
      'Hầu hết các họa tiết sinh hoạt, đoàn người hóa trang và chim Lạc trên trống đồng Đông Sơn đều chuyển động ngược chiều kim đồng hồ, biểu thị chu kỳ thời gian.'
  },
  {
    id: 'riddle-14',
    exhibitId: 'nha-tho-duc-ba',
    title: 'Câu đố 14 · Nhà thờ Đức Bà Sài Gòn',
    question:
      'Vật liệu xây dựng mặt ngoài tạo nên sắc đỏ ấm áp không cần tô trát của Nhà thờ Đức Bà Sài Gòn được nhập từ thành phố nào?',
    imageUrl: '/src/assets/images/landmark_nha_tho_duc_ba_1797600467607.jpg',
    imageAlt: 'Nhà thờ Đức Bà Sài Gòn',
    hints: [
      'Đây là thành phố cảng lớn ở miền Nam nước Pháp.',
      'Tên loại gạch nổi tiếng này bắt đầu bằng chữ M.'
    ],
    options: [
      'Gạch đất nung Bát Tràng',
      'Gạch trần Marseille (Pháp)',
      'Đá ong đỏ Biên Hòa',
      'Đá vôi Thanh Hóa'
    ],
    correctIndex: 1,
    explanation:
      'Gạch ép Marseille không tô trát có đặc tính chống thấm, chống rêu mốc tự nhiên giúp tường nhà thờ giữ màu tươi tắn suốt gần 150 năm.'
  },
  {
    id: 'riddle-15',
    exhibitId: 'pho-co-hoi-an',
    title: 'Câu đố 15 · Nhà cổ Hội An',
    question:
      'Trong kiến trúc nhà ống cổ Hội An có chiều sâu hàng chục mét, bộ phận nào giúp đưa ánh sáng tự nhiên và gió trời vào giữa nhà?',
    imageUrl: '/src/assets/images/heritage_hoian_architecture_1797599513590.jpg',
    imageAlt: 'Nhà cổ Hội An',
    hints: [
      'Khoảng không gian mở này nằm kẹp giữa nếp nhà trước và nếp nhà sau.',
      'Tên gọi Hán-Việt của bộ phận này có nghĩa là "giếng trời".'
    ],
    options: [
      'Hệ thống cửa sổ tầng gác lửng',
      'Sân thiên tỉnh (giếng trời)',
      'Hành lang hiên gỗ mặt tiền',
      'Gác xép thông mái ngói âm dương'
    ],
    correctIndex: 1,
    explanation:
      'Sân thiên tỉnh (giếng trời) nằm ở khoảng giữa hai nếp nhà giúp đón sáng, thoát nhiệt, điều hòa không khí ẩm miền Trung.'
  },
  {
    id: 'riddle-16',
    exhibitId: 'khue-van-cac',
    title: 'Câu đố 16 · Ký ức khoa bảng Thăng Long',
    question:
      'Tại Văn Miếu – Quốc Tử Giám, 82 tấm bia Tiến sĩ thời Lê – Mạc được đặt vững chãi trên lưng linh vật nào?',
    imageUrl: '/src/assets/images/heritage_khue_van_cac_1797599512616.jpg',
    imageAlt: 'Văn Miếu Quốc Tử Giám',
    hints: [
      'Đây là một trong bốn tứ linh, gắn liền với biểu tượng trường tồn và trí tuệ.',
      'Truyền thuyết Việt Nam cũng gắn loài vật này với sự tích hoàn trả gươm báu.'
    ],
    options: [
      'Nghê đá chầu cửa',
      'Rùa đá (Quy)',
      'Kỳ lân đá xanh',
      'Sư tử đá chạm nổi'
    ],
    correctIndex: 1,
    explanation:
      'Rùa đá đội bia Tiến sĩ biểu thị cho sự bền vững muôn đời của hiền tài quốc gia. 82 bia Tiến sĩ đã được UNESCO công nhận là Di sản Tư liệu Thế giới.'
  }
];
