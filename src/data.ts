import { Pillar, ThreatFactor, TimelineEvent, QuizQuestion, Signature } from './types';

export const UN_PILLARS: Pillar[] = [
  {
    id: 1,
    title: "Trụ cột I",
    subtitle: "Giải quyết các điều kiện dẫn đến khủng bố",
    description: "Tập trung giải quyết các nguyên nhân gốc rễ sâu xa thúc đẩy hành vi cực đoan và khủng bố trên toàn cầu.",
    details: [
      "Xóa đói giảm nghèo, thúc đẩy phát triển kinh tế bền vững và công bằng xã hội.",
      "Giải quyết các xung đột kéo dài và thúc đẩy hòa giải, đối thoại giữa các cộng đồng.",
      "Tăng cường sự hòa nhập, giảm thiểu phân biệt đối xử và tình trạng bị gạt ra bên lề xã hội.",
      "Nâng cao chất lượng giáo dục, thúc đẩy sự khoan dung và hiểu biết lẫn nhau giữa các tôn giáo và văn hóa."
    ],
    icon: "ShieldAlert",
    color: "sky"
  },
  {
    id: 2,
    title: "Trụ cột II",
    subtitle: "Phòng ngừa và đấu tranh chống khủng bố",
    description: "Triển khai các biện pháp trực tiếp nhằm ngăn chặn, làm gián đoạn và vô hiệu hóa hoạt động của các nhóm khủng bố.",
    details: [
      "Ngăn chặn các tổ chức khủng bốt tiếp cận nguồn tài chính, vũ khí và các phương tiện hoạt động.",
      "Tăng cường an ninh biên giới, kiểm soát chặt chẽ việc xuất nhập cảnh và vận chuyển vũ khí hủy diệt hàng loạt.",
      "Chống lại việc sử dụng không gian mạng và công nghệ mới nổi để tuyển mộ, kích động tư tưởng cực đoan.",
      "Hợp tác chia sẻ thông tin tình báo và phối hợp điều tra, truy tố xuyên biên giới."
    ],
    icon: "Target",
    color: "blue"
  },
  {
    id: 3,
    title: "Trụ cột III",
    subtitle: "Nâng cao năng lực quốc gia & vai trò LHQ",
    description: "Xây dựng năng lực thực thi pháp luật và phòng ngừa cho các quốc gia, đặc biệt là các nước đang phát triển.",
    details: [
      "Tăng cường hỗ trợ kỹ thuật và chuyển giao công nghệ phòng ngừa khủng bốt giữa các quốc gia.",
      "Phát huy vai trò trung tâm điều phối của Liên hợp quốc và Văn phòng Chống khủng bố (UNOCT).",
      "Xây dựng và hoàn thiện khung pháp lý quốc gia tương thích với các điều ước quốc tế.",
      "Đào tạo và nâng cao năng lực cho lực lượng an ninh, cảnh sát và tư pháp quốc gia."
    ],
    icon: "Award",
    color: "indigo"
  },
  {
    id: 4,
    title: "Trụ cột IV",
    subtitle: "Bảo đảm nhân quyền & pháp quyền",
    description: "Khẳng định mọi biện pháp chống khủng bốt phải tôn trọng luật pháp quốc tế và quyền con người.",
    details: [
      "Đảm bảo các biện pháp an ninh luôn phù hợp với Hiến chương Liên hợp quốc và luật nhân đạo quốc tế.",
      "Bảo vệ quyền lợi của các nạn nhân bị ảnh hưởng bởi chủ nghĩa khủng bố.",
      "Đảm bảo quy trình xét xử công bằng, thượng tôn pháp luật đối với các nghi phạm khủng bố.",
      "Kiên quyết phản đối việc lạm dụng chống khủng bố để vi phạm quyền con người hoặc can thiệp nội bộ."
    ],
    icon: "Scale",
    color: "cyan"
  }
];

export const EMERGING_THREATS: ThreatFactor[] = [
  {
    id: "threat-cyber",
    title: "Lợi dụng không gian mạng & Công nghệ mới",
    description: "Các tổ chức khủng bốt tăng cường sử dụng mạng xã hội, ứng dụng mã hóa, trí tuệ nhân tạo (AI) và tiền mã hóa để tuyên truyền cực đoan, tuyển mộ lực lượng, hướng dẫn chế tạo vũ khí tự chế và điều phối các cuộc tấn công xuyên biên giới.",
    riskLevel: "Cao",
    vietnamStance: "Cần xây dựng cơ chế quản lý không gian mạng an toàn, chia sẻ công nghệ giám sát và ngăn chặn các nội dung cực đoan độc hại, đồng thời nâng cao nhận thức cộng đồng để tự đề kháng trước các thông tin xuyên tạc.",
    icon: "Cpu"
  },
  {
    id: "threat-infiltration",
    title: "Khủng bố xuyên biên giới & Quá cảnh",
    description: "Nguy cơ các đối tượng khủng bốt nước ngoài lợi dụng các kẽ hở an ninh biên giới để xâm nhập, thiết lập các căn cứ ẩn náu bí mật hoặc sử dụng lãnh thổ quốc gia làm điểm trung chuyển (quá cảnh) để tấn công các nước thứ ba.",
    riskLevel: "Cao",
    vietnamStance: "Việt Nam cam kết kiểm soát chặt chẽ biên giới, tăng cường chia sẻ dữ liệu sinh trắc học và danh sách theo dõi của Interpol, kiên quyết không cho phép bất kỳ tổ chức, cá nhân nào sử dụng lãnh thổ Việt Nam để tiến hành các hoạt động chống phá nước khác.",
    icon: "Globe"
  },
  {
    id: "threat-exploitation",
    title: "Lợi dụng vấn đề Dân tộc, Tôn giáo, Xã hội",
    description: "Các thế lực thù địch và khủng bố tìm cách xuyên tạc các vấn đề lịch sử, tôn giáo, dân tộc hoặc các vụ việc tranh chấp đất đai, kinh tế - xã hội ở địa phương để kích động tư tưởng ly khai, thù hận, bạo lực cực đoan.",
    riskLevel: "Trung bình",
    vietnamStance: "Giải quyết triệt để các nguyên nhân gốc rễ thông qua chính sách phát triển kinh tế vùng đồng bào dân tộc thiểu số, đảm bảo tự do tín ngưỡng tôn giáo lành mạnh, đồng thời xử lý nghiêm khắc những kẻ chủ mưu kích động bạo lực dưới vỏ bọc dân chủ, nhân quyền.",
    icon: "Users"
  },
  {
    id: "threat-double-standards",
    title: "Tiêu chuẩn kép trong phòng chống khủng bố",
    description: "Sự thiếu đồng thuận quốc tế, việc áp dụng 'tiêu chuẩn kép' (dung túng cho hành vi bạo lực ở nơi này nhưng lên án ở nơi khác) tạo điều kiện cho các đối tượng khủng bốt lẩn tránh pháp luật và tiếp tục nhận tài trợ ngầm.",
    riskLevel: "Trung bình",
    vietnamStance: "Việt Nam kiên quyết phản đối việc áp dụng tiêu chuẩn kép. Cần có sự hợp tác điều tra, truy tố và dẫn độ nghiêm chỉnh tất cả các đối tượng tài trợ hoặc tổ chức hành vi khủng bốt chống lại Việt Nam từ nước ngoài.",
    icon: "AlertOctagon"
  }
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: "2006",
    title: "Thông qua Chiến lược Chống Khủng bố Toàn cầu",
    description: "Đại hội đồng LHQ đồng thuận thông qua Chiến lược (Nghị quyết 60/288) tạo lập một khung hành động thống nhất đầu tiên trên thế giới.",
    role: "Việt Nam ủng hộ mạnh mẽ và bắt đầu nội luật hóa các khuyến nghị.",
    category: "un"
  },
  {
    year: "2013",
    title: "Ban hành Luật Phòng, chống khủng bố của Việt Nam",
    description: "Quốc hội Việt Nam thông qua Luật Phòng, chống khủng bố khóa XIII, xây dựng hành lang pháp lý toàn diện và đồng bộ.",
    role: "Xác lập rõ định nghĩa, cơ quan chủ trì (Bộ Công an) và cơ chế phối hợp liên ngành.",
    category: "vietnam"
  },
  {
    year: "2018",
    title: "Thành lập Văn phòng Chống khủng bố LHQ (UNOCT)",
    description: "LHQ nâng cấp bộ máy chuyên trách nhằm hỗ trợ tốt hơn năng lực kỹ thuật cho các nước đang phát triển.",
    role: "Việt Nam tích cực tham gia các chương trình đào tạo và chia sẻ thông tin của UNOCT.",
    category: "un"
  },
  {
    year: "2023",
    title: "Sự cố Dak Lak & Lời cảnh báo về khủng bố có tổ chức",
    description: "Vụ tấn công khủng bố manh động tại trụ sở xã ở Dak Lak (Tây Nguyên) cho thấy tính chất nguy hiểm của việc kích động cực đoan từ nước ngoài.",
    role: "Bộ Công an xử lý nghiêm minh theo luật pháp, đồng thời kêu gọi các nước hợp tác điều tra các tổ chức tài trợ ở hải ngoại.",
    category: "vietnam"
  },
  {
    year: "2026",
    title: "Phiên họp Toàn thể kiểm điểm lần thứ 9 (02/07/2026)",
    description: "Đại hội đồng LHQ họp kiểm điểm chiến lược trong bối cảnh công nghệ mới nổi (AI, Crypto) đang bị khủng bố lợi dụng mạnh mẽ.",
    role: "Công sứ Nguyễn Hải Lưu phát biểu khẳng định lập trường nhất quán, phản đối tiêu chuẩn kép và kêu gọi dẫn độ tội phạm.",
    category: "global"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Chiến lược Chống khủng bố Toàn cầu của Liên hợp quốc gồm mấy trụ cột chính?",
    options: [
      "2 trụ cột",
      "3 trụ cột",
      "4 trụ cột",
      "5 trụ cột"
    ],
    correctAnswerIndex: 2,
    explanation: "Chiến lược chống khủng bốt toàn cầu của Liên hợp quốc bao gồm 4 trụ cột chính: (1) Xử lý các điều kiện dẫn đến khủng bố; (2) Phòng ngừa và đấu tranh; (3) Nâng cao năng lực quốc gia; (4) Bảo đảm nhân quyền và pháp quyền."
  },
  {
    id: 2,
    question: "Tại Phiên họp kiểm điểm lần thứ 9 (tháng 7/2026), Việt Nam bày tỏ sự quan ngại sâu sắc nhất đối với xu hướng nguy hiểm nào của các tổ chức khủng bố?",
    options: [
      "Sử dụng vũ khí sinh học truyền thống.",
      "Lợi dụng không gian mạng, công nghệ mới nổi, vấn đề xã hội/dân tộc/tôn giáo để cực đoan hóa xuyên biên giới.",
      "Tập trung tấn công vào hệ thống ngân hàng vật lý.",
      "Chỉ hoạt động đơn độc không liên kết quốc tế."
    ],
    correctAnswerIndex: 1,
    explanation: "Đại diện Việt Nam bày tỏ quan ngại sâu sắc trước việc các tổ chức khủng bố và cực đoan tăng cường lợi dụng không gian mạng, công nghệ mới nổi, cũng như các vấn đề xã hội, dân tộc, tôn giáo để cực đoan hóa, tuyển mộ và kích động bạo lực xuyên biên giới."
  },
  {
    id: 3,
    question: "Quan điểm nhất quán của Việt Nam đối với hành vi áp dụng 'tiêu chuẩn kép' trong hợp tác phòng chống khủng bố là gì?",
    options: [
      "Chấp nhận trong một số trường hợp đặc thù.",
      "Không bày tỏ quan điểm chính thức.",
      "Kiên quyết phản đối việc áp dụng tiêu chuẩn kép, yêu cầu hợp tác điều tra và xử lý nghiêm các đối tượng khủng bố.",
      "Khuyến khích mỗi nước tự áp dụng tiêu chuẩn riêng."
    ],
    correctAnswerIndex: 2,
    explanation: "Việt Nam khẳng định lập trường nhất quán là lên án khủng bố dưới mọi hình thức, đồng thời phản đối việc áp dụng tiêu chuẩn kép trong phòng chống khủng bố, kêu gọi dẫn độ, xử lý nghiêm minh các cá nhân/tổ chức liên quan đến các vụ việc khủng bố tại Việt Nam lẩn trốn ở nước ngoài."
  },
  {
    id: 4,
    question: "Theo quan điểm của Việt Nam, ngoài biện pháp an ninh, làm thế nào để triệt tiêu chủ nghĩa khủng bố một cách bền vững?",
    options: [
      "Chỉ cần tăng cường lực lượng thực thi pháp luật tối đa.",
      "Sử dụng cấm vận kinh tế nghiêm ngặt đối với tất cả các nước xung đột.",
      "Cách tiếp cận toàn diện: giải quyết triệt để các nguyên nhân gốc rễ như bất bình đẳng chính trị/kinh tế/xã hội, xung đột kéo dài và sự phân biệt đối xử.",
      "Cô lập hoàn toàn không gian mạng quốc gia."
    ],
    correctAnswerIndex: 2,
    explanation: "Đại diện Việt Nam nhấn mạnh cần có cách tiếp cận toàn diện, vừa tăng cường an ninh vừa triệt tiêu các nguyên nhân gốc rễ như bất bình đẳng chính trị, kinh tế, xã hội, xung đột kéo dài, tình trạng bị gạt ra bên lề và phân biệt đối xử."
  }
];

export const SIMULATED_SIGNATURES: Signature[] = [
  {
    name: "Nguyễn Hải Nam",
    location: "Hà Nội, Việt Nam",
    message: "Hoàn toàn ủng hộ thông điệp hòa bình và lập trường chính nghĩa của Việt Nam tại LHQ!",
    timestamp: "2026-07-02 18:45"
  },
  {
    name: "Trần Thị Thu Trang",
    location: "TP. Hồ Chí Minh, Việt Nam",
    message: "Vì một thế giới không còn bạo lực cực đoan, chung tay xây dựng hòa bình.",
    timestamp: "2026-07-02 20:12"
  },
  {
    name: "Johnathan Nguyen",
    location: "California, Mỹ",
    message: "Hợp tác quốc tế là chìa khóa then chốt để dập tắt các mầm mống khủng bốt kích động xuyên quốc gia.",
    timestamp: "2026-07-03 01:05"
  },
  {
    name: "Lê Minh Đức",
    location: "Đà Nẵng, Việt Nam",
    message: "Tự hào về vị thế và trách nhiệm của Việt Nam trên trường quốc tế.",
    timestamp: "2026-07-03 04:30"
  }
];
