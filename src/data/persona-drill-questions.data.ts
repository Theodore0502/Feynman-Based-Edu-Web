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
        "Tế bào chủ",
        "Hệ miễn dịch",
        "Nhân bản RNA",
        "Protein gai"
      ],
      "rubricGuide": "Giải thích cơ chế của Virus cảm cúm bằng lời dễ hiểu. Liên hệ với hình ảnh “Kẻ trộm tí hon đột nhập cướp xưởng đồ chơi” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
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
    "topic": "Đồng bộ",
    "question": "Chú ơi, sao con tô hình trên máy tính bảng mà máy của mẹ cũng hiện vậy ạ?",
    "criteria": {
      "requiredAnalogy": "hai cuốn sổ chép lại thay đổi",
      "bannedJargons": [
        "synchronization"
      ],
      "rubricGuide": "Giải thích cơ chế đồng bộ bằng lời thường ngày. Liên hệ trực tiếp tình huống “con tô hình trên máy tính bảng mà máy của mẹ cũng hiện”. Dùng hình ảnh hai cuốn sổ chép lại thay đổi hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T14:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_060",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Bộ nhớ đệm",
    "question": "Chú ơi, sao con xem lại truyện mà tranh hiện nhanh hơn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "để đồ hay dùng ngay trên bàn",
      "bannedJargons": [
        "cache"
      ],
      "rubricGuide": "Giải thích cơ chế bộ nhớ đệm bằng lời thường ngày. Liên hệ trực tiếp tình huống “con xem lại truyện mà tranh hiện nhanh hơn”. Dùng hình ảnh để đồ hay dùng ngay trên bàn hoặc ví dụ tương đương."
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
    "topic": "Nén dữ liệu",
    "question": "Chú ơi, sao một bức tranh nhiều màu giống nhau có thể cất trong tệp nhỏ vậy ạ?",
    "criteria": {
      "requiredAnalogy": "ghi ba lần đỏ thay cho đỏ đỏ đỏ",
      "bannedJargons": [
        "compression"
      ],
      "rubricGuide": "Giải thích cơ chế nén dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “một bức tranh nhiều màu giống nhau có thể cất trong tệp nhỏ”. Dùng hình ảnh ghi ba lần đỏ thay cho đỏ đỏ đỏ hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T16:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_062",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Sao lưu",
    "question": "Chú ơi, sao con có thể lấy lại bức tranh nếu đã cất thêm một bản vậy ạ?",
    "criteria": {
      "requiredAnalogy": "bản sao cất ở tủ khác",
      "bannedJargons": [
        "backup"
      ],
      "rubricGuide": "Giải thích cơ chế sao lưu bằng lời thường ngày. Liên hệ trực tiếp tình huống “con có thể lấy lại bức tranh nếu đã cất thêm một bản”. Dùng hình ảnh bản sao cất ở tủ khác hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T17:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_063",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Phân quyền",
    "question": "Chú ơi, sao con xem được truyện của lớp nhưng không sửa được vậy ạ?",
    "criteria": {
      "requiredAnalogy": "chìa khóa riêng từng phòng",
      "bannedJargons": [
        "authorization"
      ],
      "rubricGuide": "Giải thích cơ chế phân quyền bằng lời thường ngày. Liên hệ trực tiếp tình huống “con xem được truyện của lớp nhưng không sửa được”. Dùng hình ảnh chìa khóa riêng từng phòng hoặc ví dụ tương đương."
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
    "topic": "Lịch sử phiên bản",
    "question": "Chú ơi, sao con có thể quay lại bức tranh trước khi tô nhầm vậy ạ?",
    "criteria": {
      "requiredAnalogy": "các bản nháp có đánh số",
      "bannedJargons": [
        "version control"
      ],
      "rubricGuide": "Giải thích cơ chế lịch sử phiên bản bằng lời thường ngày. Liên hệ trực tiếp tình huống “con có thể quay lại bức tranh trước khi tô nhầm”. Dùng hình ảnh các bản nháp có đánh số hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T19:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_065",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Hàng đợi",
    "question": "Chú ơi, sao con bấm in sau bạn thì phải chờ vậy ạ?",
    "criteria": {
      "requiredAnalogy": "xếp hàng mua vé",
      "bannedJargons": [
        "queue"
      ],
      "rubricGuide": "Giải thích cơ chế hàng đợi bằng lời thường ngày. Liên hệ trực tiếp tình huống “con bấm in sau bạn thì phải chờ”. Dùng hình ảnh xếp hàng mua vé hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T20:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_066",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Xử lý song song",
    "question": "Chú ơi, sao chia đồ chơi cho cả nhóm cùng xếp lại nhanh hơn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "nhiều người cùng chia việc",
      "bannedJargons": [
        "parallel processing"
      ],
      "rubricGuide": "Giải thích cơ chế xử lý song song bằng lời thường ngày. Liên hệ trực tiếp tình huống “chia đồ chơi cho cả nhóm cùng xếp lại nhanh hơn”. Dùng hình ảnh nhiều người cùng chia việc hoặc ví dụ tương đương."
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
    "topic": "Độ trễ",
    "question": "Chú ơi, sao con nói chuyện qua máy mà bạn nghe chậm một chút vậy ạ?",
    "criteria": {
      "requiredAnalogy": "thời gian lá thư đi đường",
      "bannedJargons": [
        "latency"
      ],
      "rubricGuide": "Giải thích cơ chế độ trễ bằng lời thường ngày. Liên hệ trực tiếp tình huống “con nói chuyện qua máy mà bạn nghe chậm một chút”. Dùng hình ảnh thời gian lá thư đi đường hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T22:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_068",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Băng thông",
    "question": "Chú ơi, sao cả nhà cùng xem phim thì phim của con hay đứng vậy ạ?",
    "criteria": {
      "requiredAnalogy": "đường có nhiều làn xe",
      "bannedJargons": [
        "bandwidth"
      ],
      "rubricGuide": "Giải thích cơ chế băng thông bằng lời thường ngày. Liên hệ trực tiếp tình huống “cả nhà cùng xem phim thì phim của con hay đứng”. Dùng hình ảnh đường có nhiều làn xe hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_069",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chế độ ngoại tuyến",
    "question": "Chú ơi, sao con vẽ được khi mất mạng mà chưa gửi cho bạn được vậy ạ?",
    "criteria": {
      "requiredAnalogy": "ghi sổ trước rồi nộp sau",
      "bannedJargons": [
        "offline mode"
      ],
      "rubricGuide": "Giải thích cơ chế chế độ ngoại tuyến bằng lời thường ngày. Liên hệ trực tiếp tình huống “con vẽ được khi mất mạng mà chưa gửi cho bạn được”. Dùng hình ảnh ghi sổ trước rồi nộp sau hoặc ví dụ tương đương."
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
    "topic": "Dấu thời gian",
    "question": "Chú ơi, sao máy biết tấm ảnh nào con chụp trước vậy ạ?",
    "criteria": {
      "requiredAnalogy": "dấu ngày trên phong bì",
      "bannedJargons": [
        "timestamp"
      ],
      "rubricGuide": "Giải thích cơ chế dấu thời gian bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy biết tấm ảnh nào con chụp trước”. Dùng hình ảnh dấu ngày trên phong bì hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T01:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_071",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Múi giờ",
    "question": "Chú ơi, sao bạn ở nước khác thấy giờ gọi khác con vậy ạ?",
    "criteria": {
      "requiredAnalogy": "hai đồng hồ chỉ cùng một thời điểm",
      "bannedJargons": [
        "time zone"
      ],
      "rubricGuide": "Giải thích cơ chế múi giờ bằng lời thường ngày. Liên hệ trực tiếp tình huống “bạn ở nước khác thấy giờ gọi khác con”. Dùng hình ảnh hai đồng hồ chỉ cùng một thời điểm hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_072",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Lọc dữ liệu",
    "question": "Chú ơi, sao con chỉ thấy đồ chơi màu đỏ mà những món khác vẫn còn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "cái rây giữ đúng cỡ hạt",
      "bannedJargons": [
        "filtering"
      ],
      "rubricGuide": "Giải thích cơ chế lọc dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “con chỉ thấy đồ chơi màu đỏ mà những món khác vẫn còn”. Dùng hình ảnh cái rây giữ đúng cỡ hạt hoặc ví dụ tương đương."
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
    "topic": "Sắp xếp",
    "question": "Chú ơi, sao con bấm xếp theo giá thì các món đồ đổi chỗ vậy ạ?",
    "criteria": {
      "requiredAnalogy": "xếp sách theo chiều cao",
      "bannedJargons": [
        "sorting"
      ],
      "rubricGuide": "Giải thích cơ chế sắp xếp bằng lời thường ngày. Liên hệ trực tiếp tình huống “con bấm xếp theo giá thì các món đồ đổi chỗ”. Dùng hình ảnh xếp sách theo chiều cao hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_074",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Tìm gần đúng",
    "question": "Chú ơi, sao con gõ thiếu chữ mà vẫn tìm được tên truyện vậy ạ?",
    "criteria": {
      "requiredAnalogy": "đoán chữ còn thiếu trong ô chữ",
      "bannedJargons": [
        "fuzzy search"
      ],
      "rubricGuide": "Giải thích cơ chế tìm gần đúng bằng lời thường ngày. Liên hệ trực tiếp tình huống “con gõ thiếu chữ mà vẫn tìm được tên truyện”. Dùng hình ảnh đoán chữ còn thiếu trong ô chữ hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_075",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Chỉ mục",
    "question": "Chú ơi, sao con tìm đúng trang truyện mà không cần lật từng trang vậy ạ?",
    "criteria": {
      "requiredAnalogy": "mục lục cuối sách",
      "bannedJargons": [
        "indexing"
      ],
      "rubricGuide": "Giải thích cơ chế chỉ mục bằng lời thường ngày. Liên hệ trực tiếp tình huống “con tìm đúng trang truyện mà không cần lật từng trang”. Dùng hình ảnh mục lục cuối sách hoặc ví dụ tương đương."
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
    "topic": "Mã định danh",
    "question": "Chú ơi, sao hai bạn trùng tên vẫn có số khác nhau trong lớp vậy ạ?",
    "criteria": {
      "requiredAnalogy": "số báo danh",
      "bannedJargons": [
        "unique identifier"
      ],
      "rubricGuide": "Giải thích cơ chế mã định danh bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai bạn trùng tên vẫn có số khác nhau trong lớp”. Dùng hình ảnh số báo danh hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_077",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Loại bản trùng",
    "question": "Chú ơi, sao con gửi bài hai lần mà cô chỉ thấy một bài vậy ạ?",
    "criteria": {
      "requiredAnalogy": "kiểm lại số vé trước khi đếm",
      "bannedJargons": [
        "deduplication"
      ],
      "rubricGuide": "Giải thích cơ chế loại bản trùng bằng lời thường ngày. Liên hệ trực tiếp tình huống “con gửi bài hai lần mà cô chỉ thấy một bài”. Dùng hình ảnh kiểm lại số vé trước khi đếm hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_078",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Trường bắt buộc",
    "question": "Chú ơi, sao con chưa điền tên thì không nộp được bài vậy ạ?",
    "criteria": {
      "requiredAnalogy": "phiếu thiếu ô ký tên",
      "bannedJargons": [
        "mandatory field"
      ],
      "rubricGuide": "Giải thích cơ chế trường bắt buộc bằng lời thường ngày. Liên hệ trực tiếp tình huống “con chưa điền tên thì không nộp được bài”. Dùng hình ảnh phiếu thiếu ô ký tên hoặc ví dụ tương đương."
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
    "topic": "Giá trị mặc định",
    "question": "Chú ơi, sao trò chơi tự chọn màu xanh khi con chưa chọn gì vậy ạ?",
    "criteria": {
      "requiredAnalogy": "ô được điền sẵn bằng bút chì",
      "bannedJargons": [
        "default value"
      ],
      "rubricGuide": "Giải thích cơ chế giá trị mặc định bằng lời thường ngày. Liên hệ trực tiếp tình huống “trò chơi tự chọn màu xanh khi con chưa chọn gì”. Dùng hình ảnh ô được điền sẵn bằng bút chì hoặc ví dụ tương đương."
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
    "topic": "Tự động hoàn thành",
    "question": "Chú ơi, sao con mới gõ đầu tên truyện mà máy đoán phần sau vậy ạ?",
    "criteria": {
      "requiredAnalogy": "đoán phần cuối câu quen thuộc",
      "bannedJargons": [
        "autocomplete"
      ],
      "rubricGuide": "Giải thích cơ chế tự động hoàn thành bằng lời thường ngày. Liên hệ trực tiếp tình huống “con mới gõ đầu tên truyện mà máy đoán phần sau”. Dùng hình ảnh đoán phần cuối câu quen thuộc hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T11:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_081",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nhận dạng chữ",
    "question": "Chú ơi, sao con chụp trang sách mà máy chép ra chữ được vậy ạ?",
    "criteria": {
      "requiredAnalogy": "đọc rồi chép lại chữ trên ảnh",
      "bannedJargons": [
        "OCR"
      ],
      "rubricGuide": "Giải thích cơ chế nhận dạng chữ bằng lời thường ngày. Liên hệ trực tiếp tình huống “con chụp trang sách mà máy chép ra chữ được”. Dùng hình ảnh đọc rồi chép lại chữ trên ảnh hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T12:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_082",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Nhận dạng giọng nói",
    "question": "Chú ơi, sao con nói mà máy viết được lời con vậy ạ?",
    "criteria": {
      "requiredAnalogy": "nghe rồi ghi lời đọc",
      "bannedJargons": [
        "speech recognition"
      ],
      "rubricGuide": "Giải thích cơ chế nhận dạng giọng nói bằng lời thường ngày. Liên hệ trực tiếp tình huống “con nói mà máy viết được lời con”. Dùng hình ảnh nghe rồi ghi lời đọc hoặc ví dụ tương đương."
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
    "topic": "Tổng hợp giọng nói",
    "question": "Chú ơi, sao máy đọc được truyện mới mà chưa ai thu âm truyện đó vậy ạ?",
    "criteria": {
      "requiredAnalogy": "ghép lời từ âm đọc",
      "bannedJargons": [
        "text to speech"
      ],
      "rubricGuide": "Giải thích cơ chế tổng hợp giọng nói bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy đọc được truyện mới mà chưa ai thu âm truyện đó”. Dùng hình ảnh ghép lời từ âm đọc hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T14:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_084",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Điểm ảnh",
    "question": "Chú ơi, sao con phóng to ảnh thì thấy nhiều ô màu vậy ạ?",
    "criteria": {
      "requiredAnalogy": "tranh ghép ô vuông",
      "bannedJargons": [
        "pixel"
      ],
      "rubricGuide": "Giải thích cơ chế điểm ảnh bằng lời thường ngày. Liên hệ trực tiếp tình huống “con phóng to ảnh thì thấy nhiều ô màu”. Dùng hình ảnh tranh ghép ô vuông hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T15:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_085",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Độ phân giải",
    "question": "Chú ơi, sao hai tấm hình to bằng nhau mà một tấm rõ hơn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "lưới ô nhỏ giữ nhiều chi tiết",
      "bannedJargons": [
        "resolution"
      ],
      "rubricGuide": "Giải thích cơ chế độ phân giải bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai tấm hình to bằng nhau mà một tấm rõ hơn”. Dùng hình ảnh lưới ô nhỏ giữ nhiều chi tiết hoặc ví dụ tương đương."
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
    "topic": "Cắt ảnh",
    "question": "Chú ơi, sao con đặt ảnh làm hình đại diện thì tai mèo bị mất vậy ạ?",
    "criteria": {
      "requiredAnalogy": "khung giấy che mép tranh",
      "bannedJargons": [
        "cropping"
      ],
      "rubricGuide": "Giải thích cơ chế cắt ảnh bằng lời thường ngày. Liên hệ trực tiếp tình huống “con đặt ảnh làm hình đại diện thì tai mèo bị mất”. Dùng hình ảnh khung giấy che mép tranh hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T17:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_087",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Phát trực tuyến",
    "question": "Chú ơi, sao con xem phim ngay cả khi phần cuối chưa tải về vậy ạ?",
    "criteria": {
      "requiredAnalogy": "vừa rót nước vừa dùng",
      "bannedJargons": [
        "streaming"
      ],
      "rubricGuide": "Giải thích cơ chế phát trực tuyến bằng lời thường ngày. Liên hệ trực tiếp tình huống “con xem phim ngay cả khi phần cuối chưa tải về”. Dùng hình ảnh vừa rót nước vừa dùng hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T18:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_088",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Vùng đệm video",
    "question": "Chú ơi, sao con tắt mạng rồi mà phim còn chạy một đoạn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "bể chứa nước dùng lúc yếu dòng",
      "bannedJargons": [
        "buffering"
      ],
      "rubricGuide": "Giải thích cơ chế vùng đệm video bằng lời thường ngày. Liên hệ trực tiếp tình huống “con tắt mạng rồi mà phim còn chạy một đoạn”. Dùng hình ảnh bể chứa nước dùng lúc yếu dòng hoặc ví dụ tương đương."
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
    "topic": "Khử tiếng ồn",
    "question": "Chú ơi, sao bạn nghe con nói mà ít nghe tiếng quạt vậy ạ?",
    "criteria": {
      "requiredAnalogy": "tách tiếng người khỏi tiếng nền",
      "bannedJargons": [
        "noise cancellation"
      ],
      "rubricGuide": "Giải thích cơ chế khử tiếng ồn bằng lời thường ngày. Liên hệ trực tiếp tình huống “bạn nghe con nói mà ít nghe tiếng quạt”. Dùng hình ảnh tách tiếng người khỏi tiếng nền hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T20:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_090",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Phản hồi âm thanh",
    "question": "Chú ơi, sao con gọi cho mẹ ngồi ngay cạnh thì nghe tiếng con hai lần vậy ạ?",
    "criteria": {
      "requiredAnalogy": "tiếng loa quay lại micro",
      "bannedJargons": [
        "audio feedback"
      ],
      "rubricGuide": "Giải thích cơ chế phản hồi âm thanh bằng lời thường ngày. Liên hệ trực tiếp tình huống “con gọi cho mẹ ngồi ngay cạnh thì nghe tiếng con hai lần”. Dùng hình ảnh tiếng loa quay lại micro hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T21:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_091",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Cảm biến ánh sáng",
    "question": "Chú ơi, sao máy tính bảng tự giảm sáng trong phòng tối vậy ạ?",
    "criteria": {
      "requiredAnalogy": "đèn tự điều chỉnh theo trời sáng tối",
      "bannedJargons": [
        "ambient light sensor"
      ],
      "rubricGuide": "Giải thích cơ chế cảm biến ánh sáng bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy tính bảng tự giảm sáng trong phòng tối”. Dùng hình ảnh đèn tự điều chỉnh theo trời sáng tối hoặc ví dụ tương đương."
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
    "topic": "Cảm biến chuyển động",
    "question": "Chú ơi, sao đèn cầu thang tự bật khi con bước tới vậy ạ?",
    "criteria": {
      "requiredAnalogy": "chuông cửa báo khi có người tới",
      "bannedJargons": [
        "motion sensor"
      ],
      "rubricGuide": "Giải thích cơ chế cảm biến chuyển động bằng lời thường ngày. Liên hệ trực tiếp tình huống “đèn cầu thang tự bật khi con bước tới”. Dùng hình ảnh chuông cửa báo khi có người tới hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_093",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Định hướng màn hình",
    "question": "Chú ơi, sao con xoay máy thì phim cũng xoay vậy ạ?",
    "criteria": {
      "requiredAnalogy": "quả dọi chỉ hướng xuống",
      "bannedJargons": [
        "accelerometer"
      ],
      "rubricGuide": "Giải thích cơ chế định hướng màn hình bằng lời thường ngày. Liên hệ trực tiếp tình huống “con xoay máy thì phim cũng xoay”. Dùng hình ảnh quả dọi chỉ hướng xuống hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T00:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_094",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Định vị trong nhà",
    "question": "Chú ơi, sao con vào trong nhà thì bản đồ khó tìm chỗ con hơn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "tín hiệu bị mái che chắn",
      "bannedJargons": [
        "indoor positioning"
      ],
      "rubricGuide": "Giải thích cơ chế định vị trong nhà bằng lời thường ngày. Liên hệ trực tiếp tình huống “con vào trong nhà thì bản đồ khó tìm chỗ con hơn”. Dùng hình ảnh tín hiệu bị mái che chắn hoặc ví dụ tương đương."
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
    "topic": "Ước lượng thời gian đến",
    "question": "Chú ơi, sao đường đến trường vẫn thế mà máy báo hôm nay đi lâu hơn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "quãng đường chia cho tốc độ dự kiến",
      "bannedJargons": [
        "estimated time of arrival"
      ],
      "rubricGuide": "Giải thích cơ chế ước lượng thời gian đến bằng lời thường ngày. Liên hệ trực tiếp tình huống “đường đến trường vẫn thế mà máy báo hôm nay đi lâu hơn”. Dùng hình ảnh quãng đường chia cho tốc độ dự kiến hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_096",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Đổi tuyến đường",
    "question": "Chú ơi, sao máy chỉ bố đi đường dài hơn để về nhanh hơn vậy ạ?",
    "criteria": {
      "requiredAnalogy": "chọn lối vòng tránh chỗ đông",
      "bannedJargons": [
        "routing"
      ],
      "rubricGuide": "Giải thích cơ chế đổi tuyến đường bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy chỉ bố đi đường dài hơn để về nhanh hơn”. Dùng hình ảnh chọn lối vòng tránh chỗ đông hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T03:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_097",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Pin và mức tiêu thụ",
    "question": "Chú ơi, sao máy con nhanh hết pin hơn khi bật màn hình sáng vậy ạ?",
    "criteria": {
      "requiredAnalogy": "bình nước có nhiều vòi đang mở",
      "bannedJargons": [
        "power consumption"
      ],
      "rubricGuide": "Giải thích cơ chế pin và mức tiêu thụ bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy con nhanh hết pin hơn khi bật màn hình sáng”. Dùng hình ảnh bình nước có nhiều vòi đang mở hoặc ví dụ tương đương."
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
    "topic": "Chế độ tiết kiệm pin",
    "question": "Chú ơi, sao máy dùng lâu hơn khi giảm sáng và bớt việc chạy ngầm vậy ạ?",
    "criteria": {
      "requiredAnalogy": "tắt bớt đèn phòng trống",
      "bannedJargons": [
        "power saving mode"
      ],
      "rubricGuide": "Giải thích cơ chế chế độ tiết kiệm pin bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy dùng lâu hơn khi giảm sáng và bớt việc chạy ngầm”. Dùng hình ảnh tắt bớt đèn phòng trống hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_099",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Ghép nối thiết bị",
    "question": "Chú ơi, sao tai nghe tự tìm lại máy con đã dùng hôm qua vậy ạ?",
    "criteria": {
      "requiredAnalogy": "hai người nhận đúng tên nhau",
      "bannedJargons": [
        "pairing"
      ],
      "rubricGuide": "Giải thích cơ chế ghép nối thiết bị bằng lời thường ngày. Liên hệ trực tiếp tình huống “tai nghe tự tìm lại máy con đã dùng hôm qua”. Dùng hình ảnh hai người nhận đúng tên nhau hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T06:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "child_10yo_100",
    "personaId": "child_10yo",
    "personaName": "Bé Bắp (10 tuổi)",
    "topic": "Giới hạn khoảng cách kết nối",
    "question": "Chú ơi, sao con đi sang phòng khác thì tai nghe bị mất tiếng vậy ạ?",
    "criteria": {
      "requiredAnalogy": "tiếng gọi nhỏ dần khi đi xa",
      "bannedJargons": [
        "signal attenuation"
      ],
      "rubricGuide": "Giải thích cơ chế giới hạn khoảng cách kết nối bằng lời thường ngày. Liên hệ trực tiếp tình huống “con đi sang phòng khác thì tai nghe bị mất tiếng”. Dùng hình ảnh tiếng gọi nhỏ dần khi đi xa hoặc ví dụ tương đương."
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
    "question": "Mình hay nghe mấy bạn IT bảo kết nối API giữa hệ thống nhân sự với ngân hàng, từ API này hiểu nôm na như người bồi bàn hay gì vậy bạn?",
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
    "question": "Tại sao IT cứ bảo mình xóa Cache trình duyệt mỗi khi trang web chấm công bị lỗi hiển thị vậy bạn? Cache là cái gì?",
    "criteria": {
      "requiredAnalogy": "Tập giấy nhớ ghi sẵn thông tin trên bàn làm việc cho nhanh",
      "bannedJargons": [
        "In-memory",
        "Redis",
        "Invalidate",
        "TTL Time to live"
      ],
      "rubricGuide": "Giải thích cơ chế của Bộ nhớ đệm (Cache) bằng lời dễ hiểu. Liên hệ với hình ảnh “Tập giấy nhớ ghi sẵn thông tin trên bàn làm việc cho nhanh” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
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
    "question": "Công ty chuyển dữ liệu lên Cloud, nếu mất điện toàn thành phố thì tài liệu công ty mình có bị mất trắng không?",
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
    "question": "Tường lửa máy tính có giống như bảo vệ gác cổng ở tòa nhà văn phòng không bạn? Nó chặn cái gì?",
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
    "question": "Ứng dụng chat bảo mật đầu cuối (End-to-End) nghĩa là sếp mình cũng không xem lén được tin nhắn phải không?",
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
    "question": "Tại sao mình vừa tìm kiếm váy trên mạng thì lướt Facebook toàn hiện quảng cáo cái váy đó? Cookie làm việc này như thế nào?",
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
    "question": "Cơ sở dữ liệu SQL khác gì với bảng tính Excel nghìn dòng mà phòng nhân sự mình hay dùng?",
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
    "question": "Khi mình quét mã QR mua cốc cà phê, tiền từ tài khoản mình chạy sang tài khoản quán kiểu gì mà nhanh thế?",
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
    "question": "Tại sao có mật khẩu rồi mà ngân hàng cứ bắt mình nhập thêm 6 số gửi về điện thoại, có thực sự an toàn hơn không?",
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
    "question": "Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả bạn?",
    "criteria": {
      "requiredAnalogy": "Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn",
      "bannedJargons": [
        "Mẫu ngẫu nhiên",
        "Độ tin cậy thống kê",
        "Conversion rate"
      ],
      "rubricGuide": "Giải thích cơ chế của Thử nghiệm A/B Testing bằng lời dễ hiểu. Liên hệ với hình ảnh “Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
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
    "question": "Tại sao mình đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?",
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
    "question": "Công ty mình định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả bạn?",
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
    "question": "Tại sao mình xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích mình kiểu gì?",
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
    "question": "Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả bạn?",
    "criteria": {
      "requiredAnalogy": "Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ",
      "bannedJargons": [
        "Reverse Proxy",
        "Round Robin",
        "Throughput"
      ],
      "rubricGuide": "Giải thích cơ chế của Cân bằng tải (Load Balancer) bằng lời dễ hiểu. Liên hệ với hình ảnh “Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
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
    "topic": "Đồng bộ",
    "question": "Bạn ơi, tại sao mình sửa lịch họp trên máy tính mà điện thoại cũng đổi theo vậy?",
    "criteria": {
      "requiredAnalogy": "hai cuốn sổ chép lại thay đổi",
      "bannedJargons": [
        "synchronization"
      ],
      "rubricGuide": "Giải thích cơ chế đồng bộ bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị sửa lịch họp trên máy tính mà điện thoại cũng đổi theo”. Dùng hình ảnh hai cuốn sổ chép lại thay đổi hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T22:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_020",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Bộ nhớ đệm",
    "question": "Bạn ơi, tại sao mình mở lại hồ sơ lần hai nhanh hơn lần đầu vậy?",
    "criteria": {
      "requiredAnalogy": "để đồ hay dùng ngay trên bàn",
      "bannedJargons": [
        "cache"
      ],
      "rubricGuide": "Giải thích cơ chế bộ nhớ đệm bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị mở lại hồ sơ lần hai nhanh hơn lần đầu”. Dùng hình ảnh để đồ hay dùng ngay trên bàn hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T23:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_021",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Nén dữ liệu",
    "question": "Bạn ơi, tại sao thư mục hồ sơ nén lại chiếm ít chỗ hơn vậy?",
    "criteria": {
      "requiredAnalogy": "ghi ba lần đỏ thay cho đỏ đỏ đỏ",
      "bannedJargons": [
        "compression"
      ],
      "rubricGuide": "Giải thích cơ chế nén dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “thư mục hồ sơ nén lại chiếm ít chỗ hơn”. Dùng hình ảnh ghi ba lần đỏ thay cho đỏ đỏ đỏ hoặc ví dụ tương đương."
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
    "topic": "Sao lưu",
    "question": "Bạn ơi, tại sao mình cần bản dự phòng dù đã lưu bảng lương vậy?",
    "criteria": {
      "requiredAnalogy": "bản sao cất ở tủ khác",
      "bannedJargons": [
        "backup"
      ],
      "rubricGuide": "Giải thích cơ chế sao lưu bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị cần bản dự phòng dù đã lưu bảng lương”. Dùng hình ảnh bản sao cất ở tủ khác hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T01:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_023",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Phân quyền",
    "question": "Bạn ơi, tại sao mình xem được bảng chấm công nhưng không sửa được vậy?",
    "criteria": {
      "requiredAnalogy": "chìa khóa riêng từng phòng",
      "bannedJargons": [
        "authorization"
      ],
      "rubricGuide": "Giải thích cơ chế phân quyền bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị xem được bảng chấm công nhưng không sửa được”. Dùng hình ảnh chìa khóa riêng từng phòng hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T02:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_024",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Lịch sử phiên bản",
    "question": "Bạn ơi, tại sao mình có thể quay lại bản hợp đồng trước khi sửa vậy?",
    "criteria": {
      "requiredAnalogy": "các bản nháp có đánh số",
      "bannedJargons": [
        "version control"
      ],
      "rubricGuide": "Giải thích cơ chế lịch sử phiên bản bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị có thể quay lại bản hợp đồng trước khi sửa”. Dùng hình ảnh các bản nháp có đánh số hoặc ví dụ tương đương."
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
    "topic": "Hàng đợi",
    "question": "Bạn ơi, tại sao mình bấm in mà máy phải in hồ sơ của người khác trước vậy?",
    "criteria": {
      "requiredAnalogy": "xếp hàng mua vé",
      "bannedJargons": [
        "queue"
      ],
      "rubricGuide": "Giải thích cơ chế hàng đợi bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị bấm in mà máy phải in hồ sơ của người khác trước”. Dùng hình ảnh xếp hàng mua vé hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T04:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_026",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Xử lý song song",
    "question": "Bạn ơi, tại sao chia hồ sơ cho nhiều máy có lúc giúp xử lý nhanh hơn vậy?",
    "criteria": {
      "requiredAnalogy": "nhiều người cùng chia việc",
      "bannedJargons": [
        "parallel processing"
      ],
      "rubricGuide": "Giải thích cơ chế xử lý song song bằng lời thường ngày. Liên hệ trực tiếp tình huống “chia hồ sơ cho nhiều máy có lúc giúp xử lý nhanh hơn”. Dùng hình ảnh nhiều người cùng chia việc hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T05:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_027",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Độ trễ",
    "question": "Bạn ơi, tại sao mình gọi họp trực tuyến mà tiếng đến chậm dù nghe rõ vậy?",
    "criteria": {
      "requiredAnalogy": "thời gian lá thư đi đường",
      "bannedJargons": [
        "latency"
      ],
      "rubricGuide": "Giải thích cơ chế độ trễ bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị gọi họp trực tuyến mà tiếng đến chậm dù nghe rõ”. Dùng hình ảnh thời gian lá thư đi đường hoặc ví dụ tương đương."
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
    "topic": "Băng thông",
    "question": "Bạn ơi, tại sao cả phòng cùng tải tài liệu thì mỗi người lại chậm đi vậy?",
    "criteria": {
      "requiredAnalogy": "đường có nhiều làn xe",
      "bannedJargons": [
        "bandwidth"
      ],
      "rubricGuide": "Giải thích cơ chế băng thông bằng lời thường ngày. Liên hệ trực tiếp tình huống “cả phòng cùng tải tài liệu thì mỗi người lại chậm đi”. Dùng hình ảnh đường có nhiều làn xe hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T07:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_029",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Chế độ ngoại tuyến",
    "question": "Bạn ơi, tại sao mình vẫn soạn thư được khi mất mạng nhưng chưa gửi được vậy?",
    "criteria": {
      "requiredAnalogy": "ghi sổ trước rồi nộp sau",
      "bannedJargons": [
        "offline mode"
      ],
      "rubricGuide": "Giải thích cơ chế chế độ ngoại tuyến bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị vẫn soạn thư được khi mất mạng nhưng chưa gửi được”. Dùng hình ảnh ghi sổ trước rồi nộp sau hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T08:32:33.457Z",
    "updatedAt": "2026-11-14T07:32:33.457Z"
  },
  {
    "id": "non_tech_030",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Dấu thời gian",
    "question": "Bạn ơi, tại sao hệ thống biết đơn xin nghỉ nào gửi trước vậy?",
    "criteria": {
      "requiredAnalogy": "dấu ngày trên phong bì",
      "bannedJargons": [
        "timestamp"
      ],
      "rubricGuide": "Giải thích cơ chế dấu thời gian bằng lời thường ngày. Liên hệ trực tiếp tình huống “hệ thống biết đơn xin nghỉ nào gửi trước”. Dùng hình ảnh dấu ngày trên phong bì hoặc ví dụ tương đương."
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
    "topic": "Múi giờ",
    "question": "Bạn ơi, tại sao đồng nghiệp ở nước khác thấy giờ họp khác mình vậy?",
    "criteria": {
      "requiredAnalogy": "hai đồng hồ chỉ cùng một thời điểm",
      "bannedJargons": [
        "time zone"
      ],
      "rubricGuide": "Giải thích cơ chế múi giờ bằng lời thường ngày. Liên hệ trực tiếp tình huống “đồng nghiệp ở nước khác thấy giờ họp khác chị”. Dùng hình ảnh hai đồng hồ chỉ cùng một thời điểm hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_032",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Lọc dữ liệu",
    "question": "Bạn ơi, tại sao mình chỉ thấy nhân viên mới mà hồ sơ cũ vẫn còn vậy?",
    "criteria": {
      "requiredAnalogy": "cái rây giữ đúng cỡ hạt",
      "bannedJargons": [
        "filtering"
      ],
      "rubricGuide": "Giải thích cơ chế lọc dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị chỉ thấy nhân viên mới mà hồ sơ cũ vẫn còn”. Dùng hình ảnh cái rây giữ đúng cỡ hạt hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_033",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Sắp xếp",
    "question": "Bạn ơi, tại sao mình xếp theo ngày vào làm thì thứ tự tên thay đổi vậy?",
    "criteria": {
      "requiredAnalogy": "xếp sách theo chiều cao",
      "bannedJargons": [
        "sorting"
      ],
      "rubricGuide": "Giải thích cơ chế sắp xếp bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị xếp theo ngày vào làm thì thứ tự tên thay đổi”. Dùng hình ảnh xếp sách theo chiều cao hoặc ví dụ tương đương."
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
    "topic": "Tìm gần đúng",
    "question": "Bạn ơi, tại sao mình gõ thiếu một chữ mà máy vẫn tìm đúng tên phòng vậy?",
    "criteria": {
      "requiredAnalogy": "đoán chữ còn thiếu trong ô chữ",
      "bannedJargons": [
        "fuzzy search"
      ],
      "rubricGuide": "Giải thích cơ chế tìm gần đúng bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị gõ thiếu một chữ mà máy vẫn tìm đúng tên phòng”. Dùng hình ảnh đoán chữ còn thiếu trong ô chữ hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_035",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Chỉ mục",
    "question": "Bạn ơi, tại sao máy tìm mã nhân viên nhanh hơn khi dò cả bản mô tả vậy?",
    "criteria": {
      "requiredAnalogy": "mục lục cuối sách",
      "bannedJargons": [
        "indexing"
      ],
      "rubricGuide": "Giải thích cơ chế chỉ mục bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy tìm mã nhân viên nhanh hơn khi dò cả bản mô tả”. Dùng hình ảnh mục lục cuối sách hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_036",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Mã định danh",
    "question": "Bạn ơi, tại sao hai nhân viên trùng tên vẫn phải có mã riêng vậy?",
    "criteria": {
      "requiredAnalogy": "số báo danh",
      "bannedJargons": [
        "unique identifier"
      ],
      "rubricGuide": "Giải thích cơ chế mã định danh bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai nhân viên trùng tên vẫn phải có mã riêng”. Dùng hình ảnh số báo danh hoặc ví dụ tương đương."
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
    "topic": "Loại bản trùng",
    "question": "Bạn ơi, tại sao mình nhập cùng danh sách hai lần mà hệ thống chỉ tính một lần vậy?",
    "criteria": {
      "requiredAnalogy": "kiểm lại số vé trước khi đếm",
      "bannedJargons": [
        "deduplication"
      ],
      "rubricGuide": "Giải thích cơ chế loại bản trùng bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị nhập cùng danh sách hai lần mà hệ thống chỉ tính một lần”. Dùng hình ảnh kiểm lại số vé trước khi đếm hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_038",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trường bắt buộc",
    "question": "Bạn ơi, tại sao mình chưa nhập ngày bắt đầu thì đơn không gửi được vậy?",
    "criteria": {
      "requiredAnalogy": "phiếu thiếu ô ký tên",
      "bannedJargons": [
        "mandatory field"
      ],
      "rubricGuide": "Giải thích cơ chế trường bắt buộc bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị chưa nhập ngày bắt đầu thì đơn không gửi được”. Dùng hình ảnh phiếu thiếu ô ký tên hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_039",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Giá trị mặc định",
    "question": "Bạn ơi, tại sao đơn mới tự chọn ngày hôm nay trước khi mình nhập vậy?",
    "criteria": {
      "requiredAnalogy": "ô được điền sẵn bằng bút chì",
      "bannedJargons": [
        "default value"
      ],
      "rubricGuide": "Giải thích cơ chế giá trị mặc định bằng lời thường ngày. Liên hệ trực tiếp tình huống “đơn mới tự chọn ngày hôm nay trước khi chị nhập”. Dùng hình ảnh ô được điền sẵn bằng bút chì hoặc ví dụ tương đương."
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
    "topic": "Tự động hoàn thành",
    "question": "Bạn ơi, tại sao mình mới gõ vài chữ mà máy gợi ý tên đồng nghiệp vậy?",
    "criteria": {
      "requiredAnalogy": "đoán phần cuối câu quen thuộc",
      "bannedJargons": [
        "autocomplete"
      ],
      "rubricGuide": "Giải thích cơ chế tự động hoàn thành bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị mới gõ vài chữ mà máy gợi ý tên đồng nghiệp”. Dùng hình ảnh đoán phần cuối câu quen thuộc hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_041",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Nhận dạng chữ",
    "question": "Bạn ơi, tại sao mình chụp đơn giấy mà máy biến thành chữ sửa được vậy?",
    "criteria": {
      "requiredAnalogy": "đọc rồi chép lại chữ trên ảnh",
      "bannedJargons": [
        "OCR"
      ],
      "rubricGuide": "Giải thích cơ chế nhận dạng chữ bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị chụp đơn giấy mà máy biến thành chữ sửa được”. Dùng hình ảnh đọc rồi chép lại chữ trên ảnh hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_042",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Nhận dạng giọng nói",
    "question": "Bạn ơi, tại sao mình đọc biên bản mà điện thoại tự gõ thành chữ vậy?",
    "criteria": {
      "requiredAnalogy": "nghe rồi ghi lời đọc",
      "bannedJargons": [
        "speech recognition"
      ],
      "rubricGuide": "Giải thích cơ chế nhận dạng giọng nói bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị đọc biên bản mà điện thoại tự gõ thành chữ”. Dùng hình ảnh nghe rồi ghi lời đọc hoặc ví dụ tương đương."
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
    "topic": "Tổng hợp giọng nói",
    "question": "Bạn ơi, tại sao máy đọc được thông báo mình vừa viết vậy?",
    "criteria": {
      "requiredAnalogy": "ghép lời từ âm đọc",
      "bannedJargons": [
        "text to speech"
      ],
      "rubricGuide": "Giải thích cơ chế tổng hợp giọng nói bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy đọc được thông báo chị vừa viết”. Dùng hình ảnh ghép lời từ âm đọc hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_044",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Điểm ảnh",
    "question": "Bạn ơi, tại sao mình phóng to ảnh thẻ thì thấy những ô vuông vậy?",
    "criteria": {
      "requiredAnalogy": "tranh ghép ô vuông",
      "bannedJargons": [
        "pixel"
      ],
      "rubricGuide": "Giải thích cơ chế điểm ảnh bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị phóng to ảnh thẻ thì thấy những ô vuông”. Dùng hình ảnh tranh ghép ô vuông hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_045",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Độ phân giải",
    "question": "Bạn ơi, tại sao hai ảnh cùng cỡ in mà chữ trên một ảnh rõ hơn vậy?",
    "criteria": {
      "requiredAnalogy": "lưới ô nhỏ giữ nhiều chi tiết",
      "bannedJargons": [
        "resolution"
      ],
      "rubricGuide": "Giải thích cơ chế độ phân giải bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai ảnh cùng cỡ in mà chữ trên một ảnh rõ hơn”. Dùng hình ảnh lưới ô nhỏ giữ nhiều chi tiết hoặc ví dụ tương đương."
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
    "topic": "Cắt ảnh",
    "question": "Bạn ơi, tại sao mình đổi ảnh chân dung thành ảnh vuông thì mất phần vai vậy?",
    "criteria": {
      "requiredAnalogy": "khung giấy che mép tranh",
      "bannedJargons": [
        "cropping"
      ],
      "rubricGuide": "Giải thích cơ chế cắt ảnh bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị đổi ảnh chân dung thành ảnh vuông thì mất phần vai”. Dùng hình ảnh khung giấy che mép tranh hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_047",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Phát trực tuyến",
    "question": "Bạn ơi, tại sao mình xem được video đào tạo khi máy chưa tải hết vậy?",
    "criteria": {
      "requiredAnalogy": "vừa rót nước vừa dùng",
      "bannedJargons": [
        "streaming"
      ],
      "rubricGuide": "Giải thích cơ chế phát trực tuyến bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị xem được video đào tạo khi máy chưa tải hết”. Dùng hình ảnh vừa rót nước vừa dùng hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_048",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Vùng đệm video",
    "question": "Bạn ơi, tại sao video của mình vẫn chạy vài giây sau khi mất mạng vậy?",
    "criteria": {
      "requiredAnalogy": "bể chứa nước dùng lúc yếu dòng",
      "bannedJargons": [
        "buffering"
      ],
      "rubricGuide": "Giải thích cơ chế vùng đệm video bằng lời thường ngày. Liên hệ trực tiếp tình huống “video của chị vẫn chạy vài giây sau khi mất mạng”. Dùng hình ảnh bể chứa nước dùng lúc yếu dòng hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_049",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Khử tiếng ồn",
    "question": "Bạn ơi, tại sao đồng nghiệp nghe rõ mình nhưng ít nghe tiếng quạt vậy?",
    "criteria": {
      "requiredAnalogy": "tách tiếng người khỏi tiếng nền",
      "bannedJargons": [
        "noise cancellation"
      ],
      "rubricGuide": "Giải thích cơ chế khử tiếng ồn bằng lời thường ngày. Liên hệ trực tiếp tình huống “đồng nghiệp nghe rõ chị nhưng ít nghe tiếng quạt”. Dùng hình ảnh tách tiếng người khỏi tiếng nền hoặc ví dụ tương đương."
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
    "topic": "Phản hồi âm thanh",
    "question": "Bạn ơi, tại sao hai máy cùng bật loa trong phòng họp hay gây tiếng vọng vậy?",
    "criteria": {
      "requiredAnalogy": "tiếng loa quay lại micro",
      "bannedJargons": [
        "audio feedback"
      ],
      "rubricGuide": "Giải thích cơ chế phản hồi âm thanh bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai máy cùng bật loa trong phòng họp hay gây tiếng vọng”. Dùng hình ảnh tiếng loa quay lại micro hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_051",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cảm biến ánh sáng",
    "question": "Bạn ơi, tại sao màn hình của mình tự sáng hơn khi ra sân vậy?",
    "criteria": {
      "requiredAnalogy": "đèn tự điều chỉnh theo trời sáng tối",
      "bannedJargons": [
        "ambient light sensor"
      ],
      "rubricGuide": "Giải thích cơ chế cảm biến ánh sáng bằng lời thường ngày. Liên hệ trực tiếp tình huống “màn hình của chị tự sáng hơn khi ra sân”. Dùng hình ảnh đèn tự điều chỉnh theo trời sáng tối hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_052",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cảm biến chuyển động",
    "question": "Bạn ơi, tại sao đèn hành lang tự bật khi mình đi ngang vậy?",
    "criteria": {
      "requiredAnalogy": "chuông cửa báo khi có người tới",
      "bannedJargons": [
        "motion sensor"
      ],
      "rubricGuide": "Giải thích cơ chế cảm biến chuyển động bằng lời thường ngày. Liên hệ trực tiếp tình huống “đèn hành lang tự bật khi chị đi ngang”. Dùng hình ảnh chuông cửa báo khi có người tới hoặc ví dụ tương đương."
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
    "topic": "Định hướng màn hình",
    "question": "Bạn ơi, tại sao mình xoay điện thoại thì bảng tính cũng xoay theo vậy?",
    "criteria": {
      "requiredAnalogy": "quả dọi chỉ hướng xuống",
      "bannedJargons": [
        "accelerometer"
      ],
      "rubricGuide": "Giải thích cơ chế định hướng màn hình bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị xoay điện thoại thì bảng tính cũng xoay theo”. Dùng hình ảnh quả dọi chỉ hướng xuống hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_054",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Định vị trong nhà",
    "question": "Bạn ơi, tại sao bản đồ chỉ chỗ mình kém chính xác hơn khi vào hầm vậy?",
    "criteria": {
      "requiredAnalogy": "tín hiệu bị mái che chắn",
      "bannedJargons": [
        "indoor positioning"
      ],
      "rubricGuide": "Giải thích cơ chế định vị trong nhà bằng lời thường ngày. Liên hệ trực tiếp tình huống “bản đồ chỉ chỗ chị kém chính xác hơn khi vào hầm”. Dùng hình ảnh tín hiệu bị mái che chắn hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_055",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Ước lượng thời gian đến",
    "question": "Bạn ơi, tại sao giờ xe đón nhân viên liên tục thay đổi dù điểm đón giữ nguyên vậy?",
    "criteria": {
      "requiredAnalogy": "quãng đường chia cho tốc độ dự kiến",
      "bannedJargons": [
        "estimated time of arrival"
      ],
      "rubricGuide": "Giải thích cơ chế ước lượng thời gian đến bằng lời thường ngày. Liên hệ trực tiếp tình huống “giờ xe đón nhân viên liên tục thay đổi dù điểm đón giữ nguyên”. Dùng hình ảnh quãng đường chia cho tốc độ dự kiến hoặc ví dụ tương đương."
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
    "topic": "Đổi tuyến đường",
    "question": "Bạn ơi, tại sao bản đồ đề xuất mình đi đường xa hơn khi có kẹt xe vậy?",
    "criteria": {
      "requiredAnalogy": "chọn lối vòng tránh chỗ đông",
      "bannedJargons": [
        "routing"
      ],
      "rubricGuide": "Giải thích cơ chế đổi tuyến đường bằng lời thường ngày. Liên hệ trực tiếp tình huống “bản đồ đề xuất chị đi đường xa hơn khi có kẹt xe”. Dùng hình ảnh chọn lối vòng tránh chỗ đông hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_057",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Pin và mức tiêu thụ",
    "question": "Bạn ơi, tại sao máy mình nhanh hết pin hơn khi họp có hình vậy?",
    "criteria": {
      "requiredAnalogy": "bình nước có nhiều vòi đang mở",
      "bannedJargons": [
        "power consumption"
      ],
      "rubricGuide": "Giải thích cơ chế pin và mức tiêu thụ bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy chị nhanh hết pin hơn khi họp có hình”. Dùng hình ảnh bình nước có nhiều vòi đang mở hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_058",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Chế độ tiết kiệm pin",
    "question": "Bạn ơi, tại sao mình bật tiết kiệm pin thì thư mới có lúc báo muộn vậy?",
    "criteria": {
      "requiredAnalogy": "tắt bớt đèn phòng trống",
      "bannedJargons": [
        "power saving mode"
      ],
      "rubricGuide": "Giải thích cơ chế chế độ tiết kiệm pin bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị bật tiết kiệm pin thì thư mới có lúc báo muộn”. Dùng hình ảnh tắt bớt đèn phòng trống hoặc ví dụ tương đương."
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
    "topic": "Ghép nối thiết bị",
    "question": "Bạn ơi, tại sao tai nghe nhớ máy của mình sau lần kết nối đầu vậy?",
    "criteria": {
      "requiredAnalogy": "hai người nhận đúng tên nhau",
      "bannedJargons": [
        "pairing"
      ],
      "rubricGuide": "Giải thích cơ chế ghép nối thiết bị bằng lời thường ngày. Liên hệ trực tiếp tình huống “tai nghe nhớ máy của chị sau lần kết nối đầu”. Dùng hình ảnh hai người nhận đúng tên nhau hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_060",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Giới hạn khoảng cách kết nối",
    "question": "Bạn ơi, tại sao mình đi xa máy tính thì tai nghe bắt đầu đứt tiếng vậy?",
    "criteria": {
      "requiredAnalogy": "tiếng gọi nhỏ dần khi đi xa",
      "bannedJargons": [
        "signal attenuation"
      ],
      "rubricGuide": "Giải thích cơ chế giới hạn khoảng cách kết nối bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị đi xa máy tính thì tai nghe bắt đầu đứt tiếng”. Dùng hình ảnh tiếng gọi nhỏ dần khi đi xa hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_061",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Phân trang",
    "question": "Bạn ơi, tại sao hệ thống chỉ hiện từng nhóm hồ sơ thay vì cả danh sách vậy?",
    "criteria": {
      "requiredAnalogy": "chia tập hồ sơ thành từng xấp",
      "bannedJargons": [
        "pagination"
      ],
      "rubricGuide": "Giải thích cơ chế phân trang bằng lời thường ngày. Liên hệ trực tiếp tình huống “hệ thống chỉ hiện từng nhóm hồ sơ thay vì cả danh sách”. Dùng hình ảnh chia tập hồ sơ thành từng xấp hoặc ví dụ tương đương."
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
    "topic": "Tải theo nhu cầu",
    "question": "Bạn ơi, tại sao mình cuộn xuống thì ảnh nhân viên mới hiện dần vậy?",
    "criteria": {
      "requiredAnalogy": "lấy đúng ngăn hồ sơ đang dùng",
      "bannedJargons": [
        "lazy loading"
      ],
      "rubricGuide": "Giải thích cơ chế tải theo nhu cầu bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị cuộn xuống thì ảnh nhân viên mới hiện dần”. Dùng hình ảnh lấy đúng ngăn hồ sơ đang dùng hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_063",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thông báo đẩy",
    "question": "Bạn ơi, tại sao mình đóng ứng dụng rồi vẫn nhận thông báo nghỉ phép vậy?",
    "criteria": {
      "requiredAnalogy": "người đưa tin chủ động gõ cửa",
      "bannedJargons": [
        "push notification"
      ],
      "rubricGuide": "Giải thích cơ chế thông báo đẩy bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị đóng ứng dụng rồi vẫn nhận thông báo nghỉ phép”. Dùng hình ảnh người đưa tin chủ động gõ cửa hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_064",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thăm dò định kỳ",
    "question": "Bạn ơi, tại sao bảng chấm công của mình chỉ đổi sau mỗi vài phút vậy?",
    "criteria": {
      "requiredAnalogy": "cứ năm phút ra xem hộp thư",
      "bannedJargons": [
        "polling"
      ],
      "rubricGuide": "Giải thích cơ chế thăm dò định kỳ bằng lời thường ngày. Liên hệ trực tiếp tình huống “bảng chấm công của chị chỉ đổi sau mỗi vài phút”. Dùng hình ảnh cứ năm phút ra xem hộp thư hoặc ví dụ tương đương."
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
    "topic": "Lập lịch tự động",
    "question": "Bạn ơi, tại sao bảng tổng hợp tự gửi vào sáng thứ hai vậy?",
    "criteria": {
      "requiredAnalogy": "đồng hồ báo thức có việc đi kèm",
      "bannedJargons": [
        "scheduler"
      ],
      "rubricGuide": "Giải thích cơ chế lập lịch tự động bằng lời thường ngày. Liên hệ trực tiếp tình huống “bảng tổng hợp tự gửi vào sáng thứ hai”. Dùng hình ảnh đồng hồ báo thức có việc đi kèm hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_066",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Điều kiện kích hoạt",
    "question": "Bạn ơi, tại sao mình chỉ nhận cảnh báo khi số chỗ trống xuống dưới mức đặt trước vậy?",
    "criteria": {
      "requiredAnalogy": "chuông reo khi nước chạm vạch",
      "bannedJargons": [
        "trigger"
      ],
      "rubricGuide": "Giải thích cơ chế điều kiện kích hoạt bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị chỉ nhận cảnh báo khi số chỗ trống xuống dưới mức đặt trước”. Dùng hình ảnh chuông reo khi nước chạm vạch hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_067",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Tổng hợp theo nhóm",
    "question": "Bạn ơi, tại sao mình xem được tổng người từng phòng từ một danh sách chung vậy?",
    "criteria": {
      "requiredAnalogy": "chia hàng vào rổ rồi đếm",
      "bannedJargons": [
        "group by"
      ],
      "rubricGuide": "Giải thích cơ chế tổng hợp theo nhóm bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị xem được tổng người từng phòng từ một danh sách chung”. Dùng hình ảnh chia hàng vào rổ rồi đếm hoặc ví dụ tương đương."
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
    "topic": "Trung bình có trọng số",
    "question": "Bạn ơi, tại sao lấy trung bình lương hai phòng rồi chia đều có thể sai khi số người khác nhau vậy?",
    "criteria": {
      "requiredAnalogy": "gộp các rổ có số quả khác nhau",
      "bannedJargons": [
        "weighted average"
      ],
      "rubricGuide": "Giải thích cơ chế trung bình có trọng số bằng lời thường ngày. Liên hệ trực tiếp tình huống “lấy trung bình lương hai phòng rồi chia đều có thể sai khi số người khác nhau”. Dùng hình ảnh gộp các rổ có số quả khác nhau hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_069",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trung vị",
    "question": "Bạn ơi, tại sao một mức lương rất cao kéo trung bình lên nhưng ít ảnh hưởng mức ở giữa vậy?",
    "criteria": {
      "requiredAnalogy": "người đứng giữa hàng theo chiều cao",
      "bannedJargons": [
        "median"
      ],
      "rubricGuide": "Giải thích cơ chế trung vị bằng lời thường ngày. Liên hệ trực tiếp tình huống “một mức lương rất cao kéo trung bình lên nhưng ít ảnh hưởng mức ở giữa”. Dùng hình ảnh người đứng giữa hàng theo chiều cao hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_070",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Ngoại lệ dữ liệu",
    "question": "Bạn ơi, tại sao một ca làm dài 80 giờ cần được kiểm tra trước khi tính tổng vậy?",
    "criteria": {
      "requiredAnalogy": "một hạt khác màu trong rổ",
      "bannedJargons": [
        "outlier"
      ],
      "rubricGuide": "Giải thích cơ chế ngoại lệ dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “một ca làm dài 80 giờ cần được kiểm tra trước khi tính tổng”. Dùng hình ảnh một hạt khác màu trong rổ hoặc ví dụ tương đương."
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
    "topic": "Dữ liệu khuyết",
    "question": "Bạn ơi, tại sao ô chấm công trống chưa đủ để kết luận nhân viên nghỉ vậy?",
    "criteria": {
      "requiredAnalogy": "ô sổ chưa ghi khác với ghi số không",
      "bannedJargons": [
        "missing value"
      ],
      "rubricGuide": "Giải thích cơ chế dữ liệu khuyết bằng lời thường ngày. Liên hệ trực tiếp tình huống “ô chấm công trống chưa đủ để kết luận nhân viên nghỉ”. Dùng hình ảnh ô sổ chưa ghi khác với ghi số không hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_072",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Làm tròn số",
    "question": "Bạn ơi, tại sao mình cộng các khoản đã làm tròn lại lệch với làm tròn tổng vậy?",
    "criteria": {
      "requiredAnalogy": "chia tiền lẻ rồi cộng lại",
      "bannedJargons": [
        "rounding"
      ],
      "rubricGuide": "Giải thích cơ chế làm tròn số bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị cộng các khoản đã làm tròn lại lệch với làm tròn tổng”. Dùng hình ảnh chia tiền lẻ rồi cộng lại hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_073",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đổi đơn vị",
    "question": "Bạn ơi, tại sao hai báo cáo cùng thời lượng mà một bên ghi phút một bên ghi giờ lại khó cộng trực tiếp vậy?",
    "criteria": {
      "requiredAnalogy": "đổi thước đo trước khi so",
      "bannedJargons": [
        "unit conversion"
      ],
      "rubricGuide": "Giải thích cơ chế đổi đơn vị bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai báo cáo cùng thời lượng mà một bên ghi phút một bên ghi giờ lại khó cộng trực tiếp”. Dùng hình ảnh đổi thước đo trước khi so hoặc ví dụ tương đương."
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
    "topic": "Tỷ lệ phần trăm",
    "question": "Bạn ơi, tại sao phòng ít người nghỉ hơn vẫn có thể có tỷ lệ nghỉ cao hơn vậy?",
    "criteria": {
      "requiredAnalogy": "so phần được chọn với cả rổ",
      "bannedJargons": [
        "percentage"
      ],
      "rubricGuide": "Giải thích cơ chế tỷ lệ phần trăm bằng lời thường ngày. Liên hệ trực tiếp tình huống “phòng ít người nghỉ hơn vẫn có thể có tỷ lệ nghỉ cao hơn”. Dùng hình ảnh so phần được chọn với cả rổ hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_075",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Cỡ mẫu",
    "question": "Bạn ơi, tại sao hỏi ba người chưa đủ để kết luận cả công ty hài lòng vậy?",
    "criteria": {
      "requiredAnalogy": "nếm vài hạt trong cả nồi",
      "bannedJargons": [
        "sample size"
      ],
      "rubricGuide": "Giải thích cơ chế cỡ mẫu bằng lời thường ngày. Liên hệ trực tiếp tình huống “hỏi ba người chưa đủ để kết luận cả công ty hài lòng”. Dùng hình ảnh nếm vài hạt trong cả nồi hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_076",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thiên lệch chọn mẫu",
    "question": "Bạn ơi, tại sao chỉ hỏi người làm ca sáng dễ bỏ sót ý kiến ca tối vậy?",
    "criteria": {
      "requiredAnalogy": "chỉ lấy quả ở mép vườn",
      "bannedJargons": [
        "sampling bias"
      ],
      "rubricGuide": "Giải thích cơ chế thiên lệch chọn mẫu bằng lời thường ngày. Liên hệ trực tiếp tình huống “chỉ hỏi người làm ca sáng dễ bỏ sót ý kiến ca tối”. Dùng hình ảnh chỉ lấy quả ở mép vườn hoặc ví dụ tương đương."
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
    "topic": "Tương quan và nguyên nhân",
    "question": "Bạn ơi, tại sao doanh số tăng đúng tháng đào tạo chưa chứng minh khóa học làm doanh số tăng vậy?",
    "criteria": {
      "requiredAnalogy": "hai chiếc đồng hồ cùng chạy",
      "bannedJargons": [
        "correlation"
      ],
      "rubricGuide": "Giải thích cơ chế tương quan và nguyên nhân bằng lời thường ngày. Liên hệ trực tiếp tình huống “doanh số tăng đúng tháng đào tạo chưa chứng minh khóa học làm doanh số tăng”. Dùng hình ảnh hai chiếc đồng hồ cùng chạy hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_078",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Dự báo theo mùa",
    "question": "Bạn ơi, tại sao mình nên so tuyển dụng dịp Tết với cùng kỳ thay vì tháng liền trước vậy?",
    "criteria": {
      "requiredAnalogy": "so cùng vụ qua nhiều năm",
      "bannedJargons": [
        "seasonality"
      ],
      "rubricGuide": "Giải thích cơ chế dự báo theo mùa bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị nên so tuyển dụng dịp Tết với cùng kỳ thay vì tháng liền trước”. Dùng hình ảnh so cùng vụ qua nhiều năm hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_079",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trung bình trượt",
    "question": "Bạn ơi, tại sao đồ thị trung bình bảy ngày ít nhấp nhô hơn số đơn mỗi ngày vậy?",
    "criteria": {
      "requiredAnalogy": "cửa sổ trượt qua từng nhóm ngày",
      "bannedJargons": [
        "moving average"
      ],
      "rubricGuide": "Giải thích cơ chế trung bình trượt bằng lời thường ngày. Liên hệ trực tiếp tình huống “đồ thị trung bình bảy ngày ít nhấp nhô hơn số đơn mỗi ngày”. Dùng hình ảnh cửa sổ trượt qua từng nhóm ngày hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_080",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Đồ thị tích lũy",
    "question": "Bạn ơi, tại sao tổng số hồ sơ đã nhận cứ tăng dù số hồ sơ mới mỗi ngày giảm vậy?",
    "criteria": {
      "requiredAnalogy": "ống tiết kiệm chỉ bỏ thêm tiền",
      "bannedJargons": [
        "cumulative sum"
      ],
      "rubricGuide": "Giải thích cơ chế đồ thị tích lũy bằng lời thường ngày. Liên hệ trực tiếp tình huống “tổng số hồ sơ đã nhận cứ tăng dù số hồ sơ mới mỗi ngày giảm”. Dùng hình ảnh ống tiết kiệm chỉ bỏ thêm tiền hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_081",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Ghép bảng",
    "question": "Bạn ơi, tại sao mình cần mã nhân viên để ghép bảng lương với bảng công vậy?",
    "criteria": {
      "requiredAnalogy": "ghép hai nửa phiếu cùng số",
      "bannedJargons": [
        "table join"
      ],
      "rubricGuide": "Giải thích cơ chế ghép bảng bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị cần mã nhân viên để ghép bảng lương với bảng công”. Dùng hình ảnh ghép hai nửa phiếu cùng số hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_082",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Quan hệ một nhiều",
    "question": "Bạn ơi, tại sao một nhân viên xuất hiện nhiều dòng sau khi ghép với lịch sử nghỉ vậy?",
    "criteria": {
      "requiredAnalogy": "một bìa kẹp nhiều phiếu",
      "bannedJargons": [
        "one to many"
      ],
      "rubricGuide": "Giải thích cơ chế quan hệ một nhiều bằng lời thường ngày. Liên hệ trực tiếp tình huống “một nhân viên xuất hiện nhiều dòng sau khi ghép với lịch sử nghỉ”. Dùng hình ảnh một bìa kẹp nhiều phiếu hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_083",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Khóa chỉnh sửa",
    "question": "Bạn ơi, tại sao mình phải chờ đồng nghiệp sửa xong mới đổi được hồ sơ vậy?",
    "criteria": {
      "requiredAnalogy": "một người giữ bút ghi sổ",
      "bannedJargons": [
        "locking"
      ],
      "rubricGuide": "Giải thích cơ chế khóa chỉnh sửa bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị phải chờ đồng nghiệp sửa xong mới đổi được hồ sơ”. Dùng hình ảnh một người giữ bút ghi sổ hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_084",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Xung đột đồng bộ",
    "question": "Bạn ơi, tại sao hai người cùng sửa lịch ngoại tuyến thì phần mềm hỏi giữ bản nào vậy?",
    "criteria": {
      "requiredAnalogy": "hai bản chép cùng một trang bị sửa khác nhau",
      "bannedJargons": [
        "sync conflict"
      ],
      "rubricGuide": "Giải thích cơ chế xung đột đồng bộ bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai người cùng sửa lịch ngoại tuyến thì phần mềm hỏi giữ bản nào”. Dùng hình ảnh hai bản chép cùng một trang bị sửa khác nhau hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_085",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Hoàn tác",
    "question": "Bạn ơi, tại sao mình bấm hoàn tác thì thay đổi mới nhất biến mất trước vậy?",
    "criteria": {
      "requiredAnalogy": "lần ngược từng bước chân",
      "bannedJargons": [
        "undo stack"
      ],
      "rubricGuide": "Giải thích cơ chế hoàn tác bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị bấm hoàn tác thì thay đổi mới nhất biến mất trước”. Dùng hình ảnh lần ngược từng bước chân hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_086",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Xóa mềm",
    "question": "Bạn ơi, tại sao mình có thể khôi phục hồ sơ vừa chuyển vào thùng rác vậy?",
    "criteria": {
      "requiredAnalogy": "đưa giấy vào giỏ chờ hủy",
      "bannedJargons": [
        "soft delete"
      ],
      "rubricGuide": "Giải thích cơ chế xóa mềm bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị có thể khôi phục hồ sơ vừa chuyển vào thùng rác”. Dùng hình ảnh đưa giấy vào giỏ chờ hủy hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_087",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Nhật ký hoạt động",
    "question": "Bạn ơi, tại sao mình biết ai đổi lịch trực và đổi lúc nào vậy?",
    "criteria": {
      "requiredAnalogy": "sổ ghi từng lượt ra vào",
      "bannedJargons": [
        "audit log"
      ],
      "rubricGuide": "Giải thích cơ chế nhật ký hoạt động bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị biết ai đổi lịch trực và đổi lúc nào”. Dùng hình ảnh sổ ghi từng lượt ra vào hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_088",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Hạn sử dụng liên kết",
    "question": "Bạn ơi, tại sao đường dẫn mình gửi hôm qua mở được mà hôm nay lại hết hạn vậy?",
    "criteria": {
      "requiredAnalogy": "vé vào cửa có ngày hết hạn",
      "bannedJargons": [
        "expiration time"
      ],
      "rubricGuide": "Giải thích cơ chế hạn sử dụng liên kết bằng lời thường ngày. Liên hệ trực tiếp tình huống “đường dẫn chị gửi hôm qua mở được mà hôm nay lại hết hạn”. Dùng hình ảnh vé vào cửa có ngày hết hạn hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_089",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Mẫu biểu",
    "question": "Bạn ơi, tại sao mình tạo đơn mới mà bố cục giống hệt đơn trước vậy?",
    "criteria": {
      "requiredAnalogy": "khuôn đúc dùng nhiều lần",
      "bannedJargons": [
        "template"
      ],
      "rubricGuide": "Giải thích cơ chế mẫu biểu bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị tạo đơn mới mà bố cục giống hệt đơn trước”. Dùng hình ảnh khuôn đúc dùng nhiều lần hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_090",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Trộn thư",
    "question": "Bạn ơi, tại sao mình gửi được thư mời riêng cho từng nhân viên từ một bảng tên vậy?",
    "criteria": {
      "requiredAnalogy": "điền nhiều tên vào cùng một mẫu",
      "bannedJargons": [
        "mail merge"
      ],
      "rubricGuide": "Giải thích cơ chế trộn thư bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị gửi được thư mời riêng cho từng nhân viên từ một bảng tên”. Dùng hình ảnh điền nhiều tên vào cùng một mẫu hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_091",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Định dạng ngày",
    "question": "Bạn ơi, tại sao hai máy hiểu ngày 03/04 thành hai ngày khác nhau vậy?",
    "criteria": {
      "requiredAnalogy": "thống nhất cách ghi trên lịch",
      "bannedJargons": [
        "date format"
      ],
      "rubricGuide": "Giải thích cơ chế định dạng ngày bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai máy hiểu ngày 03/04 thành hai ngày khác nhau”. Dùng hình ảnh thống nhất cách ghi trên lịch hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_092",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Mã hóa ký tự",
    "question": "Bạn ơi, tại sao mình mở cùng tệp trên máy khác thì tên tiếng Việt bị lỗi dấu vậy?",
    "criteria": {
      "requiredAnalogy": "bảng tra số thành chữ",
      "bannedJargons": [
        "character encoding"
      ],
      "rubricGuide": "Giải thích cơ chế mã hóa ký tự bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị mở cùng tệp trên máy khác thì tên tiếng Việt bị lỗi dấu”. Dùng hình ảnh bảng tra số thành chữ hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_093",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Dữ liệu dạng văn bản",
    "question": "Bạn ơi, tại sao bảng tính làm mất số không đầu mã nhân viên vậy?",
    "criteria": {
      "requiredAnalogy": "số áo là tên chứ không dùng để tính",
      "bannedJargons": [
        "data type"
      ],
      "rubricGuide": "Giải thích cơ chế dữ liệu dạng văn bản bằng lời thường ngày. Liên hệ trực tiếp tình huống “bảng tính làm mất số không đầu mã nhân viên”. Dùng hình ảnh số áo là tên chứ không dùng để tính hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_094",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Giới hạn dung lượng",
    "question": "Bạn ơi, tại sao mình còn mạng nhưng không tải thêm được hồ sơ lên kho đã đầy vậy?",
    "criteria": {
      "requiredAnalogy": "tủ có số ngăn hữu hạn",
      "bannedJargons": [
        "storage quota"
      ],
      "rubricGuide": "Giải thích cơ chế giới hạn dung lượng bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị còn mạng nhưng không tải thêm được hồ sơ lên kho đã đầy”. Dùng hình ảnh tủ có số ngăn hữu hạn hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_095",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Chia nhỏ tệp",
    "question": "Bạn ơi, tại sao mình tải tiếp được phần tài liệu còn thiếu sau khi mạng ngắt vậy?",
    "criteria": {
      "requiredAnalogy": "chia kiện hàng thành nhiều gói nhỏ",
      "bannedJargons": [
        "chunking"
      ],
      "rubricGuide": "Giải thích cơ chế chia nhỏ tệp bằng lời thường ngày. Liên hệ trực tiếp tình huống “chị tải tiếp được phần tài liệu còn thiếu sau khi mạng ngắt”. Dùng hình ảnh chia kiện hàng thành nhiều gói nhỏ hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_096",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Kiểm tra tính toàn vẹn",
    "question": "Bạn ơi, tại sao máy phát hiện tệp hồ sơ bị thay đổi khi chuyển giữa hai nơi vậy?",
    "criteria": {
      "requiredAnalogy": "đối chiếu số kiểm trên phiếu",
      "bannedJargons": [
        "checksum"
      ],
      "rubricGuide": "Giải thích cơ chế kiểm tra tính toàn vẹn bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy phát hiện tệp hồ sơ bị thay đổi khi chuyển giữa hai nơi”. Dùng hình ảnh đối chiếu số kiểm trên phiếu hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_097",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Dự phòng dịch vụ",
    "question": "Bạn ơi, tại sao một máy chủ dừng mà cổng nhân sự vẫn hoạt động vậy?",
    "criteria": {
      "requiredAnalogy": "quầy thứ hai mở khi quầy đầu đóng",
      "bannedJargons": [
        "failover"
      ],
      "rubricGuide": "Giải thích cơ chế dự phòng dịch vụ bằng lời thường ngày. Liên hệ trực tiếp tình huống “một máy chủ dừng mà cổng nhân sự vẫn hoạt động”. Dùng hình ảnh quầy thứ hai mở khi quầy đầu đóng hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_098",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Nút thắt xử lý",
    "question": "Bạn ơi, tại sao thêm máy nhập liệu vẫn không làm nhanh bước duyệt của một người vậy?",
    "criteria": {
      "requiredAnalogy": "cửa hẹp trên đường rộng",
      "bannedJargons": [
        "bottleneck"
      ],
      "rubricGuide": "Giải thích cơ chế nút thắt xử lý bằng lời thường ngày. Liên hệ trực tiếp tình huống “thêm máy nhập liệu vẫn không làm nhanh bước duyệt của một người”. Dùng hình ảnh cửa hẹp trên đường rộng hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_099",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Phân chia tải",
    "question": "Bạn ơi, tại sao nhân viên cùng vào một địa chỉ mà được nhiều máy phục vụ vậy?",
    "criteria": {
      "requiredAnalogy": "chia khách sang nhiều quầy",
      "bannedJargons": [
        "load balancing"
      ],
      "rubricGuide": "Giải thích cơ chế phân chia tải bằng lời thường ngày. Liên hệ trực tiếp tình huống “nhân viên cùng vào một địa chỉ mà được nhiều máy phục vụ”. Dùng hình ảnh chia khách sang nhiều quầy hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "non_tech_100",
    "personaId": "non_tech",
    "personaName": "Chị Mai (Nhân sự)",
    "topic": "Thử lại có giãn cách",
    "question": "Bạn ơi, tại sao ứng dụng chờ lâu dần trước khi gửi lại yêu cầu lỗi vậy?",
    "criteria": {
      "requiredAnalogy": "đợi đám đông thưa rồi quay lại",
      "bannedJargons": [
        "exponential backoff"
      ],
      "rubricGuide": "Giải thích cơ chế thử lại có giãn cách bằng lời thường ngày. Liên hệ trực tiếp tình huống “ứng dụng chờ lâu dần trước khi gửi lại yêu cầu lỗi”. Dùng hình ảnh đợi đám đông thưa rồi quay lại hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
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
    "topic": "Đồng bộ",
    "question": "Cháu ơi, sao bác thêm một luống rau trên điện thoại mà máy tính ở nhà cũng thấy vậy cháu?",
    "criteria": {
      "requiredAnalogy": "hai cuốn sổ chép lại thay đổi",
      "bannedJargons": [
        "synchronization"
      ],
      "rubricGuide": "Giải thích cơ chế đồng bộ bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác thêm một luống rau trên điện thoại mà máy tính ở nhà cũng thấy”. Dùng hình ảnh hai cuốn sổ chép lại thay đổi hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_020",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Bộ nhớ đệm",
    "question": "Cháu ơi, sao bác mở lại bản đồ vườn nhanh hơn lần đầu vậy cháu?",
    "criteria": {
      "requiredAnalogy": "để đồ hay dùng ngay trên bàn",
      "bannedJargons": [
        "cache"
      ],
      "rubricGuide": "Giải thích cơ chế bộ nhớ đệm bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác mở lại bản đồ vườn nhanh hơn lần đầu”. Dùng hình ảnh để đồ hay dùng ngay trên bàn hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-10T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_021",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nén dữ liệu",
    "question": "Cháu ơi, sao ảnh chụp vườn gửi qua mạng nhẹ hơn ảnh gốc vậy cháu?",
    "criteria": {
      "requiredAnalogy": "ghi ba lần đỏ thay cho đỏ đỏ đỏ",
      "bannedJargons": [
        "compression"
      ],
      "rubricGuide": "Giải thích cơ chế nén dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “ảnh chụp vườn gửi qua mạng nhẹ hơn ảnh gốc”. Dùng hình ảnh ghi ba lần đỏ thay cho đỏ đỏ đỏ hoặc ví dụ tương đương."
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
    "topic": "Sao lưu",
    "question": "Cháu ơi, sao bác cần giữ thêm một bản sổ thu hoạch ở nơi khác vậy cháu?",
    "criteria": {
      "requiredAnalogy": "bản sao cất ở tủ khác",
      "bannedJargons": [
        "backup"
      ],
      "rubricGuide": "Giải thích cơ chế sao lưu bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác cần giữ thêm một bản sổ thu hoạch ở nơi khác”. Dùng hình ảnh bản sao cất ở tủ khác hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_023",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Phân quyền",
    "question": "Cháu ơi, sao người mua xem được giá mà không đổi được giá của bác vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chìa khóa riêng từng phòng",
      "bannedJargons": [
        "authorization"
      ],
      "rubricGuide": "Giải thích cơ chế phân quyền bằng lời thường ngày. Liên hệ trực tiếp tình huống “người mua xem được giá mà không đổi được giá của bác”. Dùng hình ảnh chìa khóa riêng từng phòng hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_024",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Lịch sử phiên bản",
    "question": "Cháu ơi, sao bác tìm lại được giá cũ sau khi sửa bảng giá vậy cháu?",
    "criteria": {
      "requiredAnalogy": "các bản nháp có đánh số",
      "bannedJargons": [
        "version control"
      ],
      "rubricGuide": "Giải thích cơ chế lịch sử phiên bản bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác tìm lại được giá cũ sau khi sửa bảng giá”. Dùng hình ảnh các bản nháp có đánh số hoặc ví dụ tương đương."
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
    "topic": "Hàng đợi",
    "question": "Cháu ơi, sao bác gửi nhiều lệnh tưới mà máy xử lý lần lượt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "xếp hàng mua vé",
      "bannedJargons": [
        "queue"
      ],
      "rubricGuide": "Giải thích cơ chế hàng đợi bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác gửi nhiều lệnh tưới mà máy xử lý lần lượt”. Dùng hình ảnh xếp hàng mua vé hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_026",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Xử lý song song",
    "question": "Cháu ơi, sao nhiều máy cùng phân loại trái cây lại nhanh hơn một máy vậy cháu?",
    "criteria": {
      "requiredAnalogy": "nhiều người cùng chia việc",
      "bannedJargons": [
        "parallel processing"
      ],
      "rubricGuide": "Giải thích cơ chế xử lý song song bằng lời thường ngày. Liên hệ trực tiếp tình huống “nhiều máy cùng phân loại trái cây lại nhanh hơn một máy”. Dùng hình ảnh nhiều người cùng chia việc hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_027",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Độ trễ",
    "question": "Cháu ơi, sao bác bấm mở van từ xa mà vài giây sau van mới mở vậy cháu?",
    "criteria": {
      "requiredAnalogy": "thời gian lá thư đi đường",
      "bannedJargons": [
        "latency"
      ],
      "rubricGuide": "Giải thích cơ chế độ trễ bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác bấm mở van từ xa mà vài giây sau van mới mở”. Dùng hình ảnh thời gian lá thư đi đường hoặc ví dụ tương đương."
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
    "topic": "Băng thông",
    "question": "Cháu ơi, sao nhiều camera cùng gửi hình thì mạng ở trại chậm đi vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đường có nhiều làn xe",
      "bannedJargons": [
        "bandwidth"
      ],
      "rubricGuide": "Giải thích cơ chế băng thông bằng lời thường ngày. Liên hệ trực tiếp tình huống “nhiều camera cùng gửi hình thì mạng ở trại chậm đi”. Dùng hình ảnh đường có nhiều làn xe hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_029",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Chế độ ngoại tuyến",
    "question": "Cháu ơi, sao bác ghi sản lượng ngoài đồng mất mạng mà tối mới gửi đi được vậy cháu?",
    "criteria": {
      "requiredAnalogy": "ghi sổ trước rồi nộp sau",
      "bannedJargons": [
        "offline mode"
      ],
      "rubricGuide": "Giải thích cơ chế chế độ ngoại tuyến bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác ghi sản lượng ngoài đồng mất mạng mà tối mới gửi đi được”. Dùng hình ảnh ghi sổ trước rồi nộp sau hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_030",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Dấu thời gian",
    "question": "Cháu ơi, sao máy biết lần cuối bác tưới cây là lúc nào vậy cháu?",
    "criteria": {
      "requiredAnalogy": "dấu ngày trên phong bì",
      "bannedJargons": [
        "timestamp"
      ],
      "rubricGuide": "Giải thích cơ chế dấu thời gian bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy biết lần cuối bác tưới cây là lúc nào”. Dùng hình ảnh dấu ngày trên phong bì hoặc ví dụ tương đương."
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
    "topic": "Múi giờ",
    "question": "Cháu ơi, sao khách ở xa thấy giờ hẹn khác giờ trên máy bác vậy cháu?",
    "criteria": {
      "requiredAnalogy": "hai đồng hồ chỉ cùng một thời điểm",
      "bannedJargons": [
        "time zone"
      ],
      "rubricGuide": "Giải thích cơ chế múi giờ bằng lời thường ngày. Liên hệ trực tiếp tình huống “khách ở xa thấy giờ hẹn khác giờ trên máy bác”. Dùng hình ảnh hai đồng hồ chỉ cùng một thời điểm hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_032",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Lọc dữ liệu",
    "question": "Cháu ơi, sao bác chỉ thấy lô xoài chín mà các lô khác không mất vậy cháu?",
    "criteria": {
      "requiredAnalogy": "cái rây giữ đúng cỡ hạt",
      "bannedJargons": [
        "filtering"
      ],
      "rubricGuide": "Giải thích cơ chế lọc dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác chỉ thấy lô xoài chín mà các lô khác không mất”. Dùng hình ảnh cái rây giữ đúng cỡ hạt hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_033",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Sắp xếp",
    "question": "Cháu ơi, sao bác xếp theo cân nặng thì các sọt đổi chỗ trên màn hình vậy cháu?",
    "criteria": {
      "requiredAnalogy": "xếp sách theo chiều cao",
      "bannedJargons": [
        "sorting"
      ],
      "rubricGuide": "Giải thích cơ chế sắp xếp bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác xếp theo cân nặng thì các sọt đổi chỗ trên màn hình”. Dùng hình ảnh xếp sách theo chiều cao hoặc ví dụ tương đương."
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
    "topic": "Tìm gần đúng",
    "question": "Cháu ơi, sao bác gõ sai một chữ mà vẫn thấy tên giống lúa vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đoán chữ còn thiếu trong ô chữ",
      "bannedJargons": [
        "fuzzy search"
      ],
      "rubricGuide": "Giải thích cơ chế tìm gần đúng bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác gõ sai một chữ mà vẫn thấy tên giống lúa”. Dùng hình ảnh đoán chữ còn thiếu trong ô chữ hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_035",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Chỉ mục",
    "question": "Cháu ơi, sao máy tra mã lô nhanh hơn đọc từng dòng ghi chú vậy cháu?",
    "criteria": {
      "requiredAnalogy": "mục lục cuối sách",
      "bannedJargons": [
        "indexing"
      ],
      "rubricGuide": "Giải thích cơ chế chỉ mục bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy tra mã lô nhanh hơn đọc từng dòng ghi chú”. Dùng hình ảnh mục lục cuối sách hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_036",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã định danh",
    "question": "Cháu ơi, sao hai lô cùng giống bưởi vẫn cần mã riêng vậy cháu?",
    "criteria": {
      "requiredAnalogy": "số báo danh",
      "bannedJargons": [
        "unique identifier"
      ],
      "rubricGuide": "Giải thích cơ chế mã định danh bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai lô cùng giống bưởi vẫn cần mã riêng”. Dùng hình ảnh số báo danh hoặc ví dụ tương đương."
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
    "topic": "Loại bản trùng",
    "question": "Cháu ơi, sao bác quét cùng một phiếu hai lần mà kho chỉ cộng một lần vậy cháu?",
    "criteria": {
      "requiredAnalogy": "kiểm lại số vé trước khi đếm",
      "bannedJargons": [
        "deduplication"
      ],
      "rubricGuide": "Giải thích cơ chế loại bản trùng bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác quét cùng một phiếu hai lần mà kho chỉ cộng một lần”. Dùng hình ảnh kiểm lại số vé trước khi đếm hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_038",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Trường bắt buộc",
    "question": "Cháu ơi, sao bác chưa ghi số cân thì máy không lưu phiếu vậy cháu?",
    "criteria": {
      "requiredAnalogy": "phiếu thiếu ô ký tên",
      "bannedJargons": [
        "mandatory field"
      ],
      "rubricGuide": "Giải thích cơ chế trường bắt buộc bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác chưa ghi số cân thì máy không lưu phiếu”. Dùng hình ảnh phiếu thiếu ô ký tên hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_039",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giá trị mặc định",
    "question": "Cháu ơi, sao máy tự chọn đơn vị cân dù bác chưa chọn vậy cháu?",
    "criteria": {
      "requiredAnalogy": "ô được điền sẵn bằng bút chì",
      "bannedJargons": [
        "default value"
      ],
      "rubricGuide": "Giải thích cơ chế giá trị mặc định bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy tự chọn đơn vị cân dù bác chưa chọn”. Dùng hình ảnh ô được điền sẵn bằng bút chì hoặc ví dụ tương đương."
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
    "topic": "Tự động hoàn thành",
    "question": "Cháu ơi, sao bác gõ hai chữ mà máy gợi ý tên phân bón từng mua vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đoán phần cuối câu quen thuộc",
      "bannedJargons": [
        "autocomplete"
      ],
      "rubricGuide": "Giải thích cơ chế tự động hoàn thành bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác gõ hai chữ mà máy gợi ý tên phân bón từng mua”. Dùng hình ảnh đoán phần cuối câu quen thuộc hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_041",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhận dạng chữ",
    "question": "Cháu ơi, sao bác chụp hóa đơn mà máy đọc ra số tiền vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đọc rồi chép lại chữ trên ảnh",
      "bannedJargons": [
        "OCR"
      ],
      "rubricGuide": "Giải thích cơ chế nhận dạng chữ bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác chụp hóa đơn mà máy đọc ra số tiền”. Dùng hình ảnh đọc rồi chép lại chữ trên ảnh hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_042",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhận dạng giọng nói",
    "question": "Cháu ơi, sao bác đọc tên giống cây mà điện thoại tự ghi lại vậy cháu?",
    "criteria": {
      "requiredAnalogy": "nghe rồi ghi lời đọc",
      "bannedJargons": [
        "speech recognition"
      ],
      "rubricGuide": "Giải thích cơ chế nhận dạng giọng nói bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác đọc tên giống cây mà điện thoại tự ghi lại”. Dùng hình ảnh nghe rồi ghi lời đọc hoặc ví dụ tương đương."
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
    "topic": "Tổng hợp giọng nói",
    "question": "Cháu ơi, sao máy đọc được dự báo bằng giọng nói cho bác nghe vậy cháu?",
    "criteria": {
      "requiredAnalogy": "ghép lời từ âm đọc",
      "bannedJargons": [
        "text to speech"
      ],
      "rubricGuide": "Giải thích cơ chế tổng hợp giọng nói bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy đọc được dự báo bằng giọng nói cho bác nghe”. Dùng hình ảnh ghép lời từ âm đọc hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_044",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Điểm ảnh",
    "question": "Cháu ơi, sao bác phóng to ảnh sâu trên lá lại thấy hình vuông nhỏ vậy cháu?",
    "criteria": {
      "requiredAnalogy": "tranh ghép ô vuông",
      "bannedJargons": [
        "pixel"
      ],
      "rubricGuide": "Giải thích cơ chế điểm ảnh bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác phóng to ảnh sâu trên lá lại thấy hình vuông nhỏ”. Dùng hình ảnh tranh ghép ô vuông hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-11T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_045",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Độ phân giải",
    "question": "Cháu ơi, sao hai camera cùng nhìn ruộng mà chỉ một cái thấy rõ từng lá vậy cháu?",
    "criteria": {
      "requiredAnalogy": "lưới ô nhỏ giữ nhiều chi tiết",
      "bannedJargons": [
        "resolution"
      ],
      "rubricGuide": "Giải thích cơ chế độ phân giải bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai camera cùng nhìn ruộng mà chỉ một cái thấy rõ từng lá”. Dùng hình ảnh lưới ô nhỏ giữ nhiều chi tiết hoặc ví dụ tương đương."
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
    "topic": "Cắt ảnh",
    "question": "Cháu ơi, sao bác đưa ảnh ruộng lên khung vuông thì hai bên bị mất vậy cháu?",
    "criteria": {
      "requiredAnalogy": "khung giấy che mép tranh",
      "bannedJargons": [
        "cropping"
      ],
      "rubricGuide": "Giải thích cơ chế cắt ảnh bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác đưa ảnh ruộng lên khung vuông thì hai bên bị mất”. Dùng hình ảnh khung giấy che mép tranh hoặc ví dụ tương đương."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_047",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Phát trực tuyến",
    "question": "Cháu ơi, sao bác xem được buổi hướng dẫn khi người ta vẫn đang quay vậy cháu?",
    "criteria": {
      "requiredAnalogy": "vừa rót nước vừa dùng",
      "bannedJargons": [
        "streaming"
      ],
      "rubricGuide": "Giải thích cơ chế phát trực tuyến bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác xem được buổi hướng dẫn khi người ta vẫn đang quay”. Dùng hình ảnh vừa rót nước vừa dùng hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_048",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Vùng đệm video",
    "question": "Cháu ơi, sao mạng chập chờn mà đoạn phim của bác vẫn chạy một lúc vậy cháu?",
    "criteria": {
      "requiredAnalogy": "bể chứa nước dùng lúc yếu dòng",
      "bannedJargons": [
        "buffering"
      ],
      "rubricGuide": "Giải thích cơ chế vùng đệm video bằng lời thường ngày. Liên hệ trực tiếp tình huống “mạng chập chờn mà đoạn phim của bác vẫn chạy một lúc”. Dùng hình ảnh bể chứa nước dùng lúc yếu dòng hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_049",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Khử tiếng ồn",
    "question": "Cháu ơi, sao cháu nghe bác nói mà ít nghe tiếng máy bơm bên cạnh vậy cháu?",
    "criteria": {
      "requiredAnalogy": "tách tiếng người khỏi tiếng nền",
      "bannedJargons": [
        "noise cancellation"
      ],
      "rubricGuide": "Giải thích cơ chế khử tiếng ồn bằng lời thường ngày. Liên hệ trực tiếp tình huống “cháu nghe bác nói mà ít nghe tiếng máy bơm bên cạnh”. Dùng hình ảnh tách tiếng người khỏi tiếng nền hoặc ví dụ tương đương."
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
    "topic": "Phản hồi âm thanh",
    "question": "Cháu ơi, sao bác để điện thoại gần loa lúc gọi thì nghe tiếng mình lặp lại vậy cháu?",
    "criteria": {
      "requiredAnalogy": "tiếng loa quay lại micro",
      "bannedJargons": [
        "audio feedback"
      ],
      "rubricGuide": "Giải thích cơ chế phản hồi âm thanh bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác để điện thoại gần loa lúc gọi thì nghe tiếng mình lặp lại”. Dùng hình ảnh tiếng loa quay lại micro hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_051",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Cảm biến ánh sáng",
    "question": "Cháu ơi, sao đèn ngoài vườn tự bật khi trời tối vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đèn tự điều chỉnh theo trời sáng tối",
      "bannedJargons": [
        "ambient light sensor"
      ],
      "rubricGuide": "Giải thích cơ chế cảm biến ánh sáng bằng lời thường ngày. Liên hệ trực tiếp tình huống “đèn ngoài vườn tự bật khi trời tối”. Dùng hình ảnh đèn tự điều chỉnh theo trời sáng tối hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_052",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Cảm biến chuyển động",
    "question": "Cháu ơi, sao camera ở kho tự ghi khi có người đi qua vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chuông cửa báo khi có người tới",
      "bannedJargons": [
        "motion sensor"
      ],
      "rubricGuide": "Giải thích cơ chế cảm biến chuyển động bằng lời thường ngày. Liên hệ trực tiếp tình huống “camera ở kho tự ghi khi có người đi qua”. Dùng hình ảnh chuông cửa báo khi có người tới hoặc ví dụ tương đương."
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
    "topic": "Định hướng màn hình",
    "question": "Cháu ơi, sao bác nghiêng máy thì ảnh đồng ruộng tự xoay vậy cháu?",
    "criteria": {
      "requiredAnalogy": "quả dọi chỉ hướng xuống",
      "bannedJargons": [
        "accelerometer"
      ],
      "rubricGuide": "Giải thích cơ chế định hướng màn hình bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác nghiêng máy thì ảnh đồng ruộng tự xoay”. Dùng hình ảnh quả dọi chỉ hướng xuống hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_054",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Định vị trong nhà",
    "question": "Cháu ơi, sao bác đứng trong nhà kho thì chấm vị trí hay nhảy vậy cháu?",
    "criteria": {
      "requiredAnalogy": "tín hiệu bị mái che chắn",
      "bannedJargons": [
        "indoor positioning"
      ],
      "rubricGuide": "Giải thích cơ chế định vị trong nhà bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác đứng trong nhà kho thì chấm vị trí hay nhảy”. Dùng hình ảnh tín hiệu bị mái che chắn hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_055",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Ước lượng thời gian đến",
    "question": "Cháu ơi, sao xe chở trái cây đi cùng đường mà giờ đến dự kiến thay đổi vậy cháu?",
    "criteria": {
      "requiredAnalogy": "quãng đường chia cho tốc độ dự kiến",
      "bannedJargons": [
        "estimated time of arrival"
      ],
      "rubricGuide": "Giải thích cơ chế ước lượng thời gian đến bằng lời thường ngày. Liên hệ trực tiếp tình huống “xe chở trái cây đi cùng đường mà giờ đến dự kiến thay đổi”. Dùng hình ảnh quãng đường chia cho tốc độ dự kiến hoặc ví dụ tương đương."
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
    "topic": "Đổi tuyến đường",
    "question": "Cháu ơi, sao xe chở rau được chỉ đi đường vòng khi cầu bị chặn vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chọn lối vòng tránh chỗ đông",
      "bannedJargons": [
        "routing"
      ],
      "rubricGuide": "Giải thích cơ chế đổi tuyến đường bằng lời thường ngày. Liên hệ trực tiếp tình huống “xe chở rau được chỉ đi đường vòng khi cầu bị chặn”. Dùng hình ảnh chọn lối vòng tránh chỗ đông hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_057",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Pin và mức tiêu thụ",
    "question": "Cháu ơi, sao camera dùng pin nhanh hết hơn khi quay liên tục vậy cháu?",
    "criteria": {
      "requiredAnalogy": "bình nước có nhiều vòi đang mở",
      "bannedJargons": [
        "power consumption"
      ],
      "rubricGuide": "Giải thích cơ chế pin và mức tiêu thụ bằng lời thường ngày. Liên hệ trực tiếp tình huống “camera dùng pin nhanh hết hơn khi quay liên tục”. Dùng hình ảnh bình nước có nhiều vòi đang mở hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_058",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Chế độ tiết kiệm pin",
    "question": "Cháu ơi, sao máy bác bật tiết kiệm pin thì bản đồ ít cập nhật hơn vậy cháu?",
    "criteria": {
      "requiredAnalogy": "tắt bớt đèn phòng trống",
      "bannedJargons": [
        "power saving mode"
      ],
      "rubricGuide": "Giải thích cơ chế chế độ tiết kiệm pin bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy bác bật tiết kiệm pin thì bản đồ ít cập nhật hơn”. Dùng hình ảnh tắt bớt đèn phòng trống hoặc ví dụ tương đương."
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
    "topic": "Ghép nối thiết bị",
    "question": "Cháu ơi, sao loa ở vườn tự nối lại đúng điện thoại của bác vậy cháu?",
    "criteria": {
      "requiredAnalogy": "hai người nhận đúng tên nhau",
      "bannedJargons": [
        "pairing"
      ],
      "rubricGuide": "Giải thích cơ chế ghép nối thiết bị bằng lời thường ngày. Liên hệ trực tiếp tình huống “loa ở vườn tự nối lại đúng điện thoại của bác”. Dùng hình ảnh hai người nhận đúng tên nhau hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_060",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giới hạn khoảng cách kết nối",
    "question": "Cháu ơi, sao bác mang loa ra xa điện thoại thì nhạc hay ngắt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "tiếng gọi nhỏ dần khi đi xa",
      "bannedJargons": [
        "signal attenuation"
      ],
      "rubricGuide": "Giải thích cơ chế giới hạn khoảng cách kết nối bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác mang loa ra xa điện thoại thì nhạc hay ngắt”. Dùng hình ảnh tiếng gọi nhỏ dần khi đi xa hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_061",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Phân trang",
    "question": "Cháu ơi, sao bác phải bấm xem tiếp mới thấy lô cũ vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chia tập hồ sơ thành từng xấp",
      "bannedJargons": [
        "pagination"
      ],
      "rubricGuide": "Giải thích cơ chế phân trang bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác phải bấm xem tiếp mới thấy lô cũ”. Dùng hình ảnh chia tập hồ sơ thành từng xấp hoặc ví dụ tương đương."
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
    "topic": "Tải theo nhu cầu",
    "question": "Cháu ơi, sao bác kéo bản đồ tới đâu thì ảnh ruộng hiện thêm tới đó vậy cháu?",
    "criteria": {
      "requiredAnalogy": "lấy đúng ngăn hồ sơ đang dùng",
      "bannedJargons": [
        "lazy loading"
      ],
      "rubricGuide": "Giải thích cơ chế tải theo nhu cầu bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác kéo bản đồ tới đâu thì ảnh ruộng hiện thêm tới đó”. Dùng hình ảnh lấy đúng ngăn hồ sơ đang dùng hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_063",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Thông báo đẩy",
    "question": "Cháu ơi, sao bác đóng ứng dụng vẫn nhận được cảnh báo kho vậy cháu?",
    "criteria": {
      "requiredAnalogy": "người đưa tin chủ động gõ cửa",
      "bannedJargons": [
        "push notification"
      ],
      "rubricGuide": "Giải thích cơ chế thông báo đẩy bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác đóng ứng dụng vẫn nhận được cảnh báo kho”. Dùng hình ảnh người đưa tin chủ động gõ cửa hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_064",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Thăm dò định kỳ",
    "question": "Cháu ơi, sao máy bác cập nhật độ ẩm theo từng khoảng đều nhau vậy cháu?",
    "criteria": {
      "requiredAnalogy": "cứ năm phút ra xem hộp thư",
      "bannedJargons": [
        "polling"
      ],
      "rubricGuide": "Giải thích cơ chế thăm dò định kỳ bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy bác cập nhật độ ẩm theo từng khoảng đều nhau”. Dùng hình ảnh cứ năm phút ra xem hộp thư hoặc ví dụ tương đương."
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
    "topic": "Lập lịch tự động",
    "question": "Cháu ơi, sao hệ thống tự bật tưới theo giờ bác đã chọn vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đồng hồ báo thức có việc đi kèm",
      "bannedJargons": [
        "scheduler"
      ],
      "rubricGuide": "Giải thích cơ chế lập lịch tự động bằng lời thường ngày. Liên hệ trực tiếp tình huống “hệ thống tự bật tưới theo giờ bác đã chọn”. Dùng hình ảnh đồng hồ báo thức có việc đi kèm hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_066",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Điều kiện kích hoạt",
    "question": "Cháu ơi, sao bác chỉ nhận tin khi bể nước xuống dưới một vạch vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chuông reo khi nước chạm vạch",
      "bannedJargons": [
        "trigger"
      ],
      "rubricGuide": "Giải thích cơ chế điều kiện kích hoạt bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác chỉ nhận tin khi bể nước xuống dưới một vạch”. Dùng hình ảnh chuông reo khi nước chạm vạch hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_067",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Tổng hợp theo nhóm",
    "question": "Cháu ơi, sao bác tính được sản lượng từng vườn từ một sổ chung vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chia hàng vào rổ rồi đếm",
      "bannedJargons": [
        "group by"
      ],
      "rubricGuide": "Giải thích cơ chế tổng hợp theo nhóm bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác tính được sản lượng từng vườn từ một sổ chung”. Dùng hình ảnh chia hàng vào rổ rồi đếm hoặc ví dụ tương đương."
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
    "topic": "Trung bình có trọng số",
    "question": "Cháu ơi, sao giá bán bình quân hai lô không thể luôn lấy hai đơn giá cộng lại chia đôi vậy cháu?",
    "criteria": {
      "requiredAnalogy": "gộp các rổ có số quả khác nhau",
      "bannedJargons": [
        "weighted average"
      ],
      "rubricGuide": "Giải thích cơ chế trung bình có trọng số bằng lời thường ngày. Liên hệ trực tiếp tình huống “giá bán bình quân hai lô không thể luôn lấy hai đơn giá cộng lại chia đôi”. Dùng hình ảnh gộp các rổ có số quả khác nhau hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-12T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_069",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Trung vị",
    "question": "Cháu ơi, sao một trái quá nặng kéo cân nặng trung bình lên mà ít đổi mức ở giữa vậy cháu?",
    "criteria": {
      "requiredAnalogy": "người đứng giữa hàng theo chiều cao",
      "bannedJargons": [
        "median"
      ],
      "rubricGuide": "Giải thích cơ chế trung vị bằng lời thường ngày. Liên hệ trực tiếp tình huống “một trái quá nặng kéo cân nặng trung bình lên mà ít đổi mức ở giữa”. Dùng hình ảnh người đứng giữa hàng theo chiều cao hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_070",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Ngoại lệ dữ liệu",
    "question": "Cháu ơi, sao một cây báo cao hơn cả nhà kho cần kiểm tra trước khi lấy trung bình vậy cháu?",
    "criteria": {
      "requiredAnalogy": "một hạt khác màu trong rổ",
      "bannedJargons": [
        "outlier"
      ],
      "rubricGuide": "Giải thích cơ chế ngoại lệ dữ liệu bằng lời thường ngày. Liên hệ trực tiếp tình huống “một cây báo cao hơn cả nhà kho cần kiểm tra trước khi lấy trung bình”. Dùng hình ảnh một hạt khác màu trong rổ hoặc ví dụ tương đương."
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
    "topic": "Dữ liệu khuyết",
    "question": "Cháu ơi, sao máy không gửi số liệu chưa chắc là ruộng không có mưa vậy cháu?",
    "criteria": {
      "requiredAnalogy": "ô sổ chưa ghi khác với ghi số không",
      "bannedJargons": [
        "missing value"
      ],
      "rubricGuide": "Giải thích cơ chế dữ liệu khuyết bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy không gửi số liệu chưa chắc là ruộng không có mưa”. Dùng hình ảnh ô sổ chưa ghi khác với ghi số không hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_072",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Làm tròn số",
    "question": "Cháu ơi, sao bác cộng từng lần cân làm tròn lại lệch với cân chung vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chia tiền lẻ rồi cộng lại",
      "bannedJargons": [
        "rounding"
      ],
      "rubricGuide": "Giải thích cơ chế làm tròn số bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác cộng từng lần cân làm tròn lại lệch với cân chung”. Dùng hình ảnh chia tiền lẻ rồi cộng lại hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_073",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đổi đơn vị",
    "question": "Cháu ơi, sao số đo bằng gam cần đổi trước khi cộng với số ký vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đổi thước đo trước khi so",
      "bannedJargons": [
        "unit conversion"
      ],
      "rubricGuide": "Giải thích cơ chế đổi đơn vị bằng lời thường ngày. Liên hệ trực tiếp tình huống “số đo bằng gam cần đổi trước khi cộng với số ký”. Dùng hình ảnh đổi thước đo trước khi so hoặc ví dụ tương đương."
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
    "topic": "Tỷ lệ phần trăm",
    "question": "Cháu ơi, sao vườn ít trái hỏng hơn vẫn có thể có tỷ lệ hỏng cao hơn vậy cháu?",
    "criteria": {
      "requiredAnalogy": "so phần được chọn với cả rổ",
      "bannedJargons": [
        "percentage"
      ],
      "rubricGuide": "Giải thích cơ chế tỷ lệ phần trăm bằng lời thường ngày. Liên hệ trực tiếp tình huống “vườn ít trái hỏng hơn vẫn có thể có tỷ lệ hỏng cao hơn”. Dùng hình ảnh so phần được chọn với cả rổ hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_075",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Cỡ mẫu",
    "question": "Cháu ơi, sao xem ba quả chưa đủ để đánh giá cả vườn vậy cháu?",
    "criteria": {
      "requiredAnalogy": "nếm vài hạt trong cả nồi",
      "bannedJargons": [
        "sample size"
      ],
      "rubricGuide": "Giải thích cơ chế cỡ mẫu bằng lời thường ngày. Liên hệ trực tiếp tình huống “xem ba quả chưa đủ để đánh giá cả vườn”. Dùng hình ảnh nếm vài hạt trong cả nồi hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_076",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Thiên lệch chọn mẫu",
    "question": "Cháu ơi, sao chỉ cân quả ở hàng ngoài dễ cho kết quả lệch vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chỉ lấy quả ở mép vườn",
      "bannedJargons": [
        "sampling bias"
      ],
      "rubricGuide": "Giải thích cơ chế thiên lệch chọn mẫu bằng lời thường ngày. Liên hệ trực tiếp tình huống “chỉ cân quả ở hàng ngoài dễ cho kết quả lệch”. Dùng hình ảnh chỉ lấy quả ở mép vườn hoặc ví dụ tương đương."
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
    "topic": "Tương quan và nguyên nhân",
    "question": "Cháu ơi, sao vườn có nhiều ong cho nhiều trái chưa đủ chứng minh ong là nguyên nhân duy nhất vậy cháu?",
    "criteria": {
      "requiredAnalogy": "hai chiếc đồng hồ cùng chạy",
      "bannedJargons": [
        "correlation"
      ],
      "rubricGuide": "Giải thích cơ chế tương quan và nguyên nhân bằng lời thường ngày. Liên hệ trực tiếp tình huống “vườn có nhiều ong cho nhiều trái chưa đủ chứng minh ong là nguyên nhân duy nhất”. Dùng hình ảnh hai chiếc đồng hồ cùng chạy hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T08:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_078",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Dự báo theo mùa",
    "question": "Cháu ơi, sao bác nên so sản lượng với cùng vụ năm ngoái thay vì tháng trước vậy cháu?",
    "criteria": {
      "requiredAnalogy": "so cùng vụ qua nhiều năm",
      "bannedJargons": [
        "seasonality"
      ],
      "rubricGuide": "Giải thích cơ chế dự báo theo mùa bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác nên so sản lượng với cùng vụ năm ngoái thay vì tháng trước”. Dùng hình ảnh so cùng vụ qua nhiều năm hoặc ví dụ tương đương."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T09:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_079",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Trung bình trượt",
    "question": "Cháu ơi, sao đường giá trung bình bảy ngày mượt hơn giá từng buổi chợ vậy cháu?",
    "criteria": {
      "requiredAnalogy": "cửa sổ trượt qua từng nhóm ngày",
      "bannedJargons": [
        "moving average"
      ],
      "rubricGuide": "Giải thích cơ chế trung bình trượt bằng lời thường ngày. Liên hệ trực tiếp tình huống “đường giá trung bình bảy ngày mượt hơn giá từng buổi chợ”. Dùng hình ảnh cửa sổ trượt qua từng nhóm ngày hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T10:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_080",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Đồ thị tích lũy",
    "question": "Cháu ơi, sao tổng số cân đã hái vẫn tăng dù hôm nay hái ít hơn hôm qua vậy cháu?",
    "criteria": {
      "requiredAnalogy": "ống tiết kiệm chỉ bỏ thêm tiền",
      "bannedJargons": [
        "cumulative sum"
      ],
      "rubricGuide": "Giải thích cơ chế đồ thị tích lũy bằng lời thường ngày. Liên hệ trực tiếp tình huống “tổng số cân đã hái vẫn tăng dù hôm nay hái ít hơn hôm qua”. Dùng hình ảnh ống tiết kiệm chỉ bỏ thêm tiền hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T11:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_081",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Ghép bảng",
    "question": "Cháu ơi, sao bác cần mã lô để ghép phiếu cân với phiếu giao vậy cháu?",
    "criteria": {
      "requiredAnalogy": "ghép hai nửa phiếu cùng số",
      "bannedJargons": [
        "table join"
      ],
      "rubricGuide": "Giải thích cơ chế ghép bảng bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác cần mã lô để ghép phiếu cân với phiếu giao”. Dùng hình ảnh ghép hai nửa phiếu cùng số hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T12:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_082",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Quan hệ một nhiều",
    "question": "Cháu ơi, sao một vườn xuất hiện nhiều dòng sau khi ghép với sổ thu hoạch vậy cháu?",
    "criteria": {
      "requiredAnalogy": "một bìa kẹp nhiều phiếu",
      "bannedJargons": [
        "one to many"
      ],
      "rubricGuide": "Giải thích cơ chế quan hệ một nhiều bằng lời thường ngày. Liên hệ trực tiếp tình huống “một vườn xuất hiện nhiều dòng sau khi ghép với sổ thu hoạch”. Dùng hình ảnh một bìa kẹp nhiều phiếu hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T13:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_083",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Khóa chỉnh sửa",
    "question": "Cháu ơi, sao bác phải đợi người ở kho cập nhật xong mới sửa phiếu vậy cháu?",
    "criteria": {
      "requiredAnalogy": "một người giữ bút ghi sổ",
      "bannedJargons": [
        "locking"
      ],
      "rubricGuide": "Giải thích cơ chế khóa chỉnh sửa bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác phải đợi người ở kho cập nhật xong mới sửa phiếu”. Dùng hình ảnh một người giữ bút ghi sổ hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T14:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_084",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Xung đột đồng bộ",
    "question": "Cháu ơi, sao hai máy cùng sửa số cân khi mất mạng thì hệ thống hỏi lại vậy cháu?",
    "criteria": {
      "requiredAnalogy": "hai bản chép cùng một trang bị sửa khác nhau",
      "bannedJargons": [
        "sync conflict"
      ],
      "rubricGuide": "Giải thích cơ chế xung đột đồng bộ bằng lời thường ngày. Liên hệ trực tiếp tình huống “hai máy cùng sửa số cân khi mất mạng thì hệ thống hỏi lại”. Dùng hình ảnh hai bản chép cùng một trang bị sửa khác nhau hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T15:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_085",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Hoàn tác",
    "question": "Cháu ơi, sao bác bấm quay lại thì lần sửa giá cuối được bỏ trước vậy cháu?",
    "criteria": {
      "requiredAnalogy": "lần ngược từng bước chân",
      "bannedJargons": [
        "undo stack"
      ],
      "rubricGuide": "Giải thích cơ chế hoàn tác bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác bấm quay lại thì lần sửa giá cuối được bỏ trước”. Dùng hình ảnh lần ngược từng bước chân hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T16:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_086",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Xóa mềm",
    "question": "Cháu ơi, sao bác có thể lấy lại phiếu vừa đưa vào mục đã xóa vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đưa giấy vào giỏ chờ hủy",
      "bannedJargons": [
        "soft delete"
      ],
      "rubricGuide": "Giải thích cơ chế xóa mềm bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác có thể lấy lại phiếu vừa đưa vào mục đã xóa”. Dùng hình ảnh đưa giấy vào giỏ chờ hủy hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T17:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_087",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nhật ký hoạt động",
    "question": "Cháu ơi, sao bác biết máy bơm được bật lúc nào và bởi ai vậy cháu?",
    "criteria": {
      "requiredAnalogy": "sổ ghi từng lượt ra vào",
      "bannedJargons": [
        "audit log"
      ],
      "rubricGuide": "Giải thích cơ chế nhật ký hoạt động bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác biết máy bơm được bật lúc nào và bởi ai”. Dùng hình ảnh sổ ghi từng lượt ra vào hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T18:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_088",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Hạn sử dụng liên kết",
    "question": "Cháu ơi, sao khách không xem được phiếu qua đường dẫn cũ dù phiếu vẫn còn vậy cháu?",
    "criteria": {
      "requiredAnalogy": "vé vào cửa có ngày hết hạn",
      "bannedJargons": [
        "expiration time"
      ],
      "rubricGuide": "Giải thích cơ chế hạn sử dụng liên kết bằng lời thường ngày. Liên hệ trực tiếp tình huống “khách không xem được phiếu qua đường dẫn cũ dù phiếu vẫn còn”. Dùng hình ảnh vé vào cửa có ngày hết hạn hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T19:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_089",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mẫu biểu",
    "question": "Cháu ơi, sao bác tạo phiếu giao mới mà các ô vẫn nằm đúng chỗ vậy cháu?",
    "criteria": {
      "requiredAnalogy": "khuôn đúc dùng nhiều lần",
      "bannedJargons": [
        "template"
      ],
      "rubricGuide": "Giải thích cơ chế mẫu biểu bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác tạo phiếu giao mới mà các ô vẫn nằm đúng chỗ”. Dùng hình ảnh khuôn đúc dùng nhiều lần hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T20:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_090",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Trộn thư",
    "question": "Cháu ơi, sao bác in được nhãn riêng cho từng lô từ một bảng chung vậy cháu?",
    "criteria": {
      "requiredAnalogy": "điền nhiều tên vào cùng một mẫu",
      "bannedJargons": [
        "mail merge"
      ],
      "rubricGuide": "Giải thích cơ chế trộn thư bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác in được nhãn riêng cho từng lô từ một bảng chung”. Dùng hình ảnh điền nhiều tên vào cùng một mẫu hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T21:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_091",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Định dạng ngày",
    "question": "Cháu ơi, sao phần mềm nhập ngày thu hoạch lại đảo tháng với ngày vậy cháu?",
    "criteria": {
      "requiredAnalogy": "thống nhất cách ghi trên lịch",
      "bannedJargons": [
        "date format"
      ],
      "rubricGuide": "Giải thích cơ chế định dạng ngày bằng lời thường ngày. Liên hệ trực tiếp tình huống “phần mềm nhập ngày thu hoạch lại đảo tháng với ngày”. Dùng hình ảnh thống nhất cách ghi trên lịch hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T22:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_092",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Mã hóa ký tự",
    "question": "Cháu ơi, sao bác mở bảng tên giống lúa trên máy khác thì chữ bị méo vậy cháu?",
    "criteria": {
      "requiredAnalogy": "bảng tra số thành chữ",
      "bannedJargons": [
        "character encoding"
      ],
      "rubricGuide": "Giải thích cơ chế mã hóa ký tự bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác mở bảng tên giống lúa trên máy khác thì chữ bị méo”. Dùng hình ảnh bảng tra số thành chữ hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-13T23:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_093",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Dữ liệu dạng văn bản",
    "question": "Cháu ơi, sao máy tính bỏ mất số không đầu mã lô vậy cháu?",
    "criteria": {
      "requiredAnalogy": "số áo là tên chứ không dùng để tính",
      "bannedJargons": [
        "data type"
      ],
      "rubricGuide": "Giải thích cơ chế dữ liệu dạng văn bản bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy tính bỏ mất số không đầu mã lô”. Dùng hình ảnh số áo là tên chứ không dùng để tính hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T00:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_094",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Giới hạn dung lượng",
    "question": "Cháu ơi, sao camera vẫn chạy mà thẻ đầy thì không lưu thêm được vậy cháu?",
    "criteria": {
      "requiredAnalogy": "tủ có số ngăn hữu hạn",
      "bannedJargons": [
        "storage quota"
      ],
      "rubricGuide": "Giải thích cơ chế giới hạn dung lượng bằng lời thường ngày. Liên hệ trực tiếp tình huống “camera vẫn chạy mà thẻ đầy thì không lưu thêm được”. Dùng hình ảnh tủ có số ngăn hữu hạn hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T01:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_095",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Chia nhỏ tệp",
    "question": "Cháu ơi, sao bác gửi tiếp đoạn phim bị dở mà không phải gửi từ đầu vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chia kiện hàng thành nhiều gói nhỏ",
      "bannedJargons": [
        "chunking"
      ],
      "rubricGuide": "Giải thích cơ chế chia nhỏ tệp bằng lời thường ngày. Liên hệ trực tiếp tình huống “bác gửi tiếp đoạn phim bị dở mà không phải gửi từ đầu”. Dùng hình ảnh chia kiện hàng thành nhiều gói nhỏ hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T02:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_096",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Kiểm tra tính toàn vẹn",
    "question": "Cháu ơi, sao máy báo bản sao sổ kho bị lỗi dù tên tệp giống hệt vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đối chiếu số kiểm trên phiếu",
      "bannedJargons": [
        "checksum"
      ],
      "rubricGuide": "Giải thích cơ chế kiểm tra tính toàn vẹn bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy báo bản sao sổ kho bị lỗi dù tên tệp giống hệt”. Dùng hình ảnh đối chiếu số kiểm trên phiếu hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T03:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_097",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Dự phòng dịch vụ",
    "question": "Cháu ơi, sao một máy hỏng mà bảng theo dõi vườn vẫn chạy vậy cháu?",
    "criteria": {
      "requiredAnalogy": "quầy thứ hai mở khi quầy đầu đóng",
      "bannedJargons": [
        "failover"
      ],
      "rubricGuide": "Giải thích cơ chế dự phòng dịch vụ bằng lời thường ngày. Liên hệ trực tiếp tình huống “một máy hỏng mà bảng theo dõi vườn vẫn chạy”. Dùng hình ảnh quầy thứ hai mở khi quầy đầu đóng hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T04:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_098",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Nút thắt xử lý",
    "question": "Cháu ơi, sao thêm người hái vẫn không tăng lượng đóng thùng khi chỉ có một bàn cân vậy cháu?",
    "criteria": {
      "requiredAnalogy": "cửa hẹp trên đường rộng",
      "bannedJargons": [
        "bottleneck"
      ],
      "rubricGuide": "Giải thích cơ chế nút thắt xử lý bằng lời thường ngày. Liên hệ trực tiếp tình huống “thêm người hái vẫn không tăng lượng đóng thùng khi chỉ có một bàn cân”. Dùng hình ảnh cửa hẹp trên đường rộng hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T05:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_099",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Phân chia tải",
    "question": "Cháu ơi, sao nhiều người cùng xem giá qua một địa chỉ mà máy vẫn chia việc được vậy cháu?",
    "criteria": {
      "requiredAnalogy": "chia khách sang nhiều quầy",
      "bannedJargons": [
        "load balancing"
      ],
      "rubricGuide": "Giải thích cơ chế phân chia tải bằng lời thường ngày. Liên hệ trực tiếp tình huống “nhiều người cùng xem giá qua một địa chỉ mà máy vẫn chia việc được”. Dùng hình ảnh chia khách sang nhiều quầy hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T06:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "farmer_100",
    "personaId": "farmer",
    "personaName": "Bác Năm (Nông dân)",
    "topic": "Thử lại có giãn cách",
    "question": "Cháu ơi, sao máy ngoài đồng không gửi số liệu liên tục ngay khi mất kết nối vậy cháu?",
    "criteria": {
      "requiredAnalogy": "đợi đám đông thưa rồi quay lại",
      "bannedJargons": [
        "exponential backoff"
      ],
      "rubricGuide": "Giải thích cơ chế thử lại có giãn cách bằng lời thường ngày. Liên hệ trực tiếp tình huống “máy ngoài đồng không gửi số liệu liên tục ngay khi mất kết nối”. Dùng hình ảnh đợi đám đông thưa rồi quay lại hoặc ví dụ tương đương. Nêu thêm một giới hạn của cách giải thích."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-14T07:32:33.458Z",
    "updatedAt": "2026-11-14T07:32:33.458Z"
  },
  {
    "id": "investor_001",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bộ nhớ Stack vs Heap",
    "question": "Trong C/C++, tại sao biến cục bộ cấp phát trên Stack lại giải phóng cực nhanh, còn cấp phát trên Heap lại tốn tài nguyên và dễ phân mảnh? Nói thẳng cơ chế bên dưới con trỏ ESP xem nào!",
    "criteria": {
      "requiredAnalogy": "Xếp chồng khay cơm tự động lấy ra vào so với việc đi tìm khoảng đất trống tự do trong kho",
      "bannedJargons": [
        "Stack pointer",
        "Heap fragmentation",
        "malloc",
        "free",
        "LIFO"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Stack pointer, Heap fragmentation, malloc, free, LIFO], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_002",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bộ nhớ đệm CPU Cache (L1/L2/L3)",
    "question": "Tại sao đọc tuần tự một mảng trong RAM lại nhanh hơn gấp nhiều lần duyệt danh sách liên kết ngẫu nhiên? Bản chất dòng nạp dữ liệu vào Cache Line diễn ra thế nào?",
    "criteria": {
      "requiredAnalogy": "Kéo cả ngăn kéo tài liệu về mặt bàn làm việc thay vì mỗi lần tìm giấy lại chạy sang phòng lưu trữ",
      "bannedJargons": [
        "Spatial locality",
        "Temporal locality",
        "Cache hit",
        "Cache miss"
      ],
      "rubricGuide": "Giải thích cơ chế của Bộ nhớ đệm CPU Cache (L1/L2/L3) bằng lời dễ hiểu. Liên hệ với hình ảnh “Kéo cả ngăn kéo tài liệu về mặt bàn làm việc thay vì mỗi lần tìm giấy lại chạy sang phòng lưu trữ” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_003",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Con trỏ và Ô nhớ (Pointers)",
    "question": "Nhiều sinh viên học con trỏ cứ nói lý thuyết trừu tượng. Dưới góc độ phần cứng 64-bit, con trỏ thực chất chứa cái gì và khi giải tham chiếu (*) thì CPU làm gì?",
    "criteria": {
      "requiredAnalogy": "Tờ giấy ghi số phòng khách sạn giúp ta đi thẳng tới mở cửa căn phòng đó",
      "bannedJargons": [
        "Dereference",
        "Địa chỉ ô nhớ hex",
        "64-bit address",
        "Pointer arithmetic",
        "Segment"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Dereference, Địa chỉ ô nhớ hex, 64-bit address, Pointer arithmetic, Segment], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_004",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hiện tượng Rò rỉ bộ nhớ (Memory Leak)",
    "question": "Một tiến trình chạy nền bị memory leak sau 3 ngày thì sập server. Cơ chế rò rỉ này diễn ra ở đâu khi bạn mất tham chiếu nhưng RAM vẫn bị chiếm dụng?",
    "criteria": {
      "requiredAnalogy": "Mượn sách thư viện mang về phòng giấu đi nhưng làm mất chìa khóa phòng khiến không ai mượn lại được sách đó",
      "bannedJargons": [
        "Dangling pointer",
        "Garbage collection",
        "Out of memory",
        "Deallocation"
      ],
      "rubricGuide": "Giải thích cơ chế của Hiện tượng Rò rỉ bộ nhớ (Memory Leak) bằng lời dễ hiểu. Liên hệ với hình ảnh “Mượn sách thư viện mang về phòng giấu đi nhưng làm mất chìa khóa phòng khiến không ai mượn lại được sách đó” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_005",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bộ nhớ ảo và Phân trang (Virtual Memory)",
    "question": "Chương trình của bạn đòi 16GB RAM trong khi máy chỉ có 8GB vật lý mà vẫn chạy được. Hệ điều hành đánh lừa CPU bằng cơ chế bảng phân trang ra sao?",
    "criteria": {
      "requiredAnalogy": "Mục lục cuốn từ điển khổng lồ giúp người đọc lật đúng trang cần tìm dù sách được cất rải rác ở nhiều ngăn kệ",
      "bannedJargons": [
        "Virtual memory",
        "Page table",
        "MMU",
        "Physical memory",
        "Paging"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Virtual memory, Page table, MMU, Physical memory, Paging], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_006",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hiện tượng Lỗi trang (Page Fault & Thrashing)",
    "question": "Khi RAM bị đầy, CPU liên tục gặp Page Fault khiến máy đơ cứng (Thrashing). Điều gì đang xảy ra giữa RAM và ổ cứng khiến hệ thống nghẽn hoàn toàn?",
    "criteria": {
      "requiredAnalogy": "Bàn làm việc quá chật, vừa cất tập hồ sơ này xuống gầm bàn lại phải cúi xuống lôi tập khác lên liên tục",
      "bannedJargons": [
        "Swap file",
        "Disk I/O",
        "Interrupt 14"
      ],
      "rubricGuide": "Giải thích cơ chế của Hiện tượng Lỗi trang (Page Fault & Thrashing) bằng lời dễ hiểu. Liên hệ với hình ảnh “Bàn làm việc quá chật, vừa cất tập hồ sơ này xuống gầm bàn lại phải cúi xuống lôi tập khác lên liên tục” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_007",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Thanh ghi CPU (Registers)",
    "question": "Tại sao CPU không thực thi tính toán trực tiếp trên thanh RAM mà bắt buộc phải nạp vào các Register? Sự chênh lệch tốc độ ở đây giải quyết bài toán gì?",
    "criteria": {
      "requiredAnalogy": "Bàn tay đang cầm sẵn cây bút viết ngay lập tức thay vì mỗi chữ lại cúi xuống mở balo lấy bút",
      "bannedJargons": [
        "Clock cycle",
        "ALU",
        "Bus truyền dữ liệu",
        "Latency nanosecond"
      ],
      "rubricGuide": "Giải thích cơ chế của Thanh ghi CPU (Registers) bằng lời dễ hiểu. Liên hệ với hình ảnh “Bàn tay đang cầm sẵn cây bút viết ngay lập tức thay vì mỗi chữ lại cúi xuống mở balo lấy bút” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_008",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chuyển đổi ngữ cảnh CPU (Context Switching)",
    "question": "Bạn mở 1000 luồng (threads) cùng lúc thì CPU chạy chậm đi trông thấy dù chip có nhiều nhân. Chi phí chuyển đổi ngữ cảnh CPU ngốn tài nguyên vào khâu nào?",
    "criteria": {
      "requiredAnalogy": "Một người thợ đang dở tay làm việc này phải ghi chép lại trạng thái ra sổ rồi dọn bàn sang làm việc khác",
      "bannedJargons": [
        "Context switch",
        "PCB Process Control Block",
        "Register saving",
        "CPU overhead",
        "Time slicing"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Context switch, PCB Process Control Block, Register saving, CPU overhead, Time slicing], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_009",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cơ chế Ngắt phần cứng (Hardware Interrupt)",
    "question": "Khi bạn gõ một phím trên bàn phím, CPU đang chạy vòng lặp nặng sẽ tạm dừng thế nào để xử lý ký tự đó? Cơ chế ngắt ngầm diễn ra ra sao?",
    "criteria": {
      "requiredAnalogy": "Chuông cửa reo làm gián đoạn người đang đọc sách để ra mở cửa rồi quay lại đọc tiếp đúng trang cũ",
      "bannedJargons": [
        "Interrupt request IRQ",
        "ISR Interrupt Service Routine",
        "Vector ngắt",
        "Polling"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Interrupt request IRQ, ISR Interrupt Service Routine, Vector ngắt, Polling], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_010",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Căn chỉnh bộ nhớ (Data Alignment & Padding)",
    "question": "Một struct chỉ gồm 1 biến char (1 byte) và 1 biến int (4 byte) nhưng tại sao `sizeof` lại ra 8 byte thay vì 5 byte? CPU ép kiểu bộ nhớ để làm gì?",
    "criteria": {
      "requiredAnalogy": "Thùng xe tải chia sẵn các khoang 4 ô, kiện hàng nhỏ 1 ô vẫn phải chiếm trọn khoang để bốc dỡ 1 lần",
      "bannedJargons": [
        "Data alignment",
        "Padding byte",
        "Word boundary",
        "Memory bus 64-bit"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Data alignment, Padding byte, Word boundary, Memory bus 64-bit], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_011",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tiến trình (Process) vs Luồng (Thread)",
    "question": "Nhiều người nói luồng nhẹ hơn tiến trình. Về mặt kiến trúc bộ nhớ, tiến trình và luồng chia sẻ những vùng nhớ nào và độc lập ở vùng nhớ nào?",
    "criteria": {
      "requiredAnalogy": "Các công nhân trong cùng một xưởng dùng chung kho bãi nhưng mỗi người có một bàn tay và sổ tay ghi chép riêng",
      "bannedJargons": [
        "Process",
        "Thread",
        "Shared memory",
        "Stack riêng",
        "Heap chung"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Process, Thread, Shared memory, Stack riêng, Heap chung], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_012",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Điều kiện tương tranh (Race Condition)",
    "question": "Hai luồng cùng chạy lệnh `counter++` 1000 lần, nhưng kết quả cuối cùng lại chỉ được 1500 thay vì 2000. Lỗi tranh chấp đọc-sửa-ghi diễn ra ở tầng vi xử lý thế nào?",
    "criteria": {
      "requiredAnalogy": "Hai người cùng nhìn thấy tài khoản còn 1 triệu và cùng rút tiền tại hai cây ATM trong cùng một giây",
      "bannedJargons": [
        "Race condition",
        "Critical section",
        "Atomic",
        "Read-modify-write",
        "Thread unsafety"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Race condition, Critical section, Atomic, Read-modify-write, Thread unsafety], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_013",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khóa chết (Deadlock)",
    "question": "Hệ thống bị treo cứng vô thời hạn vì Deadlock. Trình bày ngắn gọn kịch bản hai luồng giữ tài nguyên của nhau khiến cả hai cùng đứng im chờ đợi!",
    "criteria": {
      "requiredAnalogy": "Hai xe đi vào con hẻm hẹp đối đầu nhau, không xe nào chịu lùi lại nhường đường",
      "bannedJargons": [
        "Circular wait",
        "Hold and wait",
        "Mutual exclusion",
        "Coffman conditions"
      ],
      "rubricGuide": "Giải thích cơ chế của Khóa chết (Deadlock) bằng lời dễ hiểu. Liên hệ với hình ảnh “Hai xe đi vào con hẻm hẹp đối đầu nhau, không xe nào chịu lùi lại nhường đường” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_014",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khóa Mutex vs Semaphore",
    "question": "Khi nào lập trình viên dùng Mutex và khi nào bắt buộc phải dùng Semaphore đếm? Bản chất khác biệt quyền sở hữu chìa khóa ở đây là gì?",
    "criteria": {
      "requiredAnalogy": "Chìa khóa duy nhất của phòng vệ sinh ai vào thì cầm khóa so với số thẻ gửi xe cho phép tối đa 10 xe vào bãi",
      "bannedJargons": [
        "Counting semaphore",
        "Lock ownership",
        "Signaling",
        "Binary semaphore"
      ],
      "rubricGuide": "Giải thích cơ chế của Khóa Mutex vs Semaphore bằng lời dễ hiểu. Liên hệ với hình ảnh “Chìa khóa duy nhất của phòng vệ sinh ai vào thì cầm khóa so với số thẻ gửi xe cho phép tối đa 10 xe vào bãi” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_015",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khóa Lạc quan vs Bi quan (Optimistic vs Pessimistic Lock)",
    "question": "Trong ứng dụng đặt vé xem phim có 10.000 người tranh mua 100 vé, bạn chọn khóa Bi quan hay Lạc quan? Đánh đổi giữa chi phí khóa và xung đột giao dịch là gì?",
    "criteria": {
      "requiredAnalogy": "Khóa cửa cẩn thận trước khi làm việc so với việc cứ làm rồi lúc nộp bài mới kiểm tra xem có ai nộp trùng không",
      "bannedJargons": [
        "Pessimistic lock",
        "Optimistic lock",
        "Version column",
        "Row-level lock",
        "Collision"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Pessimistic lock, Optimistic lock, Version column, Row-level lock, Collision], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_016",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Lời gọi hệ thống (System Call)",
    "question": "Khi ứng dụng người dùng muốn ghi một tệp xuống ổ đĩa, tại sao không thể ghi trực tiếp mà phải chuyển từ User Mode sang Kernel Mode qua Syscall?",
    "criteria": {
      "requiredAnalogy": "Công dân muốn đóng dấu giấy tờ đất đai phải qua ô cửa hành chính của cơ quan công quyền thay vì tự tiện vào kho lục sổ",
      "bannedJargons": [
        "System call",
        "Ring 0",
        "Trap interrupt"
      ],
      "rubricGuide": "Giải thích cơ chế của Lời gọi hệ thống (System Call) bằng lời dễ hiểu. Liên hệ với hình ảnh “Công dân muốn đóng dấu giấy tờ đất đai phải qua ô cửa hành chính của cơ quan công quyền thay vì tự tiện vào kho lục sổ” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_017",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bể luồng (Thread Pool)",
    "question": "Tại sao máy chủ web không tạo luồng mới cho mỗi request đến mà phải duy trì Thread Pool cố định? Lợi ích tái sử dụng tài nguyên là gì?",
    "criteria": {
      "requiredAnalogy": "Biệt đội 10 tài xế trực sẵn thay vì mỗi lần có đơn hàng lại đi tuyển dụng ký hợp đồng với một tài xế mới",
      "bannedJargons": [
        "Worker thread",
        "Task queue",
        "Overhead khởi tạo",
        "Exhaustion"
      ],
      "rubricGuide": "Giải thích cơ chế của Bể luồng (Thread Pool) bằng lời dễ hiểu. Liên hệ với hình ảnh “Biệt đội 10 tài xế trực sẵn thay vì mỗi lần có đơn hàng lại đi tuyển dụng ký hợp đồng với một tài xế mới” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_018",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cơ chế Không đồng bộ (Async I/O & Event Loop)",
    "question": "Node.js chỉ chạy trên 1 luồng chính nhưng tại sao lại xử lý được hàng chục nghìn kết nối đồng thời? Cơ chế Event Loop đẩy tác vụ nặng đi đâu?",
    "criteria": {
      "requiredAnalogy": "Người phục vụ quán cà phê ghi order rồi chuyển ngay vào bếp rồi quay ra tiếp khách khác chứ không đứng chờ pha cà phê",
      "bannedJargons": [
        "Non-blocking I/O",
        "Epoll",
        "Libuv",
        "Callback queue"
      ],
      "rubricGuide": "Giải thích cơ chế của Cơ chế Không đồng bộ (Async I/O & Event Loop) bằng lời dễ hiểu. Liên hệ với hình ảnh “Người phục vụ quán cà phê ghi order rồi chuyển ngay vào bếp rồi quay ra tiếp khách khác chứ không đứng chờ pha cà phê” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_019",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tiến trình Zombie và Orphan",
    "question": "Tiến trình con kết thúc nhưng tiến trình cha không gọi hàm `wait()` thì biến thành Zombie. Zombie này chiếm tài nguyên gì trong bảng tiến trình của HĐH?",
    "criteria": {
      "requiredAnalogy": "Học sinh đã tốt nghiệp rời trường nhưng tên vẫn còn trong sổ điểm danh khiến giáo viên không thêm được học sinh mới",
      "bannedJargons": [
        "Zombie process",
        "Orphan process",
        "Process table",
        "PID exhaustion",
        "Wait syscall"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Zombie process, Orphan process, Process table, PID exhaustion, Wait syscall], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_020",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cơ chế Compare-And-Swap (CAS)",
    "question": "Lập trình không khóa (Lock-free) dùng lệnh nguyên tử CAS ở mức phần cứng. CPU so sánh giá trị cũ và ghi giá trị mới mà không cần khóa luồng ra sao?",
    "criteria": {
      "requiredAnalogy": "Đổi tiền với điều kiện tờ tiền cũ trên bàn phải đúng số seri đã ghi nhớ, nếu ai vừa tráo tiền thì thu tay về thử lại",
      "bannedJargons": [
        "Compare-and-swap",
        "Atomic instruction",
        "Hardware lock",
        "ABA problem"
      ],
      "rubricGuide": "Giải thích cơ chế của Cơ chế Compare-And-Swap (CAS) bằng lời dễ hiểu. Liên hệ với hình ảnh “Đổi tiền với điều kiện tờ tiền cũ trên bàn phải đúng số seri đã ghi nhớ, nếu ai vừa tráo tiền thì thu tay về thử lại” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_021",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bắt tay 3 bước TCP (3-Way Handshake)",
    "question": "Tại sao để thiết lập kết nối tin cậy thì hai máy bắt buộc phải bắt tay 3 bước SYN, SYN-ACK, ACK mà 2 bước là chưa đủ an toàn?",
    "criteria": {
      "requiredAnalogy": "Thử bộ đàm: 'Nghe rõ không?' - 'Nghe rõ, bạn nghe tôi không?' - 'Tôi nghe rõ, bắt đầu nói chuyện!'",
      "bannedJargons": [
        "Sequence number",
        "3-way handshake",
        "Full duplex"
      ],
      "rubricGuide": "Giải thích cơ chế của Bắt tay 3 bước TCP (3-Way Handshake) bằng lời dễ hiểu. Liên hệ với hình ảnh “Thử bộ đàm: 'Nghe rõ không?' - 'Nghe rõ, bạn nghe tôi không?' - 'Tôi nghe rõ, bắt đầu nói chuyện!'” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_022",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Giao thức TCP vs UDP",
    "question": "Tại sao các ứng dụng livestream hay game đối kháng trực tuyến chuộng UDP hơn TCP? Sự đánh đổi giữa kiểm tra toàn vẹn và độ trễ gói tin là gì?",
    "criteria": {
      "requiredAnalogy": "Bắn súng liên thanh không quan tâm đạn rơi đâu so với việc gửi thư bảo đảm có chữ ký người nhận từng lá",
      "bannedJargons": [
        "Retransmission",
        "Packet loss",
        "Checksum"
      ],
      "rubricGuide": "Giải thích cơ chế của Giao thức TCP vs UDP bằng lời dễ hiểu. Liên hệ với hình ảnh “Bắn súng liên thanh không quan tâm đạn rơi đâu so với việc gửi thư bảo đảm có chữ ký người nhận từng lá” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_023",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bắt tay bảo mật TLS/HTTPS (TLS Handshake)",
    "question": "Trình duyệt và máy chủ dùng mã hóa bất đối xứng để làm gì trong pha bắt tay TLS trước khi chuyển sang mã hóa đối xứng để truyền dữ liệu?",
    "criteria": {
      "requiredAnalogy": "Dùng ổ khóa công khai gửi chìa khóa két sắt an toàn cho nhau, rồi sau đó mở khóa két sắt làm việc nhanh hơn",
      "bannedJargons": [
        "TLS handshake",
        "Asymmetric encryption",
        "Symmetric key",
        "RSA",
        "Session key"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [TLS handshake, Asymmetric encryption, Symmetric key, RSA, Session key], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_024",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Phân giải tên miền DNS (DNS Resolution)",
    "question": "Khi gõ một URL vào trình duyệt, nếu máy tính chưa có cache, luồng truy vấn đệ quy từ Root DNS Server xuống Authoritative Server diễn ra thế nào?",
    "criteria": {
      "requiredAnalogy": "Hỏi đường qua từng cấp: hỏi bưu điện quốc gia chỉ về bưu điện tỉnh, tỉnh chỉ về huyện, huyện chỉ về số nhà",
      "bannedJargons": [
        "DNS resolution",
        "Root server",
        "TLD server",
        "Recursive query",
        "Authoritative DNS"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [DNS resolution, Root server, TLD server, Recursive query, Authoritative DNS], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_025",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Multiplexing trong HTTP/2 & HTTP/3",
    "question": "HTTP/1.1 bị nghẽn nghẽn đầu hàng (Head-of-Line Blocking) khi tải nhiều ảnh. HTTP/2 giải quyết bằng cách dồn nhiều luồng dữ liệu vào 1 kết nối TCP ra sao?",
    "criteria": {
      "requiredAnalogy": "Một đoàn tàu chở chung nhiều toa hàng đánh số thay vì mỗi kiện hàng phải thuê riêng một chuyến xe tải",
      "bannedJargons": [
        "Multiplexing",
        "Binary framing",
        "Stream ID",
        "QUIC UDP"
      ],
      "rubricGuide": "Giải thích cơ chế của Multiplexing trong HTTP/2 & HTTP/3 bằng lời dễ hiểu. Liên hệ với hình ảnh “Một đoàn tàu chở chung nhiều toa hàng đánh số thay vì mỗi kiện hàng phải thuê riêng một chuyến xe tải” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_026",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Giao tiếp WebSocket hai chiều",
    "question": "Tại sao ứng dụng chat thời gian thực không nên dùng HTTP Polling liên tục mà phải nâng cấp lên WebSocket? Bản chất kết nối socket mở liên tục là gì?",
    "criteria": {
      "requiredAnalogy": "Nhấc máy nối đường dây điện thoại nói chuyện trực tiếp thay vì cứ 5 giây lại chạy sang gõ cửa hỏi xem có tin mới không",
      "bannedJargons": [
        "Upgrade header",
        "Full-duplex socket",
        "Overhead"
      ],
      "rubricGuide": "Giải thích cơ chế của Giao tiếp WebSocket hai chiều bằng lời dễ hiểu. Liên hệ với hình ảnh “Nhấc máy nối đường dây điện thoại nói chuyện trực tiếp thay vì cứ 5 giây lại chạy sang gõ cửa hỏi xem có tin mới không” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_027",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Điều khiển tắc nghẽn TCP (Congestion Control)",
    "question": "Khi đường truyền mạng bị quá tải và rớt gói tin, thuật toán TCP giảm tốc độ bơm dữ liệu bằng cửa sổ trượt (Congestion Window) thế nào?",
    "criteria": {
      "requiredAnalogy": "Thấy đường bắt đầu tắc xe thì cảnh sát giao thông bóp hẹp làn xe vào cao tốc để tránh ùn ứ toàn tuyến",
      "bannedJargons": [
        "Slow start",
        "Fast retransmit",
        "TCP Reno",
        "AIMD"
      ],
      "rubricGuide": "Giải thích cơ chế của Điều khiển tắc nghẽn TCP (Congestion Control) bằng lời dễ hiểu. Liên hệ với hình ảnh “Thấy đường bắt đầu tắc xe thì cảnh sát giao thông bóp hẹp làn xe vào cao tốc để tránh ùn ứ toàn tuyến” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_028",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mạng phân phối nội dung CDN",
    "question": "Máy chủ gốc đặt tại Mỹ nhưng người dùng Việt Nam xem video tải cực nhanh. Các máy chủ Edge Server của CDN lưu trữ và phản hồi nội dung tĩnh ra sao?",
    "criteria": {
      "requiredAnalogy": "Mở các cửa hàng đại lý tạp hóa ở từng khu phố để người mua không phải chạy thẳng đến nhà máy sản xuất",
      "bannedJargons": [
        "Point of presence PoP",
        "Origin server",
        "Anycast routing"
      ],
      "rubricGuide": "Giải thích cơ chế của Mạng phân phối nội dung CDN bằng lời dễ hiểu. Liên hệ với hình ảnh “Mở các cửa hàng đại lý tạp hóa ở từng khu phố để người mua không phải chạy thẳng đến nhà máy sản xuất” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_029",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tường lửa kiểm tra gói tin (Firewall)",
    "question": "Tường lửa trạng thái (Stateful Firewall) khác gì tường lửa không trạng thái (Stateless)? Tại sao nó phân biệt được gói tin trả lời hợp lệ với đợt tấn công từ ngoài?",
    "criteria": {
      "requiredAnalogy": "Bảo vệ nhớ mặt người vừa đi ra ngoài mua đồ để cho vào lại mà không cần kiểm tra lại căn cước từ đầu",
      "bannedJargons": [
        "Stateful inspection",
        "Stateless firewall",
        "Connection tracking",
        "TCP flags",
        "IP table"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Stateful inspection, Stateless firewall, Connection tracking, TCP flags, IP table], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_030",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Giao thức phân giải địa chỉ ARP",
    "question": "Trong mạng nội bộ LAN, máy tính biết IP đích nhưng card mạng chỉ nói chuyện bằng địa chỉ MAC. Giao thức ARP gửi gói tin hỏi địa chỉ vật lý ra sao?",
    "criteria": {
      "requiredAnalogy": "Cầm loa phát thanh trong hội trường: 'Ai tên Nguyễn Văn A thì giơ tay lên cho tôi biết số ghế!'",
      "bannedJargons": [
        "ARP request",
        "Broadcast",
        "MAC address",
        "ARP table cache",
        "Unicast reply"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [ARP request, Broadcast, MAC address, ARP table cache, Unicast reply], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_031",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cấu trúc chỉ mục B-Tree trong SQL",
    "question": "Tại sao chỉ mục trong MySQL/PostgreSQL lại dùng cây B-Tree hoặc B+Tree chứ không dùng cây nhị phân BST? Số lượng tầng cây ảnh hưởng tới số lần đọc đĩa ra sao?",
    "criteria": {
      "requiredAnalogy": "Mục lục bách khoa toàn thư chia nhiều nhánh rẽ lớn giúp tìm trúng trang sách chỉ sau 3-4 lần lật",
      "bannedJargons": [
        "Binary search tree",
        "Branching factor",
        "Disk I/O seeks"
      ],
      "rubricGuide": "Giải thích cơ chế của Cấu trúc chỉ mục B-Tree trong SQL bằng lời dễ hiểu. Liên hệ với hình ảnh “Mục lục bách khoa toàn thư chia nhiều nhánh rẽ lớn giúp tìm trúng trang sách chỉ sau 3-4 lần lật” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_032",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tính chất ACID trong giao dịch CSDL",
    "question": "Khi chuyển tiền ngân hàng, nếu đang trừ tiền tài khoản A mà sập nguồn thì thuộc tính Nguyên tử (Atomicity) trong ACID hoàn tác dữ liệu thế nào?",
    "criteria": {
      "requiredAnalogy": "Đổi hàng tận tay: đưa tiền thì nhận bánh, nếu bánh rơi vỡ thì tiền phải trả lại nguyên vẹn không sứt mẻ",
      "bannedJargons": [
        "Rollback",
        "Commit",
        "Transaction log"
      ],
      "rubricGuide": "Giải thích cơ chế của Tính chất ACID trong giao dịch CSDL bằng lời dễ hiểu. Liên hệ với hình ảnh “Đổi hàng tận tay: đưa tiền thì nhận bánh, nếu bánh rơi vỡ thì tiền phải trả lại nguyên vẹn không sứt mẻ” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_033",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cấp độ cô lập giao dịch (Isolation Levels)",
    "question": "Hiện tượng Đọc dữ liệu rác (Dirty Read) và Đọc bóng ma (Phantom Read) xảy ra ở cấp độ cô lập nào? Bản chất xung đột đọc-ghi giữa các Transaction là gì?",
    "criteria": {
      "requiredAnalogy": "Nhìn trộm bài thi của bạn khi bạn chưa kịp nộp, sau đó bạn xóa đi sửa lại khiến mình chép phải đáp án sai",
      "bannedJargons": [
        "Read uncommitted",
        "Repeatable read",
        "Serializable"
      ],
      "rubricGuide": "Giải thích cơ chế của Cấp độ cô lập giao dịch (Isolation Levels) bằng lời dễ hiểu. Liên hệ với hình ảnh “Nhìn trộm bài thi của bạn khi bạn chưa kịp nộp, sau đó bạn xóa đi sửa lại khiến mình chép phải đáp án sai” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_034",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cơ chế MVCC trong PostgreSQL",
    "question": "Trong PostgreSQL, người đọc dữ liệu không bao giờ khóa người ghi dữ liệu. Cơ chế lưu trữ đa phiên bản dòng (MVCC) tạo bản sao dữ liệu mới ra sao?",
    "criteria": {
      "requiredAnalogy": "Chụp bức ảnh trạng thái cuốn sổ tại đúng thời điểm bắt đầu đọc để người khác viết tiếp vào trang mới mà không ảnh hưởng",
      "bannedJargons": [
        "xmin",
        "xmax",
        "Tuple version",
        "Vacuum cleanup"
      ],
      "rubricGuide": "Giải thích cơ chế của Cơ chế MVCC trong PostgreSQL bằng lời dễ hiểu. Liên hệ với hình ảnh “Chụp bức ảnh trạng thái cuốn sổ tại đúng thời điểm bắt đầu đọc để người khác viết tiếp vào trang mới mà không ảnh hưởng” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_035",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Nhật ký ghi trước (WAL - Write-Ahead Logging)",
    "question": "Tại sao cơ sở dữ liệu không ghi trực tiếp dữ liệu vào bảng chính trên ổ đĩa mà lại bắt buộc phải ghi tuần tự vào tệp WAL trước?",
    "criteria": {
      "requiredAnalogy": "Ghi nhanh biên lai vào cuốn sổ tay bỏ túi trước rồi cuối ngày mới thong thả chép vào sổ cái kế toán lớn",
      "bannedJargons": [
        "Write-Ahead Logging",
        "Sequential write",
        "Random I/O",
        "Crash recovery"
      ],
      "rubricGuide": "Giải thích cơ chế của Nhật ký ghi trước (WAL - Write-Ahead Logging) bằng lời dễ hiểu. Liên hệ với hình ảnh “Ghi nhanh biên lai vào cuốn sổ tay bỏ túi trước rồi cuối ngày mới thong thả chép vào sổ cái kế toán lớn” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_036",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "SQL Relational vs NoSQL Document",
    "question": "Khi nào một kỹ sư nên chọn CSDL Quan hệ nghiêm ngặt và khi nào nên chọn NoSQL Document? Sự đánh đổi giữa ràng buộc Schema và tốc độ mở rộng ngang là gì?",
    "criteria": {
      "requiredAnalogy": "Bảng tính Excel có hàng cột khuôn mẫu chặt chẽ so với tập kẹp hồ sơ chứa các tờ tài liệu tự do tùy biến",
      "bannedJargons": [
        "Relational DB",
        "Document store",
        "Schema migration",
        "Horizontal scaling"
      ],
      "rubricGuide": "Giải thích cơ chế của SQL Relational vs NoSQL Document bằng lời dễ hiểu. Liên hệ với hình ảnh “Bảng tính Excel có hàng cột khuôn mẫu chặt chẽ so với tập kẹp hồ sơ chứa các tờ tài liệu tự do tùy biến” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_037",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Phân mảnh CSDL (Database Sharding)",
    "question": "Một bảng chứa 1 tỷ bản ghi khiến server quá tải. Kỹ thuật Database Sharding chia nhỏ dữ liệu ra 10 server vật lý dựa trên Shard Key thế nào?",
    "criteria": {
      "requiredAnalogy": "Chia hồ sơ công dân thành nhiều tủ theo chữ cái đầu của họ để nhiều nhân viên cùng tra cứu một lúc",
      "bannedJargons": [
        "Horizontal partitioning",
        "Router proxy",
        "Cross-shard query"
      ],
      "rubricGuide": "Giải thích cơ chế của Phân mảnh CSDL (Database Sharding) bằng lời dễ hiểu. Liên hệ với hình ảnh “Chia hồ sơ công dân thành nhiều tủ theo chữ cái đầu của họ để nhiều nhân viên cùng tra cứu một lúc” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_038",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Sao chép CSDL & Độ trễ Replication Lag",
    "question": "Bạn vừa cập nhật mật khẩu trên node Master, nhưng ngay lập tức đăng nhập lại đọc từ node Slave thì bị báo sai mật khẩu. Hiện tượng Replication Lag này là gì?",
    "criteria": {
      "requiredAnalogy": "Tổng kho vừa xuất hàng nhưng người quản lý chi nhánh chưa nhận được điện thoại thông báo nên tưởng vẫn còn hàng",
      "bannedJargons": [
        "Master-slave",
        "Asynchronous replication",
        "Read replica",
        "Eventual consistency"
      ],
      "rubricGuide": "Giải thích cơ chế của Sao chép CSDL & Độ trễ Replication Lag bằng lời dễ hiểu. Liên hệ với hình ảnh “Tổng kho vừa xuất hàng nhưng người quản lý chi nhánh chưa nhận được điện thoại thông báo nên tưởng vẫn còn hàng” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_039",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Lưu trữ dạng LSM-Tree trong Cassandra/RocksDB",
    "question": "Tại sao các cơ sở dữ liệu ghi tốc độ cao lại dùng LSM-Tree (Log-Structured Merge-tree) thay vì B-Tree? Tối ưu ghi tuần tự trên đĩa ra sao?",
    "criteria": {
      "requiredAnalogy": "Ghi giấy note dán tạm lên bảng rồi định kỳ tổng hợp gom các tờ cùng chủ đề lại thành tệp sổ ngăn nắp",
      "bannedJargons": [
        "MemTable",
        "SSTable",
        "Compaction",
        "Sequential write"
      ],
      "rubricGuide": "Giải thích cơ chế của Lưu trữ dạng LSM-Tree trong Cassandra/RocksDB bằng lời dễ hiểu. Liên hệ với hình ảnh “Ghi giấy note dán tạm lên bảng rồi định kỳ tổng hợp gom các tờ cùng chủ đề lại thành tệp sổ ngăn nắp” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_040",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khóa ngoại và Ràng buộc toàn vẹn",
    "question": "Nhiều hệ thống triệu người dùng bỏ ràng buộc khóa ngoại (Foreign Keys) ở tầng CSDL và kiểm tra ở tầng code. Tại sao họ lại đánh đổi sự an toàn dữ liệu lấy hiệu năng?",
    "criteria": {
      "requiredAnalogy": "Không thuê bảo vệ đứng chặn cửa kiểm tra thẻ người ra vào từng bước để dòng người đi qua cửa nhanh hơn",
      "bannedJargons": [
        "Foreign key",
        "Cascading delete",
        "Referential integrity",
        "Locking overhead",
        "Application layer validation"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Foreign key, Cascading delete, Referential integrity, Locking overhead, Application layer validation], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_041",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bảng băm và Xử lý xung đột (Hash Table)",
    "question": "Bảng băm có thời gian tìm kiếm trung bình O(1). Nhưng nếu hai chìa khóa khác nhau băm ra cùng một vị trí ô nhớ (Collision) thì giải quyết bằng kỹ thuật gì?",
    "criteria": {
      "requiredAnalogy": "Nhiều người có cùng số ngăn tủ đồ thì xếp chung vào một hàng dài trong cùng ngăn đó",
      "bannedJargons": [
        "Hash collision",
        "Chaining linked list",
        "Open addressing",
        "Hash function",
        "Load factor"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Hash collision, Chaining linked list, Open addressing, Hash function, Load factor], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_042",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Độ phức tạp thuật toán Big-O",
    "question": "Khi kích thước dữ liệu tăng từ 1.000 lên 1.000.000 phần tử, thuật toán O(N) và thuật toán O(N^2) khác biệt nhau thế nào về thời gian thực thi?",
    "criteria": {
      "requiredAnalogy": "Đọc lần lượt từng trang sách so với việc mỗi trang sách lại phải so sánh với tất cả các trang còn lại",
      "bannedJargons": [
        "Big-O notation",
        "Time complexity",
        "Quadratic growth",
        "Polynomial",
        "Asymptotic analysis"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Big-O notation, Time complexity, Quadratic growth, Polynomial, Asymptotic analysis], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_043",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Sắp xếp QuickSort vs MergeSort",
    "question": "Cả hai đều có độ phức tạp O(N log N), tại sao trong thực tế QuickSort thường chạy nhanh hơn MergeSort nhưng MergeSort lại được chọn khi cần tính ổn định (Stable)?",
    "criteria": {
      "requiredAnalogy": "Chia bài thành hai phần nhỏ rồi dồn vào chỗ cũ so với việc phải trải thêm một chiếc bàn mới để ghép bài",
      "bannedJargons": [
        "QuickSort pivot",
        "MergeSort auxiliary memory",
        "Cache locality",
        "Stable sort",
        "O(N) space"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [QuickSort pivot, MergeSort auxiliary memory, Cache locality, Stable sort, O(N) space], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_044",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hàng đợi ưu tiên & Binary Heap",
    "question": "Làm thế nào một Binary Heap có thể luôn lấy ra phần tử lớn nhất trong thời gian O(1) và chèn phần tử mới trong thời gian O(log N)?",
    "criteria": {
      "requiredAnalogy": "Kim tự tháp xếp người đứng đầu ở đỉnh cao nhất, mỗi khi có người mới chỉ so tài với người cấp trên trực tiếp",
      "bannedJargons": [
        "Priority queue",
        "Heapify",
        "Complete binary tree"
      ],
      "rubricGuide": "Giải thích cơ chế của Hàng đợi ưu tiên & Binary Heap bằng lời dễ hiểu. Liên hệ với hình ảnh “Kim tự tháp xếp người đứng đầu ở đỉnh cao nhất, mỗi khi có người mới chỉ so tài với người cấp trên trực tiếp” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_045",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cây tiền tố Trie (Prefix Tree)",
    "question": "Tính năng gợi ý tự động hoàn thành từ (Autocomplete) của Google dựa trên cấu trúc cây Trie ra sao để tìm kiếm cực nhanh theo tiền tố?",
    "criteria": {
      "requiredAnalogy": "Cây gia phả các chữ cái ghép thành từ, đi theo từng nhánh chữ cái là tới từ cần tìm",
      "bannedJargons": [
        "Prefix tree",
        "Node transition",
        "Alphabet branch"
      ],
      "rubricGuide": "Giải thích cơ chế của Cây tiền tố Trie (Prefix Tree) bằng lời dễ hiểu. Liên hệ với hình ảnh “Cây gia phả các chữ cái ghép thành từ, đi theo từng nhánh chữ cái là tới từ cần tìm” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_046",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Thuật toán tìm đường ngắn nhất Dijkstra",
    "question": "Thuật toán Dijkstra tìm đường đi ngắn nhất trên bản đồ giao thông vận hành theo cơ chế tham lam (Greedy) thế nào mà không bỏ sót đường tối ưu?",
    "criteria": {
      "requiredAnalogy": "Vệt dầu loang trên mặt nước lan dần ra xung quanh, điểm nào chạm dầu trước thì đó là khoảng cách gần nhất",
      "bannedJargons": [
        "Greedy approach",
        "Relaxation",
        "Shortest path",
        "Edge weights"
      ],
      "rubricGuide": "Giải thích cơ chế của Thuật toán tìm đường ngắn nhất Dijkstra bằng lời dễ hiểu. Liên hệ với hình ảnh “Vệt dầu loang trên mặt nước lan dần ra xung quanh, điểm nào chạm dầu trước thì đó là khoảng cách gần nhất” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_047",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Quy hoạch động (Dynamic Programming)",
    "question": "Tại sao giải thuật đệ quy tính số Fibonacci thứ 50 lại chạy mất nhiều phút, nhưng dùng Quy hoạch động (Memoization) chỉ mất 1 phần nghìn giây?",
    "criteria": {
      "requiredAnalogy": "Làm tính nhẩm nếu đã ghi kết quả bài toán con ra nháp thì gặp lại chỉ việc đọc đáp án chứ không tính lại từ đầu",
      "bannedJargons": [
        "Dynamic programming",
        "Overlapping subproblems",
        "Optimal substructure",
        "Call stack"
      ],
      "rubricGuide": "Giải thích cơ chế của Quy hoạch động (Dynamic Programming) bằng lời dễ hiểu. Liên hệ với hình ảnh “Làm tính nhẩm nếu đã ghi kết quả bài toán con ra nháp thì gặp lại chỉ việc đọc đáp án chứ không tính lại từ đầu” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_048",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cây nhị phân cân bằng (Red-Black / AVL Tree)",
    "question": "Nếu chèn dữ liệu đã sắp xếp tăng dần vào cây nhị phân thông thường thì cây bị biến thành danh sách liên kết O(N). Cây tự cân bằng giải quyết bằng phép xoay cây thế nào?",
    "criteria": {
      "requiredAnalogy": "Chiếc cân đòn tự động nhấc nhánh dài sang nhánh ngắn để hai bên luôn giữ thế thăng bằng",
      "bannedJargons": [
        "Red-Black tree",
        "AVL tree",
        "Tree rotation",
        "Balanced tree",
        "Degenerate tree"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Red-Black tree, AVL tree, Tree rotation, Balanced tree, Degenerate tree], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_049",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Đồ thị (Ma trận kề vs Danh sách kề)",
    "question": "Mạng xã hội có 10 triệu người dùng, mỗi người kết bạn với 200 người. Tại sao lưu đồ thị bằng Danh sách kề lại tiết kiệm RAM gấp vạn lần Ma trận kề?",
    "criteria": {
      "requiredAnalogy": "Mỗi người ghi tên bạn bè vào danh bạ riêng thay vì lập bảng lưới khổng lồ hàng triệu dòng cột toàn ô trống",
      "bannedJargons": [
        "Adjacency matrix",
        "Adjacency list",
        "Sparse graph",
        "Space complexity O(V^2)",
        "Memory footprint"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Adjacency matrix, Adjacency list, Sparse graph, Space complexity O(V^2), Memory footprint], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_050",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bộ lọc xác suất Bloom Filter",
    "question": "Bộ lọc Bloom Filter kiểm tra cực nhanh xem một username có tồn tại hay không mà ngốn cực ít RAM. Cơ chế băm bit mảng và khả năng sai số dương (False Positive) là gì?",
    "criteria": {
      "requiredAnalogy": "Dùng vài chiếc lưới lọc mắt thưa: nếu con cá không lọt chiếc nào thì chắc chắn không có, nhưng nếu lọt thì chưa chắc chắn 100%",
      "bannedJargons": [
        "Bit array",
        "Hash functions",
        "Probabilistic data structure"
      ],
      "rubricGuide": "Giải thích cơ chế của Bộ lọc xác suất Bloom Filter bằng lời dễ hiểu. Liên hệ với hình ảnh “Dùng vài chiếc lưới lọc mắt thưa: nếu con cá không lọt chiếc nào thì chắc chắn không có, nhưng nếu lọt thì chưa chắc chắn 100%” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_051",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tính Đa hình và Bảng hàm ảo (vtable)",
    "question": "Khi gọi một phương thức đa hình qua con trỏ lớp cha trong C++, chương trình tìm đến đúng hàm của lớp con ở Runtime thông qua vtable và vptr thế nào?",
    "criteria": {
      "requiredAnalogy": "Danh thiếp có ghi bảng hướng dẫn số máy nhánh để máy tự bấm số chuyển tiếp cuộc gọi đến đúng người phụ trách",
      "bannedJargons": [
        "Virtual function",
        "Dynamic dispatch",
        "Late binding"
      ],
      "rubricGuide": "Giải thích cơ chế của Tính Đa hình và Bảng hàm ảo (vtable) bằng lời dễ hiểu. Liên hệ với hình ảnh “Danh thiếp có ghi bảng hướng dẫn số máy nhánh để máy tự bấm số chuyển tiếp cuộc gọi đến đúng người phụ trách” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_052",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kế thừa (Inheritance) vs Thành phần (Composition)",
    "question": "Tại sao các chuyên gia phần mềm luôn khuyên 'Ưu tiên Composition hơn Inheritance'? Việc kế thừa sâu nhiều tầng gây ra thảm họa gắn kết cứng (Tight Coupling) ra sao?",
    "criteria": {
      "requiredAnalogy": "Lắp ráp chiếc xe từ các phụ tùng độc lập thay vì đúc nguyên khối một chiếc xe gắn chặt không thể tháo rời",
      "bannedJargons": [
        "Is-a vs Has-a",
        "Fragile base class"
      ],
      "rubricGuide": "Giải thích cơ chế của Kế thừa (Inheritance) vs Thành phần (Composition) bằng lời dễ hiểu. Liên hệ với hình ảnh “Lắp ráp chiếc xe từ các phụ tùng độc lập thay vì đúc nguyên khối một chiếc xe gắn chặt không thể tháo rời” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_053",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Singleton Pattern & Đa luồng",
    "question": "Nhiều lập trình viên viết Singleton nhưng khi chạy đa luồng thì tạo ra 2 instance khác nhau. Kỹ thuật Double-Checked Locking giải quyết bài toán hiệu năng và an toàn luồng thế nào?",
    "criteria": {
      "requiredAnalogy": "Khóa cửa buồng bỏ phiếu: kiểm tra bên ngoài không ai mới bước vào khóa chốt trong để bỏ phiếu",
      "bannedJargons": [
        "Singleton pattern",
        "Thread safety",
        "Volatile keyword",
        "Lazy initialization"
      ],
      "rubricGuide": "Giải thích cơ chế của Singleton Pattern & Đa luồng bằng lời dễ hiểu. Liên hệ với hình ảnh “Khóa cửa buồng bỏ phiếu: kiểm tra bên ngoài không ai mới bước vào khóa chốt trong để bỏ phiếu” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_054",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Dependency Injection (DI & IoC)",
    "question": "Tại sao lớp nghiệp vụ không nên tự tạo `new DatabaseConnection()` bên trong nó mà phải được tiêm từ ngoài vào? Lợi ích khi viết Unit Test là gì?",
    "criteria": {
      "requiredAnalogy": "Thiết bị dùng cổng cắm điện tiêu chuẩn thay vì hàn chặt dây nguồn vào cột điện ngoài đường",
      "bannedJargons": [
        "Dependency injection",
        "Inversion of control IoC",
        "Coupling",
        "Mocking unit test",
        "Container"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Dependency injection, Inversion of control IoC, Coupling, Mocking unit test, Container], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_055",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Observer Pattern (Publish-Subscribe)",
    "question": "Khi trạng thái của đối tượng thay đổi, làm sao để thông báo cho hàng chục đối tượng khác mà không cần biết đối tượng đó là ai?",
    "criteria": {
      "requiredAnalogy": "Tòa soạn báo gửi ấn phẩm mới tới danh sách hòm thư của những người đã đăng ký theo dõi",
      "bannedJargons": [
        "Observer pattern",
        "Subject",
        "Publish subscribe",
        "Event listener",
        "Loose coupling"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Observer pattern, Subject, Publish subscribe, Event listener, Loose coupling], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_056",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Nguyên lý Đơn trách nhiệm (Single Responsibility)",
    "question": "Một class vừa đọc file, vừa validate dữ liệu, vừa ghi vào CSDL thì vi phạm nguyên lý Single Responsibility. Hậu quả khi cần sửa đổi hoặc mở rộng tính năng là gì?",
    "criteria": {
      "requiredAnalogy": "Một chiếc dao xếp đa năng làm được đủ thứ nhưng mỗi việc đều làm vụng về và hỏng một lưỡi là vứt cả con dao",
      "bannedJargons": [
        "SOLID",
        "God class",
        "Refactoring",
        "Cohesion"
      ],
      "rubricGuide": "Giải thích cơ chế của Nguyên lý Đơn trách nhiệm (Single Responsibility) bằng lời dễ hiểu. Liên hệ với hình ảnh “Một chiếc dao xếp đa năng làm được đủ thứ nhưng mỗi việc đều làm vụng về và hỏng một lưỡi là vứt cả con dao” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_057",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Nguyên lý Liskov Substitution (LSP)",
    "question": "Tại sao lớp `HinhVuong` kế thừa từ `HinhChuNhat` lại vi phạm nguyên lý Liskov khi hàm set chiều rộng vô tình làm đổi luôn chiều cao?",
    "criteria": {
      "requiredAnalogy": "Cắm một chiếc phích cắm đồ chơi vào ổ điện thật làm nổ cầu chì vì nó không hoạt động đúng chuẩn cam kết của phích cắm",
      "bannedJargons": [
        "Liskov substitution",
        "Subtype polymorphism",
        "Invariance",
        "Behavioral subtyping",
        "Contract violation"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Liskov substitution, Subtype polymorphism, Invariance, Behavioral subtyping, Contract violation], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_058",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Factory Method Pattern",
    "question": "Khi nào lập trình viên cần bọc việc khởi tạo đối tượng vào một Factory Method thay vì gọi hàm khởi tạo `new` trực tiếp trong mã nguồn?",
    "criteria": {
      "requiredAnalogy": "Đến tiệm pizza gọi món theo tên trên thực đơn để bếp tự chế biến bánh thay vì khách phải tự vào bếp nhào bột nướng bánh",
      "bannedJargons": [
        "Factory pattern",
        "Instantiation",
        "Coupling",
        "Polymorphism",
        "Encapsulation"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Factory pattern, Instantiation, Coupling, Polymorphism, Encapsulation], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_059",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Thu gom rác tự động (Garbage Collection)",
    "question": "Bộ thu gom rác trong Java hay V8 JavaScript dùng thuật toán Mark-and-Sweep. Nó bắt đầu quét từ GC Roots để phát hiện vùng nhớ mồ côi ra sao?",
    "criteria": {
      "requiredAnalogy": "Người dọn nhà đi từ cửa chính dán nhãn vào tất cả đồ đạc đang nối với nhau, đồ nào không dán nhãn sẽ bị vứt ra xe rác",
      "bannedJargons": [
        "Garbage collector",
        "Reachability",
        "Stop the world"
      ],
      "rubricGuide": "Giải thích cơ chế của Thu gom rác tự động (Garbage Collection) bằng lời dễ hiểu. Liên hệ với hình ảnh “Người dọn nhà đi từ cửa chính dán nhãn vào tất cả đồ đạc đang nối với nhau, đồ nào không dán nhãn sẽ bị vứt ra xe rác” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_060",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Adapter Pattern vs Decorator Pattern",
    "question": "Cả hai đều bọc đối tượng khác bên trong. Nhưng Adapter làm nhiệm vụ gì với giao diện, còn Decorator bổ sung điều gì cho hành vi của đối tượng?",
    "criteria": {
      "requiredAnalogy": "Đầu chuyển chân cắm điện 3 chấu sang 2 chấu so với việc mặc thêm áo khoác ấm cho cơ thể",
      "bannedJargons": [
        "Adapter pattern",
        "Decorator pattern",
        "Wrapper",
        "Interface incompatibility",
        "Dynamic extension"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Adapter pattern, Decorator pattern, Wrapper, Interface incompatibility, Dynamic extension], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_061",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Định lý CAP trong Hệ thống phân tán",
    "question": "Khi đường truyền mạng giữa 2 trung tâm dữ liệu bị đứt (Partition), tại sao hệ thống chỉ có thể chọn Tính nhất quán (Consistency) hoặc Tính sẵn sàng (Availability) mà không thể có cả hai?",
    "criteria": {
      "requiredAnalogy": "Hai chi nhánh mất liên lạc điện thoại: hoặc đóng cửa ngừng bán hàng, hoặc bán đại rồi chấp nhận có lúc bán hớ trùng hàng",
      "bannedJargons": [
        "CAP theorem",
        "Network partition",
        "Split-brain"
      ],
      "rubricGuide": "Giải thích cơ chế của Định lý CAP trong Hệ thống phân tán bằng lời dễ hiểu. Liên hệ với hình ảnh “Hai chi nhánh mất liên lạc điện thoại: hoặc đóng cửa ngừng bán hàng, hoặc bán đại rồi chấp nhận có lúc bán hớ trùng hàng” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_062",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hàng đợi thông điệp (Message Queue & Backpressure)",
    "question": "Khi có đợt Flash Sale triệu request ập tới, làm sao Message Queue (Kafka/RabbitMQ) bảo vệ các dịch vụ xử lý backend không bị sập nguồn vì nghẽn tải?",
    "criteria": {
      "requiredAnalogy": "Hồ chứa nước thủy điện xả nước điều hòa từ từ giúp hạ lưu không bị lũ quét làm vỡ đê",
      "bannedJargons": [
        "Backpressure",
        "Buffer",
        "Consumer lag"
      ],
      "rubricGuide": "Giải thích cơ chế của Hàng đợi thông điệp (Message Queue & Backpressure) bằng lời dễ hiểu. Liên hệ với hình ảnh “Hồ chứa nước thủy điện xả nước điều hòa từ từ giúp hạ lưu không bị lũ quét làm vỡ đê” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_063",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Microservices vs Monolith",
    "question": "Nhiều công ty vội vàng đập Monolith ra thành 50 Microservices rồi nếm quả đắng về độ trễ mạng và tính nhất quán phân tán. Đánh đổi kỹ thuật thực sự ở đây là gì?",
    "criteria": {
      "requiredAnalogy": "Một gia đình cùng nấu cơm trong một bếp so với việc mỗi món ăn phải đặt làm ở một nhà hàng khác nhau qua bưu điện",
      "bannedJargons": [
        "Network latency",
        "Distributed transaction",
        "IPC overhead"
      ],
      "rubricGuide": "Giải thích cơ chế của Microservices vs Monolith bằng lời dễ hiểu. Liên hệ với hình ảnh “Một gia đình cùng nấu cơm trong một bếp so với việc mỗi món ăn phải đặt làm ở một nhà hàng khác nhau qua bưu điện” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_064",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cân bằng tải (Consistent Hashing)",
    "question": "Khi một cụm Cache có 10 server, nếu 1 server bị chết, tại sao thuật toán băm thông thường `hash(key) % N` làm mất 90% cache, còn Consistent Hashing lại giữ được phần lớn dữ liệu?",
    "criteria": {
      "requiredAnalogy": "Xếp các bàn ăn thành một vòng tròn, người khách chỉ cần đi vòng theo chiều kim đồng hồ đến bàn gần nhất",
      "bannedJargons": [
        "Hash ring",
        "Virtual nodes",
        "Cache stampede",
        "Modulo hashing"
      ],
      "rubricGuide": "Giải thích cơ chế của Cân bằng tải (Consistent Hashing) bằng lời dễ hiểu. Liên hệ với hình ảnh “Xếp các bàn ăn thành một vòng tròn, người khách chỉ cần đi vòng theo chiều kim đồng hồ đến bàn gần nhất” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_065",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Đồng thuận phân tán Raft (Leader Election)",
    "question": "Làm thế nào một cụm server phân tán 5 node tự bầu ra được một Leader mới khi node Leader cũ bị đứt kết nối mạng mà không bị hiện tượng hai đầu gấu (Split-brain)?",
    "criteria": {
      "requiredAnalogy": "Cuộc bỏ phiếu quá bán của các ủy viên: ai nhận được trên 50% số phiếu ủng hộ đầu tiên sẽ trở thành tổ trưởng",
      "bannedJargons": [
        "Raft consensus",
        "Leader election",
        "Heartbeat timeout",
        "Quorum majority"
      ],
      "rubricGuide": "Giải thích cơ chế của Đồng thuận phân tán Raft (Leader Election) bằng lời dễ hiểu. Liên hệ với hình ảnh “Cuộc bỏ phiếu quá bán của các ủy viên: ai nhận được trên 50% số phiếu ủng hộ đầu tiên sẽ trở thành tổ trưởng” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_066",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Giới hạn tần suất gọi API (Rate Limiting: Token Bucket)",
    "question": "Thuật toán Thùng Token (Token Bucket) cho phép xử lý các đợt lưu lượng tăng vọt (Bursty Traffic) trong khi vẫn khống chế tốc độ trung bình thế nào?",
    "criteria": {
      "requiredAnalogy": "Chiếc thùng nhỏ liên tục được nhỏ giọt đồng xu, khách muốn vào cổng phải lấy một đồng xu từ thùng ra",
      "bannedJargons": [
        "Rate limiting",
        "Leaky bucket",
        "Burst capacity",
        "HTTP 429"
      ],
      "rubricGuide": "Giải thích cơ chế của Giới hạn tần suất gọi API (Rate Limiting: Token Bucket) bằng lời dễ hiểu. Liên hệ với hình ảnh “Chiếc thùng nhỏ liên tục được nhỏ giọt đồng xu, khách muốn vào cổng phải lấy một đồng xu từ thùng ra” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_067",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mẫu ngắt mạch (Circuit Breaker Pattern)",
    "question": "Khi một dịch vụ thanh toán bên thứ ba bị sập, Circuit Breaker ngắt kết nối (Open State) tức thì để bảo vệ máy chủ của bạn khỏi cạn kiệt tài nguyên ra sao?",
    "criteria": {
      "requiredAnalogy": "Cầu dao điện tự động nhảy ngắt nguồn khi trong nhà có thiết bị chập điện để bảo vệ cả mạng lưới",
      "bannedJargons": [
        "Fail-fast",
        "Fallback response",
        "Timeout cascade",
        "Half-open state"
      ],
      "rubricGuide": "Giải thích cơ chế của Mẫu ngắt mạch (Circuit Breaker Pattern) bằng lời dễ hiểu. Liên hệ với hình ảnh “Cầu dao điện tự động nhảy ngắt nguồn khi trong nhà có thiết bị chập điện để bảo vệ cả mạng lưới” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_068",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tính khả trùng lặp (Idempotency trong REST API)",
    "question": "Khách hàng bấm nút Thanh toán 3 lần do mạng lag. Thiết kế API Idempotent dùng Idempotency Key thế nào để tiền chỉ bị trừ đúng 1 lần duy nhất?",
    "criteria": {
      "requiredAnalogy": "Chiếc vé có mã vạch duy nhất: quét qua cổng lần đầu thì mở cửa, quét lần 2 máy chỉ báo vé đã qua cổng",
      "bannedJargons": [
        "Unique constraint",
        "Duplicate payment",
        "POST request idempotency",
        "Deduplication"
      ],
      "rubricGuide": "Giải thích cơ chế của Tính khả trùng lặp (Idempotency trong REST API) bằng lời dễ hiểu. Liên hệ với hình ảnh “Chiếc vé có mã vạch duy nhất: quét qua cổng lần đầu thì mở cửa, quét lần 2 máy chỉ báo vé đã qua cổng” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_069",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Khóa phân tán (Distributed Lock qua Redis)",
    "question": "Nhiều máy chủ cùng muốn thực thi một tác vụ định kỳ độc quyền. Thuật toán khóa phân tán trên Redis (SETNX with TTL) ngăn ngừa deadlock khi server giữ khóa bị sập ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc phòng họp có bảng cắm chìa khóa hẹn giờ: ai cắm chìa thì được dùng, nếu người đó ngất đi thì sau 5 phút khóa tự nhả",
      "bannedJargons": [
        "Distributed lock",
        "Redlock",
        "Lock expiration TTL",
        "Race condition"
      ],
      "rubricGuide": "Giải thích cơ chế của Khóa phân tán (Distributed Lock qua Redis) bằng lời dễ hiểu. Liên hệ với hình ảnh “Chiếc phòng họp có bảng cắm chìa khóa hẹn giờ: ai cắm chìa thì được dùng, nếu người đó ngất đi thì sau 5 phút khóa tự nhả” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_070",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kiến trúc CQRS & Event Sourcing",
    "question": "Tại sao các sàn giao dịch chứng khoán lại tách biệt đường ghi lệnh (Command) và đường đọc dữ liệu (Query), đồng thời lưu trạng thái dưới dạng chuỗi sự kiện?",
    "criteria": {
      "requiredAnalogy": "Sổ nhật ký giao dịch ngân hàng chỉ ghi chép từng lần nạp rút tiền, số dư tài khoản chỉ là phép cộng dồn tất cả nhật ký lại",
      "bannedJargons": [
        "CQRS",
        "Event sourcing",
        "Command and query",
        "Immutable log",
        "State projection"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [CQRS, Event sourcing, Command and query, Immutable log, State projection], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_071",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chiến lược Caching: Cache-Aside vs Write-Through",
    "question": "Khi cập nhật dữ liệu, ứng dụng nên xóa Cache trước hay cập nhật CSDL trước? Kịch bản nào dẫn tới dữ liệu trong Cache bị lệch pha vĩnh viễn với CSDL?",
    "criteria": {
      "requiredAnalogy": "Xóa tờ giấy ghi chú trên bảng để lần sau ai cần thì chép lại từ sổ cái thay vì tự sửa cả 2 nơi cùng lúc",
      "bannedJargons": [
        "Cache-aside",
        "Write-through",
        "Cache invalidation",
        "Stale data",
        "Race condition"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Cache-aside, Write-through, Cache invalidation, Stale data, Race condition], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_072",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hiện tượng Cache Stampede / Bão bộ nhớ đệm",
    "question": "Một khóa Cache chứa thông tin trang chủ vừa hết hạn (TTL) đúng lúc có 50.000 request ập đến. Toàn bộ request dội thẳng vào MySQL làm sập server theo cơ chế nào?",
    "criteria": {
      "requiredAnalogy": "Tấm rào chắn ở cửa vừa rút ra thì đám đông cùng lúc ùa qua đè bẹp nhân viên bán vé bên trong",
      "bannedJargons": [
        "Cache stampede",
        "Thundering herd",
        "Mutex lock on cache",
        "TTL expiration",
        "Database crash"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Cache stampede, Thundering herd, Mutex lock on cache, TTL expiration, Database crash], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_073",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hiện tượng Cache Penetration (Xuyên thủng Cache)",
    "question": "Hacker liên tục gửi request truy vấn các ID không tồn tại (-1, 99999999) khiến Cache luôn miss và database phải quét liên tục. Bạn chặn đứng bằng kỹ thuật gì?",
    "criteria": {
      "requiredAnalogy": "Gắn biển báo trước cửa 'Ở đây không có món này' để khách không phải đi vào tận bếp hỏi đầu bếp",
      "bannedJargons": [
        "Cache penetration",
        "Bloom filter",
        "Cache null value",
        "Key existence",
        "Denial of service"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Cache penetration, Bloom filter, Cache null value, Key existence, Denial of service], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_074",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Thuật toán giải phóng Cache: LRU vs LFU",
    "question": "Khi bộ nhớ RAM của Redis bị đầy, thuật toán LRU (Least Recently Used) dùng cấu trúc dữ liệu gì để đẩy phần tử lâu nhất không được đọc ra ngoài trong O(1)?",
    "criteria": {
      "requiredAnalogy": "Xếp đĩa thức ăn: đĩa nào vừa ăn xong để lên trên cùng, đĩa dưới đáy lâu ngày không ai đụng sẽ bị mang đi rửa bỏ",
      "bannedJargons": [
        "LRU cache",
        "LFU",
        "Doubly linked list",
        "Hash map",
        "Eviction policy"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [LRU cache, LFU, Doubly linked list, Hash map, Eviction policy], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_075",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Thời gian sống của dữ liệu (TTL)",
    "question": "Tại sao không nên đặt cùng một giá trị TTL cố định (ví dụ chính xác 60 phút) cho tất cả các bản ghi Cache mà phải thêm một độ lệch ngẫu nhiên (Jitter)?",
    "criteria": {
      "requiredAnalogy": "Tan học lệch giờ giữa các khối lớp để học sinh không ùa ra cổng cùng một giây gây kẹt cứng cổng trường",
      "bannedJargons": [
        "TTL Time to live",
        "Cache expiration",
        "Simultaneous expiry",
        "Random delta"
      ],
      "rubricGuide": "Giải thích cơ chế của Thời gian sống của dữ liệu (TTL) bằng lời dễ hiểu. Liên hệ với hình ảnh “Tan học lệch giờ giữa các khối lớp để học sinh không ùa ra cổng cùng một giây gây kẹt cứng cổng trường” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_076",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Nén dữ liệu truyền thông & Protobuf",
    "question": "Tại sao giao tiếp nội bộ giữa các microservices dùng Protocol Buffers (gRPC) lại truyền dữ liệu nhanh và tốn ít băng thông hơn JSON gấp nhiều lần?",
    "criteria": {
      "requiredAnalogy": "Gửi tin nhắn bằng mật mã nhị phân viết tắt gọn gàng thay vì viết một bức thư văn bản dài dòng có dấu phẩy ngoặc kép",
      "bannedJargons": [
        "Protobuf",
        "Binary serialization",
        "Payload size",
        "Schema compilation"
      ],
      "rubricGuide": "Giải thích cơ chế của Nén dữ liệu truyền thông & Protobuf bằng lời dễ hiểu. Liên hệ với hình ảnh “Gửi tin nhắn bằng mật mã nhị phân viết tắt gọn gàng thay vì viết một bức thư văn bản dài dòng có dấu phẩy ngoặc kép” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_077",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Vấn đề truy vấn N+1 (N+1 Query Problem)",
    "question": "Khi dùng các ORM như Hibernate hay Prisma, tại sao một lệnh lấy 100 bài viết kèm tên tác giả lại âm thầm bắn ra 101 câu lệnh SQL xuống database?",
    "criteria": {
      "requiredAnalogy": "Đi chợ mua 10 món đồ thì mỗi món lại bắt xe đi về một lần thay vì gom tất cả vào một giỏ hàng mua 1 chuyến",
      "bannedJargons": [
        "N+1 query",
        "ORM lazy loading",
        "Eager loading",
        "JOIN query",
        "Database roundtrip"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [N+1 query, ORM lazy loading, Eager loading, JOIN query, Database roundtrip], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_078",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Lập chỉ mục phủ (Covering Index)",
    "question": "Khi nào một câu lệnh `SELECT colA, colB FROM table WHERE colA = ?` đạt trạng thái Covering Index giúp database không cần chạm vào bảng dữ liệu chính?",
    "criteria": {
      "requiredAnalogy": "Thông tin cần tìm đã ghi đầy đủ ngay trên bìa cuốn sách, người đọc không cần lật vào các trang bên trong",
      "bannedJargons": [
        "Index-only scan",
        "Table lookup",
        "Clustered index",
        "I/O elimination"
      ],
      "rubricGuide": "Giải thích cơ chế của Lập chỉ mục phủ (Covering Index) bằng lời dễ hiểu. Liên hệ với hình ảnh “Thông tin cần tìm đã ghi đầy đủ ngay trên bìa cuốn sách, người đọc không cần lật vào các trang bên trong” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_079",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Phân vị độ trễ P99 và P99.9 (Tail Latency)",
    "question": "Độ trễ trung bình của API là 50ms nghe rất tốt, nhưng tại sao các kiến trúc sư hệ thống lại đặc biệt quan tâm đến chỉ số P99 = 2000ms?",
    "criteria": {
      "requiredAnalogy": "Bệnh viện khám bệnh trung bình 5 phút một người nhưng 1% ca bệnh nặng bị kẹt lại phòng cấp cứu suốt 3 tiếng",
      "bannedJargons": [
        "P99 latency",
        "Tail latency",
        "Percentile",
        "Average latency bias",
        "SLA violation"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [P99 latency, Tail latency, Percentile, Average latency bias, SLA violation], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_080",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Bộ nhớ đệm trang của nhân (Linux Page Cache)",
    "question": "Khi bạn ghi file bằng hàm `write()`, hệ điều hành không ghi ngay xuống đĩa cứng mà lưu vào Page Cache dưới dạng Dirty Pages. Lợi ích và rủi ro mất điện là gì?",
    "criteria": {
      "requiredAnalogy": "Viết nháp lên bảng tạm rồi để đó làm việc tiếp, nếu đột ngột mất điện trước khi kịp chép vào sổ thì trang nháp bay mất",
      "bannedJargons": [
        "fsync syscall",
        "Flush to disk",
        "Asynchronous I/O"
      ],
      "rubricGuide": "Giải thích cơ chế của Bộ nhớ đệm trang của nhân (Linux Page Cache) bằng lời dễ hiểu. Liên hệ với hình ảnh “Viết nháp lên bảng tạm rồi để đó làm việc tiếp, nếu đột ngột mất điện trước khi kịp chép vào sổ thì trang nháp bay mất” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_081",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tấn công tiêm nhiễm SQL (SQL Injection)",
    "question": "Hacker nhập chuỗi `' OR '1'='1` vào ô đăng nhập để vượt qua bảo mật. Kỹ thuật Prepared Statements tham số hóa câu truy vấn triệt tiêu lỗ hổng này ra sao?",
    "criteria": {
      "requiredAnalogy": "Bỏ bức thư vào phong bì niêm phong chuyển đi nguyên vẹn thay vì đọc to nội dung thư cho người khác chêm từ vào",
      "bannedJargons": [
        "SQL injection",
        "Prepared statement",
        "Parameterized query",
        "Input sanitization",
        "Syntax escape"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [SQL injection, Prepared statement, Parameterized query, Input sanitization, Syntax escape], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_082",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tấn công giả mạo yêu cầu (CSRF)",
    "question": "Lừa người dùng bấm vào một đường link độc hại khiến trình duyệt tự động gửi kèm Cookie phiên để chuyển tiền. Cơ chế SameSite Cookie bảo vệ ra sao?",
    "criteria": {
      "requiredAnalogy": "Kẻ gian lừa đóng dấu sẵn vào phong bì của bạn rồi gửi đi, giải pháp là yêu cầu mật mã bí mật dùng 1 lần trong từng phong bì",
      "bannedJargons": [
        "CSRF",
        "Cross-site request forgery",
        "Anti-CSRF token",
        "Session hijacking"
      ],
      "rubricGuide": "Giải thích cơ chế của Tấn công giả mạo yêu cầu (CSRF) bằng lời dễ hiểu. Liên hệ với hình ảnh “Kẻ gian lừa đóng dấu sẵn vào phong bì của bạn rồi gửi đi, giải pháp là yêu cầu mật mã bí mật dùng 1 lần trong từng phong bì” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_083",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tấn công chèn mã kịch bản (XSS)",
    "question": "Người dùng nhập mã độc `<script>stealCookie()</script>` vào ô bình luận bài viết. Khi hiển thị ra màn hình người khác, tại sao phải mã hóa thực thể HTML (Escape)?",
    "criteria": {
      "requiredAnalogy": "In dòng chữ chứa lệnh nguy hiểm thành bức tranh vô hại để người xem chỉ ngắm chứ không thể bấm nút kích hoạt",
      "bannedJargons": [
        "XSS",
        "Cross-site scripting",
        "DOM XSS",
        "HTML escaping",
        "Content Security Policy CSP"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [XSS, Cross-site scripting, DOM XSS, HTML escaping, Content Security Policy CSP], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_084",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tấn công tràn bộ đệm (Buffer Overflow)",
    "question": "Trong ngôn ngữ C, ghi một chuỗi 100 byte vào mảng khai báo 50 byte làm tràn dữ liệu đè lên địa chỉ quay về (Return Address) của Stack Frame thế nào?",
    "criteria": {
      "requiredAnalogy": "Rót nước tràn ly làm ướt tờ giấy ghi địa chỉ đường về nhà để bên cạnh, kẻ gian thay vào đó bằng địa chỉ nhà hắn",
      "bannedJargons": [
        "Buffer overflow",
        "Stack smashing",
        "Canary",
        "Memory corruption"
      ],
      "rubricGuide": "Giải thích cơ chế của Tấn công tràn bộ đệm (Buffer Overflow) bằng lời dễ hiểu. Liên hệ với hình ảnh “Rót nước tràn ly làm ướt tờ giấy ghi địa chỉ đường về nhà để bên cạnh, kẻ gian thay vào đó bằng địa chỉ nhà hắn” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_085",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Băm mật khẩu với Muối (Password Hashing with Salt)",
    "question": "Tại sao không bao giờ được dùng MD5 hay SHA256 thô để lưu mật khẩu người dùng mà bắt buộc phải thêm Salt và dùng các thuật toán chậm như Bcrypt/Argon2?",
    "criteria": {
      "requiredAnalogy": "Rắc thêm một nhúm hạt tiêu ngẫu nhiên vào món ăn khiến kẻ gian không thể dùng thực đơn có sẵn để đoán vị",
      "bannedJargons": [
        "Password salt",
        "Rainbow table",
        "Rainbow hash",
        "Key stretching"
      ],
      "rubricGuide": "Giải thích cơ chế của Băm mật khẩu với Muối (Password Hashing with Salt) bằng lời dễ hiểu. Liên hệ với hình ảnh “Rắc thêm một nhúm hạt tiêu ngẫu nhiên vào món ăn khiến kẻ gian không thể dùng thực đơn có sẵn để đoán vị” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_086",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tấn công từ chối dịch vụ (DDoS: SYN Flood)",
    "question": "Kẻ tấn công gửi hàng triệu gói tin SYN nhưng không bao giờ gửi lại gói ACK cuối cùng. Hàng đợi kết nối nửa mở (SYN Queue) của server bị tê liệt ra sao?",
    "criteria": {
      "requiredAnalogy": "Hàng trăm người cùng gọi điện đặt bàn ăn trong nhà hàng rồi cúp máy làm người khác không thể gọi điện đặt bàn được",
      "bannedJargons": [
        "SYN flood",
        "SYN cookies",
        "Half-open connection",
        "TCP backlog queue",
        "Denial of service"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [SYN flood, SYN cookies, Half-open connection, TCP backlog queue, Denial of service], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 45,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_087",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Phân quyền RBAC vs ABAC",
    "question": "Mô hình phân quyền theo vai trò (RBAC) bị hạn chế gì khi cần xét điều kiện 'Chỉ bác sĩ trực ca đêm mới được sửa hồ sơ bệnh án'? Mô hình ABAC giải quyết ra sao?",
    "criteria": {
      "requiredAnalogy": "Phát thẻ ra vào theo chức danh so với việc kiểm tra cả chức danh, thời gian và địa điểm trước khi mở cửa",
      "bannedJargons": [
        "Role-based",
        "Attribute-based",
        "Permission matrix"
      ],
      "rubricGuide": "Giải thích cơ chế của Phân quyền RBAC vs ABAC bằng lời dễ hiểu. Liên hệ với hình ảnh “Phát thẻ ra vào theo chức danh so với việc kiểm tra cả chức danh, thời gian và địa điểm trước khi mở cửa” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_088",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Xác thực phiên qua JWT (JSON Web Token)",
    "question": "JSON Web Token (JWT) là Stateless: máy chủ không lưu Session vào RAM hay CSDL nhưng vẫn xác minh được tính hợp lệ của token qua chữ ký số HMAC/RSA ra sao?",
    "criteria": {
      "requiredAnalogy": "Chiếc vé có đóng con dấu chống giả của trưởng ga, nhân viên soát vé chỉ cần soi dấu mà không cần gọi điện về ga trung tâm",
      "bannedJargons": [
        "HMAC SHA256",
        "Stateless session",
        "Cryptographic signature",
        "Payload tampered"
      ],
      "rubricGuide": "Giải thích cơ chế của Xác thực phiên qua JWT (JSON Web Token) bằng lời dễ hiểu. Liên hệ với hình ảnh “Chiếc vé có đóng con dấu chống giả của trưởng ga, nhân viên soát vé chỉ cần soi dấu mà không cần gọi điện về ga trung tâm” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_089",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tấn công trung gian (Man-in-the-Middle) & SSL Pinning",
    "question": "Ứng dụng mobile kết nối tới server ngân hàng. Kỹ thuật SSL Certificate Pinning ngăn chặn kẻ xấu cài chứng chỉ giả mạo vào thiết bị để nghe lén gói tin thế nào?",
    "criteria": {
      "requiredAnalogy": "Lưu sẵn dấu vân tay của đối tác tin cậy vào danh bạ, nếu người đưa thư có giấy giới thiệu nhưng sai vân tay thì tuyệt đối không mở cửa",
      "bannedJargons": [
        "Man-in-the-middle",
        "SSL pinning",
        "Certificate authority CA",
        "Proxy tool",
        "Traffic interception"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Man-in-the-middle, SSL pinning, Certificate authority CA, Proxy tool, Traffic interception], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_090",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Nguyên tắc quyền hạn tối thiểu (Least Privilege)",
    "question": "Tại sao container chạy web backend không bao giờ được cấp quyền root trên máy chủ Linux? Nếu hacker chiếm được vỏ shell thì hậu quả gì xảy ra?",
    "criteria": {
      "requiredAnalogy": "Chỉ đưa nhân viên phục vụ chìa khóa mở tủ đồ dùng chứ không đưa chìa khóa két sắt hay chìa khóa cửa chính tòa nhà",
      "bannedJargons": [
        "Least privilege",
        "Root access",
        "Privilege escalation",
        "Container breakout",
        "Security sandbox"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Least privilege, Root access, Privilege escalation, Container breakout, Security sandbox], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_091",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Ảo hóa máy ảo (VM) vs Container (Docker)",
    "question": "Máy ảo Virtual Machine chạy một hệ điều hành khách riêng biệt trên Hypervisor, còn Docker Container chia sẻ chung Linux Kernel của máy chủ. Khác biệt tài nguyên là gì?",
    "criteria": {
      "requiredAnalogy": "Xây từng ngôi nhà riêng có móng tường riêng so với việc thuê các căn hộ trong cùng một tòa chung cư dùng chung đường nước",
      "bannedJargons": [
        "Guest OS",
        "Linux namespaces",
        "Cgroups"
      ],
      "rubricGuide": "Giải thích cơ chế của Ảo hóa máy ảo (VM) vs Container (Docker) bằng lời dễ hiểu. Liên hệ với hình ảnh “Xây từng ngôi nhà riêng có móng tường riêng so với việc thuê các căn hộ trong cùng một tòa chung cư dùng chung đường nước” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_092",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Cơ chế lập lịch Pod trong Kubernetes",
    "question": "Khi bạn triển khai 1 Pod mới trong cụm Kubernetes, bộ lập lịch K8s Scheduler tính toán tài nguyên CPU/RAM và ràng buộc Affinity để chọn Node phù hợp thế nào?",
    "criteria": {
      "requiredAnalogy": "Người quản lý khách sạn nhìn sơ đồ các phòng còn giường trống và yêu cầu của khách để xếp phòng hợp lý nhất",
      "bannedJargons": [
        "Node affinity",
        "Resource requests",
        "Tolerations",
        "Pod placement"
      ],
      "rubricGuide": "Giải thích cơ chế của Cơ chế lập lịch Pod trong Kubernetes bằng lời dễ hiểu. Liên hệ với hình ảnh “Người quản lý khách sạn nhìn sơ đồ các phòng còn giường trống và yêu cầu của khách để xếp phòng hợp lý nhất” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_093",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Điện toán không máy chủ (Serverless: Cold Start)",
    "question": "Tại sao request đầu tiên gọi tới một hàm AWS Lambda hay Cloudflare Worker lại mất vài giây (Cold Start), nhưng các request tiếp theo lại phản hồi trong vài chục mili-giây?",
    "criteria": {
      "requiredAnalogy": "Bật bếp ga đun ấm nước lạnh từ đầu mất thời gian so với việc nước đã sôi sẵn chỉ cần rót vào phích",
      "bannedJargons": [
        "Serverless",
        "MicroVM initialization",
        "Container reuse"
      ],
      "rubricGuide": "Giải thích cơ chế của Điện toán không máy chủ (Serverless: Cold Start) bằng lời dễ hiểu. Liên hệ với hình ảnh “Bật bếp ga đun ấm nước lạnh từ đầu mất thời gian so với việc nước đã sôi sẵn chỉ cần rót vào phích” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_094",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Hạ tầng dưới dạng mã (Infrastructure as Code)",
    "question": "Thay vì vào giao diện web AWS bấm chuột tạo máy chủ, kỹ sư dùng Terraform để khai báo cấu hình. Lợi ích quản lý phiên bản và tính tái lập hạ tầng là gì?",
    "criteria": {
      "requiredAnalogy": "Bản vẽ thiết kế kiến trúc chuẩn xác có thể mang đi xây dựng 100 ngôi nhà giống hệt nhau ở bất kỳ đâu",
      "bannedJargons": [
        "Infrastructure as Code",
        "Declarative configuration",
        "Drift detection",
        "State file"
      ],
      "rubricGuide": "Giải thích cơ chế của Hạ tầng dưới dạng mã (Infrastructure as Code) bằng lời dễ hiểu. Liên hệ với hình ảnh “Bản vẽ thiết kế kiến trúc chuẩn xác có thể mang đi xây dựng 100 ngôi nhà giống hệt nhau ở bất kỳ đâu” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_095",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Tự động mở rộng quy mô (Horizontal Pod Autoscaling)",
    "question": "Khi lượng người dùng tăng đột biến làm CPU vượt ngưỡng 80%, bộ tự động co giãn Horizontal Autoscaler sinh thêm các bản sao Pod mới để chia sẻ tải ra sao?",
    "criteria": {
      "requiredAnalogy": "Thấy hành khách xếp hàng đông nghẽn bến xe, nhà xe lập tức điều thêm 5 chiếc xe buýt ra chạy tăng cường",
      "bannedJargons": [
        "Horizontal Pod Autoscaling",
        "HPA",
        "Metrics server",
        "Scale-out",
        "Threshold"
      ],
      "rubricGuide": "Giải thích đúng bản chất kỹ thuật bằng lăng kính phản biện của Thầy Tuấn (Giảng viên IT), tuyệt đối không dùng các từ cấm [Horizontal Pod Autoscaling, HPA, Metrics server, Scale-out, Threshold], sử dụng phép ẩn dụ trực quan và làm rõ cơ chế bản chất."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_096",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Mạng ảo VPC & Mạng con riêng tư (Private Subnet)",
    "question": "Tại sao máy chủ CSDL bắt buộc phải đặt trong Private Subnet không có IP công khai, và muốn ra ngoài Internet tải bản vá thì phải đi qua NAT Gateway?",
    "criteria": {
      "requiredAnalogy": "Kho chứa tiền đặt sâu trong phòng kín không có cửa ra đường lộ, muốn mua đồ dùng phải thông qua người bảo vệ trung gian",
      "bannedJargons": [
        "Virtual Private Cloud VPC",
        "Public IP",
        "Route table"
      ],
      "rubricGuide": "Giải thích cơ chế của Mạng ảo VPC & Mạng con riêng tư (Private Subnet) bằng lời dễ hiểu. Liên hệ với hình ảnh “Kho chứa tiền đặt sâu trong phòng kín không có cửa ra đường lộ, muốn mua đồ dùng phải thông qua người bảo vệ trung gian” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_097",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "3 Trụ cột Quan sát hệ thống (Observability)",
    "question": "Hệ thống phân tán bị lỗi ngắt quãng. Phân biệt vai trò của Số liệu đo lường (Metrics), Nhật ký vết (Logs) và Truy vết phân tán (Distributed Traces) khi gỡ lỗi!",
    "criteria": {
      "requiredAnalogy": "Đồng hồ đo tốc độ xe (Metrics), nhật ký hành trình ghi từng chặng (Logs), và định vị GPS ghi lại toàn bộ chuyến đi (Traces)",
      "bannedJargons": [
        "Observability",
        "Structured logging",
        "Distributed tracing",
        "OpenTelemetry"
      ],
      "rubricGuide": "Giải thích cơ chế của 3 Trụ cột Quan sát hệ thống (Observability) bằng lời dễ hiểu. Liên hệ với hình ảnh “Đồng hồ đo tốc độ xe (Metrics), nhật ký hành trình ghi từng chặng (Logs), và định vị GPS ghi lại toàn bộ chuyến đi (Traces)” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_098",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Lưu trữ khối (Block) vs Đối tượng (Object S3)",
    "question": "Tại sao không nên lưu hàng triệu file video, ảnh đại diện vào ổ cứng SSD của máy chủ mà phải đẩy sang Object Storage như AWS S3 hay Cloudflare R2?",
    "criteria": {
      "requiredAnalogy": "Gửi đồ đạc cồng kềnh vào kho gửi hàng chung có mã phiếu gửi thay vì nhét chật cứng tủ quần áo cá nhân trong phòng",
      "bannedJargons": [
        "Block storage",
        "IOPS",
        "Flat namespace metadata"
      ],
      "rubricGuide": "Giải thích cơ chế của Lưu trữ khối (Block) vs Đối tượng (Object S3) bằng lời dễ hiểu. Liên hệ với hình ảnh “Gửi đồ đạc cồng kềnh vào kho gửi hàng chung có mã phiếu gửi thay vì nhét chật cứng tủ quần áo cá nhân trong phòng” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "EASY",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_099",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Chiến lược triển khai Blue-Green vs Canary",
    "question": "Khi cập nhật phiên bản mới cho hệ thống hàng triệu người dùng, chiến lược Canary Deployment điều hướng 5% lượng truy cập thử nghiệm trước ra sao?",
    "criteria": {
      "requiredAnalogy": "Thả chú chim hoàng yến vào hầm mỏ trước để thử không khí độc, nếu an toàn mới cho toàn bộ đội thợ mỏ xuống làm việc",
      "bannedJargons": [
        "Blue-green deployment",
        "Traffic routing",
        "Rollback",
        "Zero-downtime"
      ],
      "rubricGuide": "Giải thích cơ chế của Chiến lược triển khai Blue-Green vs Canary bằng lời dễ hiểu. Liên hệ với hình ảnh “Thả chú chim hoàng yến vào hầm mỏ trước để thử không khí độc, nếu an toàn mới cho toàn bộ đội thợ mỏ xuống làm việc” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "MEDIUM",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "investor_100",
    "personaId": "investor",
    "personaName": "Thầy Tuấn (Giảng viên IT)",
    "topic": "Kiểm thử hỗn loạn (Chaos Engineering)",
    "question": "Các công ty công nghệ lớn như Netflix chủ động chạy công cụ ngắt ngẫu nhiên các máy chủ đang hoạt động (Chaos Monkey) trên môi trường Production để làm gì?",
    "criteria": {
      "requiredAnalogy": "Tập trận giả báo động cháy nổ bất ngờ để đảm bảo mọi người thuần thục lối thoát hiểm khi hỏa hoạn thật xảy ra",
      "bannedJargons": [
        "Chaos engineering",
        "Fault tolerance",
        "System resilience",
        "Blast radius"
      ],
      "rubricGuide": "Giải thích cơ chế của Kiểm thử hỗn loạn (Chaos Engineering) bằng lời dễ hiểu. Liên hệ với hình ảnh “Tập trận giả báo động cháy nổ bất ngờ để đảm bảo mọi người thuần thục lối thoát hiểm khi hỏa hoạn thật xảy ra” hoặc ví dụ tương đương. Nêu quan hệ nguyên nhân và kết quả, không chỉ nhắc lại tên thuật ngữ."
    },
    "difficulty": "HARD",
    "timeLimitSeconds": 60,
    "createdAt": "2026-11-15T08:00:00.000Z",
    "updatedAt": "2026-11-15T08:00:00.000Z"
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
