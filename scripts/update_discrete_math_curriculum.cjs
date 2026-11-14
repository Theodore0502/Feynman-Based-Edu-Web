const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = "https://gvhxqjoggnoyijtguvxb.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const NEW_22_LECTURES = [
  {
    id: "top-toan-roi-rac-01",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Ma Trận & Các Phép Toán Cơ Bản Trong Không Gian Số",
    slug: "toan-roi-rac-1",
    summary: "Bài học 'Ma Trận & Các Phép Toán Cơ Bản Trong Không Gian Số' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Nền tảng biểu diễn bảng số liệu đa chiều, các phép toán biến đổi ma trận và ứng dụng thực tiễn trong đồ họa máy tính, xử lý ảnh và mạng neural học sâu.",
    difficultyLevel: 1,
    orderIndex: 1,
    estimatedReadingMinutes: 10,
    requiredConcepts: [
      "Ma trận (Matrix)",
      "Phép cộng & trừ ma trận",
      "Phép nhân ma trận",
      "Ma trận chuyển vị (Transpose)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-02",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Định Thức & Nghịch Đảo Ma Trận (Gauss-Jordan Elimination)",
    slug: "toan-roi-rac-2",
    summary: "Bài học 'Định Thức & Nghịch Đảo Ma Trận' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Nghiên cứu điều kiện khả nghịch của ma trận, thuật toán khử Gauss giải hệ phương trình tuyến tính và tính thể tích biến đổi không gian.",
    difficultyLevel: 1,
    orderIndex: 2,
    estimatedReadingMinutes: 11,
    requiredConcepts: [
      "Định thức (Determinant)",
      "Ma trận nghịch đảo (Inverse Matrix)",
      "Phép khử Gauss-Jordan",
      "Hệ phương trình tuyến tính"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-03",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Không Gian Vector, Độc Lập Tuyến Tính & Hệ Cơ Sở",
    slug: "toan-roi-rac-3",
    summary: "Bài học 'Không Gian Vector, Độc Lập Tuyến Tính & Hệ Cơ Sở' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Bản chất trừu tượng của không gian đa chiều, cơ sở biểu diễn vector và phép chiếu trực giao trong không gian số.",
    difficultyLevel: 1,
    orderIndex: 3,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Vector không gian",
      "Tổ hợp tuyến tính",
      "Độc lập tuyến tính",
      "Cơ sở & Số chiều (Basis & Dimension)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-04",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Trị Riêng (Eigenvalues) & Vector Riêng (Eigenvectors)",
    slug: "toan-roi-rac-4",
    summary: "Bài học 'Trị Riêng & Vector Riêng' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Khám phá các trục hướng bất biến dưới phép biến đổi tuyến tính, ứng dụng giảm chiều dữ liệu PCA và thuật toán xếp hạng trang web PageRank của Google.",
    difficultyLevel: 2,
    orderIndex: 4,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Trị riêng (Eigenvalues)",
      "Vector riêng (Eigenvectors)",
      "Phương trình đặc trưng",
      "Ứng dụng PCA & PageRank"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-05",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Giới Hạn Hàm Số & Tốc Độ Tăng Trưởng (Định Nghĩa Big-O)",
    slug: "toan-roi-rac-5",
    summary: "Bài học 'Giới Hạn Hàm Số & Tốc Độ Tăng Trưởng' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Xây dựng nền tảng giải tích về giới hạn, tính liên tục của hàm số và cách toán học định lượng tốc độ tiệm cận của giải thuật.",
    difficultyLevel: 1,
    orderIndex: 5,
    estimatedReadingMinutes: 10,
    requiredConcepts: [
      "Giới hạn hàm số (Limit)",
      "Tính liên tục",
      "Hành vi tiệm cận",
      "Ký hiệu Big-O trong toán học"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-06",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Đạo Hàm, Gradient Vector & Quy Tắc Lan Truyền (Chain Rule)",
    slug: "toan-roi-rac-6",
    summary: "Bài học 'Đạo Hàm, Gradient Vector & Quy Tắc Lan Truyền' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Ý nghĩa hình học của độ dốc và hướng dốc cực đại, quy tắc chuỗi làm nền móng cho thuật toán lan truyền ngược (Backpropagation) trong AI.",
    difficultyLevel: 1,
    orderIndex: 6,
    estimatedReadingMinutes: 11,
    requiredConcepts: [
      "Đạo hàm bậc nhất",
      "Đạo hàm riêng (Partial Derivative)",
      "Vector Gradient",
      "Quy tắc chuỗi (Chain Rule)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-07",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Phương Pháp Hạ Gradient (Gradient Descent) Trong Tối Ưu Hóa",
    slug: "toan-roi-rac-7",
    summary: "Bài học 'Phương Pháp Hạ Gradient Trong Tối Ưu Hóa' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Thuật toán tối ưu hóa lặp từng bước theo hướng ngược gradient để tìm điểm cực tiểu của hàm số sai số trong khoa học dữ liệu.",
    difficultyLevel: 2,
    orderIndex: 7,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Hàm mất mát (Loss Function)",
      "Tốc độ học (Learning Rate)",
      "Gradient Descent",
      "Hàm lồi (Convex Optimization)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-08",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Tích Phân & Ứng Dụng Trong Tính Toán Phân Phối Dữ Liệu",
    slug: "toan-roi-rac-8",
    summary: "Bài học 'Tích Phân & Ứng Dụng Trong Tính Toán Phân Phối Dữ Liệu' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Tổng Riemann tích lũy diện tích liên tục và cầu nối tính toán xác suất, kỳ vọng của các biến ngẫu nhiên liên tục.",
    difficultyLevel: 2,
    orderIndex: 8,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Tích phân xác định",
      "Diện tích dưới đường cong",
      "Hàm mật độ xác suất (PDF)",
      "Kỳ vọng toán học (Expectation)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-09",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Logic Mệnh Đề, Bảng Chân Trị & Phép Tương Đương Logic",
    slug: "toan-roi-rac-9",
    summary: "Bài học 'Logic Mệnh Đề, Bảng Chân Trị & Phép Tương Đương Logic' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Quy luật tư duy nhị phân đúng/sai, xây dựng bảng chân trị và các luật De Morgan áp dụng trực tiếp vào câu lệnh rẽ nhánh if-else.",
    difficultyLevel: 1,
    orderIndex: 9,
    estimatedReadingMinutes: 10,
    requiredConcepts: [
      "Mệnh đề chân trị",
      "Phép toán AND / OR / NOT",
      "Phép kéo theo (P → Q)",
      "Tương đương logic (≡)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-10",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Logic Vị Từ & Lượng Từ Phổ Dụng (∀, ∃)",
    slug: "toan-roi-rac-10",
    summary: "Bài học 'Logic Vị Từ & Lượng Từ Phổ Dụng' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Mở rộng logic mệnh đề thành logic vị từ có tham số biến, quy tắc phát biểu điều kiện toàn thể và tồn tại trong kiểm thử phần mềm.",
    difficultyLevel: 1,
    orderIndex: 10,
    estimatedReadingMinutes: 11,
    requiredConcepts: [
      "Vị từ P(x)",
      "Lượng từ với mọi (∀)",
      "Lượng từ tồn tại (∃)",
      "Phủ định lượng từ"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-11",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Lý Thuyết Tập Hợp & Các Phép Toán Cơ Bản",
    slug: "toan-roi-rac-11",
    summary: "Bài học 'Lý Thuyết Tập Hợp & Các Phép Toán Cơ Bản' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Khái niệm tập hợp, biểu đồ Venn trực quan và tích Descartes làm cơ sở lý thuyết cho phép nối bảng JOIN trong cơ sở dữ liệu quan hệ.",
    difficultyLevel: 1,
    orderIndex: 11,
    estimatedReadingMinutes: 10,
    requiredConcepts: [
      "Tập hợp & Phần tử",
      "Phép hợp (Union) & giao (Intersection)",
      "Hiệu tập hợp & Phần bù",
      "Tích Descartes (Cartesian Product)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-12",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Quan Hệ Tương Đương & Quan Hệ Thứ Tự (Poset)",
    slug: "toan-roi-rac-12",
    summary: "Bài học 'Quan Hệ Tương Đương & Quan Hệ Thứ Tự' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Phân loại cấu trúc dữ liệu theo lớp tương đương và mô hình hóa thứ tự ưu tiên công việc (Topology Sort) bằng tập sắp thứ tự bộ phận.",
    difficultyLevel: 2,
    orderIndex: 12,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Tính phản xạ, đối xứng, bắc cầu",
      "Quan hệ tương đương & Lớp tương đương",
      "Quan hệ thứ tự bộ phận (Poset)",
      "Biểu đồ Hasse"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-13",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Ánh Xạ, Đơn Ánh, Toàn Ánh & Hàm Ngược (Bijections)",
    slug: "toan-roi-rac-13",
    summary: "Bài học 'Ánh Xạ, Đơn Ánh, Toàn Ánh & Hàm Ngược' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Bản chất phép biến đổi giữa hai tập hợp, điều kiện khả nghịch và ứng dụng song ánh trong mật mã học đối xứng và bảng băm phân tán.",
    difficultyLevel: 1,
    orderIndex: 13,
    estimatedReadingMinutes: 11,
    requiredConcepts: [
      "Ánh xạ (Function)",
      "Đơn ánh (Injective)",
      "Toàn ánh (Surjective)",
      "Song ánh & Hàm ngược (Bijection)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-14",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Phương Pháp Chứng Minh Quy Nạp Toán Học (Induction)",
    slug: "toan-roi-rac-14",
    summary: "Bài học 'Phương Pháp Chứng Minh Quy Nạp Toán Học' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Cơ chế hiệu ứng domino toán học, kỹ thuật chứng minh tính đúng đắn của thuật toán đệ quy và cấu trúc dữ liệu phân cấp.",
    difficultyLevel: 2,
    orderIndex: 14,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Bước cơ sở (Base Step)",
      "Giả thiết quy nạp (Inductive Hypothesis)",
      "Bước quy nạp (Inductive Step)",
      "Quy nạp mạnh (Strong Induction)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-15",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Nguyên Lý Đếm, Hoán Vị, Chỉnh Hợp & Tổ Hợp",
    slug: "toan-roi-rac-15",
    summary: "Bài học 'Nguyên Lý Đếm, Hoán Vị, Chỉnh Hợp & Tổ Hợp' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Kỹ thuật đếm số lượng trạng thái, không gian khả năng và ước lượng kích thước bài toán tổ hợp trong lập trình thi đấu.",
    difficultyLevel: 1,
    orderIndex: 15,
    estimatedReadingMinutes: 11,
    requiredConcepts: [
      "Quy tắc cộng & nhân",
      "Hoán vị (Permutation)",
      "Chỉnh hợp (Arrangement)",
      "Tổ hợp (Combination) & Nhị thức Newton"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-16",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Nguyên Lý Dirichlet (Pigeonhole) & Phương Trình Sai Phân",
    slug: "toan-roi-rac-16",
    summary: "Bài học 'Nguyên Lý Dirichlet & Phương Trình Sai Phân' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Chứng minh sự tồn tại xung đột dữ liệu (Hash collision) và giải hệ thức truy hồi để tính độ phức tạp thời gian của hàm đệ quy.",
    difficultyLevel: 2,
    orderIndex: 16,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Nguyên lý lồng chim Dirichlet",
      "Hệ thức truy hồi tuyến tính",
      "Phương trình đặc trưng sai phân",
      "Dãy số Fibonacci & Đệ quy"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-17",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Đại Số Boole & Tối Thiểu Hóa Mạch Logic (Karnaugh Map)",
    slug: "toan-roi-rac-17",
    summary: "Bài học 'Đại Số Boole & Tối Thiểu Hóa Mạch Logic' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Biến đổi hàm đại số Boole, phương pháp khoanh nhóm ô trên bìa Karnaugh để thiết kế mạch điện tử tối giản nhất.",
    difficultyLevel: 2,
    orderIndex: 17,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Đại số Boole",
      "Dạng chuẩn tắc DNF/CNF",
      "Bìa Karnaugh (K-Map)",
      "Tối ưu hóa mạch logic số"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-18",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Nhập Môn Lý Thuyết Đồ Thị & Biểu Diễn Đồ Thị Trong Bộ Nhớ",
    slug: "toan-roi-rac-18",
    summary: "Bài học 'Nhập Môn Lý Thuyết Đồ Thị & Biểu Diễn Đồ Thị' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Mô hình hóa mạng xã hội, mạng máy tính và so sánh chi phí bộ nhớ giữa ma trận kề và danh sách kề trong giải thuật.",
    difficultyLevel: 2,
    orderIndex: 18,
    estimatedReadingMinutes: 12,
    requiredConcepts: [
      "Đỉnh (Vertex) & Cạnh (Edge)",
      "Đồ thị có hướng & vô hướng",
      "Bậc của đỉnh (Degree)",
      "Ma trận kề & Danh sách kề"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-19",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Chu Trình Euler & Chu Trình Hamilton",
    slug: "toan-roi-rac-19",
    summary: "Bài học 'Chu Trình Euler & Chu Trình Hamilton' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Từ bài toán lịch sử 7 cây cầu Königsberg đến bài toán NP-Hard tìm chu trình đi qua tất cả các đỉnh một lần tối ưu chi phí lộ trình giao hàng.",
    difficultyLevel: 3,
    orderIndex: 19,
    estimatedReadingMinutes: 14,
    requiredConcepts: [
      "Đường đi & Chu trình Euler",
      "Định lý Euler (Bậc chẵn)",
      "Chu trình Hamilton",
      "Bài toán Người du lịch (TSP) & NP-Hard"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-20",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Cấu Trúc Cây & Cây Bao Trùm Nhỏ Nhất (MST - Kruskal & Prim)",
    slug: "toan-roi-rac-20",
    summary: "Bài học 'Cấu Trúc Cây & Cây Bao Trùm Nhỏ Nhất' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Định lý cây phi chu trình, giải thuật tham lam Kruskal và Prim thiết kế mạng truyền hình cáp và đường truyền internet chi phí tối thiểu.",
    difficultyLevel: 3,
    orderIndex: 20,
    estimatedReadingMinutes: 14,
    requiredConcepts: [
      "Đặc tính đồ thị Cây (Tree)",
      "Cây bao trùm (Spanning Tree)",
      "Thuật toán Kruskal (Disjoint Set)",
      "Thuật toán Prim (Greedy)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-21",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Đồ Thị Phẳng & Bài Toán Tô Màu Đồ Thị (Graph Coloring)",
    slug: "toan-roi-rac-21",
    summary: "Bài học 'Đồ Thị Phẳng & Bài Toán Tô Màu Đồ Thị' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Định lý tô bản đồ 4 màu, ứng dụng sắc số đồ thị giải bài toán xếp lịch thi không trùng giờ và phân bổ thanh ghi CPU.",
    difficultyLevel: 3,
    orderIndex: 21,
    estimatedReadingMinutes: 13,
    requiredConcepts: [
      "Đồ thị phẳng (Planar Graph)",
      "Công thức Euler V - E + F = 2",
      "Định lý 4 màu",
      "Sắc số đồ thị (Chromatic Number)"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-toan-roi-rac-22",
    subjectId: "sub-discrete-math",
    subjectSlug: "toan-roi-rac",
    subjectName: "Toán Cao Cấp & Toán Rời Rạc",
    title: "Máy Trạng Thái Hữu Hạn (Automata) & Ngôn Ngữ Hình Thức",
    slug: "toan-roi-rac-22",
    summary: "Bài học 'Máy Trạng Thái Hữu Hạn & Ngôn Ngữ Hình Thức' thuộc môn Toán Cao Cấp & Toán Rời Rạc. Lý thuyết tính toán trừu tượng của Turing, cơ chế nhận dạng xâu ký tự của regex và phân tích từ vựng trong các trình biên dịch ngôn ngữ lập trình.",
    difficultyLevel: 3,
    orderIndex: 22,
    estimatedReadingMinutes: 15,
    requiredConcepts: [
      "DFA (Deterministic Finite Automaton)",
      "NFA (Nondeterministic)",
      "Biểu thức chính quy (Regex)",
      "Văn phạm hình thức trong Compiler"
    ],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  }
];

async function updateAll() {
  console.log("=== 1. Cập nhật ba tệp dữ liệu mã nguồn frontend ===");
  const currPath = path.resolve(__dirname, "../src/data/three-tier-curriculum.data.ts");
  let currContent = fs.readFileSync(currPath, "utf8");

  // 1a. Cập nhật AcademicSubject sub-discrete-math
  currContent = currContent.replace(
    /\{\s*"id":\s*"sub-discrete-math"[\s\S]*?"completedCount":\s*\d+\s*\}/,
    `{
    "id": "sub-discrete-math",
    "slug": "toan-roi-rac",
    "name": "Toán Cao Cấp & Toán Rời Rạc",
    "description": "Đại số tuyến tính, giải tích tối ưu hóa, logic mệnh đề, quy nạp toán học, tổ hợp đếm, lý thuyết đồ thị và máy trạng thái automata.",
    "difficultyLevel": 2,
    "orderIndex": 1,
    "topicCount": 22,
    "completedCount": 0
  }`
  );

  // 1b. Cập nhật totalLectures của dom-cs (Công Nghệ Thông Tin)
  currContent = currContent.replace(
    /("id":\s*"dom-cs"[\s\S]*?"totalLectures":\s*)\d+/,
    `$1102`
  );

  // 1c. Thay thế toàn bộ mảng bài học của sub-discrete-math trong THREE_TIER_LECTURES
  const idPos = currContent.indexOf('"id": "top-toan-roi-rac-01"');
  const startLec = currContent.lastIndexOf('{', idPos);
  const nextSubPos = currContent.indexOf('"id": "top-cau-truc-du-lieu-giai-thuat-01"');
  const endLec = currContent.lastIndexOf('{', nextSubPos);

  const formattedLectures = NEW_22_LECTURES.map(l => JSON.stringify(l, null, 2)).join(',\n  ');
  currContent = currContent.substring(0, startLec) + formattedLectures + ',\n  ' + currContent.substring(endLec);

  fs.writeFileSync(currPath, currContent, "utf8");
  console.log("✓ Đã cập nhật three-tier-curriculum.data.ts!");

  // === 2. Cập nhật Supabase ===
  console.log("=== 2. Cập nhật Cơ sở dữ liệu Supabase ===");

  // 2a. Update subject
  const { error: subErr } = await supabase
    .from("academic_subjects")
    .update({
      name: "Toán Cao Cấp & Toán Rời Rạc",
      description: "Đại số tuyến tính, giải tích tối ưu hóa, logic mệnh đề, quy nạp toán học, tổ hợp đếm, lý thuyết đồ thị và máy trạng thái automata.",
      topic_count: 22
    })
    .eq("id", "sub-discrete-math");

  if (subErr) console.error("Lỗi update academic_subjects:", subErr);
  else console.log("✓ Đã cập nhật môn học trên Supabase: Toán Cao Cấp & Toán Rời Rạc (22 bài)");

  // 2b. Update domain totalLectures
  const { error: domErr } = await supabase
    .from("academic_domains")
    .update({ total_lectures: 102, topic_count: 102 })
    .eq("slug", "cong-nghe-thong-tin");

  if (domErr) console.error("Lỗi update academic_domains:", domErr);
  else console.log("✓ Đã cập nhật tổng số bài ngành CNTT trên Supabase thành 102!");

  // 2c. Xóa các bài học cũ của sub-discrete-math trên Supabase
  const { error: delErr } = await supabase
    .from("academic_topics")
    .delete()
    .eq("subject_id", "sub-discrete-math");

  if (delErr) console.error("Lỗi delete academic_topics cũ:", delErr);
  else console.log("✓ Đã dọn các bài học cũ của sub-discrete-math trên Supabase!");

  // 2d. Chèn 22 bài học mới vào Supabase
  const dbRows = NEW_22_LECTURES.map(t => ({
    id: t.id,
    subject_id: t.subjectId,
    title: t.title,
    slug: t.slug,
    summary: t.summary,
    difficulty_level: t.difficultyLevel,
    order_index: t.orderIndex,
    estimated_reading_minutes: t.estimatedReadingMinutes,
    required_concepts: t.requiredConcepts,
    status: "NOT_STARTED",
    highest_clarity_score: null,
    active_session_id: null,
  }));

  const { error: insErr } = await supabase.from("academic_topics").insert(dbRows);
  if (insErr) console.error("Lỗi insert 22 bài học mới:", insErr);
  else console.log("✓ Đã nạp thành công toàn bộ 22 bài học mới vào Supabase!");

  console.log("=== Hoàn tất đồng bộ! ===");
}

updateAll();

