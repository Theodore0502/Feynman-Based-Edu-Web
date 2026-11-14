/**
 * File: src/data/persona-drill-questions.data.ts
 * Purpose: Bộ dữ liệu 400 câu hỏi chuẩn hóa cho Thử Thách 60 Giây (Quick Drill Flashcards)
 * Phân bổ: 100 câu x 4 Personas (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn).
 * Mỗi câu hỏi gắn liền với:
 *   - Lăng kính & văn phong đặc thù của nhân vật
 *   - Tiêu chí đánh giá: Gợi ý ẩn dụ bắt buộc & Bẫy thuật ngữ cấm (Banned Jargons)
 *   - Độ khó (EASY, MEDIUM, HARD)
 *   - Thời gian làm bài (thời gian khởi tạo)
 */

export interface PersonaDrillQuestion {
  id: string;
  personaId: string;
  personaName: string;
  topic: string;
  question: string;
  criteria: {
    requiredAnalogy: string;
    bannedJargons: string[];
    rubricGuide: string;
  };
  difficulty: "EASY" | "MEDIUM" | "HARD";
  timeLimitSeconds: number;
  createdAt: string;
  updatedAt: string;
}

export const INITIAL_PERSONA_DRILL_QUESTIONS: PersonaDrillQuestion[] = [
  {
    "id": "child_10yo_001",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bản đồ GPS điện thoại",
    "question": "Chú ơi, tại sao điện thoại lại biết được con đang ở đâu trên bản đồ vậy ạ? Có người tí hon ngồi bên trong chỉ đường hả chú?",
    "criteria": {
      "requiredAnalogy": "Ngọn hải đăng trên trời chiếu đèn đo khoảng cách",
      "bannedJargons": [
        "GPS",
        "Vệ tinh",
        "Sóng vi ba",
        "Tọa độ không gian",
        "Trilateration"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [GPS, Vệ tinh, Sóng vi ba, Tọa độ không gian, Trilateration], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T03:32:33.456Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_002",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Mạng Wifi",
    "question": "Tại sao nhà mình không có dây nào nối vào điện thoại mà con vẫn xem được hoạt hình Youtube trên mạng ạ?",
    "criteria": {
      "requiredAnalogy": "Tiếng còi nói chuyện vô hình trong không khí",
      "bannedJargons": [
        "Wifi",
        "Router",
        "Sóng điện từ",
        "Băng tần 5GHz",
        "Modem"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Wifi, Router, Sóng điện từ, Băng tần 5GHz, Modem], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_003",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Đám mây dữ liệu (Cloud)",
    "question": "Mẹ con bảo ảnh chụp con từ bé được cất trên 'Đám mây'. Đám mây trên trời mưa xuống thì ảnh có bị ướt không chú?",
    "criteria": {
      "requiredAnalogy": "Tủ gửi đồ khổng lồ ở siêu thị thuê người trông hộ",
      "bannedJargons": [
        "Cloud storage",
        "Server",
        "Data center",
        "Data sync",
        "Ảo hóa"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Cloud storage, Server, Data center, Data sync, Ảo hóa], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_004",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Màn hình cảm ứng",
    "question": "Tại sao tay con chạm vào mặt kính điện thoại thì hình nó chạy theo được ạ? Mặt kính có mắt nhìn thấy tay con hả chú?",
    "criteria": {
      "requiredAnalogy": "Mặt trống tí hon cảm nhận lực ấn",
      "bannedJargons": [
        "Điện dung",
        "Cảm ứng điện trở",
        "Tụ điện",
        "Pixel cảm biến"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Điện dung, Cảm ứng điện trở, Tụ điện, Pixel cảm biến], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_005",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Pin điện thoại",
    "question": "Tại sao cắm sạc một lúc thì điện thoại dùng được cả ngày, bên trong cục pin chứa cái gì vậy chú?",
    "criteria": {
      "requiredAnalogy": "Bình nước thần kỳ rót nước vào rồi từ từ mở vòi uống",
      "bannedJargons": [
        "Lithium-ion",
        "Electron",
        "Điện cực cathode",
        "Phản ứng hóa học"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Lithium-ion, Electron, Điện cực cathode, Phản ứng hóa học], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_006",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Sấm sét",
    "question": "Tại sao trời mưa lại có tia sét chớp chớp rồi mới nghe tiếng sấm đùng đùng sau ạ?",
    "criteria": {
      "requiredAnalogy": "Chạy thi giữa chú thỏ ánh sáng và bác rùa âm thanh",
      "bannedJargons": [
        "Vận tốc âm thanh",
        "Vận tốc ánh sáng",
        "Phóng điện ion",
        "Điện tích"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Vận tốc âm thanh, Vận tốc ánh sáng, Phóng điện ion, Điện tích], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_007",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Cầu vồng",
    "question": "Sau cơn mưa tại sao trên trời lại có cái cầu 7 màu cong cong vậy chú? Ai vẽ lên đó hả chú?",
    "criteria": {
      "requiredAnalogy": "Giọt nước mưa như viên kẹo thủy tinh tách ánh sáng",
      "bannedJargons": [
        "Tán sắc",
        "Khúc xạ",
        "Phản xạ toàn phần",
        "Quang phổ"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Tán sắc, Khúc xạ, Phản xạ toàn phần, Quang phổ], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T09:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_008",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Trọng lực",
    "question": "Tại sao khi con ném quả bóng lên cao thì nó luôn rơi bịch xuống đất mà không bay tít lên vũ trụ ạ?",
    "criteria": {
      "requiredAnalogy": "Bác Trái Đất có đôi tay nam châm khổng lồ kéo đồ vật lại",
      "bannedJargons": [
        "Trọng lực",
        "Gia tốc trọng trường",
        "Vạn vật hấp dẫn",
        "Khối lượng"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Trọng lực, Gia tốc trọng trường, Vạn vật hấp dẫn, Khối lượng], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T10:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_009",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tàu ngầm",
    "question": "Tàu ngầm bằng sắt nặng ơi là nặng, làm sao nó nổi lên rồi lại chìm xuống đáy biển được vậy chú?",
    "criteria": {
      "requiredAnalogy": "Con cá hít đầy khí vào bụng để nổi và thở ra để lặn",
      "bannedJargons": [
        "Lực đẩy Ác-si-mét",
        "Trọng lượng riêng",
        "Khoang dằn ballast",
        "Tỷ trọng"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Lực đẩy Ác-si-mét, Trọng lượng riêng, Khoang dằn ballast, Tỷ trọng], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T11:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_010",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Máy bay",
    "question": "Máy bay to đùng nặng cả trăm tấn, tại sao lại lơ lửng được trên bầu trời mà không rơi chú ơi?",
    "criteria": {
      "requiredAnalogy": "Cánh chim nghiêng cản gió nâng người lên",
      "bannedJargons": [
        "Khí động học",
        "Lực nâng Bernoulli",
        "Động cơ phản lực",
        "Chênh lệch áp suất"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Khí động học, Lực nâng Bernoulli, Động cơ phản lực, Chênh lệch áp suất], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T12:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_011",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tủ lạnh",
    "question": "Chú ơi, bên trong tủ lạnh có máy làm kem tuyết không mà sao thức ăn để vào đấy mát lạnh thế ạ?",
    "criteria": {
      "requiredAnalogy": "Chiếc quạt hút nhiệt nóng ném ra ngoài lưng tủ",
      "bannedJargons": [
        "Máy nén khí",
        "Gas lạnh Freon",
        "Môi chất làm lạnh",
        "Chu trình Carnot"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Máy nén khí, Gas lạnh Freon, Môi chất làm lạnh, Chu trình Carnot], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T13:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_012",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Lò vi sóng",
    "question": "Lò vi sóng không có lửa mà sao quay một phút đĩa thức ăn nóng bỏng tay vậy chú?",
    "criteria": {
      "requiredAnalogy": "Đập tay vào nhau thật nhanh cho nóng người",
      "bannedJargons": [
        "Sóng vi ba",
        "Dao động phân tử nước",
        "Tần số 2.45GHz",
        "Bức xạ"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Sóng vi ba, Dao động phân tử nước, Tần số 2.45GHz, Bức xạ], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T14:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_013",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Máy tính số 0 và 1",
    "question": "Anh con bảo máy tính thông minh thế mà chỉ biết mỗi số 0 với 1, sao lại thế được hả chú?",
    "criteria": {
      "requiredAnalogy": "Bảng công tắc đèn bật và tắt",
      "bannedJargons": [
        "Nhị phân",
        "Binary",
        "Transistor",
        "Mạch logic logic gates",
        "Bit byte"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Nhị phân, Binary, Transistor, Mạch logic logic gates, Bit byte], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T15:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_014",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Robot nói chuyện (AI)",
    "question": "Con nói gì chú Robot trong tivi cũng trả lời được, chú Robot đó có bộ não giống con người không chú?",
    "criteria": {
      "requiredAnalogy": "Cuốn từ điển khổng lồ tìm câu chữ nhanh như chớp",
      "bannedJargons": [
        "Mô hình ngôn ngữ lớn",
        "Mạng nơ-ron",
        "Machine Learning",
        "Weights",
        "Parameters"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Mô hình ngôn ngữ lớn, Mạng nơ-ron, Machine Learning, Weights, Parameters], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T16:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_015",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Virus cảm cúm",
    "question": "Con virus bé tí xíu mắt không thấy được, tại sao lại làm con bị sốt và hắt xì hơi liên tục ạ?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm tí hon đột nhập cướp xưởng đồ chơi",
      "bannedJargons": [
        "Virus",
        "Tế bào chủ",
        "Hệ miễn dịch",
        "Nhân bản RNA",
        "Protein gai"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Virus, Tế bào chủ, Hệ miễn dịch, Nhân bản RNA, Protein gai], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T17:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_016",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Thuốc tiêm Vaccine",
    "question": "Tại sao tiêm một mũi đau điếng người lại giúp con không bị ốm sau này hả chú?",
    "criteria": {
      "requiredAnalogy": "Tập trận giả đánh quái vật bằng hình nộm",
      "bannedJargons": [
        "Kháng thể",
        "Kháng nguyên",
        "Tế bào lympho T",
        "Miễn dịch thích ứng"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Kháng thể, Kháng nguyên, Tế bào lympho T, Miễn dịch thích ứng], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T18:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_017",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Trái tim con người",
    "question": "Trái tim nằm trong ngực con đập thình thịch suốt ngày đêm không nghỉ, nó làm nhiệm vụ gì thế chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy bơm nước tưới cho cả khu vườn cơ thể",
      "bannedJargons": [
        "Tâm thất",
        "Tâm nhĩ",
        "Tuần hoàn máu",
        "Huyết áp",
        "Hồng cầu"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Tâm thất, Tâm nhĩ, Tuần hoàn máu, Huyết áp, Hồng cầu], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T19:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_018",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Kính 3D rạp phim",
    "question": "Đeo kính vào thì thấy khủng long như nhảy bổ ra trước mặt con, chiếc kính đó có phép thuật gì ạ?",
    "criteria": {
      "requiredAnalogy": "Hai mắt nhìn hai bức tranh chụp ở hai góc khác nhau",
      "bannedJargons": [
        "Phân cực ánh sáng",
        "Thị sai hai mắt",
        "Kính stereoscopic",
        "Tần số quét"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Phân cực ánh sáng, Thị sai hai mắt, Kính stereoscopic, Tần số quét], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T20:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_019",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Sóng âm truyền giọng nói",
    "question": "Con nói thầm vào một đầu cốc chỉ nối dây dù mà bạn con ở đầu kia vẫn nghe thấy, tại sao vậy chú?",
    "criteria": {
      "requiredAnalogy": "Sợi dây nhảy múa truyền cái rung sang đầu bên kia",
      "bannedJargons": [
        "Dao động sóng âm",
        "Tần số",
        "Biên độ",
        "Môi trường truyền âm"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Dao động sóng âm, Tần số, Biên độ, Môi trường truyền âm], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T21:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_020",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Gương soi",
    "question": "Tại sao con nhìn vào tấm gương lại thấy một bạn giống hệt con đang nháy mắt lại ạ?",
    "criteria": {
      "requiredAnalogy": "Bức tường bóng loáng ném trả lại quả bóng ánh sáng",
      "bannedJargons": [
        "Phản xạ ánh sáng",
        "Góc tới góc phản xạ",
        "Ảnh ảo",
        "Tráng bạc"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Phản xạ ánh sáng, Góc tới góc phản xạ, Ảnh ảo, Tráng bạc], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T22:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_021",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xà phòng",
    "question": "Tại sao tay con dính dầu mỡ rửa bằng nước không sạch, mà xoa xà phòng vào là trôi tuột đi hết ạ?",
    "criteria": {
      "requiredAnalogy": "Binh lính hai tay: một tay nắm nước, một tay nắm dầu mỡ lôi đi",
      "bannedJargons": [
        "Phân tử lưỡng tính",
        "Đầu ưa nước",
        "Đầu kỵ nước",
        "Micelle",
        "Sức căng bề mặt"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Phân tử lưỡng tính, Đầu ưa nước, Đầu kỵ nước, Micelle, Sức căng bề mặt], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_022",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Hạt mầm nảy mầm",
    "question": "Hạt đỗ khô queo nằm trong túi, sao thả vào bông ướt mấy hôm lại chui ra cái mầm xanh lè vậy chú?",
    "criteria": {
      "requiredAnalogy": "Em bé hạt đậu uống đẫm nước tỉnh giấc mở cửa",
      "bannedJargons": [
        "Nảy mầm",
        "Quang hợp",
        "Phôi mầm",
        "Kích thích tố thực vật"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Nảy mầm, Quang hợp, Phôi mầm, Kích thích tố thực vật], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T00:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_023",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Con sâu hóa bướm",
    "question": "Con sâu bò lúc nhúc béo tròn làm sao chui vào cái kén rồi biến thành con bướm xinh xắn bay đi được chú?",
    "criteria": {
      "requiredAnalogy": "Ngôi nhà kén đập đi xây lại hình hài hoàn toàn mới",
      "bannedJargons": [
        "Biến thái hoàn toàn",
        "Kén nhộng",
        "Enzyme phân giải mô",
        "Giai đoạn ấu trùng"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Biến thái hoàn toàn, Kén nhộng, Enzyme phân giải mô, Giai đoạn ấu trùng], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T01:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_024",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Cá thở dưới nước",
    "question": "Người mình nhúng đầu xuống nước một tí là ngạt, sao con cá bơi cả đời dưới nước không chết đuối chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc rây lọc không khí hòa tan trong nước biển",
      "bannedJargons": [
        "Mang cá",
        "Oxy hòa tan",
        "Trao đổi khí mao mạch",
        "Áp suất thẩm thấu"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Mang cá, Oxy hòa tan, Trao đổi khí mao mạch, Áp suất thẩm thấu], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_025",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tắc kè đổi màu",
    "question": "Con tắc kè bám vào lá cây thì biến thành màu xanh, bám vào cành cây lại thành màu nâu, nó có mang hộp màu theo không chú?",
    "criteria": {
      "requiredAnalogy": "Tấm rèm cửa xếp lớp mở ra đóng lại hạt màu",
      "bannedJargons": [
        "Sắc tố tế bào chromatophore",
        "Phản chiếu tinh thể guanine",
        "Ngụy trang tự nhiên"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Sắc tố tế bào chromatophore, Phản chiếu tinh thể guanine, Ngụy trang tự nhiên], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T03:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_026",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nam châm hút sắt",
    "question": "Cục nam châm hút được cái đinh sắt cách xa một đoạn, giữa chúng có sợi dây tàng hình nào kéo lại hả chú?",
    "criteria": {
      "requiredAnalogy": "Vòng tay ôm vô hình quanh cục nam châm",
      "bannedJargons": [
        "Từ trường",
        "Lực Lorentz",
        "Từ cực Bắc Nam",
        "Độ từ hóa"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Từ trường, Lực Lorentz, Từ cực Bắc Nam, Độ từ hóa], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_027",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "La bàn chỉ hướng Bắc",
    "question": "Cầm chiếc la bàn đi đâu thì cái kim đỏ cũng quay về một hướng, có ai điều khiển chiếc kim đó ạ?",
    "criteria": {
      "requiredAnalogy": "Cả Trái Đất là một cục nam châm siêu to khổng lồ",
      "bannedJargons": [
        "Từ trường Trái Đất",
        "Cực từ Bắc",
        "Độ lệch từ",
        "Kim nam châm"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Từ trường Trái Đất, Cực từ Bắc, Độ lệch từ, Kim nam châm], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_028",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Núi lửa phun trào",
    "question": "Tại sao núi lại phun ra đá đỏ rực nóng như canh sôi vậy chú, dưới lòng đất có bếp lò than hả chú?",
    "criteria": {
      "requiredAnalogy": "Nắp nồi cơm điện sôi sùng sục bị hơi nước bật tung",
      "bannedJargons": [
        "Mắc ma magma",
        "Mảng kiến tạo",
        "Áp suất địa chất",
        "Dung nham lava"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Mắc ma magma, Mảng kiến tạo, Áp suất địa chất, Dung nham lava], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_029",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Động đất",
    "question": "Mặt đất con đang đứng cứng ngắc như vậy, sao có lúc lại rung lắc làm đổ nhà cửa thế chú?",
    "criteria": {
      "requiredAnalogy": "Những mảnh ghép xếp hình khổng lồ va cùi chỏ vào nhau",
      "bannedJargons": [
        "Mảng kiến tạo",
        "Đới đứt gãy",
        "Sóng địa chấn",
        "Tâm chấn Richter"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Mảng kiến tạo, Đới đứt gãy, Sóng địa chấn, Tâm chấn Richter], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_030",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Thủy triều",
    "question": "Tại sao nước biển có lúc dâng ngập bờ cát rồi nửa ngày sau lại rút tít ra xa vậy chú?",
    "criteria": {
      "requiredAnalogy": "Chị Mặt Trăng trên trời dùng dây kéo mặt nước lên",
      "bannedJargons": [
        "Lực hấp dẫn Mặt Trăng",
        "Trọng trường vi sai",
        "Dao động nhật triều"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Lực hấp dẫn Mặt Trăng, Trọng trường vi sai, Dao động nhật triều], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_031",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Đom đóm phát sáng",
    "question": "Con đom đóm nhỏ xíu có nuốt bóng đèn pin vào bụng không mà ban đêm cứ chớp nháy lập lòe chú ơi?",
    "criteria": {
      "requiredAnalogy": "Hai lọ nước thần trong bụng trộn vào nhau tự phát sáng",
      "bannedJargons": [
        "Phản quang sinh học",
        "Luciferin",
        "Luciferase",
        "Phản ứng oxy hóa sinh học"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Phản quang sinh học, Luciferin, Luciferase, Phản ứng oxy hóa sinh học], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T09:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_032",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng vọng trong hang",
    "question": "Khi con hét 'A' vào trong hang đá, tại sao lại có tiếng 'A... a... a...' vọng ngược lại y hệt vậy chú?",
    "criteria": {
      "requiredAnalogy": "Quả bóng âm thanh ném vào vách đá nảy bật lại tai",
      "bannedJargons": [
        "Phản xạ âm thanh",
        "Sóng âm phản hồi",
        "Độ trễ mili-giây"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Phản xạ âm thanh, Sóng âm phản hồi, Độ trễ mili-giây], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T10:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_033",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bong bóng xà phòng",
    "question": "Cái que thổi bong bóng hình tam giác hay hình vuông, thổi ra sao bong bóng lúc nào cũng tròn xoe vậy chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc áo da co giãn kéo căng đều về mọi phía",
      "bannedJargons": [
        "Sức căng bề mặt",
        "Diện tích bề mặt tối thiểu",
        "Áp suất bên trong"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Sức căng bề mặt, Diện tích bề mặt tối thiểu, Áp suất bên trong], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T11:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_034",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Giấy làm từ gỗ",
    "question": "Thân cây gỗ cứng như cột nhà, sao người ta lại làm ra trang sách trắng tinh mỏng manh được chú?",
    "criteria": {
      "requiredAnalogy": "Nghiền nát sợi tơ gỗ rồi ép phẳng phơi khô",
      "bannedJargons": [
        "Sợi cellulose",
        "Bột giấy hóa học",
        "Tẩy trắng lignin"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Sợi cellulose, Bột giấy hóa học, Tẩy trắng lignin], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T12:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_035",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Thủy tinh từ cát",
    "question": "Hạt cát xây nhà vàng xỉn đục ngầu, nấu lên kiểu gì mà lại thành cốc thủy tinh trong suốt nhìn thấu được ạ?",
    "criteria": {
      "requiredAnalogy": "Nung chảy các hạt cát dính đặc thành một khối nước đông cứng",
      "bannedJargons": [
        "Silic dioxide SiO2",
        "Vô định hình",
        "Nóng chảy nhiệt độ cao 1700 độ"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Silic dioxide SiO2, Vô định hình, Nóng chảy nhiệt độ cao 1700 độ], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T13:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_036",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Kim cương và than đá",
    "question": "Cục than đen sì dùng để nướng thịt có họ hàng gì với viên kim cương lấp lánh đắt tiền không chú?",
    "criteria": {
      "requiredAnalogy": "Đội hình xếp hàng chen chúc siêu chặt",
      "bannedJargons": [
        "Đồng thù hình carbon",
        "Mạng tinh thể kim cương",
        "Liên kết cộng hóa trị",
        "Áp suất cao lòng đất"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Đồng thù hình carbon, Mạng tinh thể kim cương, Liên kết cộng hóa trị, Áp suất cao lòng đất], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T14:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_037",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Mật khẩu khóa máy",
    "question": "Điện thoại sao biết đúng là mẹ con nhập mật khẩu thì mở, còn con bấm bừa lại báo sai ạ?",
    "criteria": {
      "requiredAnalogy": "Chiếc chìa khóa răng cưa khớp với ổ khóa bí mật",
      "bannedJargons": [
        "Mã hóa băm Hash",
        "Xác thực Authentication",
        "Chuỗi ký tự ASCII"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Mã hóa băm Hash, Xác thực Authentication, Chuỗi ký tự ASCII], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T15:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_038",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Kính lúp đốt lá",
    "question": "Kính lúp bằng thủy tinh lạnh ngắt, đưa ra nắng chiếu xuống lá cây sao lại bốc khói cháy được chú?",
    "criteria": {
      "requiredAnalogy": "Gom các tia nắng rải rác chụm vào đúng một đầu kim",
      "bannedJargons": [
        "Hội tụ ánh sáng",
        "Tiêu điểm",
        "Thấu kính hội tụ",
        "Mật độ năng lượng"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Hội tụ ánh sáng, Tiêu điểm, Thấu kính hội tụ, Mật độ năng lượng], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T16:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_039",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bình giữ nhiệt",
    "question": "Con đổ nước đá vào bình giữ nhiệt thì mát cả ngày, đổ nước nóng vào lại ấm mãi, bình có máy điều hòa không chú?",
    "criteria": {
      "requiredAnalogy": "Bức tường hai lớp rút hết không khí chặn kẻ trộm nhiệt",
      "bannedJargons": [
        "Chân không cách nhiệt",
        "Truyền nhiệt bức xạ đối lưu",
        "Lớp tráng bạc"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Chân không cách nhiệt, Truyền nhiệt bức xạ đối lưu, Lớp tráng bạc], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T17:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_040",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tàu hỏa hãm phanh",
    "question": "Đoàn tàu hỏa dài ngoằng nặng thế làm sao phanh kịt lại mà không trượt văng ra ngoài đường ray vậy chú?",
    "criteria": {
      "requiredAnalogy": "Hai bàn tay chà xát thật mạnh ghì chặt bánh xe",
      "bannedJargons": [
        "Lực ma sát",
        "Má phanh khí nén",
        "Động năng biến thành nhiệt năng"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Lực ma sát, Má phanh khí nén, Động năng biến thành nhiệt năng], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T18:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_041",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Trứng nở ra gà",
    "question": "Quả trứng tròn xoe chỉ có lòng đỏ với lòng trắng, sao sau 21 ngày lại nở ra chú gà con kêu chiếp chiếp?",
    "criteria": {
      "requiredAnalogy": "Căn phòng bếp tự nấu thành hình hài hoàn chỉnh",
      "bannedJargons": [
        "Phát triển phôi học",
        "Phân chia tế bào",
        "Chất dinh dưỡng noãn hoàng"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Phát triển phôi học, Phân chia tế bào, Chất dinh dưỡng noãn hoàng], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T19:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_042",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng sấm rền",
    "question": "Tại sao tiếng sét đánh chớp cái là xong mà tiếng sấm cứ rền 'ầm ầm ầm' kéo dài mãi mới dứt chú?",
    "criteria": {
      "requiredAnalogy": "Tiếng hét vọng lại từ nhiều vách núi xa gần khác nhau",
      "bannedJargons": [
        "Vận tốc sóng âm",
        "Độ dội phản xạ",
        "Khoảng cách kênh sét"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Vận tốc sóng âm, Độ dội phản xạ, Khoảng cách kênh sét], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T20:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_043",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Sao băng",
    "question": "Ngôi sao trên trời to đùng rơi xuống đất thì đè bẹp hết nhà cửa chứ, sao người ta bảo sao băng rơi lướt qua tí là hết?",
    "criteria": {
      "requiredAnalogy": "Hạt sỏi vũ trụ cọ xát với áo không khí bốc cháy rực",
      "bannedJargons": [
        "Thiên thạch",
        "Khí quyển Trái Đất",
        "Ma sát khí quyển",
        "Vệt sáng ion hóa"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Thiên thạch, Khí quyển Trái Đất, Ma sát khí quyển, Vệt sáng ion hóa], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T21:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_044",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Mực bút bi",
    "question": "Bút bi viết mãi không thấy mực chảy tràn lan ra bàn, cái đầu bút hoạt động như thế nào hả chú?",
    "criteria": {
      "requiredAnalogy": "Viên bi tròn lăn trên đường chấm mực xuống giấy",
      "bannedJargons": [
        "Viên bi tungsten",
        "Lực mao dẫn",
        "Độ nhớt mực bút bi"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Viên bi tungsten, Lực mao dẫn, Độ nhớt mực bút bi], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T22:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_045",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Đồng hồ quả lắc",
    "question": "Tại sao quả lắc cứ đu qua đu lại đều đặn mà không chạy nhanh hơn hay chậm đi hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc xích đu đu qua đu lại theo nhịp đếm cố định",
      "bannedJargons": [
        "Chu kỳ con lắc đơn",
        "Bảo toàn cơ năng",
        "Dao động điều hòa"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Chu kỳ con lắc đơn, Bảo toàn cơ năng, Dao động điều hòa], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_046",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nước đá nổi",
    "question": "Cục đá lạnh cứng như viên sỏi, thả vào cốc nước sao nó lại nổi lềnh bềnh trên mặt nước mà không chìm nghỉm?",
    "criteria": {
      "requiredAnalogy": "Đội hình xếp hàng giang rộng tay làm người phình to xốp hơn",
      "bannedJargons": [
        "Cấu trúc tinh thể nước đá",
        "Khối lượng riêng",
        "Liên kết hydro"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Cấu trúc tinh thể nước đá, Khối lượng riêng, Liên kết hydro], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T00:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_047",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tê chân khi ngồi xổm",
    "question": "Con ngồi xổm chơi lego một lúc đứng lên chân tê rần rần như có đàn kiến cắn, sao lại thế chú?",
    "criteria": {
      "requiredAnalogy": "Ống nước bị gập lại làm nghẽn dòng nước chảy và dây thần kinh",
      "bannedJargons": [
        "Chèn ép dây thần kinh",
        "Tuần hoàn máu ngoại vi",
        "Tín hiệu cảm giác"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Chèn ép dây thần kinh, Tuần hoàn máu ngoại vi, Tín hiệu cảm giác], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T01:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_048",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Sâu răng",
    "question": "Mẹ bảo ăn kẹo sâu ăn hết răng, con sâu răng trông như thế nào, nó có cầm búa đục răng con không chú?",
    "criteria": {
      "requiredAnalogy": "Vi khuẩn tí hon ăn đường thải ra nước chua làm mòn răng",
      "bannedJargons": [
        "Axit lactic",
        "Men răng enamel",
        "Vi khuẩn Streptococcus mutans"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Axit lactic, Men răng enamel, Vi khuẩn Streptococcus mutans], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_049",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Râu mèo",
    "question": "Sao con mèo nhà con lại có mấy cái râu mép dài ngoằng, cắt đi mèo có bị đau không hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc thước đo chiều rộng cửa hang tàng hình",
      "bannedJargons": [
        "Ria xúc giác vibrissae",
        "Đầu mút thần kinh",
        "Định vị không gian"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Ria xúc giác vibrissae, Đầu mút thần kinh, Định vị không gian], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T03:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_050",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Mồ hôi",
    "question": "Khi con chạy nhảy toát hết mồ hôi ướt áo, mồ hôi chui từ đâu ra và để làm gì thế chú?",
    "criteria": {
      "requiredAnalogy": "Bình xịt nước làm mát máy móc khi động cơ nóng",
      "bannedJargons": [
        "Tuyến mồ hôi",
        "Bay hơi tản nhiệt",
        "Cân bằng nội môi"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bé Bắp (10 tuổi), tuyệt đối không dùng các từ cấm [Tuyến mồ hôi, Bay hơi tản nhiệt, Cân bằng nội môi], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_051",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chảy máu cam",
    "question": "Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?",
    "criteria": {
      "requiredAnalogy": "Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ",
      "bannedJargons": [
        "Niêm mạc mũi",
        "Mao mạch",
        "Đông máu",
        "Áp lực tĩnh mạch"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_052",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nấc cụt",
    "question": "Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?",
    "criteria": {
      "requiredAnalogy": "Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ",
      "bannedJargons": [
        "Cơ hoành",
        "Thần kinh phế vị",
        "Co thắt vô điều kiện"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_053",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Gà gáy sáng",
    "question": "Sao con gà trống nhà bà không đeo đồng hồ mà cứ đúng 5 giờ sáng là nhảy lên đống rơm gáy vang ó o o hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc đồng hồ sinh học tự động đếm giờ trong cơ thể con gà",
      "bannedJargons": [
        "Nhịp sinh học Circadian",
        "Tuyến tùng",
        "Melatonin"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_054",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bánh mì nở phồng",
    "question": "Mẹ con nhào bột dẹt lép, sao nướng trong lò một lúc bánh mì lại phồng to xốp xúp như đám mây vậy chú?",
    "criteria": {
      "requiredAnalogy": "Những chú men tí hon ăn bột thở ra vô số bóng khí thổi phồng bánh",
      "bannedJargons": [
        "Lên men",
        "Khí CO2",
        "Nấm men Saccharomyces",
        "Gluten tạo màng"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T09:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_055",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bỏng rát ớt cay",
    "question": "Quả ớt đỏ chót không có tí lửa nào, sao cắn vào lưỡi con lại cay xè như bị lửa đốt cháy thế chú?",
    "criteria": {
      "requiredAnalogy": "Chất cay gõ lừa vào chuông báo cháy nóng của chiếc lưỡi",
      "bannedJargons": [
        "Capsaicin",
        "Thụ thể nhiệt TRPV1",
        "Tín hiệu thần kinh"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T10:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_056",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Răng sữa rụng",
    "question": "Răng của con đang chắc khỏe sao tự nhiên lung lay rồi rụng mất, con có bị biến thành bà già móm không chú?",
    "criteria": {
      "requiredAnalogy": "Hạt mầm răng mới đẩy viên gạch cũ ra ngoài để thay bộ áo người lớn",
      "bannedJargons": [
        "Tiêu chân răng",
        "Răng vĩnh viễn",
        "Mầm răng thay thế"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T11:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_057",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xoáy nước bồn cầu",
    "question": "Khi con bấm xả nước bồn cầu, sao nước lại xoáy tít thành cái phễu rồi mới trôi tuột đi hả chú?",
    "criteria": {
      "requiredAnalogy": "Dòng nước tranh nhau chen qua một cánh cửa hẹp",
      "bannedJargons": [
        "Hiệu ứng Coriolis",
        "Lực hướng tâm",
        "Áp suất chân không ống siphon"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T12:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_058",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng còi xe cứu hỏa đổi giọng (Hiệu ứng Doppler)",
    "question": "Tại sao xe cứu hỏa chạy lại gần con thì tiếng còi ré thé, mà chạy vút qua xa dần thì tiếng còi lại trầm hẳn xuống hả chú?",
    "criteria": {
      "requiredAnalogy": "Sóng âm bị ép dồn lại khi xe chạy tới và giãn dài ra khi xe chạy xa",
      "bannedJargons": [
        "Hiệu ứng Doppler",
        "Tần số f",
        "Bước sóng lambda",
        "Vận tốc tương đối"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T13:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_059",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chảy máu cam",
    "question": "Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?",
    "criteria": {
      "requiredAnalogy": "Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ",
      "bannedJargons": [
        "Niêm mạc mũi",
        "Mao mạch",
        "Đông máu",
        "Áp lực tĩnh mạch"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T14:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_060",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nấc cụt",
    "question": "Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?",
    "criteria": {
      "requiredAnalogy": "Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ",
      "bannedJargons": [
        "Cơ hoành",
        "Thần kinh phế vị",
        "Co thắt vô điều kiện"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T15:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_061",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Gà gáy sáng",
    "question": "Sao con gà trống nhà bà không đeo đồng hồ mà cứ đúng 5 giờ sáng là nhảy lên đống rơm gáy vang ó o o hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc đồng hồ sinh học tự động đếm giờ trong cơ thể con gà",
      "bannedJargons": [
        "Nhịp sinh học Circadian",
        "Tuyến tùng",
        "Melatonin"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T16:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_062",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bánh mì nở phồng",
    "question": "Mẹ con nhào bột dẹt lép, sao nướng trong lò một lúc bánh mì lại phồng to xốp xúp như đám mây vậy chú?",
    "criteria": {
      "requiredAnalogy": "Những chú men tí hon ăn bột thở ra vô số bóng khí thổi phồng bánh",
      "bannedJargons": [
        "Lên men",
        "Khí CO2",
        "Nấm men Saccharomyces",
        "Gluten tạo màng"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T17:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_063",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bỏng rát ớt cay",
    "question": "Quả ớt đỏ chót không có tí lửa nào, sao cắn vào lưỡi con lại cay xè như bị lửa đốt cháy thế chú?",
    "criteria": {
      "requiredAnalogy": "Chất cay gõ lừa vào chuông báo cháy nóng của chiếc lưỡi",
      "bannedJargons": [
        "Capsaicin",
        "Thụ thể nhiệt TRPV1",
        "Tín hiệu thần kinh"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T18:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_064",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Răng sữa rụng",
    "question": "Răng của con đang chắc khỏe sao tự nhiên lung lay rồi rụng mất, con có bị biến thành bà già móm không chú?",
    "criteria": {
      "requiredAnalogy": "Hạt mầm răng mới đẩy viên gạch cũ ra ngoài để thay bộ áo người lớn",
      "bannedJargons": [
        "Tiêu chân răng",
        "Răng vĩnh viễn",
        "Mầm răng thay thế"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T19:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_065",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xoáy nước bồn cầu",
    "question": "Khi con bấm xả nước bồn cầu, sao nước lại xoáy tít thành cái phễu rồi mới trôi tuột đi hả chú?",
    "criteria": {
      "requiredAnalogy": "Dòng nước tranh nhau chen qua một cánh cửa hẹp",
      "bannedJargons": [
        "Hiệu ứng Coriolis",
        "Lực hướng tâm",
        "Áp suất chân không ống siphon"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T20:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_066",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng còi xe cứu hỏa đổi giọng (Hiệu ứng Doppler)",
    "question": "Tại sao xe cứu hỏa chạy lại gần con thì tiếng còi ré thé, mà chạy vút qua xa dần thì tiếng còi lại trầm hẳn xuống hả chú?",
    "criteria": {
      "requiredAnalogy": "Sóng âm bị ép dồn lại khi xe chạy tới và giãn dài ra khi xe chạy xa",
      "bannedJargons": [
        "Hiệu ứng Doppler",
        "Tần số f",
        "Bước sóng lambda",
        "Vận tốc tương đối"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T21:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_067",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chảy máu cam",
    "question": "Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?",
    "criteria": {
      "requiredAnalogy": "Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ",
      "bannedJargons": [
        "Niêm mạc mũi",
        "Mao mạch",
        "Đông máu",
        "Áp lực tĩnh mạch"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T22:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_068",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nấc cụt",
    "question": "Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?",
    "criteria": {
      "requiredAnalogy": "Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ",
      "bannedJargons": [
        "Cơ hoành",
        "Thần kinh phế vị",
        "Co thắt vô điều kiện"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_069",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Gà gáy sáng",
    "question": "Sao con gà trống nhà bà không đeo đồng hồ mà cứ đúng 5 giờ sáng là nhảy lên đống rơm gáy vang ó o o hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc đồng hồ sinh học tự động đếm giờ trong cơ thể con gà",
      "bannedJargons": [
        "Nhịp sinh học Circadian",
        "Tuyến tùng",
        "Melatonin"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T00:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_070",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bánh mì nở phồng",
    "question": "Mẹ con nhào bột dẹt lép, sao nướng trong lò một lúc bánh mì lại phồng to xốp xúp như đám mây vậy chú?",
    "criteria": {
      "requiredAnalogy": "Những chú men tí hon ăn bột thở ra vô số bóng khí thổi phồng bánh",
      "bannedJargons": [
        "Lên men",
        "Khí CO2",
        "Nấm men Saccharomyces",
        "Gluten tạo màng"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T01:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_071",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bỏng rát ớt cay",
    "question": "Quả ớt đỏ chót không có tí lửa nào, sao cắn vào lưỡi con lại cay xè như bị lửa đốt cháy thế chú?",
    "criteria": {
      "requiredAnalogy": "Chất cay gõ lừa vào chuông báo cháy nóng của chiếc lưỡi",
      "bannedJargons": [
        "Capsaicin",
        "Thụ thể nhiệt TRPV1",
        "Tín hiệu thần kinh"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_072",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Răng sữa rụng",
    "question": "Răng của con đang chắc khỏe sao tự nhiên lung lay rồi rụng mất, con có bị biến thành bà già móm không chú?",
    "criteria": {
      "requiredAnalogy": "Hạt mầm răng mới đẩy viên gạch cũ ra ngoài để thay bộ áo người lớn",
      "bannedJargons": [
        "Tiêu chân răng",
        "Răng vĩnh viễn",
        "Mầm răng thay thế"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T03:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_073",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xoáy nước bồn cầu",
    "question": "Khi con bấm xả nước bồn cầu, sao nước lại xoáy tít thành cái phễu rồi mới trôi tuột đi hả chú?",
    "criteria": {
      "requiredAnalogy": "Dòng nước tranh nhau chen qua một cánh cửa hẹp",
      "bannedJargons": [
        "Hiệu ứng Coriolis",
        "Lực hướng tâm",
        "Áp suất chân không ống siphon"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_074",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng còi xe cứu hỏa đổi giọng (Hiệu ứng Doppler)",
    "question": "Tại sao xe cứu hỏa chạy lại gần con thì tiếng còi ré thé, mà chạy vút qua xa dần thì tiếng còi lại trầm hẳn xuống hả chú?",
    "criteria": {
      "requiredAnalogy": "Sóng âm bị ép dồn lại khi xe chạy tới và giãn dài ra khi xe chạy xa",
      "bannedJargons": [
        "Hiệu ứng Doppler",
        "Tần số f",
        "Bước sóng lambda",
        "Vận tốc tương đối"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_075",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chảy máu cam",
    "question": "Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?",
    "criteria": {
      "requiredAnalogy": "Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ",
      "bannedJargons": [
        "Niêm mạc mũi",
        "Mao mạch",
        "Đông máu",
        "Áp lực tĩnh mạch"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_076",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nấc cụt",
    "question": "Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?",
    "criteria": {
      "requiredAnalogy": "Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ",
      "bannedJargons": [
        "Cơ hoành",
        "Thần kinh phế vị",
        "Co thắt vô điều kiện"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_077",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Gà gáy sáng",
    "question": "Sao con gà trống nhà bà không đeo đồng hồ mà cứ đúng 5 giờ sáng là nhảy lên đống rơm gáy vang ó o o hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc đồng hồ sinh học tự động đếm giờ trong cơ thể con gà",
      "bannedJargons": [
        "Nhịp sinh học Circadian",
        "Tuyến tùng",
        "Melatonin"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_078",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bánh mì nở phồng",
    "question": "Mẹ con nhào bột dẹt lép, sao nướng trong lò một lúc bánh mì lại phồng to xốp xúp như đám mây vậy chú?",
    "criteria": {
      "requiredAnalogy": "Những chú men tí hon ăn bột thở ra vô số bóng khí thổi phồng bánh",
      "bannedJargons": [
        "Lên men",
        "Khí CO2",
        "Nấm men Saccharomyces",
        "Gluten tạo màng"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T09:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_079",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bỏng rát ớt cay",
    "question": "Quả ớt đỏ chót không có tí lửa nào, sao cắn vào lưỡi con lại cay xè như bị lửa đốt cháy thế chú?",
    "criteria": {
      "requiredAnalogy": "Chất cay gõ lừa vào chuông báo cháy nóng của chiếc lưỡi",
      "bannedJargons": [
        "Capsaicin",
        "Thụ thể nhiệt TRPV1",
        "Tín hiệu thần kinh"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T10:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_080",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Răng sữa rụng",
    "question": "Răng của con đang chắc khỏe sao tự nhiên lung lay rồi rụng mất, con có bị biến thành bà già móm không chú?",
    "criteria": {
      "requiredAnalogy": "Hạt mầm răng mới đẩy viên gạch cũ ra ngoài để thay bộ áo người lớn",
      "bannedJargons": [
        "Tiêu chân răng",
        "Răng vĩnh viễn",
        "Mầm răng thay thế"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T11:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_081",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xoáy nước bồn cầu",
    "question": "Khi con bấm xả nước bồn cầu, sao nước lại xoáy tít thành cái phễu rồi mới trôi tuột đi hả chú?",
    "criteria": {
      "requiredAnalogy": "Dòng nước tranh nhau chen qua một cánh cửa hẹp",
      "bannedJargons": [
        "Hiệu ứng Coriolis",
        "Lực hướng tâm",
        "Áp suất chân không ống siphon"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T12:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_082",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng còi xe cứu hỏa đổi giọng (Hiệu ứng Doppler)",
    "question": "Tại sao xe cứu hỏa chạy lại gần con thì tiếng còi ré thé, mà chạy vút qua xa dần thì tiếng còi lại trầm hẳn xuống hả chú?",
    "criteria": {
      "requiredAnalogy": "Sóng âm bị ép dồn lại khi xe chạy tới và giãn dài ra khi xe chạy xa",
      "bannedJargons": [
        "Hiệu ứng Doppler",
        "Tần số f",
        "Bước sóng lambda",
        "Vận tốc tương đối"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T13:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_083",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chảy máu cam",
    "question": "Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?",
    "criteria": {
      "requiredAnalogy": "Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ",
      "bannedJargons": [
        "Niêm mạc mũi",
        "Mao mạch",
        "Đông máu",
        "Áp lực tĩnh mạch"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T14:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_084",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nấc cụt",
    "question": "Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?",
    "criteria": {
      "requiredAnalogy": "Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ",
      "bannedJargons": [
        "Cơ hoành",
        "Thần kinh phế vị",
        "Co thắt vô điều kiện"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T15:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_085",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Gà gáy sáng",
    "question": "Sao con gà trống nhà bà không đeo đồng hồ mà cứ đúng 5 giờ sáng là nhảy lên đống rơm gáy vang ó o o hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc đồng hồ sinh học tự động đếm giờ trong cơ thể con gà",
      "bannedJargons": [
        "Nhịp sinh học Circadian",
        "Tuyến tùng",
        "Melatonin"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T16:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_086",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bánh mì nở phồng",
    "question": "Mẹ con nhào bột dẹt lép, sao nướng trong lò một lúc bánh mì lại phồng to xốp xúp như đám mây vậy chú?",
    "criteria": {
      "requiredAnalogy": "Những chú men tí hon ăn bột thở ra vô số bóng khí thổi phồng bánh",
      "bannedJargons": [
        "Lên men",
        "Khí CO2",
        "Nấm men Saccharomyces",
        "Gluten tạo màng"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T17:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_087",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bỏng rát ớt cay",
    "question": "Quả ớt đỏ chót không có tí lửa nào, sao cắn vào lưỡi con lại cay xè như bị lửa đốt cháy thế chú?",
    "criteria": {
      "requiredAnalogy": "Chất cay gõ lừa vào chuông báo cháy nóng của chiếc lưỡi",
      "bannedJargons": [
        "Capsaicin",
        "Thụ thể nhiệt TRPV1",
        "Tín hiệu thần kinh"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T18:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_088",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Răng sữa rụng",
    "question": "Răng của con đang chắc khỏe sao tự nhiên lung lay rồi rụng mất, con có bị biến thành bà già móm không chú?",
    "criteria": {
      "requiredAnalogy": "Hạt mầm răng mới đẩy viên gạch cũ ra ngoài để thay bộ áo người lớn",
      "bannedJargons": [
        "Tiêu chân răng",
        "Răng vĩnh viễn",
        "Mầm răng thay thế"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T19:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_089",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xoáy nước bồn cầu",
    "question": "Khi con bấm xả nước bồn cầu, sao nước lại xoáy tít thành cái phễu rồi mới trôi tuột đi hả chú?",
    "criteria": {
      "requiredAnalogy": "Dòng nước tranh nhau chen qua một cánh cửa hẹp",
      "bannedJargons": [
        "Hiệu ứng Coriolis",
        "Lực hướng tâm",
        "Áp suất chân không ống siphon"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T20:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_090",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng còi xe cứu hỏa đổi giọng (Hiệu ứng Doppler)",
    "question": "Tại sao xe cứu hỏa chạy lại gần con thì tiếng còi ré thé, mà chạy vút qua xa dần thì tiếng còi lại trầm hẳn xuống hả chú?",
    "criteria": {
      "requiredAnalogy": "Sóng âm bị ép dồn lại khi xe chạy tới và giãn dài ra khi xe chạy xa",
      "bannedJargons": [
        "Hiệu ứng Doppler",
        "Tần số f",
        "Bước sóng lambda",
        "Vận tốc tương đối"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T21:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_091",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chảy máu cam",
    "question": "Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?",
    "criteria": {
      "requiredAnalogy": "Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ",
      "bannedJargons": [
        "Niêm mạc mũi",
        "Mao mạch",
        "Đông máu",
        "Áp lực tĩnh mạch"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T22:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_092",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nấc cụt",
    "question": "Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?",
    "criteria": {
      "requiredAnalogy": "Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ",
      "bannedJargons": [
        "Cơ hoành",
        "Thần kinh phế vị",
        "Co thắt vô điều kiện"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_093",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Gà gáy sáng",
    "question": "Sao con gà trống nhà bà không đeo đồng hồ mà cứ đúng 5 giờ sáng là nhảy lên đống rơm gáy vang ó o o hả chú?",
    "criteria": {
      "requiredAnalogy": "Chiếc đồng hồ sinh học tự động đếm giờ trong cơ thể con gà",
      "bannedJargons": [
        "Nhịp sinh học Circadian",
        "Tuyến tùng",
        "Melatonin"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T00:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_094",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bánh mì nở phồng",
    "question": "Mẹ con nhào bột dẹt lép, sao nướng trong lò một lúc bánh mì lại phồng to xốp xúp như đám mây vậy chú?",
    "criteria": {
      "requiredAnalogy": "Những chú men tí hon ăn bột thở ra vô số bóng khí thổi phồng bánh",
      "bannedJargons": [
        "Lên men",
        "Khí CO2",
        "Nấm men Saccharomyces",
        "Gluten tạo màng"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T01:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_095",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bỏng rát ớt cay",
    "question": "Quả ớt đỏ chót không có tí lửa nào, sao cắn vào lưỡi con lại cay xè như bị lửa đốt cháy thế chú?",
    "criteria": {
      "requiredAnalogy": "Chất cay gõ lừa vào chuông báo cháy nóng của chiếc lưỡi",
      "bannedJargons": [
        "Capsaicin",
        "Thụ thể nhiệt TRPV1",
        "Tín hiệu thần kinh"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_096",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Răng sữa rụng",
    "question": "Răng của con đang chắc khỏe sao tự nhiên lung lay rồi rụng mất, con có bị biến thành bà già móm không chú?",
    "criteria": {
      "requiredAnalogy": "Hạt mầm răng mới đẩy viên gạch cũ ra ngoài để thay bộ áo người lớn",
      "bannedJargons": [
        "Tiêu chân răng",
        "Răng vĩnh viễn",
        "Mầm răng thay thế"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T03:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_097",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xoáy nước bồn cầu",
    "question": "Khi con bấm xả nước bồn cầu, sao nước lại xoáy tít thành cái phễu rồi mới trôi tuột đi hả chú?",
    "criteria": {
      "requiredAnalogy": "Dòng nước tranh nhau chen qua một cánh cửa hẹp",
      "bannedJargons": [
        "Hiệu ứng Coriolis",
        "Lực hướng tâm",
        "Áp suất chân không ống siphon"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_098",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tiếng còi xe cứu hỏa đổi giọng (Hiệu ứng Doppler)",
    "question": "Tại sao xe cứu hỏa chạy lại gần con thì tiếng còi ré thé, mà chạy vút qua xa dần thì tiếng còi lại trầm hẳn xuống hả chú?",
    "criteria": {
      "requiredAnalogy": "Sóng âm bị ép dồn lại khi xe chạy tới và giãn dài ra khi xe chạy xa",
      "bannedJargons": [
        "Hiệu ứng Doppler",
        "Tần số f",
        "Bước sóng lambda",
        "Vận tốc tương đối"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_099",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chảy máu cam",
    "question": "Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?",
    "criteria": {
      "requiredAnalogy": "Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ",
      "bannedJargons": [
        "Niêm mạc mũi",
        "Mao mạch",
        "Đông máu",
        "Áp lực tĩnh mạch"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_100",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nấc cụt",
    "question": "Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?",
    "criteria": {
      "requiredAnalogy": "Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ",
      "bannedJargons": [
        "Cơ hoành",
        "Thần kinh phế vị",
        "Co thắt vô điều kiện"
      ],
      "rubricGuide": "Giải thích cho Bé Bắp (10 tuổi) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_001",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Giao thức API",
    "question": "Em hay nghe mấy bạn IT bảo kết nối API giữa hệ thống nhân sự với ngân hàng, từ API này hiểu nôm na như người bồi bàn hay gì vậy em?",
    "criteria": {
      "requiredAnalogy": "Người bồi bàn cầm thực đơn chuyển yêu cầu vào bếp rồi bưng đồ ăn ra",
      "bannedJargons": [
        "Application Programming Interface",
        "JSON payload",
        "RESTful",
        "Endpoint",
        "HTTP Method"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Application Programming Interface, JSON payload, RESTful, Endpoint, HTTP Method], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T03:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_002",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Bộ nhớ đệm (Cache)",
    "question": "Tại sao IT cứ bảo em xóa Cache trình duyệt mỗi khi trang web chấm công bị lỗi hiển thị vậy em? Cache là cái gì?",
    "criteria": {
      "requiredAnalogy": "Tập giấy nhớ ghi sẵn thông tin trên bàn làm việc cho nhanh",
      "bannedJargons": [
        "Cache",
        "In-memory",
        "Redis",
        "Invalidate",
        "TTL Time to live"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Cache, In-memory, Redis, Invalidate, TTL Time to live], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_003",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Điện toán đám mây (Cloud)",
    "question": "Công ty chuyển dữ liệu lên Cloud, nếu mất điện toàn thành phố thì tài liệu công ty em có bị mất trắng không?",
    "criteria": {
      "requiredAnalogy": "Kho lưu trữ sao lưu đa chi nhánh ở khắp các tỉnh thành",
      "bannedJargons": [
        "Cloud computing",
        "Data redundancy",
        "Availability zone",
        "SLA 99.9%"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Cloud computing, Data redundancy, Availability zone, SLA 99.9%], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_004",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tường lửa (Firewall)",
    "question": "Tường lửa máy tính có giống như bảo vệ gác cổng ở tòa nhà văn phòng không em? Nó chặn cái gì?",
    "criteria": {
      "requiredAnalogy": "Bác bảo vệ kiểm tra thẻ nhân viên trước cửa tòa nhà",
      "bannedJargons": [
        "Firewall",
        "Port",
        "Packet filtering",
        "Network security",
        "IP Blacklist"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Firewall, Port, Packet filtering, Network security, IP Blacklist], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_005",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Mã hóa End-to-End",
    "question": "Ứng dụng chat bảo mật đầu cuối (End-to-End) nghĩa là sếp em cũng không xem lén được tin nhắn phải không?",
    "criteria": {
      "requiredAnalogy": "Bức thư bỏ vào hộp khóa chỉ người nhận cầm chìa mở",
      "bannedJargons": [
        "Mã hóa đối xứng",
        "Khóa công khai RSA",
        "Decryption",
        "Ciphertext"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Mã hóa đối xứng, Khóa công khai RSA, Decryption, Ciphertext], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_006",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cookie trình duyệt",
    "question": "Tại sao em vừa tìm kiếm váy trên mạng thì lướt Facebook toàn hiện quảng cáo cái váy đó? Cookie làm việc này như thế nào?",
    "criteria": {
      "requiredAnalogy": "Chiếc vé gửi xe ghi nhớ sở thích mua sắm",
      "bannedJargons": [
        "HTTP Cookie",
        "Third-party tracking",
        "Session ID",
        "Pixel tag"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [HTTP Cookie, Third-party tracking, Session ID, Pixel tag], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_007",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cơ sở dữ liệu SQL",
    "question": "Cơ sở dữ liệu SQL khác gì với bảng tính Excel nghìn dòng mà phòng nhân sự em hay dùng?",
    "criteria": {
      "requiredAnalogy": "Kho tủ hồ sơ có đánh số chỉ mục và liên kết tự động",
      "bannedJargons": [
        "Database relational",
        "Khóa chính Primary Key",
        "Query SQL",
        "Foreign Key"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Database relational, Khóa chính Primary Key, Query SQL, Foreign Key], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T09:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_008",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Hệ thống Git / GitHub",
    "question": "Mấy bạn lập trình viên suốt ngày bảo 'Push Git' với 'Merge code', công cụ đó có giống lưu lịch sử phiên bản file Word không?",
    "criteria": {
      "requiredAnalogy": "Sổ lưu bút chung cho phép ghép bài viết của nhiều người mà không đè lên nhau",
      "bannedJargons": [
        "Version control",
        "Branch",
        "Commit",
        "Pull request",
        "Conflict"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Version control, Branch, Commit, Pull request, Conflict], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T10:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_009",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Ví điện tử & QR Code",
    "question": "Khi em quét mã QR mua cốc cà phê, tiền từ tài khoản em chạy sang tài khoản quán kiểu gì mà nhanh thế?",
    "criteria": {
      "requiredAnalogy": "Tấm danh thiếp ghi sẵn số tài khoản và giá tiền để bưu điện chuyển phát nhanh",
      "bannedJargons": [
        "Thanh toán liên ngân hàng",
        "Napas",
        "Gateway",
        "Tokenization"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Thanh toán liên ngân hàng, Napas, Gateway, Tokenization], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T11:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_010",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Mã OTP 2 lớp (2FA)",
    "question": "Tại sao có mật khẩu rồi mà ngân hàng cứ bắt em nhập thêm 6 số gửi về điện thoại, có thực sự an toàn hơn không?",
    "criteria": {
      "requiredAnalogy": "Cánh cửa cần hai người cầm hai chiếc chìa khóa khác nhau cùng mở",
      "bannedJargons": [
        "Two-factor authentication",
        "Mã OTP SMS",
        "Xác thực đa yếu tố",
        "TOTP"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Chị Mai (Nhân sự), tuyệt đối không dùng các từ cấm [Two-factor authentication, Mã OTP SMS, Xác thực đa yếu tố, TOTP], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T12:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_011",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T14:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_012",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T15:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_013",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T16:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_014",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T17:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_015",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T18:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_016",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T19:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_017",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T20:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_018",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T21:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_019",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T22:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_020",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_021",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T00:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_022",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T01:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_023",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_024",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T03:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_025",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_026",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_027",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_028",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_029",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_030",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T09:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_031",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_032",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_033",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_034",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_035",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_036",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_037",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_038",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_039",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_040",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_041",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_042",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_043",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_044",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_045",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_046",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_047",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_048",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_049",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_050",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_051",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_052",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_053",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_054",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_055",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_056",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_057",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_058",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_059",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_060",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_061",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_062",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_063",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_064",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_065",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_066",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_067",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_068",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_069",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_070",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_071",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_072",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_073",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_074",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_075",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_076",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_077",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_078",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_079",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_080",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_081",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_082",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_083",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_084",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_085",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_086",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_087",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_088",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_089",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_090",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_091",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_092",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_093",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đăng nhập một lần (Single Sign-On - SSO)",
    "question": "Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
    "criteria": {
      "requiredAnalogy": "Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban",
      "bannedJargons": [
        "SSO",
        "SAML",
        "OAuth 2.0",
        "Identity Provider",
        "JWT"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_094",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trí tuệ nhân tạo lọc CV (AI Screening)",
    "question": "Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên",
      "bannedJargons": [
        "NLP",
        "Vector embedding",
        "Cosine similarity",
        "Keyword matching"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_095",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thuật toán gợi ý TikTok",
    "question": "Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp",
      "bannedJargons": [
        "Recommendation engine",
        "Collaborative filtering",
        "Học tăng cường"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_096",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tấn công lừa đảo (Phishing Email)",
    "question": "Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?",
    "criteria": {
      "requiredAnalogy": "Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn",
      "bannedJargons": [
        "Phishing",
        "Spoofing domain",
        "Social engineering",
        "Malicious link"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_097",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Băng thông Internet (Bandwidth)",
    "question": "Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?",
    "criteria": {
      "requiredAnalogy": "Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm",
      "bannedJargons": [
        "Bandwidth",
        "Latency",
        "Ping",
        "Packet loss",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_098",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cân bằng tải (Load Balancer)",
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Load Balancer",
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_099",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Docker Container",
    "question": "Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?",
    "criteria": {
      "requiredAnalogy": "Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy",
      "bannedJargons": [
        "Docker",
        "Image",
        "Kernel",
        "Ảo hóa cấp hệ điều hành",
        "Cgroup"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_100",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử nghiệm A/B Testing",
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "A/B Testing",
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cho Chị Mai (Nhân sự) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_001",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Pin năng lượng mặt trời",
    "question": "Mấy tấm bảng đen kịt gắn trên mái nhà phơi nắng cả ngày mà sinh ra điện chạy máy bơm nước tưới vườn, trong ruột nó có cái gì cháu?",
    "criteria": {
      "requiredAnalogy": "Ví như cái sân phơi gom nắng đổi thành điện",
      "bannedJargons": [
        "Tế bào quang điện Photovoltaic",
        "Bán dẫn Silicon",
        "Hiệu ứng quang điện",
        "Inverter hòa lưới"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Tế bào quang điện Photovoltaic, Bán dẫn Silicon, Hiệu ứng quang điện, Inverter hòa lưới], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_002",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mạng 5G",
    "question": "Bác nghe đài nói mạng 5G nhanh dữ lắm, nó truyền qua dây cáp dưới mương hay bay trong gió mà xem đờn ca tài tử không giật cháu?",
    "criteria": {
      "requiredAnalogy": "Ví như mở rộng lòng kênh cho nhiều ghe xuồng chạy tẹt ga không lo kẹt",
      "bannedJargons": [
        "Sóng milimet",
        "Băng tần 5G",
        "Độ trễ mili-giây",
        "Trạm phát sóng BTS"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Sóng milimet, Băng tần 5G, Độ trễ mili-giây, Trạm phát sóng BTS], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_003",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Cảm biến tưới tự động",
    "question": "Cái cọc cắm dưới đất vườn nhà bác sao nó biết khi nào đất khô để tự mở vòi nước tưới rẫy hay vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Ví như người thò tay bốc nắm đất thấy khô là bật máy bơm",
      "bannedJargons": [
        "Cảm biến điện dung độ ẩm",
        "Relay đóng ngắt",
        "Vi điều khiển",
        "Ngưỡng analog"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Cảm biến điện dung độ ẩm, Relay đóng ngắt, Vi điều khiển, Ngưỡng analog], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_004",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy bay Drone phun thuốc",
    "question": "Cái máy bay 4 cánh vo ve trên đầu không có người lái mà phun thuốc sâu đều tăm tắp cả mẫu ruộng, ai lái nó vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Ví như con chuồn chuồn máy bay theo luống vẽ sẵn trên bản đồ",
      "bannedJargons": [
        "Drone RTK",
        "Định vị vệ tinh",
        "Lập trình bay waypoint",
        "Động cơ brushless"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Drone RTK, Định vị vệ tinh, Lập trình bay waypoint, Động cơ brushless], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_005",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Chuyển tiền liên ngân hàng",
    "question": "Bác Năm bán lúa ngoài ruộng, thương lái bấm cái điện thoại cái 'ting' là tiền vô tài khoản bác liền, tiền chạy ngầm kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Ví như hai bên ghi lại vào sổ nợ rồi trừ tiền cho nhau",
      "bannedJargons": [
        "Hệ thống thanh toán bù trừ",
        "API ngân hàng",
        "Core banking",
        "Giao dịch điện tử"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Hệ thống thanh toán bù trừ, API ngân hàng, Core banking, Giao dịch điện tử], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_006",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Dự báo thời tiết vệ tinh",
    "question": "Đài truyền hình nhìn đâu trên mây mà biết mai miền Tây có mưa dông hay bão đổ bộ vô để bà con neo xuồng?",
    "criteria": {
      "requiredAnalogy": "Ví như đứng trên ngọn dừa cao ngó mây đen từ biển kéo vào",
      "bannedJargons": [
        "Vệ tinh địa tĩnh",
        "Khí tượng radar",
        "Dữ liệu đo đạc cảm biến",
        "Mô phỏng khí áp"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Vệ tinh địa tĩnh, Khí tượng radar, Dữ liệu đo đạc cảm biến, Mô phỏng khí áp], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_007",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Công nghệ ghép cây",
    "question": "Cây bưởi ghép nhánh cam vô mà vẫn sống trổ trái ngọt lịm, hai thân cây hàn gắn với nhau thế nào vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Ví như hai cành cây quấn chặt vào nhau rồi truyền nước nuôi nhau qua vết sẹo",
      "bannedJargons": [
        "Tầng sinh mô cambium",
        "Mạch gỗ xylem",
        "Mạch rây phloem",
        "Mô phân sinh"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Tầng sinh mô cambium, Mạch gỗ xylem, Mạch rây phloem, Mô phân sinh], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_008",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Hầm Biogas",
    "question": "Ủ phân heo dưới hầm kín mít mà mở van ra lại có lửa xanh nấu cơm thơm phức, khí đó từ đâu chui ra cháu?",
    "criteria": {
      "requiredAnalogy": "Ví như ủ rơm rạ mục bốc lên hơi nóng, gom hơi đó lại dẫn vào bếp",
      "bannedJargons": [
        "Khí Methane CH4",
        "Lên men kỵ khí",
        "Vi khuẩn phân hủy",
        "Áp suất hầm ủ"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Khí Methane CH4, Lên men kỵ khí, Vi khuẩn phân hủy, Áp suất hầm ủ], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_009",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Lọc nước RO",
    "question": "Nước mương phù sa đục ngầu lọc qua mấy cái lõi mà thành nước tinh khiết uống ngọt ngay, cái lõi đó lọc kiểu gì?",
    "criteria": {
      "requiredAnalogy": "Ví như tấm vải mùng cực dày chỉ cho nước trong chảy qua, chặn hết cặn phèn",
      "bannedJargons": [
        "Thẩm thấu ngược Reverse Osmosis",
        "Màng bán thấm",
        "Áp suất thẩm thấu",
        "Kích thước nanometer"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Thẩm thấu ngược Reverse Osmosis, Màng bán thấm, Áp suất thẩm thấu, Kích thước nanometer], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_010",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Ắc quy xe điện",
    "question": "Bình ắc quy xe máy điện bác Năm chạy không tốn một giọt xăng, sạc điện vô nó cất điện vô đâu trong bình?",
    "criteria": {
      "requiredAnalogy": "Ví như cái lu chứa nước, bơm vào thì đầy, mở vòi thì chảy ra chạy máy",
      "bannedJargons": [
        "Phản ứng hóa học",
        "Điện cực chì axit",
        "Ion trao đổi",
        "Hiệu điện thế"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Bác Năm (Nông dân), tuyệt đối không dùng các từ cấm [Phản ứng hóa học, Điện cực chì axit, Ion trao đổi, Hiệu điện thế], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_011",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_012",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_013",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_014",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_015",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_016",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_017",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_018",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_019",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_020",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_021",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_022",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_023",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_024",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_025",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_026",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_027",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_028",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_029",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_030",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_031",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_032",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_033",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_034",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_035",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_036",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_037",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_038",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_039",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_040",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_041",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_042",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_043",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_044",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_045",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_046",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_047",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_048",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_049",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_050",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_051",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_052",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_053",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_054",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_055",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_056",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_057",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_058",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_059",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_060",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_061",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_062",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_063",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_064",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_065",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_066",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_067",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_068",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_069",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_070",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_071",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_072",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_073",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_074",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_075",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_076",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_077",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_078",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_079",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_080",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_081",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_082",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_083",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_084",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_085",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_086",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_087",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_088",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_089",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_090",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_091",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_092",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_093",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy cày tự lái",
    "question": "Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?",
    "criteria": {
      "requiredAnalogy": "Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống",
      "bannedJargons": [
        "GPS tự hành",
        "Hệ thống lái tự động",
        "Cảm biến LiDAR",
        "Actuator"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_094",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đèn LED trồng thanh long",
    "question": "Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?",
    "criteria": {
      "requiredAnalogy": "Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông",
      "bannedJargons": [
        "Quang chu kỳ",
        "Sắc tố Phytochrome",
        "Quang phổ ánh sáng"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_095",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vi sinh xử lý đáy ao tôm",
    "question": "Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?",
    "criteria": {
      "requiredAnalogy": "Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm",
      "bannedJargons": [
        "Chế phẩm sinh học probiotic",
        "Vi khuẩn Bacillus",
        "Phân giải hữu cơ"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_096",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tủ sấy bơm nhiệt",
    "question": "Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại",
      "bannedJargons": [
        "Bơm nhiệt Heat Pump",
        "Độ ẩm tương đối",
        "Ngưng tụ tách ẩm"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_097",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Máy đo độ mặn của nước",
    "question": "Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?",
    "criteria": {
      "requiredAnalogy": "Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau",
      "bannedJargons": [
        "Độ dẫn điện EC",
        "Ion Natri Clorua",
        "Độ dẫn điện dung dịch"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_098",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giống lúa biến đổi gen",
    "question": "Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "Cấy thêm lớp áo giáp chống muối vào hạt mầm",
      "bannedJargons": [
        "CRISPR",
        "Biến đổi gen GMO",
        "Chuỗi ADN",
        "Đột biến gen"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_099",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhà màng nông nghiệp",
    "question": "Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?",
    "criteria": {
      "requiredAnalogy": "Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn",
      "bannedJargons": [
        "Nhà màng công nghệ cao",
        "Thụ phấn nhân tạo",
        "Kiểm soát vi khí hậu"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_100",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã vạch QR truy xuất xoài cát",
    "question": "Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?",
    "criteria": {
      "requiredAnalogy": "Căn cước công dân gắn liền lai lịch của từng trái xoài",
      "bannedJargons": [
        "Mã ma trận QR",
        "Dữ liệu đám mây",
        "Truy xuất nguồn gốc Blockchain"
      ],
      "rubricGuide": "Giải thích cho Bác Năm (Nông dân) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_001",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Công nghệ Blockchain",
    "question": "Đừng nói thuật ngữ sổ cái phân tán hay mật mã học rườm rà. Trong 1 câu, Blockchain giải quyết bài toán niềm tin và chi phí trung gian thế nào?",
    "criteria": {
      "requiredAnalogy": "Cuốn sổ nhật ký chung cả làng cùng ghi chép không ai tẩy xóa được",
      "bannedJargons": [
        "Sổ cái phân tán DLT",
        "Consensus",
        "Proof of Work",
        "Smart contract",
        "Băm mật mã"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Sổ cái phân tán DLT, Consensus, Proof of Work, Smart contract, Băm mật mã], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_002",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình LLM sinh văn bản",
    "question": "Các bạn startup AI suốt ngày khoe mô hình ngôn ngữ lớn. Về bản chất, nó có tư duy thật sự hay chỉ là cỗ máy đoán từ tiếp theo?",
    "criteria": {
      "requiredAnalogy": "Chiếc kính vạn hoa đoán trước chữ cái phù hợp nhất dựa trên kho sách khổng lồ",
      "bannedJargons": [
        "Large Language Model",
        "Next-token prediction",
        "Attention mechanism",
        "Transformer",
        "Hallucination"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Large Language Model, Next-token prediction, Attention mechanism, Transformer, Hallucination], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_003",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Vector Search & Embedding",
    "question": "Tại sao các bạn đòi đầu tư hàng triệu đô vào cơ sở dữ liệu Vector? Nó khác gì việc tìm kiếm từ khóa thông thường trong MySQL?",
    "criteria": {
      "requiredAnalogy": "Sắp xếp hàng hóa theo mùi vị và ý nghĩa thay vì theo bảng chữ cái",
      "bannedJargons": [
        "Vector Database",
        "Embedding space",
        "Khoảng cách Cosine",
        "High-dimensional"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Vector Database, Embedding space, Khoảng cách Cosine, High-dimensional], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_004",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Điện toán lượng tử (Quantum)",
    "question": "Điện toán lượng tử sẽ phá vỡ toàn bộ hệ thống mã hóa ngân hàng hiện nay ra sao? Đừng nói về chồng chập lượng tử, hãy nói cơ chế thực tế.",
    "criteria": {
      "requiredAnalogy": "Thử cùng lúc hàng triệu chìa khóa vào ổ khóa thay vì thử từng chiếc một",
      "bannedJargons": [
        "Qubit",
        "Chồng chập Superposition",
        "Rối lượng tử Entanglement",
        "Thuật toán Shor"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Qubit, Chồng chập Superposition, Rối lượng tử Entanglement, Thuật toán Shor], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_005",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Zero Trust Security",
    "question": "Các công ty an ninh mạng bán giải pháp 'Zero Trust'. Mô hình này khác gì mô hình bảo mật tường lửa truyền thống?",
    "criteria": {
      "requiredAnalogy": "Kiểm tra thẻ căn cước tại từng cánh cửa phòng thay vì chỉ gác cổng tòa nhà",
      "bannedJargons": [
        "Zero Trust Architecture",
        "Least Privilege",
        "Micro-segmentation",
        "Identity Federation"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Zero Trust Architecture, Least Privilege, Micro-segmentation, Identity Federation], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_006",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Lãi suất kép (Compound Interest)",
    "question": "Tại sao Einstein gọi lãi suất kép là kỳ quan thứ 8? Cơ chế nhân đôi tài sản theo thời gian vận hành như thế nào?",
    "criteria": {
      "requiredAnalogy": "Hòn tuyết lăn từ đỉnh núi càng lăn càng to ra theo cấp số nhân",
      "bannedJargons": [
        "Compound interest",
        "Lũy thừa",
        "Quy tắc 72",
        "Giá trị tương lai FV"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Compound interest, Lũy thừa, Quy tắc 72, Giá trị tương lai FV], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_007",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Lạm phát (Inflation)",
    "question": "Chính phủ in thêm tiền thì tại sao bát phở của người dân lại tăng giá? Cơ chế pha loãng giá trị tiền tệ nằm ở đâu?",
    "criteria": {
      "requiredAnalogy": "Nồi canh thêm nước mà không thêm thịt làm vị canh bị nhạt đi",
      "bannedJargons": [
        "Lạm phát tiền tệ",
        "Cung tiền M2",
        "Sức mua Purchasing power",
        "Chỉ số CPI"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Lạm phát tiền tệ, Cung tiền M2, Sức mua Purchasing power, Chỉ số CPI], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_008",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hiệu ứng mạng lưới (Network Effect)",
    "question": "Startup của bạn tuyên bố có Network Effect. Tại sao càng nhiều người dùng thì rào cản phòng thủ kinh doanh lại càng vững chắc?",
    "criteria": {
      "requiredAnalogy": "Bữa tiệc càng đông bạn bè tham gia thì càng không ai muốn bỏ về",
      "bannedJargons": [
        "Network effects",
        "Metcalfe's Law",
        "Switching costs",
        "Moat kinh doanh"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Network effects, Metcalfe's Law, Switching costs, Moat kinh doanh], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_009",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Đòn bẩy tài chính (Leverage)",
    "question": "Dùng đòn bẩy tài chính để khuếch đại lợi nhuận thì rủi ro cháy tài khoản diễn ra theo cơ chế đòn bẩy ngược như thế nào?",
    "criteria": {
      "requiredAnalogy": "Cây gậy bập bênh nâng được tảng đá nặng nhưng sơ sẩy là đập trúng chân",
      "bannedJargons": [
        "Financial leverage",
        "Margin call",
        "Hệ số nợ D/E",
        "Thanh lý tài sản"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Financial leverage, Margin call, Hệ số nợ D/E, Thanh lý tài sản], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_010",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bong bóng tài sản (Asset Bubble)",
    "question": "Lịch sử từ hoa Tulip đến Dot-com hay Crypto: cơ chế tâm lý bầy đàn thổi phồng quả bóng định giá đến lúc nổ tung là gì?",
    "criteria": {
      "requiredAnalogy": "Trò chơi chuyền bom nổ chậm ai cũng mong có kẻ ngốc hơn mua lại",
      "bannedJargons": [
        "Greater Fool Theory",
        "FOMO",
        "Đầu cơ bong bóng",
        "Thanh khoản bốc hơi"
      ],
      "rubricGuide": "Giải thích đúng bản chất bằng lăng kính của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Greater Fool Theory, FOMO, Đầu cơ bong bóng, Thanh khoản bốc hơi], sử dụng phép ẩn dụ trực quan."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_011",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_012",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_013",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_014",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_015",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_016",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_017",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_018",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_019",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_020",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-10T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_021",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_022",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_023",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_024",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_025",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_026",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_027",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_028",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_029",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_030",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_031",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_032",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_033",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_034",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_035",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_036",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_037",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_038",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_039",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_040",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_041",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_042",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_043",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_044",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-11T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_045",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_046",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_047",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_048",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_049",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_050",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_051",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_052",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_053",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_054",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_055",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_056",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_057",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_058",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_059",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_060",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_061",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_062",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_063",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_064",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_065",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_066",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_067",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_068",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-12T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_069",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_070",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_071",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_072",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_073",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_074",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_075",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_076",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_077",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_078",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_079",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_080",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_081",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_082",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T13:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_083",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T14:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_084",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T15:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_085",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T16:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_086",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T17:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_087",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T18:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_088",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T19:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_089",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T20:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_090",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T21:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_091",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T22:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_092",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-13T23:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_093",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kinh tế theo quy mô (Economies of Scale)",
    "question": "Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?",
    "criteria": {
      "requiredAnalogy": "Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm",
      "bannedJargons": [
        "Economies of scale",
        "Chi phí cố định Fixed cost",
        "Chi phí biến đổi Variable cost"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T00:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_094",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảo hiểm rủi ro (Hedging)",
    "question": "Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?",
    "criteria": {
      "requiredAnalogy": "Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền",
      "bannedJargons": [
        "Hedging",
        "Hợp đồng phái sinh Derivative",
        "Quyền chọn Options",
        "Futures"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T01:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_095",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khủng hoảng thanh khoản (Liquidity Crunch)",
    "question": "Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?",
    "criteria": {
      "requiredAnalogy": "Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước",
      "bannedJargons": [
        "Liquidity crunch",
        "Dòng tiền Cash flow",
        "Khả năng thanh toán tức thời",
        "Bank run"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T02:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_096",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độc quyền tự nhiên (Natural Monopoly)",
    "question": "Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?",
    "criteria": {
      "requiredAnalogy": "Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau",
      "bannedJargons": [
        "Natural monopoly",
        "Rào cản gia nhập thị trường",
        "Chi phí hạ tầng khổng lồ"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T03:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_097",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mô hình kinh doanh Freemium",
    "question": "Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?",
    "criteria": {
      "requiredAnalogy": "Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt",
      "bannedJargons": [
        "Freemium",
        "Tỷ lệ chuyển đổi Conversion",
        "Customer Acquisition Cost CAC",
        "LTV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T04:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_098",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chi phí cơ hội (Opportunity Cost)",
    "question": "Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?",
    "criteria": {
      "requiredAnalogy": "Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác",
      "bannedJargons": [
        "Opportunity cost",
        "Suất sinh lời phi rủi ro",
        "Hurdle rate",
        "Discount rate"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-14T05:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_099",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định giá P/E và dòng tiền DCF",
    "question": "Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?",
    "criteria": {
      "requiredAnalogy": "Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới",
      "bannedJargons": [
        "Discounted Cash Flow",
        "WACC",
        "Bội số P/E",
        "Giá trị hiện tại ròng NPV"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T06:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  },
  {
    "id": "investor_100",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy luật hiệu suất giảm dần",
    "question": "Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?",
    "criteria": {
      "requiredAnalogy": "Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng",
      "bannedJargons": [
        "Diminishing returns",
        "Năng suất biên Marginal product",
        "Tối ưu hóa nguồn lực"
      ],
      "rubricGuide": "Giải thích cho Thầy Tuấn (Giảng viên IT) trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T07:32:33.459Z",
    "updatedAt": "2026-11-14T07:32:33.459Z"
  }
];

export const getQuestionsByPersona = (personaId: string): PersonaDrillQuestion[] => {
  return INITIAL_PERSONA_DRILL_QUESTIONS.filter((q) => q.personaId === personaId);
};

export const getRandomDrillQuestion = (personaId?: string): PersonaDrillQuestion => {
  const pool = personaId
    ? INITIAL_PERSONA_DRILL_QUESTIONS.filter((q) => q.personaId === personaId)
    : INITIAL_PERSONA_DRILL_QUESTIONS;
  if (pool.length === 0) return INITIAL_PERSONA_DRILL_QUESTIONS[0];
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};

export default INITIAL_PERSONA_DRILL_QUESTIONS;
