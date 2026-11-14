const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = "https://gvhxqjoggnoyijtguvxb.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// 1. DATA CHO 5 MÔN CẦN CHUẨN HÓA
const DSA_LECTURES = [
  {
    id: "top-cau-truc-du-lieu-giai-thuat-01",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Khái Niệm Thuật Toán, Cấu Trúc Dữ Liệu & Độ Phức Tạp Big-O",
    slug: "cau-truc-du-lieu-giai-thuat-1",
    summary: "Đo lường hiệu năng thời gian và không gian. Bản chất của Big-O, Big-Omega, các lớp thời gian O(1), O(n), O(log n) và quy tắc đánh giá giải thuật tối ưu.",
    difficultyLevel: 1,
    orderIndex: 1,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Độ phức tạp thời gian & không gian", "Ký hiệu Big-O (O(1), O(n), O(log n))", "Trường hợp tốt nhất & xấu nhất", "Quy tắc tiệm cận"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-02",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Mảng Tĩnh & Mảng Động (Dynamic Array / Vector)",
    slug: "cau-truc-du-lieu-giai-thuat-2",
    summary: "Bộ nhớ liên tục, cơ chế truy cập ngẫu nhiên theo chỉ số O(1), chiến lược nhân đôi dung lượng và phân tích độ phức tạp khấu hao (Amortized Analysis).",
    difficultyLevel: 1,
    orderIndex: 2,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Mảng tĩnh (Static Array)", "Mảng động (Dynamic Array)", "Chi phí nhân đôi bộ nhớ (Amortized O(1))", "Truy cập ngẫu nhiên qua chỉ số"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-03",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Danh Sách Liên Kết Đơn & Danh Sách Liên Kết Kép (Linked List)",
    slug: "cau-truc-du-lieu-giai-thuat-3",
    summary: "Cấu trúc node liên kết rời rạc qua con trỏ, so sánh ưu nhược điểm với mảng và thao tác chèn/xóa phần tử linh hoạt với chi phí O(1).",
    difficultyLevel: 1,
    orderIndex: 3,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Node & Con trỏ liên kết", "Singly Linked List", "Doubly Linked List", "Chèn & Xóa phần tử O(1)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-04",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Ngăn Xếp (Stack) & Ứng Dụng Khử Đệ Quy, Cân Bằng Dấu Ngoặc",
    slug: "cau-truc-du-lieu-giai-thuat-4",
    summary: "Cấu trúc dữ liệu vào sau ra trước (LIFO), cơ chế Call Stack thực thi hàm trong bộ nhớ máy tính và thuật toán kiểm tra cú pháp đóng mở ngoặc.",
    difficultyLevel: 1,
    orderIndex: 4,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Nguyên lý LIFO (Last-In-First-Out)", "Thao tác Push & Pop", "Call Stack trong thực thi chương trình", "Kiểm tra biểu thức hợp lệ"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-05",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Hàng Đợi (Queue), Hàng Đợi Vòng & Hàng Đợi Hai Đầu (Deque)",
    slug: "cau-truc-du-lieu-giai-thuat-5",
    summary: "Cấu trúc vào trước ra trước (FIFO), kỹ thuật mảng vòng tránh lãng phí ô nhớ và ứng dụng điều phối hàng đợi xử lý tác vụ trong hệ điều hành.",
    difficultyLevel: 1,
    orderIndex: 5,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Nguyên lý FIFO (First-In-First-Out)", "Enqueue & Dequeue", "Circular Queue (Hàng đợi vòng)", "Deque (Double-ended Queue)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-06",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Thuật Toán Tìm Kiếm Tuyến Tính & Tìm Kiếm Nhị Phân (Binary Search)",
    slug: "cau-truc-du-lieu-giai-thuat-6",
    summary: "Tìm kiếm tuần tự so với chiến lược chia đôi không gian tìm kiếm O(log n), điều kiện tiên quyết và kỹ thuật tìm kiếm nhị phân trên không gian đáp án.",
    difficultyLevel: 2,
    orderIndex: 6,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Linear Search O(n)", "Binary Search O(log n)", "Điều kiện mảng đã sắp xếp", "Kỹ thuật chặt nhị phân kết quả"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-07",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Thuật Toán Sắp Xếp Nâng Cao: Quicksort & Mergesort",
    slug: "cau-truc-du-lieu-giai-thuat-7",
    summary: "Mô hình chia để trị kinh điển, cơ chế chọn phần tử chốt (Pivot) của Quicksort và thuật toán trộn ổn định Mergesort với độ phức tạp tối ưu O(n log n).",
    difficultyLevel: 2,
    orderIndex: 7,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Chiến lược Chia để trị (Divide and Conquer)", "Phần tử chốt Pivot & Phân hoạch Quicksort", "Trộn hai mảng con Mergesort", "Độ ổn định sắp xếp (Stability)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-08",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Bảng Băm (Hash Table) & Kỹ Thuật Xử Lý Xung Đột (Collision Resolution)",
    slug: "cau-truc-du-lieu-giai-thuat-8",
    summary: "Cơ chế ánh xạ khóa thành chỉ số mảng bằng hàm băm O(1), giải quyết xung đột bằng danh sách liên kết (Chaining) và dò mở (Open Addressing).",
    difficultyLevel: 2,
    orderIndex: 8,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Hàm băm (Hash Function)", "Bảng băm (Hash Map)", "Xử lý xung đột bằng Chaining", "Open Addressing (Dò tuyến tính)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-09",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Cây Nhị Phân & Cây Nhị Phân Tìm Kiếm (Binary Search Tree - BST)",
    slug: "cau-truc-du-lieu-giai-thuat-9",
    summary: "Cấu trúc dữ liệu dạng cây, đặc tính khóa cây nhị phân tìm kiếm, các phương pháp duyệt tiền thứ tự, trung thứ tự, hậu thứ tự và thao tác tra cứu O(h).",
    difficultyLevel: 2,
    orderIndex: 9,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Cây nhị phân (Root, Leaf, Subtree)", "Đặc tính BST (Left < Root < Right)", "Thứ tự duyệt cây: In-order, Pre-order, Post-order", "Tìm kiếm, thêm và xóa node trong BST"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-10",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Hàng Đợi Ưu Tiên & Cấu Trúc Vun Đống (Binary Heap / Priority Queue)",
    slug: "cau-truc-du-lieu-giai-thuat-10",
    summary: "Cây nhị phân hoàn chỉnh biểu diễn dưới dạng mảng phẳng, thao tác Heapify bảo toàn đặc tính vun đống và ứng dụng Heapsort, điều phối CPU.",
    difficultyLevel: 2,
    orderIndex: 10,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Max-Heap & Min-Heap", "Thao tác Heapify & Vun đống O(log n)", "Thuật toán sắp xếp Heapsort", "Ứng dụng trong lập lịch tiến trình OS"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-11",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Cây Tự Cân Bằng (AVL Tree & Cây Đỏ Đen - Red-Black Tree)",
    slug: "cau-truc-du-lieu-giai-thuat-11",
    summary: "Khắc phục hiện tượng suy biến thành danh sách liên kết của cây nhị phân, kỹ thuật phép quay đơn và quay kép duy trì chiều cao O(log n).",
    difficultyLevel: 3,
    orderIndex: 11,
    estimatedReadingMinutes: 14,
    requiredConcepts: ["Hệ số cân bằng Balance Factor", "Phép quay đơn & phép quay kép", "Đảm bảo chiều cao O(log n)", "Ứng dụng trong cấu trúc std::map và cơ sở dữ liệu"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-12",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Thuật Toán Duyệt Đồ Thị (BFS & DFS) & Tìm Thành Phần Liên Thông",
    slug: "cau-truc-du-lieu-giai-thuat-12",
    summary: "Duyệt đồ thị loang theo lớp (BFS) và đào sâu nhánh (DFS), phát hiện chu trình, kiểm tra tính liên thông và sắp xếp thứ tự công việc Topological Sort.",
    difficultyLevel: 3,
    orderIndex: 12,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Tìm kiếm theo chiều rộng (BFS với Queue)", "Tìm kiếm theo chiều sâu (DFS với Stack/Đệ quy)", "Kiểm tra chu trình trên đồ thị", "Sắp xếp Tô-pô (Topological Sort)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-13",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Thuật Toán Tìm Đường Đi Ngắn Nhất: Dijkstra & Bellman-Ford",
    slug: "cau-truc-du-lieu-giai-thuat-13",
    summary: "Thuật toán tham lam Dijkstra tìm lộ trình ngắn nhất trên đồ thị có trọng số dương và thuật toán Bellman-Ford xử lý trọng số âm và phát hiện chu trình âm.",
    difficultyLevel: 3,
    orderIndex: 13,
    estimatedReadingMinutes: 14,
    requiredConcepts: ["Thuật toán tham lam Dijkstra với Priority Queue", "Trọng số cạnh không âm", "Thuật toán Bellman-Ford xử lý cạnh âm", "Phát hiện chu trình âm"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-cau-truc-du-lieu-giai-thuat-14",
    subjectId: "sub-dsa",
    subjectSlug: "cau-truc-du-lieu-giai-thuat",
    subjectName: "Cấu Trúc Dữ Liệu & Giải Thuật",
    title: "Quy Hoạch Động (Dynamic Programming) & Bài Toán Tối Ưu Hóa",
    slug: "cau-truc-du-lieu-giai-thuat-14",
    summary: "Tư duy tối ưu hóa bài toán bằng cách lưu trữ nghiệm bài toán con gối nhau, so sánh kỹ thuật Memoization và Tabulation qua bài toán cái túi (Knapsack) và chuỗi con chung (LCS).",
    difficultyLevel: 3,
    orderIndex: 14,
    estimatedReadingMinutes: 15,
    requiredConcepts: ["Bài toán con gối nhau (Overlapping Subproblems)", "Cấu trúc con tối ưu (Optimal Substructure)", "Kỹ thuật Ghi nhớ (Memoization) & Bảng phương án (Tabulation)", "Bài toán cái túi (Knapsack Problem) & Chuỗi con chung dài nhất (LCS)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  }
];

// SUBJECT 4: MẠNG MÁY TÍNH & TRUYỀN THÔNG (14 BÀI)
const NETWORKS_LECTURES = [
  {
    id: "top-mang-may-tinh-truyen-thong-01",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Tổng Quan Mạng Máy Tính, Topology & Băng Thông Truyền Dẫn",
    slug: "mang-may-tinh-truyen-thong-1",
    summary: "Khái niệm mạng máy tính, phân loại quy mô mạng LAN/WAN, các dạng sơ đồ kết nối mạng hình sao, lưới và thước đo hiệu năng băng thông, độ trễ.",
    difficultyLevel: 1,
    orderIndex: 1,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Mạng LAN, WAN, MAN", "Mô hình mạng Star, Ring, Mesh", "Băng thông (Bandwidth) & Độ trễ (Latency)", "Đơn vị truyền tin (Bit, Byte, Packet)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-02",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Mô Hình Tham Chiếu OSI 7 Tầng & Bộ Giao Thức TCP/IP",
    slug: "mang-may-tinh-truyen-thong-2",
    summary: "Kiến trúc phân tầng mạng tiêu chuẩn, chức năng của từng tầng từ Physical đến Application và quá trình đóng gói - giải mã dữ liệu qua từng tầng mạng.",
    difficultyLevel: 1,
    orderIndex: 2,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["7 tầng OSI (Physical đến Application)", "4 tầng TCP/IP", "Quá trình đóng gói dữ liệu (Encapsulation)", "Mở gói dữ liệu (Decapsulation)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-03",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Tầng Vật Lý & Tầng Liên Kết Dữ Liệu: Khung Tin Ethernet & Địa Chỉ MAC",
    slug: "mang-may-tinh-truyen-thong-3",
    summary: "Truyền dẫn tín hiệu vật lý qua cáp đồng và cáp quang, định dạng khung tin Ethernet Frame và nguyên lý thiết bị Switch học địa chỉ MAC để chuyển tiếp dữ liệu.",
    difficultyLevel: 1,
    orderIndex: 3,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Cáp đồng trục, cáp xoắn đôi, cáp quang", "Khung tin Ethernet Frame", "Địa chỉ MAC vật lý", "Cơ chế Switch học địa chỉ MAC"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-04",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Giao Thức Phân Giải Địa Chỉ ARP & Cấu Hình Động DHCP",
    slug: "mang-may-tinh-truyen-thong-4",
    summary: "Cầu nối giữa địa chỉ logic IP và địa chỉ vật lý MAC qua bảng ARP cache, quy trình 4 bước DORA cấp phát địa chỉ IP tự động của máy chủ DHCP.",
    difficultyLevel: 1,
    orderIndex: 4,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Giao thức ARP (Address Resolution Protocol)", "Bảng ARP Cache", "Giao thức DHCP", "Quá trình 4 bước DORA cấp phát IP tự động"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-05",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Giao Thức IP & Kỹ Thuật Chia Mạng Con (IPv4 Subnetting & CIDR)",
    slug: "mang-may-tinh-truyen-thong-5",
    summary: "Định dạng gói tin IP, phân định NetID và HostID bằng Subnet Mask, ký hiệu CIDR gộp mạng và phương pháp toán học chia mạng con tối ưu dải địa chỉ.",
    difficultyLevel: 1,
    orderIndex: 5,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Cấu trúc địa chỉ IPv4 (NetID & HostID)", "Subnet Mask & Ký hiệu CIDR (/24, /16)", "Địa chỉ Public vs Private IP", "Kỹ thuật tính toán chia mạng con"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-06",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Tầng Truyền Vận: So Sánh Giao Thức Kết Nối TCP & Phi Kết Nối UDP",
    slug: "mang-may-tinh-truyen-thong-6",
    summary: "Khái niệm cổng dịch vụ Port kết nối tiến trình, phân biệt đặc tính tin cậy kiểm tra lỗi của TCP với đặc tính truyền phát tốc độ cao thời gian thực của UDP.",
    difficultyLevel: 2,
    orderIndex: 6,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Cổng dịch vụ (Port Number)", "Giao thức TCP (Đảm bảo tin cậy)", "Giao thức UDP (Tốc độ cao, không kết nối)", "Socket giao tiếp mạng"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-07",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Cơ Chế Bắt Tay 3 Bước (3-Way Handshake) & Kiểm Soát Tắc Nghẽn TCP",
    slug: "mang-may-tinh-truyen-thong-7",
    summary: "Quá trình thiết lập phiên truyền tin TCP qua cờ SYN/ACK, cơ chế cửa sổ trượt (Sliding Window) điều khiển luồng và các thuật toán chống nghẽn mạng.",
    difficultyLevel: 2,
    orderIndex: 7,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Gói tin SYN, SYN-ACK, ACK", "Số thứ tự Sequence Number", "Cửa sổ trượt (Sliding Window)", "Kiểm soát tắc nghẽn (Slow Start, Congestion Avoidance)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-08",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Hệ Thống Phân Giải Tên Miền DNS & Cấu Trúc Bản Ghi (A, CNAME, MX)",
    slug: "mang-may-tinh-truyen-thong-8",
    summary: "Danh bạ internet chuyển đổi tên miền thân thiện thành địa chỉ IP, cây máy chủ phân cấp DNS và vai trò của các bản ghi DNS phổ biến.",
    difficultyLevel: 2,
    orderIndex: 8,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Máy chủ DNS gốc Root Server & TLD", "Bản ghi A, AAAA, CNAME, MX, TXT", "Quá trình truy vấn DNS đệ quy", "DNS Caching & TTL"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-09",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Giao Thức Tầng Ứng Dụng: HTTP/1.1, HTTP/2, HTTP/3 (QUIC) & WebSocket",
    slug: "mang-may-tinh-truyen-thong-9",
    summary: "Giao thức truyền siêu văn bản Web qua các thế hệ, kỹ thuật ghép kênh nhị phân HTTP/2, đột phá giao thức QUIC nền UDP của HTTP/3 và kênh socket song công.",
    difficultyLevel: 2,
    orderIndex: 9,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["HTTP Request & Response", "HTTP/2 Ghép kênh đa luồng (Multiplexing)", "HTTP/3 nền tảng UDP (QUIC)", "WebSocket kết nối song công hai chiều"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-10",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Định Tuyến Nội Miền OSPF & Định Tuyến Liên Miền Internet BGP",
    slug: "mang-may-tinh-truyen-thong-10",
    summary: "Nguyên lý tìm đường đi của Router, so sánh thuật toán Link-State trong nội bộ doanh nghiệp OSPF với giao thức định tuyến kết nối toàn cầu Internet BGP.",
    difficultyLevel: 2,
    orderIndex: 10,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Bảng định tuyến Routing Table", "Giao thức Link-State OSPF", "Giao thức cổng viền BGP (Border Gateway Protocol)", "Hệ tự trị Autonomous System (AS)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-11",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Cơ Chế Dịch Địa Chỉ Mạng (NAT / PAT) & Tường Lửa Mạng (Firewall)",
    slug: "mang-may-tinh-truyen-thong-11",
    summary: "Giải pháp chia sẻ một địa chỉ Public IP cho hàng nghìn máy trạm nội bộ qua bảng biên dịch cổng PAT và cơ chế kiểm soát gói tin an ninh của Firewall.",
    difficultyLevel: 3,
    orderIndex: 11,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Network Address Translation (NAT)", "Port Address Translation (PAT)", "Tường lửa lọc gói tin (Packet Filtering)", "Tường lửa có trạng thái (Stateful Firewall)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-12",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Bảo Mật Tầng Giao Vận TLS/SSL & Kiến Trúc Chứng Chỉ Số X.509",
    slug: "mang-may-tinh-truyen-thong-12",
    summary: "Cơ chế mã hóa bảo vệ lưu lượng web HTTPS, chuỗi xác thực chứng chỉ số từ gốc CA (Certificate Authority) và quy trình trao đổi khóa bí mật TLS Handshake.",
    difficultyLevel: 3,
    orderIndex: 12,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Giao thức TLS Handshake", "Mã hóa đối xứng phiên làm việc", "Khóa công khai & Private Key", "Cơ quan chứng thực số Certificate Authority (CA)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-13",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Mạng Riêng Ảo (VPN) & Kỹ Thuật Đóng Gói Đường Hầm (IPSec / WireGuard)",
    slug: "mang-may-tinh-truyen-thong-13",
    summary: "Tạo đường truyền mã hóa an toàn xuyên qua mạng công cộng, kỹ thuật đóng gói đường hầm Tunneling và so sánh giao thức truyền thống IPSec với giao thức siêu nhẹ WireGuard.",
    difficultyLevel: 3,
    orderIndex: 13,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Công nghệ VPN đường hầm (Tunneling)", "Giao thức bảo mật IPSec", "Giao thức hiện đại WireGuard", "Mã hóa dữ liệu đầu cuối qua mạng công cộng"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-mang-may-tinh-truyen-thong-14",
    subjectId: "sub-networks",
    subjectSlug: "mang-may-tinh-truyen-thong",
    subjectName: "Mạng Máy Tính & Truyền Thông",
    title: "Mạng Định Nghĩa Bằng Phần Mềm (SDN) & Kiến Trúc Trung Tâm Dữ Liệu Hiện Đại",
    slug: "mang-may-tinh-truyen-thong-14",
    summary: "Cuộc cách mạng tách rời khối điều khiển và khối truyền dữ liệu bằng bộ điều khiển tập trung SDN Controller, mô hình mạng Spine-Leaf tối ưu thông lượng trong Data Center.",
    difficultyLevel: 3,
    orderIndex: 14,
    estimatedReadingMinutes: 14,
    requiredConcepts: ["Tách biệt Data Plane & Control Plane", "Giao thức OpenFlow", "Bộ điều khiển SDN Controller", "Mô hình mạng Spine-Leaf trong Data Center"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  }
];

// SUBJECT 5: QUẢN TRỊ HỆ THỐNG & ĐIỆN TOÁN ĐÁM MÂY (14 BÀI)
const CLOUD_LECTURES = [
  {
    id: "top-dien-toan-dam-may-cloud-01",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Tổng Quan Điện Toán Đám Mây: Mô Hình Dịch Vụ (IaaS, PaaS, SaaS) & Triển Khai",
    slug: "dien-toan-dam-may-cloud-1",
    summary: "Bản chất điện toán đám mây, 3 tầng dịch vụ IaaS/PaaS/SaaS, so sánh đám mây công cộng, riêng tư và lai, cùng mô hình kinh tế dùng bao nhiêu trả bấy nhiêu.",
    difficultyLevel: 1,
    orderIndex: 1,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Mô hình IaaS, PaaS, SaaS", "Public Cloud, Private Cloud, Hybrid Cloud", "Tính co giãn và thanh toán theo nhu cầu", "Nhà cung cấp đám mây hàng đầu (AWS, Azure, GCP)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-02",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Hệ Điều Hành Linux Cho Server: Cấu Trúc File System, Bash Shell & Lệnh Cơ Bản",
    slug: "dien-toan-dam-may-cloud-2",
    summary: "Hạ tầng dòng lệnh chuẩn cho mọi máy chủ thế giới, cấu trúc cây thư mục Linux, kỹ thuật kết nối đường ống Pipe (|) và các lệnh thao tác tệp thiết yếu.",
    difficultyLevel: 1,
    orderIndex: 2,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Cấu trúc cây thư mục Linux (/etc, /var, /home, /bin)", "Trình bao dòng lệnh Bash Shell", "Lệnh quản lý file cơ bản (ls, cd, cp, mv, rm, cat, grep)", "Chuyển hướng luồng dữ liệu (Pipe | và Redirection >)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-03",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Quản Trị Người Dùng, Phân Quyền File (chmod / chown) & Quản Lý Tiến Trình Linux",
    slug: "dien-toan-dam-may-cloud-3",
    summary: "Cơ chế bảo vệ đa người dùng của Linux, phân quyền đọc/ghi/thực thi bằng số bát phân chmod, và quản lý các tiến trình chạy ngầm với systemctl.",
    difficultyLevel: 1,
    orderIndex: 3,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Người dùng (User), Nhóm (Group) & Quyền Root", "Lệnh phân quyền chmod, chown", "Quản lý tiến trình (ps, top, kill, systemctl)", "Dịch vụ nền Daemon & Khởi động cùng hệ điều hành"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-04",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Cấu Hình Mạng Máy Chủ Linux, Tường Lửa UFW / iptables & Truy Cập An Toàn SSH",
    slug: "dien-toan-dam-may-cloud-4",
    summary: "Thiết lập IP tĩnh và định tuyến mạng trên Linux, bảo vệ máy chủ bằng tường lửa UFW và truy cập quản trị từ xa an toàn tuyệt đối bằng cặp khóa SSH Keypair.",
    difficultyLevel: 1,
    orderIndex: 4,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Cấu hình địa chỉ IP tĩnh & DNS trên Linux", "Giao thức SSH & Khóa xác thực SSH Keypair", "Tường lửa đơn giản UFW & iptables", "Cổng dịch vụ và lệnh kiểm tra netstat/ss"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-05",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Hạ Tầng Máy Chủ Ảo Đám Mây: Amazon EC2, Virtual Private Cloud (VPC) & Subnet",
    slug: "dien-toan-dam-may-cloud-5",
    summary: "Khởi tạo máy chủ đám mây ảo EC2, phân lập mạng an toàn với mạng riêng ảo VPC, chia vùng Subnet công khai cho máy chủ web và Subnet riêng tư cho cơ sở dữ liệu.",
    difficultyLevel: 2,
    orderIndex: 5,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Máy chủ ảo Amazon EC2 (Instance Types, AMI)", "Mạng ảo Virtual Private Cloud (VPC)", "Subnet công khai & riêng tư (Public / Private Subnet)", "Bảng định tuyến Route Table & Internet Gateway"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-06",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Lưu Trữ Đám Mây: Block Storage (EBS), File Storage (EFS) & Object Storage (S3)",
    slug: "dien-toan-dam-may-cloud-6",
    summary: "So sánh 3 giải pháp lưu trữ đám mây cốt lõi: ổ đĩa cứng gắn máy chủ EBS, ổ đĩa dùng chung mạng EFS và kho chứa tập tin đối tượng không giới hạn Amazon S3.",
    difficultyLevel: 2,
    orderIndex: 6,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Ổ cứng khối Elastic Block Store (EBS)", "Hệ thống tệp mạng Elastic File System (EFS)", "Lưu trữ đối tượng Amazon S3 (Bucket, Object, Lifecycle)", "Phân biệt Block, File và Object Storage"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-07",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Cân Bằng Tải (Load Balancer) & Nhóm Tự Động Co Giãn (Auto Scaling Group)",
    slug: "dien-toan-dam-may-cloud-7",
    summary: "Phân phối lưu lượng người dùng đồng đều qua cụm máy chủ với Application Load Balancer và cơ chế tự động mở rộng/thu hẹp số lượng instance theo tải CPU.",
    difficultyLevel: 2,
    orderIndex: 7,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Application Load Balancer (ALB)", "Network Load Balancer (NLB)", "Cơ chế kiểm tra sức khỏe Health Check", "Auto Scaling Group tự động tăng giảm instance theo tải CPU"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-08",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Quản Lý Cơ Sở Dữ Liệu Đám Mây (Managed Database RDS) & Chiến Lược Đọc Ghi",
    slug: "dien-toan-dam-may-cloud-8",
    summary: "Lợi thế của CSDL quản lý sẵn Amazon RDS (PostgreSQL/MySQL), triển khai đa vùng Multi-AZ chống sập nguồn và nhân bản Read Replicas tăng tốc truy vấn đọc.",
    difficultyLevel: 2,
    orderIndex: 8,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Dịch vụ cơ sở dữ liệu quan hệ Amazon RDS", "Sao chép dữ liệu đa vùng (Multi-AZ Deployment)", "Bản sao chỉ đọc (Read Replicas)", "Tự động sao lưu và khôi phục về điểm thời gian (PITR)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-09",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Điện Toán Không Máy Chủ (Serverless Computing - AWS Lambda & Edge Functions)",
    slug: "dien-toan-dam-may-cloud-9",
    summary: "Mô hình lập trình không cần quản lý hệ điều hành máy chủ, thực thi hàm xử lý theo sự kiện và tối ưu độ trễ với Edge Functions chạy tại các trạm biên CDN.",
    difficultyLevel: 2,
    orderIndex: 9,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Kiến trúc Event-Driven kiến trúc hướng sự kiện", "Hàm không máy chủ AWS Lambda", "Khởi động nguội (Cold Start)", "Edge Functions tối ưu độ trễ gần người dùng"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-10",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Đóng Gói Ứng Dụng Với Docker: Containerization, Dockerfile & Docker Compose",
    slug: "dien-toan-dam-may-cloud-10",
    summary: "Giải pháp đóng gói mã nguồn và môi trường chạy độc lập, cú pháp xây dựng Dockerfile nhiều lớp và ghép nối các dịch vụ ứng dụng với Docker Compose.",
    difficultyLevel: 3,
    orderIndex: 10,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Container vs Virtual Machine", "Cú pháp Dockerfile xây dựng Docker Image", "Lưu trữ dữ liệu với Docker Volume", "Điều phối nhiều dịch vụ với Docker Compose"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-11",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Điều Phối Container Quy Mô Lớn Với Kubernetes (K8s: Pod, Service, Ingress)",
    slug: "dien-toan-dam-may-cloud-11",
    summary: "Hệ thống điều phối container tiêu chuẩn công nghiệp, kiến trúc cụm K8s, quản lý vòng đời Pod, cân bằng tải mạng nội bộ Service và cổng Ingress bên ngoài.",
    difficultyLevel: 3,
    orderIndex: 11,
    estimatedReadingMinutes: 14,
    requiredConcepts: ["Kiến trúc Kubernetes Master & Worker Node", "Đơn vị cơ bản Pod", "Quản lý triển khai Deployment & ReplicaSet", "Điều hướng mạng Service & Ingress Controller"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-12",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Hạ Tầng Dưới Dạng Mã Nguồn (Infrastructure as Code - IaC) Với Terraform",
    slug: "dien-toan-dam-may-cloud-12",
    summary: "Quản lý và cấp phát toàn bộ hạ tầng đám mây bằng mã nguồn khai báo, tệp trạng thái Terraform State và quy trình kiểm soát thay đổi hạ tầng an toàn.",
    difficultyLevel: 3,
    orderIndex: 12,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Khái niệm Declarative IaC", "Ngôn ngữ cấu hình HCL (HashiCorp Configuration Language)", "Tệp trạng thái Terraform State (tfstate)", "Quy trình lệnh: terraform init, plan, apply"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-13",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Giám Sát Hệ Thống & Cảnh Báo Tập Trung (Observability: Prometheus, Grafana, CloudWatch)",
    slug: "dien-toan-dam-may-cloud-13",
    summary: "Ba trụ cột quan sát hệ thống (Metrics, Logs, Traces), thu thập số liệu thời gian thực với Prometheus và xây dựng Dashboard trực quan cảnh báo sự cố với Grafana.",
    difficultyLevel: 3,
    orderIndex: 13,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Thu thập số liệu đo lường Metrics", "Hệ thống giám sát mã nguồn mở Prometheus", "Bảng điều khiển trực quan Grafana", "Cảnh báo tự động dựa trên ngưỡng tài nguyên"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-dien-toan-dam-may-cloud-14",
    subjectId: "sub-it-cloud",
    subjectSlug: "dien-toan-dam-may-cloud",
    subjectName: "Quản Trị Hệ Thống & Điện Toán Đám Mây",
    title: "Chiến Lược Sao Lưu, Phục Hồi Thảm Họa (Disaster Recovery - DR RPO/RTO) & Tính Sẵn Sàng Cao (HA)",
    slug: "dien-toan-dam-may-cloud-14",
    summary: "Thiết kế hệ thống chịu lỗi không điểm nghẽn đơn (No Single Point of Failure), các chỉ số sống còn RPO/RTO và các mô hình khắc phục sự cố Active-Passive và Active-Active.",
    difficultyLevel: 3,
    orderIndex: 14,
    estimatedReadingMinutes: 14,
    requiredConcepts: ["Mục tiêu điểm phục hồi RPO (Recovery Point Objective)", "Mục tiêu thời gian phục hồi RTO (Recovery Time Objective)", "Mô hình sao lưu thảm họa (Backup, Pilot Light, Warm Standby, Active/Active)", "Thiết kế kiến trúc chịu lỗi High Availability"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  }
];

// SUBJECT 6: AN TOÀN THÔNG TIN & AN NINH MẠNG (13 BÀI)
const SECURITY_LECTURES = [
  {
    id: "top-an-toan-thong-tin-cybersecurity-01",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Nền Tảng An Toàn Thông Tin: Tam Giác Bảo Mật CIA (Confidentiality, Integrity, Availability)",
    slug: "an-toan-thong-tin-cybersecurity-1",
    summary: "Ba trụ cột vàng của an ninh mạng: Tính bí mật, Tính toàn vẹn và Tính sẵn sàng, cùng chiến lược phòng thủ nhiều lớp (Defense-in-Depth) bảo vệ dữ liệu doanh nghiệp.",
    difficultyLevel: 1,
    orderIndex: 1,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Tính bí mật Confidentiality", "Tính toàn vẹn Integrity", "Tính sẵn sàng Availability", "Mô hình phòng thủ theo chiều sâu (Defense-in-Depth)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-02",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Các Mối Đe Dọa Phổ Biến: Malware, Virus, Worm, Trojan & Ransomware",
    slug: "an-toan-thong-tin-cybersecurity-2",
    summary: "Phân loại các loại mã độc tấn công máy tính, phương thức lây nhiễm tự nhân bản của sâu mạng và hiểm họa mã hóa tống tiền nguy hiểm của Ransomware.",
    difficultyLevel: 1,
    orderIndex: 2,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Mã độc Malware", "Virus & Sâu máy tính Worm", "Ngựa thành Troy (Trojan)", "Mã độc tống tiền Ransomware & Phần mềm gián điệp Spyware"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-03",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Kỹ Thuật Tấn Công Xã Hội (Social Engineering) & Lừa Đảo Trực Tuyến (Phishing)",
    slug: "an-toan-thong-tin-cybersecurity-3",
    summary: "Tấn công khai thác yếu tố tâm lý con người - mắt xích yếu nhất trong chuỗi bảo mật, nhận diện email mạo danh Phishing và quy tắc an toàn thông tin cá nhân.",
    difficultyLevel: 1,
    orderIndex: 3,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Tấn công phi kỹ thuật Social Engineering", "Email lừa đảo Phishing & Spear Phishing", "Tấn công mạo danh (Pretexting)", "Bảo vệ thông tin cá nhân & Đào tạo nhận thức bảo mật"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-04",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Mật Mã Học Đối Xứng (AES, DES) & Các Chế Độ Hoạt Động (CBC, GCM)",
    slug: "an-toan-thong-tin-cybersecurity-4",
    summary: "Nguyên lý dùng chung một khóa bí mật để mã hóa và giải mã dữ liệu tốc độ cao, tiêu chuẩn vàng AES-256 và chế độ mã hóa khối kết hợp xác thực GCM.",
    difficultyLevel: 2,
    orderIndex: 4,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Nguyên lý khóa đối xứng", "Chuẩn mã hóa nâng cao AES (128-bit, 256-bit)", "Chế độ mã hóa khối (CBC, CTR, GCM)", "Quản lý và phân phối khóa bí mật"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-05",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Mật Mã Học Bất Đối Xứng (RSA, ECC) & Trao Đổi Khóa Diffie-Hellman",
    slug: "an-toan-thong-tin-cybersecurity-5",
    summary: "Đột phá cặp khóa công khai và khóa riêng tư giải quyết bài toán chia sẻ khóa, toán học đằng sau thuật toán RSA và mật mã đường cong elip siêu bảo mật ECC.",
    difficultyLevel: 2,
    orderIndex: 5,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Cặp khóa công khai & bí mật (Public & Private Key)", "Thuật toán RSA dựa trên phân tích thừa số nguyên tố", "Mật mã đường cong Elliptic (ECC)", "Giao thức trao đổi khóa an toàn Diffie-Hellman"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-06",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Hàm Băm Mật Mã (SHA-256), Mã Xác Thực Thông Điệp (HMAC) & Chữ Ký Số",
    slug: "an-toan-thong-tin-cybersecurity-6",
    summary: "Dấu vân tay kỹ thuật số một chiều kiểm tra tính toàn vẹn của tệp tin, mã xác thực thông điệp HMAC và chữ ký số xác nhận danh tính người ký chống chối bỏ.",
    difficultyLevel: 2,
    orderIndex: 6,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Tính chất một chiều & kháng xung đột của hàm băm", "Hàm băm SHA-256", "Mã xác thực có khóa HMAC", "Chữ ký số điện tử (Digital Signature) chống chối bỏ"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-07",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Quản Lý Định Danh & Kiểm Soát Truy Cập: IAM, RBAC, OAuth2 & OpenID Connect",
    slug: "an-toan-thong-tin-cybersecurity-7",
    summary: "Phân biệt nhận thực danh tính (Authentication) và cấp quyền truy cập (Authorization), mô hình RBAC theo vai trò và cơ chế đăng nhập một lần SSO với OAuth2/OIDC.",
    difficultyLevel: 2,
    orderIndex: 7,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Nhận thực (Authentication) vs Phân quyền (Authorization)", "Phân quyền theo vai trò (Role-Based Access Control - RBAC)", "Giao thức cấp phép OAuth 2.0", "Giao thức nhận thực OpenID Connect (OIDC)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-08",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Top 10 Lỗ Hổng Bảo Mật Ứng Dụng Web Theo OWASP",
    slug: "an-toan-thong-tin-cybersecurity-8",
    summary: "Bộ cẩm nang an ninh web tiêu chuẩn toàn cầu, phân tích các lỗi nghiêm trọng nhất như Broken Access Control, Cryptographic Failures và lỗ hổng cấu hình máy chủ.",
    difficultyLevel: 2,
    orderIndex: 8,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Tổ chức OWASP & Bảng xếp hạng OWASP Top 10", "Lỗi kiểm soát truy cập bị hỏng (Broken Access Control)", "Lỗi cấu hình sai bảo mật (Security Misconfiguration)", "Các thành phần dễ bị tấn công và lỗi thời"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-09",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Lỗ Hổng Tiêm Lệnh SQL (SQL Injection) & Cơ Chế Phòng Thủ Prepared Statements",
    slug: "an-toan-thong-tin-cybersecurity-9",
    summary: "Kỹ thuật tiêm mã độc vào câu truy vấn cơ sở dữ liệu để chiếm đoạt toàn bộ dữ liệu máy chủ và phương pháp phòng chống triệt để bằng Parameterized Queries.",
    difficultyLevel: 2,
    orderIndex: 9,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Bản chất lỗi chèn mã SQL độc hại", "Tấn công vượt qua xác thực bằng ' OR '1'='1", "Truy vấn tham số hóa (Prepared Statements / Parameterized Queries)", "Nguyên tắc đặc quyền tối thiểu cho tài khoản Database"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-10",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Lỗ Hổng Kịch Bản Chéo Trang (XSS), Giả Mạo CSRF & Phòng Thủ Với CSP / SameSite",
    slug: "an-toan-thong-tin-cybersecurity-10",
    summary: "Hiểm họa khi trình duyệt thực thi mã JavaScript độc hại từ hacker (XSS), lừa người dùng gửi yêu cầu trái phép (CSRF) và hàng rào phòng thủ Content Security Policy.",
    difficultyLevel: 2,
    orderIndex: 10,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Stored XSS, Reflected XSS & DOM-based XSS", "Lỗ hổng Cross-Site Request Forgery (CSRF)", "Chính sách bảo mật nội dung (Content Security Policy - CSP)", "Thuộc tính cookie SameSite (Strict, Lax)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-11",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Tấn Công Từ Chối Dịch Vụ Phân Tán (DDoS) & Giải Pháp Giảm Thiểu Lưu Lượng",
    slug: "an-toan-thong-tin-cybersecurity-11",
    summary: "Phương thức huy động hàng triệu máy tính ma (Botnet) làm tràn ngập băng thông mục tiêu, phân biệt tấn công tầng 4 và tầng 7 và kỹ thuật phòng thủ Anycast CDN.",
    difficultyLevel: 3,
    orderIndex: 11,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Tấn công cạn kiệt băng thông (SYN Flood, UDP Flood)", "Tấn công tầng ứng dụng (HTTP Flood)", "Mạng máy tính ma Botnet", "Giải pháp giảm thiểu DDoS: Anycast DNS, CDN, Rate Limiting"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-12",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Hệ Thống Phát Hiện & Ngăn Ngừa Xâm Nhập (IDS / IPS) & Trung Tâm Giám Sát SOC",
    slug: "an-toan-thong-tin-cybersecurity-12",
    summary: "Hệ thống giám sát lưu lượng phát hiện dấu hiệu đột nhập (IDS) và chủ động ngắt kết nối tấn công (IPS), kết hợp phân tích sự kiện SIEM tại trung tâm SOC.",
    difficultyLevel: 3,
    orderIndex: 12,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Hệ thống phát hiện xâm nhập Intrusion Detection System (IDS)", "Hệ thống ngăn ngừa xâm nhập Intrusion Prevention System (IPS)", "Phân tích chữ ký mẫu vs Phát hiện bất thường", "Trung tâm điều hành an ninh mạng SOC & Hệ thống SIEM"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-an-toan-thong-tin-cybersecurity-13",
    subjectId: "sub-it-security",
    subjectSlug: "an-toan-thong-tin-cybersecurity",
    subjectName: "An Toàn Thông Tin & An Ninh Mạng",
    title: "Quy Trình Kiểm Thử Xâm Nhập (Penetration Testing - Ethical Hacking) & Đánh Giá An Ninh",
    slug: "an-toan-thong-tin-cybersecurity-13",
    summary: "Quy trình hacker mũ trắng chủ động tấn công hệ thống để tìm lỗ hổng trước kẻ xấu, các giai đoạn kiểm thử thâm nhập chuẩn mực và kỹ thuật vá lỗi an ninh.",
    difficultyLevel: 3,
    orderIndex: 13,
    estimatedReadingMinutes: 14,
    requiredConcepts: ["Phương pháp Black Box, White Box & Gray Box", "Các giai đoạn kiểm thử: Thu thập thông tin, Quét lỗ hổng, Khai thác, Báo cáo", "Công cụ kiểm thử: Nmap, Burp Suite, Metasploit", "Quy trình vá lỗi và quản lý lỗ hổng (Vulnerability Management)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  }
];

// SUBJECT 7: PHÁT TRIỂN ỨNG DỤNG WEB & API (14 BÀI)
const WEB_LECTURES = [
  {
    id: "top-lap-trinh-web-fullstack-01",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Kiến Trúc Mạng Web: Client-Server, Trình Duyệt Web & Vòng Đời Yêu Cầu HTTP",
    slug: "lap-trinh-web-fullstack-1",
    summary: "Mô hình tương tác giữa người dùng và máy chủ web, cách trình duyệt nhận dữ liệu và phân tích dựng cây DOM hiển thị giao diện lên màn hình.",
    difficultyLevel: 1,
    orderIndex: 1,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Mô hình Client-Server", "Trình duyệt phân tích cú pháp HTML/CSS", "Cây DOM (Document Object Model) & Render Tree", "Vòng đời yêu cầu Request - Response"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-02",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Ngôn Ngữ Định Dạng HTML5 Chuẩn Ngữ Nghĩa & CSS3 Hiện Đại (Flexbox / Grid)",
    slug: "lap-trinh-web-fullstack-2",
    summary: "Xây dựng khung cấu trúc tài liệu web chuẩn SEO với các thẻ ngữ nghĩa HTML5 và dàn trang bố cục giao diện phản hồi (Responsive) với CSS Flexbox và CSS Grid.",
    difficultyLevel: 1,
    orderIndex: 2,
    estimatedReadingMinutes: 10,
    requiredConcepts: ["Thẻ HTML5 ngữ nghĩa (header, nav, main, section, footer)", "Hộp mô hình CSS Box Model", "Hệ thống bố cục linh hoạt CSS Flexbox", "Lưới hai chiều CSS Grid"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-03",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Lập Trình JavaScript Căn Bản: Kiểu Dữ Liệu, Cú Pháp ES6+ & Thao Tác DOM",
    slug: "lap-trinh-web-fullstack-3",
    summary: "Ngôn ngữ linh hồn của trang web tương tác, các tính năng hiện đại của ES6+ và kỹ thuật bắt sự kiện click/input để thay đổi nội dung giao diện tức thì.",
    difficultyLevel: 1,
    orderIndex: 3,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Kiểu dữ liệu nguyên thủy & tham chiếu", "Cú pháp ES6+ (Arrow functions, Destructuring, Spread)", "Bắt sự kiện (Event Listener & Event Bubbling)", "Thao tác cập nhật DOM động"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-04",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Lập Trình Bất Đồng Bộ Trong JavaScript: Callbacks, Promises & Async/Await",
    slug: "lap-trinh-web-fullstack-4",
    summary: "Cơ chế xử lý bất đồng bộ không làm đơ giao diện với Event Loop, giải pháp thoát khỏi Callback Hell với Promise và cú pháp hiện đại async/await.",
    difficultyLevel: 1,
    orderIndex: 4,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Cơ chế Event Loop & Call Stack trong JavaScript", "Vấn đề Callback Hell", "Đối tượng Promise (Pending, Fulfilled, Rejected)", "Cú pháp async/await đồng bộ hóa mã bất đồng bộ"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-05",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Xây Dựng Giao Diện Component Hiện Đại Với React & Quản Lý State Nội Bộ",
    slug: "lap-trinh-web-fullstack-5",
    summary: "Thư viện giao diện phổ biến nhất thế giới, triết lý chia nhỏ giao diện thành các Component độc lập và điều khiển hiển thị qua State và Props với React Hooks.",
    difficultyLevel: 2,
    orderIndex: 5,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Tư duy thiết kế theo Component", "Virtual DOM & Cơ chế Reconciliation", "Hook useState quản lý dữ liệu giao diện", "Hook useEffect quản lý Side Effects & Vòng đời"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-06",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Quản Lý Trạng Thái Ứng Dụng Nâng Cao: Custom Hooks, React Context & Zustand",
    slug: "lap-trinh-web-fullstack-6",
    summary: "Giải quyết vấn đề chia sẻ dữ liệu giữa các component cách xa nhau, tự viết Custom Hook đóng gói logic và quản lý kho dữ liệu toàn cục với Zustand.",
    difficultyLevel: 2,
    orderIndex: 6,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Tái sử dụng logic giao diện với Custom Hook", "Tránh hiện tượng Prop Drilling bằng React Context", "Quản lý trạng thái toàn cục gọn nhẹ với Zustand", "Tối ưu hóa hiệu năng render component"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-07",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Định Tuyến Trang Phía Client (Client-Side Routing) Với React Router",
    slug: "lap-trinh-web-fullstack-7",
    summary: "Xây dựng trải nghiệm ứng dụng trang đơn SPA mượt mà không bị tải lại trang, định tuyến đường dẫn động và thiết lập phân quyền truy cập trang nhạy cảm.",
    difficultyLevel: 2,
    orderIndex: 7,
    estimatedReadingMinutes: 11,
    requiredConcepts: ["Single Page Application (SPA)", "Thẻ BrowserRouter & Routes", "Tham số đường dẫn URL Params & Query String", "Bảo vệ tuyến đường đăng nhập (Protected Routes)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-08",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Lập Trình Phía Máy Chủ Với Node.js & Xây Dựng RESTful API Chuẩn Bằng Express",
    slug: "lap-trinh-web-fullstack-8",
    summary: "Chạy JavaScript trên máy chủ với Node.js, xây dựng dịch vụ backend cung cấp API với Express Framework và các chuẩn mã trạng thái phản hồi HTTP.",
    difficultyLevel: 2,
    orderIndex: 8,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Môi trường thực thi Node.js không chặn (Non-blocking I/O)", "Framework Express & Cơ chế Middleware", "Quy chuẩn thiết kế RESTful (GET, POST, PUT, DELETE)", "Mã trạng thái HTTP (200, 201, 400, 401, 404, 500)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-09",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Tương Tác Cơ Sở Dữ Liệu & ORM: Mô Hình Hóa Dữ Liệu Với Prisma / Drizzle",
    slug: "lap-trinh-web-fullstack-9",
    summary: "Kết nối an toàn giữa máy chủ Backend và cơ sở dữ liệu quan hệ, thiết kế Schema bảng và truy vấn dữ liệu an toàn kiểu dữ liệu Type-Safe bằng Prisma ORM.",
    difficultyLevel: 2,
    orderIndex: 9,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Khái niệm Object-Relational Mapping (ORM)", "Định nghĩa Schema bảng và mối quan hệ", "Di chuyển lược đồ dữ liệu (Database Migrations)", "Thực thi truy vấn an toàn kiểu dữ liệu (Type-safe Queries)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-10",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Xác Thực & Phân Quyền Người Dùng Bằng JSON Web Token (JWT) & HttpOnly Cookie",
    slug: "lap-trinh-web-fullstack-10",
    summary: "Quy trình đăng ký, đăng nhập và cấp vé truy cập JWT, lưu trữ token an toàn trong HttpOnly Cookie để miễn nhiễm với các đòn tấn công XSS.",
    difficultyLevel: 2,
    orderIndex: 10,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Cấu trúc JWT (Header, Payload, Signature)", "Khóa bí mật ký số token", "Lưu trữ bảo mật trong HttpOnly Cookie chống XSS", "Middleware xác thực phiên làm việc"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-11",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Giao Tiếp Thời Gian Thực Với WebSocket & Server-Sent Events (SSE)",
    slug: "lap-trinh-web-fullstack-11",
    summary: "Xây dựng các tính năng thông báo nhảy tức thì, phòng chat và luồng trực tiếp với WebSocket hai chiều và cơ chế truyền một chiều Server-Sent Events.",
    difficultyLevel: 2,
    orderIndex: 11,
    estimatedReadingMinutes: 12,
    requiredConcepts: ["Giới hạn của HTTP Polling", "Nâng cấp giao thức kết nối WebSocket", "Thư viện Socket.io xử lý phòng chat và sự kiện", "Truyền dữ liệu một chiều Server-Sent Events (SSE)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-12",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Kiến Trúc Server-Side Rendering (SSR) & Static Site Generation (SSG) Với Next.js",
    slug: "lap-trinh-web-fullstack-12",
    summary: "Giải pháp render phía máy chủ của Next.js tăng tốc độ hiển thị nội dung đầu tiên và tối ưu hóa SEO vượt bậc so với ứng dụng React truyền thống.",
    difficultyLevel: 3,
    orderIndex: 12,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["So sánh CSR vs SSR vs SSG", "Server Components & Client Components", "Tìm nạp dữ liệu máy chủ tối ưu hóa SEO", "Tái tạo dữ liệu tĩnh theo gia số (Incremental Static Regeneration - ISR)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-13",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Tối Ưu Hóa Hiệu Năng Web (Core Web Vitals): Lazy Loading, Caching & Image CDN",
    slug: "lap-trinh-web-fullstack-13",
    summary: "Đo lường và cải thiện các chỉ số trải nghiệm người dùng của Google (LCP, FID/INP, CLS), chiến lược tải trễ hình ảnh và mạng phân phối nội dung CDN.",
    difficultyLevel: 3,
    orderIndex: 13,
    estimatedReadingMinutes: 13,
    requiredConcepts: ["Chỉ số hiệu năng LCP, FID/INP, CLS", "Tải trễ hình ảnh và mã nguồn (Code Splitting / Lazy Loading)", "Chiến lược lưu bộ nhớ đệm HTTP Caching (Cache-Control, ETag)", "Mạng phân phối nội dung Content Delivery Network (CDN)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  },
  {
    id: "top-lap-trinh-web-fullstack-14",
    subjectId: "sub-it-web",
    subjectSlug: "lap-trinh-web-fullstack",
    subjectName: "Phát Triển Ứng Dụng Web & API",
    title: "Quy Trình Tự Động Hóa CI/CD, Container Docker & Triển Khai Production Lên Đám Mây",
    slug: "lap-trinh-web-fullstack-14",
    summary: "Quy trình phát triển phần mềm chuyên nghiệp: tự động kiểm thử và build với GitHub Actions, đóng gói Docker và triển khai production tự động khi merge code.",
    difficultyLevel: 3,
    orderIndex: 14,
    estimatedReadingMinutes: 14,
    requiredConcepts: ["Tích hợp liên tục & Triển khai liên tục (CI/CD Pipeline)", "GitHub Actions tự động kiểm thử và xây dựng", "Đóng gói ứng dụng web vào Docker Container", "Triển khai Production lên nền tảng đám mây (Vercel, AWS, Cloudflare)"],
    status: "NOT_STARTED",
    highestClarityScore: null,
    activeSessionId: null
  }
];

async function run() {
  console.log("=== BẮT ĐẦU CHUẨN HÓA TOÀN BỘ CÁC MÔN VÀ BÀI HỌC NGÀNH CNTT ===");

  const currPath = path.resolve(__dirname, "../src/data/three-tier-curriculum.data.ts");
  let content = fs.readFileSync(currPath, "utf8");

  // 1. Cập nhật THREE_TIER_SUBJECTS topicCount
  console.log("1. Cập nhật topicCount cho các môn học...");
  const subjectCounts = {
    "sub-discrete-math": 22,
    "sub-dsa": 14,
    "sub-db": 15,
    "sub-networks": 14,
    "sub-it-cloud": 14,
    "sub-it-security": 13,
    "sub-it-web": 14
  };

  for (const [sid, count] of Object.entries(subjectCounts)) {
    const reg = new RegExp(`("id":\\s*"${sid}"[\\s\\S]*?"topicCount":\\s*)\\d+`);
    content = content.replace(reg, `$1${count}`);
  }

  // 2. Cập nhật totalLectures cho dom-it (Công Nghệ Thông Tin)
  content = content.replace(
    /("id":\s*"dom-it"[\s\S]*?"totalLectures":\s*)\d+/,
    `$1106`
  );
  content = content.replace(
    /("id":\s*"dom-it"[\s\S]*?"topicCount":\s*)\d+/,
    `$1106`
  );

  // 3. Thay thế các bài học của 5 môn trong THREE_TIER_LECTURES
  console.log("2. Thay thế các bài học trong three-tier-curriculum.data.ts...");

  const lecStartMarker = "export const THREE_TIER_LECTURES: CatalogTopic[] = [";
  const lecPos = content.indexOf(lecStartMarker);

  function replaceSubjectLectures(subId, newLectures, nextTopId) {
    const idPos = content.indexOf(`"id": "${newLectures[0].id}"`, lecPos);
    if (idPos === -1) {
      console.warn(`Không tìm thấy id bắt đầu: ${newLectures[0].id}`);
      return;
    }
    const startLec = content.lastIndexOf('{', idPos);
    const nextPos = content.indexOf(`"id": "${nextTopId}"`, idPos);
    if (nextPos === -1) {
      console.warn(`Không tìm thấy nextTopId: ${nextTopId}`);
      return;
    }
    const endLec = content.lastIndexOf('{', nextPos);

    const formatted = newLectures.map(l => JSON.stringify(l, null, 2)).join(',\n  ');
    content = content.substring(0, startLec) + formatted + ',\n  ' + content.substring(endLec);
    console.log(`✓ Đã cập nhật ${newLectures.length} bài cho môn ${subId}`);
  }

  replaceSubjectLectures("sub-dsa", DSA_LECTURES, "top-co-so-du-lieu-sql-01");
  replaceSubjectLectures("sub-networks", NETWORKS_LECTURES, "top-dien-toan-dam-may-cloud-01");
  replaceSubjectLectures("sub-it-cloud", CLOUD_LECTURES, "top-an-toan-thong-tin-cybersecurity-01");
  replaceSubjectLectures("sub-it-security", SECURITY_LECTURES, "top-lap-trinh-web-fullstack-01");
  replaceSubjectLectures("sub-it-web", WEB_LECTURES, "top-tri-tue-nhan-tao-machine-learning-01");

  fs.writeFileSync(currPath, content, "utf8");
  console.log("✓ Đã lưu three-tier-curriculum.data.ts!");

  // 4. CẬP NHẬT SUPABASE
  console.log("3. Đồng bộ lên Cơ sở dữ liệu Supabase...");
  const subjectsToSync = [
    { id: "sub-dsa", lectures: DSA_LECTURES },
    { id: "sub-networks", lectures: NETWORKS_LECTURES },
    { id: "sub-it-cloud", lectures: CLOUD_LECTURES },
    { id: "sub-it-security", lectures: SECURITY_LECTURES },
    { id: "sub-it-web", lectures: WEB_LECTURES }
  ];

  for (const item of subjectsToSync) {
    // Xóa bài cũ
    await supabase.from("academic_topics").delete().eq("subject_id", item.id);

    // Chèn bài mới
    const dbRows = item.lectures.map(t => ({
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
    if (insErr) {
      console.error(`Lỗi chèn bài môn ${item.id}:`, insErr);
    } else {
      console.log(`✓ Đã nạp ${dbRows.length} bài chuẩn lên Supabase cho môn ${item.id}`);
    }
  }

  // Update domain dom-it totalLectures
  await supabase
    .from("academic_domains")
    .update({ description: "Quản trị hạ tầng mạng, an toàn thông tin, điện toán đám mây và phát triển giải pháp số toàn diện." })
    .eq("id", "dom-it");

  console.log("=== HOÀN TẤT ĐỒNG BỘ 106 BÀI HỌC TOÀN NGÀNH CNTT! ===");
}

run();
