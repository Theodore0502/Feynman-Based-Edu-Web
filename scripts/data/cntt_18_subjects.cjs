/**
 * File: scripts/data/cntt_18_subjects.cjs
 * Danh mục 18 Môn Học Chuẩn Hóa & Bài Giảng Ngành Công Nghệ Thông Tin (EPU / D17CNPM4)
 */

const CNTT_18_SUBJECTS = [
  {
    id: "sub-math-advanced",
    slug: "toan-cao-cap",
    name: "Toán Cao Cấp (Giải Tích & Đại Số Tuyến Tính)",
    description: "Bao gồm: Toán cao cấp 1 [0101004545] & Toán cao cấp 2 [0101004546]. Ma trận, định thức, không gian vector, vi tích phân và tối ưu hóa giải thuật.",
    difficultyLevel: 2,
    orderIndex: 1,
    topicCount: 14,
    completedCount: 0
  },
  {
    id: "sub-discrete-math",
    slug: "toan-roi-rac",
    name: "Toán Rời Rạc",
    description: "Bao gồm: Toán rời rạc [0101004205]. Logic mệnh đề, logic vị từ, lý thuyết tập hợp, quan hệ tương đương, quy nạp, tổ hợp đếm, đồ thị và automata.",
    difficultyLevel: 2,
    orderIndex: 2,
    topicCount: 14,
    completedCount: 0
  },
  {
    id: "sub-prog-c",
    slug: "lap-trinh-c-cpp",
    name: "Lập Trình Ngôn Ngữ C/C++ (Cơ Bản & Nâng Cao)",
    description: "Bao gồm: Lập trình cơ bản [0101004548] & Lập trình C nâng cao [0101004290]. Cú pháp C/C++, con trỏ, cấp phát bộ nhớ động, struct và xử lý tệp tin.",
    difficultyLevel: 2,
    orderIndex: 3,
    topicCount: 12,
    completedCount: 0
  },
  {
    id: "sub-dsa",
    slug: "cau-truc-du-lieu-giai-thuat",
    name: "Cấu Trúc Dữ Liệu & Giải Thuật",
    description: "Bao gồm: Nhập môn CTDL&GT [0101004291] & CTDL&GT nâng cao [0101000146]. Big-O, danh sách liên kết, stack, queue, cây BST, đồ thị và quy hoạch động.",
    difficultyLevel: 3,
    orderIndex: 4,
    topicCount: 14,
    completedCount: 0
  },
  {
    id: "sub-db",
    slug: "co-so-du-lieu-sql",
    name: "Cơ Sở Dữ Liệu & Hệ Quản Trị SQL",
    description: "Bao gồm: Cơ sở dữ liệu [0101004744]. Mô hình quan hệ RDBMS, DDL/DML, truy vấn SELECT, phép JOIN, chuẩn hóa 1NF-3NF, giao dịch ACID và PostgreSQL.",
    difficultyLevel: 2,
    orderIndex: 5,
    topicCount: 15,
    completedCount: 0
  },
  {
    id: "sub-cs-os",
    slug: "kien-truc-may-tinh-he-dieu-hanh",
    name: "Kiến Trúc Máy Tính & Nguyên Lý Hệ Điều Hành",
    description: "Bao gồm: Kiến trúc máy tính [0101001178], Nguyên lý hệ điều hành [0101001830] & Lập trình hệ thống [0101001427]. CPU, bộ nhớ ảo, luồng và Linux calls.",
    difficultyLevel: 3,
    orderIndex: 6,
    topicCount: 13,
    completedCount: 0
  },
  {
    id: "sub-networks",
    slug: "mang-may-tinh-truyen-thong",
    name: "Mạng Máy Tính & Thiết Bị Mạng",
    description: "Bao gồm: Mạng máy tính [0101001640] & Thiết bị mạng [0101002563]. Mô hình OSI/TCP-IP, chia mạng con CIDR, giao thức TCP/UDP, DNS, định tuyến Router/Switch.",
    difficultyLevel: 2,
    orderIndex: 7,
    topicCount: 14,
    completedCount: 0
  },
  {
    id: "sub-prog-oop",
    slug: "lap-trinh-huong-doi-tuong-oop",
    name: "Lập Trình Hướng Đối Tượng (OOP) & Phân Tích Thiết Kế",
    description: "Bao gồm: Nguyên lý OOP [0101001841] & Phân tích thiết kế hướng đối tượng [0101001995]. Đóng gói, kế thừa, đa hình, trừu tượng, UML và Design Patterns.",
    difficultyLevel: 2,
    orderIndex: 8,
    topicCount: 12,
    completedCount: 0
  },
  {
    id: "sub-it-web",
    slug: "lap-trinh-web-fullstack",
    name: "Phát Triển Ứng Dụng Web & API (Fullstack Web)",
    description: "Bao gồm: Cơ sở lập trình Web [0101004745], Lập trình web nâng cao [0101004754] & Web an toàn [0101002033]. React UI, Node.js API, Prisma và Next.js SSR.",
    difficultyLevel: 2,
    orderIndex: 9,
    topicCount: 14,
    completedCount: 0
  },
  {
    id: "sub-it-cloud",
    slug: "dien-toan-dam-may-cloud",
    name: "Điện Toán Đám Mây & Hệ Phân Tán",
    description: "Bao gồm: Công nghệ điện toán đám mây [0101004746] & Hệ phân tán [0101000863]. AWS EC2, S3, Docker, Kubernetes, Serverless và kiến trúc phân tán.",
    difficultyLevel: 3,
    orderIndex: 10,
    topicCount: 14,
    completedCount: 0
  },
  {
    id: "sub-se-software",
    slug: "cong-nghe-phan-mem-kiem-thu",
    name: "Công Nghệ Phần Mềm & Kiểm Thử Chất Lượng",
    description: "Bao gồm: Công nghệ phần mềm [0101000325], Kiểm thử PM [0101001132] & Phần mềm mã nguồn mở [0101001957]. Quy trình SDLC, Agile/Scrum và Unit/E2E Testing.",
    difficultyLevel: 2,
    orderIndex: 11,
    topicCount: 12,
    completedCount: 0
  },
  {
    id: "sub-it-security",
    slug: "an-toan-thong-tin-cybersecurity",
    name: "An Toàn Thông Tin & An Ninh Mạng",
    description: "Bao gồm: Nhập môn An toàn và bảo mật thông tin [0101001877]. Tam giác CIA, mã hóa AES/RSA, chữ ký số, phòng thủ SQLi, XSS, CSRF và DDoS.",
    difficultyLevel: 2,
    orderIndex: 12,
    topicCount: 13,
    completedCount: 0
  },
  {
    id: "sub-prog-python",
    slug: "lap-trinh-python-kich-ban",
    name: "Lập Trình Python & Ngôn Ngữ Kịch Bản",
    description: "Bao gồm: Ngôn ngữ lập trình python [0101003881] & Ngôn ngữ kịch bản [0101004757]. Cú pháp ES6+, tự động hóa kịch bản hệ thống, cào dữ liệu và thư viện chuẩn.",
    difficultyLevel: 1,
    orderIndex: 13,
    topicCount: 12,
    completedCount: 0
  },
  {
    id: "sub-prog-enterprise",
    slug: "lap-trinh-java-dotnet",
    name: "Lập Trình Nền Tảng Doanh Nghiệp (Java & .NET)",
    description: "Bao gồm: Lập trình Java [0101001436] & Lập trình .NET [0101004755]. Java Core, Spring Boot, ngôn ngữ C#, .NET Core và kiến trúc ứng dụng đa tầng.",
    difficultyLevel: 3,
    orderIndex: 14,
    topicCount: 13,
    completedCount: 0
  },
  {
    id: "sub-cs-ai-ml",
    slug: "tri-tue-nhan-tao-machine-learning",
    name: "Trí Tuệ Nhân Tạo & Học Máy (AI & Machine Learning)",
    description: "Bao gồm: Trí tuệ nhân tạo [0101004758], Học máy cơ bản [0101004750] & Học máy nâng cao [0101004295]. Hồi quy, phân loại SVM, K-Means và mạng Deep Learning.",
    difficultyLevel: 3,
    orderIndex: 15,
    topicCount: 14,
    completedCount: 0
  },
  {
    id: "sub-mobile-dev",
    slug: "lap-trinh-thiet-bi-di-dong",
    name: "Phát Triển Ứng Dụng Di Động (Mobile App Development)",
    description: "Bao gồm: Lập trình trên thiết bị di động [0101004294]. Vòng đời ứng dụng Mobile, lập trình đa nền tảng React Native/Flutter, SQLite và tích hợp API.",
    difficultyLevel: 2,
    orderIndex: 16,
    topicCount: 12,
    completedCount: 0
  },
  {
    id: "sub-data-analytics",
    slug: "phan-tich-truc-quan-hoa-du-lieu",
    name: "Phân Tích & Trực Quan Hóa Dữ Liệu (Data Analytics)",
    description: "Bao gồm: Phân tích và trực quan hóa dữ liệu [0101004759]. Xử lý dữ liệu với Pandas/NumPy, vẽ biểu đồ Matplotlib/Seaborn/PowerBI và trích xuất Insight.",
    difficultyLevel: 2,
    orderIndex: 17,
    topicCount: 12,
    completedCount: 0
  },
  {
    id: "sub-emerging-tech",
    slug: "cong-nghe-moi-iot-blockchain-vision",
    name: "Công Nghệ Mới: IoT, Xử Lý Ảnh & Blockchain",
    description: "Bao gồm: Hệ thống IoT [0101004861], Nhập môn xử lý ảnh [0101001901] & Lập trình Blockchain [0101004753]. Giao thức MQTT, OpenCV, đồng thuận và Smart Contract.",
    difficultyLevel: 3,
    orderIndex: 18,
    topicCount: 13,
    completedCount: 0
  }
];

module.exports = { CNTT_18_SUBJECTS };

