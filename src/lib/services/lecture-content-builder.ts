/**
 * File: src/lib/services/lecture-content-builder.ts
 * Mục đích: Xây dựng nội dung bài giảng Kiến Thức Raw & Danh mục Chú thích Feynman tương tác cho trang Luyện tập (/stage/new).
 * Hỗ trợ:
 *   - Phân tích từ khóa cốt lõi (CORE_CONCEPT - Xanh dương)
 *   - Bẫy thuật ngữ chuyên ngành (JARGON_TRAP - Đỏ hồng)
 *   - Nội dung khó / Điểm dễ ngộ nhận có dấu sao (DIFFICULT_NUANCE - Hổ phách)
 *   - Khớp nối chính xác 1-1 giữa Token hiển thị và Chú thích Thuật ngữ (không bị lệch thuật ngữ khi hover)
 */

import { ACADEMIC_TOPICS } from "@/data/academic-catalog.data";
import { THREE_TIER_LECTURES, getSubjectBySlug, getDomainBySlug } from "@/data/three-tier-curriculum.data";
import type { CatalogTopic, JargonTrapItem } from "@/types/catalog.types";

export type AnnotationType = "CORE_CONCEPT" | "JARGON_TRAP" | "DIFFICULT_NUANCE";

export interface LectureAnnotation {
  id: string;
  term: string;
  type: AnnotationType;
  badgeLabel: string;
  hasStar?: boolean;
  plainMeaning: string; // Khái niệm & Ý nghĩa đời thường
  trapWarning: string;  // Cảnh báo bẫy ngộ nhận
  analogy: string;      // Gợi ý giải thích đơn giản đời thường
  socraticTip: string;  // Mẹo phản xạ khi đối thoại với Khán giả AI
}

export interface InteractiveToken {
  text: string;
  annotationId?: string;
  type?: AnnotationType;
  hasStar?: boolean;
}

export interface RawSection {
  heading: string;
  tokens: InteractiveToken[];
}

export interface LectureContentData {
  topic: CatalogTopic;
  domainName: string;
  domainSlug: string;
  subjectName: string;
  subjectSlug: string;
  groundTruthSummary: string;
  sections: RawSection[];
  annotations: Record<string, LectureAnnotation>;
  annotationList: LectureAnnotation[];
}

/**
 * Từ điển giải nghĩa chuyên sâu & Ví von Feynman cho các khái niệm học thuật phổ biến
 */
const CONCEPT_KNOWLEDGE_BASE: Record<string, { plainMeaning: string; analogy: string }> = {
  // --- Quy nạp toán học & Toán rời rạc ---
  "phương pháp chứng minh quy nạp toán học": {
    plainMeaning: "Kỹ thuật suy luận toán học dùng để chứng minh một mệnh đề đúng với vô hạn các số tự nhiên chỉ bằng 2 bước: kiểm tra mốc ban đầu và chứng minh tính kế thừa liên tục.",
    analogy: "Giống như xếp một hàng dài quân cờ domino: Bạn chỉ cần làm đổ quân cờ đầu tiên (bước cơ sở), và khoảng cách giữa các quân cờ đảm bảo quân này đổ sẽ làm đổ quân kế tiếp (bước quy nạp). Cứ thế, hàng cờ dù dài vô tận cũng sẽ đổ hết.",
  },
  "bước cơ sở": {
    plainMeaning: "Kiểm tra và chứng minh mệnh đề đúng với giá trị khởi đầu nhỏ nhất (thường là n = 0 hoặc n = 1). Đây là nền móng để toàn bộ chuỗi suy luận đứng vững.",
    analogy: "Quân cờ domino đầu tiên trong hàng. Nếu bạn không gõ đổ được quân cờ này, thì dù các quân sau có xếp hoàn hảo đến đâu, toàn bộ hàng cờ vẫn đứng im.",
  },
  "giả thiết quy nạp": {
    plainMeaning: "Tạm thời giả định rằng mệnh đề đã đúng với một số nguyên k bất kỳ (k lớn hơn hoặc bằng mốc cơ sở) để làm điểm tựa bước tiếp.",
    analogy: "Tưởng tượng bạn đã leo được lên bậc thang thứ k bất kỳ của một chiếc thang dài và đứng vững ở đó.",
  },
  "bước quy nạp": {
    plainMeaning: "Dùng giả thiết ở bước k để chứng minh một cách logic rằng mệnh đề bắt buộc cũng phải đúng ở bước tiếp theo (k + 1).",
    analogy: "Chứng minh rằng chiếc thang đủ chắc: hễ đứng được ở bậc k, bạn chắc chắn có thể nhấc chân bước tiếp lên bậc k + 1 mà thang không bị gãy.",
  },
  "quy nạp mạnh": {
    plainMeaning: "Dạng mở rộng của quy nạp, giả định mệnh đề đúng với TẤT CẢ các giá trị từ điểm khởi đầu cho đến k (chứ không chỉ riêng giá trị k) để suy ra bước (k + 1).",
    analogy: "Giống như xây kim tự tháp: Để đặt được tảng đá ở tầng k+1, bạn cần toàn bộ các tầng đá từ tầng 1 đến tầng k bên dưới làm bệ đỡ vững chắc.",
  },

  // --- Lý thuyết đồ thị & Chu trình ---
  "chu trình euler & chu trình hamilton": {
    plainMeaning: "Hai bài toán kinh điển trong lý thuyết đồ thị: Chu trình Euler đi qua mọi CẠNH đúng 1 lần, còn Chu trình Hamilton đi qua mọi ĐỈNH đúng 1 lần rồi quay về gốc.",
    analogy: "Euler giống trò vẽ hình một nét không nhấc bút qua hết các cây cầu; Hamilton giống người giao hàng phải ghé qua hết các ngôi nhà trong thành phố.",
  },
  "chu trình euler": {
    plainMeaning: "Đường đi khép kín trong đồ thị đi qua mỗi CẠNH (đoạn đường) đúng một lần rồi quay về điểm xuất phát.",
    analogy: "Trò chơi vẽ hình một nét không nhấc bút và không đồ lại bất kỳ đoạn đường nào đã đi qua.",
  },
  "chu trình hamilton": {
    plainMeaning: "Đường đi khép kín trong đồ thị đi qua mỗi ĐỈNH (địa điểm/thành phố) đúng một lần rồi quay về điểm xuất phát.",
    analogy: "Lộ trình của shipper giao hàng: ghé thăm mọi ngôi nhà trong khu phố, mỗi nhà đúng một lần duy nhất rồi về lại bưu cục.",
  },
  "bậc của đỉnh": {
    plainMeaning: "Số lượng cạnh nối trực tiếp với đỉnh đó trong đồ thị.",
    analogy: "Số con đường giao nhau tại một ngã tư hoặc số người bạn kết nối trực tiếp trên mạng xã hội.",
  },
  "đồ thị liên thông": {
    plainMeaning: "Đồ thị mà giữa hai đỉnh bất kỳ luôn luôn có ít nhất một đường đi nối chúng với nhau.",
    analogy: "Hệ thống các hòn đảo được nối liền bằng cầu, cho phép đi xe từ bất kỳ hòn đảo nào đến các đảo khác.",
  },

  // --- Quan hệ & Tập hợp ---
  "phản xạ": {
    plainMeaning: "Mọi phần tử trong tập hợp đều có mối quan hệ với chính bản thân nó.",
    analogy: "Giống như việc soi gương: bất kỳ ai nhìn vào gương cũng nhìn thấy hình ảnh của chính mình.",
  },
  "đối xứng": {
    plainMeaning: "Nếu phần tử A có quan hệ với B, thì phần tử B bắt buộc cũng có quan hệ ngược lại với A.",
    analogy: "Cái bắt tay hữu nghị: Nếu Nam bắt tay Bình thì hiển nhiên Bình cũng đang bắt tay Nam.",
  },
  "bắc cầu": {
    plainMeaning: "Nếu A có quan hệ với B, và B có quan hệ với C, thì A cũng có quan hệ với C.",
    analogy: "Quan hệ họ hàng: Nếu An là anh của Bình, Bình là anh của Cường, thì chắc chắn An là anh của Cường.",
  },
  "lớp tương đương": {
    plainMeaning: "Tập hợp các phần tử có chung một đặc tính tương đương nhau theo một quan hệ xác định.",
    analogy: "Các ngăn phân loại rác: tất cả chai nhựa vào một thùng, giấy vụn vào một thùng, thức ăn thừa vào một thùng.",
  },
  "tập hợp con": {
    plainMeaning: "Tập hợp mà mọi phần tử của nó đều thuộc về một tập hợp mẹ lớn hơn.",
    analogy: "Hộp bút chì màu nằm bên trong chiếc cặp sách của học sinh.",
  },
  "tập lũy thừa": {
    plainMeaning: "Tập hợp chứa tất cả các tập con có thể tạo ra từ một tập hợp ban đầu, kể cả tập rỗng và chính nó.",
    analogy: "Tất cả các cách gọi món topping cho một ly trà sữa (không lấy gì, chỉ lấy trân châu, chỉ lấy thạch, hoặc lấy cả hai).",
  },

  // --- Cấu trúc dữ liệu & Thuật toán ---
  "ngăn xếp": {
    plainMeaning: "Cấu trúc dữ liệu hoạt động theo nguyên tắc Vào sau - Ra trước (LIFO: Last In, First Out).",
    analogy: "Chồng đĩa ăn tiệc: chiếc đĩa rửa sau cùng đặt lên đỉnh sẽ là chiếc được lấy ra dùng đầu tiên.",
  },
  "hàng đợi": {
    plainMeaning: "Cấu trúc dữ liệu hoạt động theo nguyên tắc Vào trước - Ra trước (FIFO: First In, First Out).",
    analogy: "Hàng người xếp hàng mua vé: ai tới trước xếp hàng trước sẽ được mua vé trước.",
  },
  "cây nhị phân tìm kiếm": {
    plainMeaning: "Cây phân cấp trong đó mọi nút con bên trái đều nhỏ hơn nút cha, và mọi nút con bên phải đều lớn hơn nút cha.",
    analogy: "Cách sắp xếp danh bạ điện thoại hay từ điển: từ bắt đầu bằng chữ A nằm bên trái, chữ Z nằm bên phải, giúp tra cứu cực nhanh.",
  },
  "bảng băm": {
    plainMeaning: "Cấu trúc dữ liệu ánh xạ khóa (key) thành chỉ mục bộ nhớ bằng hàm băm để truy xuất dữ liệu với thời gian gần như tức thì.",
    analogy: "Tủ gửi đồ ở siêu thị: mỗi khách nhận một chiếc chìa khóa có đánh số ô tủ chính xác, đến lấy đồ là mở ngay không cần tìm.",
  },
  "độ phức tạp o(1)": {
    plainMeaning: "Thời gian thực thi của thuật toán là hằng số, hoàn toàn không phụ thuộc vào kích thước dữ liệu đầu vào.",
    analogy: "Công tắc đèn trong phòng: dù trong phòng có 1 người hay 100 người thì bấm một cái là đèn sáng ngay lập tức.",
  },
  "độ phức tạp o(n)": {
    plainMeaning: "Thời gian thực thi tăng tỷ lệ thuận tuyến tính với số lượng phần tử dữ liệu đầu vào.",
    analogy: "Đếm từng tờ tiền trong xấp tiền: nếu xấp tiền dày gấp đôi thì thời gian đếm sẽ lâu gấp đôi.",
  },
  "thuật toán dijkstra": {
    plainMeaning: "Thuật toán tìm đường đi ngắn nhất từ một đỉnh xuất phát đến tất cả các đỉnh khác trong đồ thị có trọng số không âm.",
    analogy: "Giọt nước loang dần trên mặt phẳng: nó sẽ luôn tràn tới các vị trí trũng nhất và gần nhất trước tiên.",
  },

  // --- Cơ Sở Dữ Liệu & Hệ Quản Trị SQL (Giáo trình Chuẩn & Nâng Cao) ---
  "sql": {
    plainMeaning: "Ngôn ngữ truy vấn có cấu trúc chuẩn để giao tiếp, thao tác và quản lý dữ liệu trong các hệ quản trị cơ sở dữ liệu quan hệ (RDBMS).",
    analogy: "Chiếc chìa khóa vạn năng và ngôn ngữ chung giúp con người ra lệnh cho thủ thư dữ liệu làm việc chính xác 100%.",
  },
  "cơ sở dữ liệu (database)": {
    plainMeaning: "Kho lưu trữ dữ liệu điện tử được tổ chức bài bản để phục vụ việc lưu trữ, truy xuất và bảo mật lâu dài.",
    analogy: "Một kho lưu trữ thông minh có mã số định vị thay vì đống hồ sơ giấy chất đống trong phòng.",
  },
  "bảng (table: row & column)": {
    plainMeaning: "Tập hợp dữ liệu được cấu trúc dưới dạng các Hàng (Row/Record đại diện cho từng đối tượng) và Cột (Column/Field đại diện cho thuộc tính).",
    analogy: "Trang danh sách lớp học: mỗi dòng là thông tin một bạn học sinh, mỗi cột là Tên, Ngày sinh, Quê quán.",
  },
  "hệ quản trị csdl quan hệ (rdbms)": {
    plainMeaning: "Hệ thống phần mềm chuyên dụng (như PostgreSQL, MySQL, SQL Server) quản lý các bảng dữ liệu có liên kết quan hệ và đảm bảo toàn vẹn dữ liệu.",
    analogy: "Người quản lý thư viện chuyên nghiệp kiểm soát mọi giá sách và cấp quyền truy cập an toàn cho người mượn.",
  },
  "create table": {
    plainMeaning: "Lệnh DDL khởi tạo một bảng dữ liệu mới kèm theo định nghĩa các cột, kiểu dữ liệu và ràng buộc nguyên vẹn.",
    analogy: "Kẻ một khung bảng mới tinh vào cuốn sổ nhật ký trước khi bắt đầu viết nội dung.",
  },
  "alter table": {
    plainMeaning: "Lệnh DDL thay đổi cấu trúc bảng đang tồn tại như thêm cột, đổi kiểu dữ liệu hoặc xóa bớt cột.",
    analogy: "Kẻ thêm một cột ghi chú vào trang sổ có sẵn mà không cần xé bỏ cuốn sổ.",
  },
  "drop table": {
    plainMeaning: "Lệnh DDL xóa vĩnh viễn toàn bộ bảng cùng cấu trúc và toàn bộ dữ liệu bên trong khỏi cơ sở dữ liệu.",
    analogy: "Xé bỏ hoàn toàn một trang sổ và đốt đi, không thể phục hồi lại.",
  },
  "truncate table": {
    plainMeaning: "Lệnh DDL làm sạch toàn bộ dữ liệu trong bảng trong tích tắc nhưng vẫn giữ nguyên khung cấu trúc bảng.",
    analogy: "Dùng khăn lau sạch bảng đen, để lại khung bảng trống tinh tươm để viết tiết học mới.",
  },
  "insert into": {
    plainMeaning: "Lệnh DML thêm một hoặc nhiều hàng dữ liệu mới vào bảng dữ liệu.",
    analogy: "Điền thêm một dòng học sinh mới nhập học vào cuối danh sách lớp.",
  },
  "update": {
    plainMeaning: "Lệnh DML chỉnh sửa giá trị dữ liệu của một hoặc nhiều cột trong các hàng đã tồn tại.",
    analogy: "Dùng bút viết đè số điện thoại mới khi học sinh thông báo đổi số liên lạc.",
  },
  "delete": {
    plainMeaning: "Lệnh DML xóa các hàng dữ liệu thỏa mãn điều kiện nhất định ra khỏi bảng.",
    analogy: "Gạch tên một thành viên đã chuyển trường ra khỏi danh sách lớp.",
  },
  "mệnh đề where trong dml": {
    plainMeaning: "Điều kiện bắt buộc đi kèm UPDATE/DELETE để chỉ tác động lên đúng các bản ghi mong muốn, tránh cập nhật hoặc xóa nhầm toàn bộ bảng.",
    analogy: "Tấm biển chỉ định rõ tên người cần trao giải thay vì phát bừa cho tất cả mọi người trong khán phòng.",
  },
  "select": {
    plainMeaning: "Lệnh DQL trích xuất dữ liệu từ một hoặc nhiều bảng theo các tiêu chí và cột được chọn.",
    analogy: "Mở cuốn sổ danh bạ và đọc to những số điện thoại cần liên lạc.",
  },
  "mệnh đề where": {
    plainMeaning: "Bộ lọc dữ liệu, chỉ giữ lại các hàng thỏa mãn biểu thức điều kiện logic.",
    analogy: "Chiếc sàng lọc hạt cà phê: chỉ giữ lại những hạt đạt chuẩn kích thước và loại bỏ phần còn lại.",
  },
  "toán tử so sánh & logic": {
    plainMeaning: "Các phép so sánh (=, <>, <, >) kết hợp với logic AND, OR, NOT để xây dựng điều kiện lọc dữ liệu chặt chẽ.",
    analogy: "Luật tuyển sinh: học sinh phải có điểm toán trên 8 VÀ điểm văn trên 7 mới trúng tuyển.",
  },
  "toán tử tìm kiếm like & in": {
    plainMeaning: "Toán tử kiểm tra dữ liệu nằm trong một danh sách (IN) hoặc khớp với mẫu ký tự đại diện (LIKE '%tu%').",
    analogy: "Tìm kiếm danh bạ thông minh: gõ vài chữ cái đầu là gợi ý ra ngay những người có tên tương tự.",
  },
  "order by (asc / desc)": {
    plainMeaning: "Mệnh đề sắp xếp dữ liệu theo thứ tự tăng dần (ASC) hoặc giảm dần (DESC).",
    analogy: "Xếp hàng học sinh từ thấp đến cao trước khi bước vào lớp học.",
  },
  "group by": {
    plainMeaning: "Mệnh đề gom nhóm các hàng có cùng giá trị ở một cột để thực hiện tính toán tổng hợp theo từng nhóm.",
    analogy: "Tập hợp các học sinh về đúng nhóm tổ của mình để tính điểm thi đua từng tổ.",
  },
  "mệnh đề having": {
    plainMeaning: "Mệnh đề lọc dữ liệu trên các nhóm sau khi đã gom bằng GROUP BY (khác với WHERE lọc từng dòng trước khi gom).",
    analogy: "Sau khi tính điểm thi đua từng tổ, chỉ chọn khen thưởng những tổ đạt trên 90 điểm.",
  },
  "phân biệt where và having": {
    plainMeaning: "WHERE lọc từng dòng trước khi nhóm; HAVING lọc trên kết quả tính toán của cả nhóm sau khi đã GROUP BY.",
    analogy: "WHERE là cửa soát vé lọc từng người vào rạp; HAVING là ban giám khảo chọn ra các nhóm nhảy đạt giải.",
  },
  "count()": {
    plainMeaning: "Hàm tổng hợp đếm số lượng hàng dữ liệu thỏa mãn điều kiện.",
    analogy: "Người đếm số lượng người tham gia buổi hội thảo.",
  },
  "sum()": {
    plainMeaning: "Hàm tổng hợp tính tổng các giá trị số trong một cột.",
    analogy: "Cộng dồn tất cả các khoản chi tiêu trong tháng để ra tổng chi phí.",
  },
  "avg()": {
    plainMeaning: "Hàm tổng hợp tính giá trị trung bình cộng của một cột số.",
    analogy: "Tính điểm trung bình học kỳ của một học sinh từ điểm các môn học.",
  },
  "min() & max()": {
    plainMeaning: "Hàm tổng hợp tìm giá trị nhỏ nhất và lớn nhất trong một tập hợp dữ liệu.",
    analogy: "Tìm người cao nhất và người thấp nhất trong một đội bóng rổ.",
  },
  "khóa chính (pk) & khóa ngoại (fk)": {
    plainMeaning: "Khóa chính (PK) định danh duy nhất một hàng trong bảng; Khóa ngoại (FK) tham chiếu tới khóa chính của bảng khác để tạo liên kết quan hệ.",
    analogy: "Số Căn cước công dân của bạn là PK; mã số thẻ bảo hiểm y tế liên kết với CCCD của bạn là FK.",
  },
  "inner join": {
    plainMeaning: "Phép kết hợp bảng chỉ giữ lại những hàng có khóa liên kết khớp ở cả hai bảng tham gia.",
    analogy: "Phần giao thoa của hai vòng tròn: chỉ lấy những bạn vừa tham gia câu lạc bộ ghi-ta vừa tham gia câu lạc bộ ca hát.",
  },
  "left join": {
    plainMeaning: "Phép kết hợp giữ lại toàn bộ các hàng từ bảng bên trái và ghép thêm thông tin bảng bên phải nếu khớp (không khớp thì để NULL).",
    analogy: "Lấy danh sách tất cả nhân viên công ty, ai có xe ô tô thì ghi biển số, ai chưa có xe thì để trống.",
  },
  "right join": {
    plainMeaning: "Phép kết hợp giữ lại toàn bộ các hàng từ bảng bên phải và chỉ lấy các hàng khớp từ bảng bên trái.",
    analogy: "Lấy danh sách tất cả dự án trong công ty, dự án nào có người phụ trách thì ghi tên, dự án chưa có ai thì để trống.",
  },
  "full outer join": {
    plainMeaning: "Phép kết hợp giữ lại toàn bộ dữ liệu của cả hai bảng, ghép đôi nếu khớp và để NULL nếu một bên thiếu.",
    analogy: "Gộp chung danh sách khách mời của cả hai bên gia đình, ai có người đi kèm thì ngồi chung, ai đi một mình vẫn có chỗ.",
  },
  "truy vấn lồng (subquery)": {
    plainMeaning: "Câu lệnh SELECT nhúng bên trong mệnh đề WHERE, FROM hoặc HAVING của một câu lệnh SQL khác.",
    analogy: "Hộp quà nhiều lớp: mở chiếc hộp nhỏ bên trong để lấy chìa khóa mở chiếc hộp to bên ngoài.",
  },
  "bảng ảo (view)": {
    plainMeaning: "Bảng ảo lưu câu lệnh truy vấn có sẵn, không chiếm bộ nhớ lưu dữ liệu nhưng giúp bảo mật và tái sử dụng logic phức tạp.",
    analogy: "Ô cửa kính nhìn vào bếp nhà hàng: thực khách chỉ nhìn thấy món ăn đẹp mắt mà không thấy các công thức chế biến bí mật phía sau.",
  },
  "thủ tục lưu trữ (stored procedure)": {
    plainMeaning: "Tập hợp các lệnh SQL được biên dịch và lưu trữ sẵn trên cơ sở dữ liệu, cho phép gọi thực thi tái sử dụng nhiều lần.",
    analogy: "Nút bấm pha cà phê tự động: bấm một nút là máy tự đun nước, xay hạt và chiết xuất theo quy trình chuẩn hóa.",
  },
  "1nf (tính nguyên tử)": {
    plainMeaning: "Dạng chuẩn 1: Mỗi ô dữ liệu chỉ chứa đúng một giá trị duy nhất, không chứa danh sách hoặc mảng giá trị lặp lại.",
    analogy: "Mỗi ô trên bảng ghi điểm chỉ ghi một con số duy nhất, không ghi gộp '8, 9, 10' vào chung một ô.",
  },
  "2nf (phụ thuộc đầy đủ)": {
    plainMeaning: "Dạng chuẩn 2: Đã đạt 1NF và mọi cột không khóa đều phải phụ thuộc vào toàn bộ khóa chính (loại bỏ phụ thuộc một phần).",
    analogy: "Mỗi thông tin trên thẻ sinh viên phải gắn liền với toàn bộ mã sinh viên, không thể chỉ phụ thuộc vào mã lớp.",
  },
  "3nf (không bắc cầu)": {
    plainMeaning: "Dạng chuẩn 3: Đã đạt 2NF và không có sự phụ thuộc bắc cầu (A suy ra B, B suy ra C) giữa các cột không khóa.",
    analogy: "Biết mã nhân viên thì ra phòng ban, nhưng thông tin chi tiết của phòng ban (trưởng phòng) phải để ở bảng Phòng Ban riêng chứ không ghi trùng lặp ở từng nhân viên.",
  },
  "phi chuẩn hóa (denormalization)": {
    plainMeaning: "Kỹ thuật chủ động chấp nhận dư thừa dữ liệu có kiểm soát để giảm bớt số lượng phép JOIN, tăng tốc độ đọc dữ liệu quy mô lớn.",
    analogy: "In sẵn giá tiền từng món lên từng chiếc bánh thay vì bắt khách hàng lật mở cuốn sổ giá cả ở quầy thu ngân.",
  },
  "ctes (mệnh đề with)": {
    plainMeaning: "Common Table Expressions: bảng tạm được định nghĩa bằng mệnh đề WITH, giúp chia tách truy vấn khổng lồ thành các module nhỏ dễ đọc.",
    analogy: "Làm nháp các bước giải toán trung gian rõ ràng từng dòng trước khi ghi kết quả cuối cùng vào bài thi.",
  },
  "recursive cte (with recursive)": {
    plainMeaning: "Truy vấn CTE đệ quy tự gọi lại chính nó để duyệt dữ liệu dạng cây nhiều cấp như danh mục khóa học, sơ đồ tổ chức công ty.",
    analogy: "Cây gia phả: lần từ ông tổ xuống đời cha, rồi từ đời cha xuống đời con cháu theo từng thế hệ nối tiếp.",
  },
  "over() & partition by": {
    plainMeaning: "Cú pháp định nghĩa phân vùng cửa sổ dữ liệu để áp dụng hàm phân tích Window Functions mà không làm gộp dòng.",
    analogy: "Chia học sinh thành từng tổ để so sánh thứ bậc trong tổ đó mà không xóa tên bạn nào khỏi danh sách lớp.",
  },
  "row_number()": {
    plainMeaning: "Hàm phân tích đánh số thứ tự tuần tự từ 1 đến N cho các hàng trong từng phân vùng cửa sổ.",
    analogy: "Phát số thứ tự xếp hàng từ 1 đến hết cho từng người tại quầy giao dịch.",
  },
  "rank() & dense_rank()": {
    plainMeaning: "Hàm phân tích xếp hạng dữ liệu (RANK nhảy bậc nếu đồng hạng, DENSE_RANK không nhảy bậc).",
    analogy: "Bảng trao huy chương: hai người cùng điểm số 1 thì đồng hạng Nhất, người kế tiếp nhận hạng Nhì hoặc Ba tùy cách xếp.",
  },
  "hàm trượt lead() & lag()": {
    plainMeaning: "Hàm trượt cửa sổ cho phép đọc dữ liệu của hàng đứng sau (LEAD) hoặc hàng đứng trước (LAG) để so sánh biến động.",
    analogy: "Nhìn vào gương chiếu hậu (LAG) để xem xe phía sau và nhìn qua kính lái (LEAD) để xem khoảng cách xe phía trước.",
  },
  "giao dịch (begin / commit / rollback)": {
    plainMeaning: "Cơ chế quản lý khối thao tác dữ liệu: BEGIN bắt đầu, COMMIT lưu vĩnh viễn khi thành công, ROLLBACK hoàn tác toàn bộ khi có lỗi.",
    analogy: "Chức năng Undo trên máy tính: nếu vẽ sai một nét thì bấm Ctrl+Z để quay về trạng thái ban đầu như chưa có chuyện gì xảy ra.",
  },
  "đặc tính acid": {
    plainMeaning: "Bốn tính chất vàng bảo đảm toàn vẹn dữ liệu: Nguyên tử (Atomicity), Nhất quán (Consistency), Cô lập (Isolation), Bền vững (Durability).",
    analogy: "Quy trình chuyển tiền ngân hàng: tiền trừ ở người gửi thì bắt buộc phải cộng vào người nhận; nếu có sự cố giữa chừng thì tiền tự quay về.",
  },
  "mức độ cô lập (isolation levels)": {
    plainMeaning: "Cấp độ kiểm soát mức độ nhìn thấy dữ liệu giữa các giao dịch chạy đồng thời (Read Committed, Repeatable Read, Serializable).",
    analogy: "Phòng cách âm chuyên dụng: người bên trong bàn chuyện kinh doanh không bị người bên ngoài nhìn lén hay nghe trộm.",
  },
  "b-tree index": {
    plainMeaning: "Cấu trúc chỉ mục dạng cây cân bằng giúp hệ quản trị CSDL tìm kiếm dữ liệu với độ phức tạp O(log n) cực nhanh.",
    analogy: "Mục lục đầu sách: giúp bạn lật đúng trang cần đọc trong 1 giây thay vì phải đọc lướt qua hàng nghìn trang sách.",
  },
  "gin / gist index": {
    plainMeaning: "Chỉ mục đảo ngược trong PostgreSQL chuyên dùng cho tìm kiếm mảng dữ liệu, tài liệu JSON/JSONB và tìm kiếm toàn văn.",
    analogy: "Bảng tra cứu từ vựng ở cuối sách y khoa: tìm một triệu chứng bệnh là ra ngay danh sách tất cả các trang nhắc tới triệu chứng đó.",
  },
  "lệnh explain & explain analyze": {
    plainMeaning: "Lệnh phân tích kế hoạch thực thi (Execution Plan) của câu truy vấn, đo lường thời gian chạy và chỉ ra chỗ nghẽn tài nguyên.",
    analogy: "Bác sĩ chụp phim cộng hưởng từ MRI cho câu lệnh SQL để nhìn rõ từng mắt xích đang chạy nhanh hay chậm.",
  },
  "enable row level security": {
    plainMeaning: "Lệnh kích hoạt tính năng bảo mật cấp độ từng hàng trong PostgreSQL, ngăn chặn mọi truy cập trái phép vào bảng.",
    analogy: "Khóa cửa an ninh cho tòa nhà: từ nay chỉ những ai có thẻ từ hợp lệ mới được mở cửa vào phòng của mình.",
  },
  "create policy": {
    plainMeaning: "Lệnh thiết lập chính sách phân quyền chi tiết cho phép user cụ thể được SELECT, INSERT, UPDATE, hoặc DELETE hàng nào.",
    analogy: "Bản quy chế nội bộ ghi rõ: học viên chỉ được xem và sửa bài tập của chính mình, giảng viên được quyền xem bài của cả lớp.",
  },
  "auth.uid()": {
    plainMeaning: "Hàm tiện ích trong Supabase/PostgreSQL trả về ID định danh duy nhất của người dùng hiện tại đang đăng nhập.",
    analogy: "Mã căn cước công dân gắn chip xác nhận chính chủ mỗi khi bạn làm thủ tục hành chính.",
  },
  "kiểu dữ liệu jsonb": {
    plainMeaning: "Kiểu dữ liệu nhị phân trong PostgreSQL lưu trữ JSON đã được tối ưu hóa, hỗ trợ đánh chỉ mục và truy vấn linh hoạt như NoSQL.",
    analogy: "Chiếc túi thần kỳ Doraemon: bạn có thể nhét đủ loại đồ vật với kích thước và hình dạng khác nhau vào chung một chỗ mà vẫn lấy ra rất nhanh.",
  },
  "toán tử trích xuất (->, ->>)": {
    plainMeaning: "Toán tử trong PostgreSQL: -> lấy ra đối tượng JSON, ->> lấy ra giá trị dạng chuỗi văn bản thuần túy.",
    analogy: "Mở hộp quà: -> là lấy chiếc hộp con bên trong, ->> là lấy hẳn món quà bên trong ra để sử dụng.",
  },
  "toán tử chứa (@>)": {
    plainMeaning: "Toán tử kiểm tra dữ liệu JSONB bên trái có chứa toàn bộ cặp key-value chỉ định ở bên phải hay không.",
    analogy: "Bộ lọc kiểm tra giỏ hàng: kiểm tra xem giỏ hàng có chứa 'áo thun màu đỏ' hay không.",
  },

  // =========================================================================
  // TOÁN CAO CẤP & TOÁN RỜI RẠC (LINEAR ALGEBRA, CALCULUS & DISCRETE MATH)
  // =========================================================================
  "ma trận (matrix)": {
    plainMeaning: "Bảng số liệu hình chữ nhật gồm các hàng và cột biểu diễn hệ phương trình, phép biến đổi không gian hoặc dữ liệu nhiều chiều.",
    analogy: "Bảng tính Excel với các hàng và cột: mỗi ô chứa một con số đại diện cho một thuộc tính như điểm số hoặc tọa độ pixel ảnh.",
  },
  "phép nhân ma trận": {
    plainMeaning: "Phép toán kết hợp hàng của ma trận thứ nhất với cột của ma trận thứ hai theo tích vô hướng để tạo ra ma trận mới đại diện cho biến đổi không gian liên tiếp.",
    analogy: "Dây chuyền sản xuất: nguyên liệu đi qua khâu thứ nhất rồi tiếp tục qua khâu thứ hai để ra sản phẩm hoàn chỉnh.",
  },
  "ma trận chuyển vị (transpose)": {
    plainMeaning: "Phép toán đổi chỗ hàng thành cột và cột thành hàng trong ma trận.",
    analogy: "Xoay ngang màn hình điện thoại: dòng chữ đang xếp dọc chuyển thành xếp ngang.",
  },
  "định thức (determinant)": {
    plainMeaning: "Một giá trị vô hướng tính từ ma trận vuông biểu thị hệ số phóng đại diện tích hoặc thể tích và cho biết ma trận có nghịch đảo được hay không.",
    analogy: "Hệ số co giãn của tấm bạt cao su khi kéo: nếu định thức bằng 0, tấm bạt bị bẹp dúm thành một đường thẳng và không thể mở rộng trở lại.",
  },
  "ma trận nghịch đảo (inverse matrix)": {
    plainMeaning: "Ma trận A⁻¹ mà khi nhân với ma trận ban đầu A sẽ tạo ra ma trận đơn vị I (ma trận giữ nguyên mọi thứ).",
    analogy: "Nút Undo (Ctrl+Z): hoàn tác chính xác mọi thao tác vừa biến đổi để đưa mọi thứ về trạng thái ban đầu.",
  },
  "phép khử gauss-jordan": {
    plainMeaning: "Thuật toán biến đổi hàng sơ cấp từng bước để đưa ma trận về dạng bậc thang rút gọn, từ đó tìm nghiệm hệ phương trình tuyến tính.",
    analogy: "Giải mê cung bằng cách loại trừ dần các ngõ cụt cho đến khi chỉ còn một con đường duy nhất dẫn đến đích.",
  },
  "vector không gian": {
    plainMeaning: "Một phần tử có cả hướng và độ lớn trong không gian n chiều, hoặc một danh sách các con số có thứ tự.",
    analogy: "Mũi tên chỉ đường trên bản đồ: vừa cho biết hướng đi (đông tây nam bắc) vừa cho biết khoảng cách cần đi (5km).",
  },
  "độc lập tuyến tính": {
    plainMeaning: "Tập hợp các vector mà không có bất kỳ vector nào có thể biểu diễn được bằng tổ hợp tuyến tính của các vector còn lại (không ai bị dư thừa).",
    analogy: "Nhóm làm việc gồm các chuyên gia độc lập: mỗi người giỏi một lĩnh vực riêng biệt, không ai có thể làm thay việc của người khác.",
  },
  "cơ sở & số chiều (basis & dimension)": {
    plainMeaning: "Cơ sở là tập vector độc lập tuyến tính tối thiểu đủ để tạo ra toàn bộ không gian; số lượng vector trong cơ sở chính là số chiều của không gian.",
    analogy: "Hệ trục tọa độ 3D (dài, rộng, cao): bạn chỉ cần đúng 3 chiều này là định vị được mọi vật thể trong phòng.",
  },
  "trị riêng (eigenvalues)": {
    plainMeaning: "Hệ số tỉ lệ co giãn độ dài của vector riêng khi bị biến đổi bởi một ma trận mà không bị đổi hướng.",
    analogy: "Tấm kính lúp chỉ phóng to kích thước của chú kiến lên 3 lần mà không làm chú kiến bị quay vòng sang hướng khác.",
  },
  "vector riêng (eigenvectors)": {
    plainMeaning: "Vector đặc biệt mà phương hướng của nó giữ nguyên không đổi sau khi bị ma trận tác động biến đổi không gian.",
    analogy: "Trục quay của Trái Đất: khi cả quả địa cầu tự quay, chỉ duy nhất trục Bắc - Nam giữ nguyên hướng cố định.",
  },
  "giới hạn hàm số (limit)": {
    plainMeaning: "Giá trị mà hàm số tiến dần tới khi biến số đầu vào tiệm cận đến một điểm nào đó.",
    analogy: "Bạn bước từng bước chậm dần về phía cánh cửa: khoảng cách đến cửa ngày càng nhỏ đến mức gần như chạm vào cửa.",
  },
  "đạo hàm riêng (partial derivative)": {
    plainMeaning: "Tốc độ thay đổi của hàm nhiều biến theo một biến duy nhất khi tất cả các biến số khác được giữ cố định.",
    analogy: "Đo độ dốc quả đồi khi bạn chỉ bước thẳng về hướng Đông mà không rẽ sang hướng Bắc.",
  },
  "vector gradient": {
    plainMeaning: "Vector chứa tất cả các đạo hàm riêng, luôn chỉ theo hướng dốc tăng nhanh nhất của hàm số.",
    analogy: "Chiếc la bàn chỉ hướng đỉnh núi: nó luôn chỉ về sườn dốc dựng đứng nhất để leo lên đỉnh nhanh nhất.",
  },
  "quy tắc chuỗi (chain rule)": {
    plainMeaning: "Quy tắc tính đạo hàm của hàm hợp bằng tích các đạo hàm thành phần, nền tảng của thuật toán Backpropagation trong mạng neural AI.",
    analogy: "Chuỗi bánh răng đồng hồ: bánh răng A quay làm quay bánh răng B, bánh răng B quay làm quay kim đồng hồ C.",
  },
  "gradient descent": {
    plainMeaning: "Thuật toán tối ưu hóa lặp lại từng bước ngược hướng gradient để tìm điểm thấp nhất (cực tiểu sai số) của hàm mất mát.",
    analogy: "Người leo núi đi xuống thung lũng trong màn sương mù dày đặc: cứ mỗi bước chân, anh ta thăm dò và bước theo hướng dốc xuống sâu nhất.",
  },
  "tốc độ học (learning rate)": {
    plainMeaning: "Độ dài bước nhảy ở mỗi vòng lặp khi cập nhật trọng số trong thuật toán Gradient Descent.",
    analogy: "Đo độ dài sải chân khi dò đường: bước quá dài dễ vấp ngã hoặc trượt qua đáy thung lũng, bước quá ngắn thì đi rất lâu mới tới đích.",
  },
  "tích phân xác định": {
    plainMeaning: "Tổng tích lũy vô hạn các phần tử cực nhỏ dưới đường cong hàm số giữa hai cận giới hạn.",
    analogy: "Hứng nước mưa vào thùng: tổng lượng nước trong thùng là tích lũy của vô số hạt mưa nhỏ rơi xuống theo thời gian.",
  },
  "mệnh đề chân trị": {
    plainMeaning: "Một câu khẳng định dứt khoát chỉ có thể nhận một trong hai giá trị chân lý: Đúng (True) hoặc Sai (False).",
    analogy: "Công tắc đèn: chỉ có 2 trạng thái rõ ràng là Bật hoặc Tắt, không có trạng thái mập mờ ở giữa.",
  },
  "phép kéo theo (p → q)": {
    plainMeaning: "Phép toán logic chỉ sai khi mệnh đề tiền đề P đúng nhưng mệnh đề kết luận Q lại sai.",
    analogy: "Lời hứa: 'Nếu trời mưa (P) thì tôi mang ô (Q)'. Bạn chỉ thất hứa khi trời mưa mà bạn lại không mang ô.",
  },
  "vị từ p(x)": {
    plainMeaning: "Một khẳng định có chứa biến số x, câu này chỉ trở thành mệnh đề đúng hoặc sai khi x nhận một giá trị cụ thể.",
    analogy: "Chiếc áo có size: câu 'Chiếc áo này vừa với người x' sẽ đúng hoặc sai tùy thuộc vào người mặc thử x là ai.",
  },
  "lượng từ với mọi (∀)": {
    plainMeaning: "Ký hiệu logic khẳng định tính chất đúng cho tất cả mọi phần tử thuộc tập hợp.",
    analogy: "Quy định lớp học: 'Mọi học sinh trong lớp đều phải đeo khăn quàng đỏ'.",
  },
  "lượng từ tồn tại (∃)": {
    plainMeaning: "Ký hiệu logic khẳng định có ít nhất một phần tử trong tập hợp thỏa mãn tính chất.",
    analogy: "Thông báo tìm kiếm: 'Có ít nhất một bạn trong lớp có chìa khóa phòng học'.",
  },
  "tích descartes (cartesian product)": {
    plainMeaning: "Tập hợp tất cả các cặp có thứ tự (a, b) trong đó a thuộc tập A và b thuộc tập B.",
    analogy: "Phối đồ: tập hợp gồm 3 chiếc áo và 2 chiếc quần sẽ tạo ra 3 × 2 = 6 bộ trang phục kết hợp khác nhau.",
  },
  "quan hệ tương đương & lớp tương đương": {
    plainMeaning: "Quan hệ thỏa mãn cả ba tính chất phản xạ, đối xứng và bắc cầu, giúp phân chia một tập hợp lớn thành các nhóm riêng biệt không chồng chéo.",
    analogy: "Phân loại học sinh theo năm sinh: các bạn sinh cùng năm 2005 thuộc chung một nhóm lớp tương đương.",
  },
  "quan hệ thứ tự bộ phận (poset)": {
    plainMeaning: "Quan hệ thỏa mãn tính phản xạ, phản đối xứng và bắc cầu, xác định thứ tự trước sau giữa một số phần tử trong tập hợp.",
    analogy: "Cây thư mục trên máy tính hoặc sơ đồ môn học tiên quyết: bạn phải học 'Nhập môn lập trình' trước khi học 'Cấu trúc dữ liệu'.",
  },
  "đơn ánh (injective)": {
    plainMeaning: "Ánh xạ mà hai phần tử khác nhau ở tập nguồn luôn cho ra hai kết quả khác nhau ở tập đích (không bị trùng lặp).",
    analogy: "Mỗi công dân có một số thẻ căn cước duy nhất: không bao giờ có chuyện 2 người khác nhau lại chung một số thẻ.",
  },
  "toàn ánh (surjective)": {
    plainMeaning: "Ánh xạ mà mọi phần tử ở tập đích đều là ảnh của ít nhất một phần tử ở tập nguồn (không có phần tử đích nào bị bỏ trống).",
    analogy: "Rạp chiếu phim kín chỗ: mỗi ghế trong rạp đều có ít nhất một khán giả ngồi xem.",
  },
  "song ánh & hàm ngược (bijection)": {
    plainMeaning: "Ánh xạ vừa là đơn ánh vừa là toàn ánh, tạo nên sự tương ứng 1-1 hoàn hảo giữa hai tập hợp và cho phép đảo ngược quá trình không mất mát.",
    analogy: "Cặp chìa khóa và ổ khóa chính chủ: một chìa chỉ mở đúng một ổ, và một ổ chỉ vừa vặn đúng một chìa.",
  },
  "nguyên lý lồng chim dirichlet": {
    plainMeaning: "Nếu nhốt k + 1 con chim bồ câu vào k cái lồng thì chắc chắn có ít nhất một cái lồng chứa từ 2 con chim trở lên.",
    analogy: "Phòng có 13 người thì chắc chắn có ít nhất 2 người sinh cùng một tháng (vì chỉ có 12 tháng trong năm).",
  },
  "hệ thức truy hồi tuyến tính": {
    plainMeaning: "Phương trình biểu diễn phần tử thứ n qua các phần tử đứng trước nó theo dạng tổ hợp tuyến tính.",
    analogy: "Dãy Fibonacci: số tiền tiết kiệm tháng này bằng tổng số tiền của hai tháng liền trước cộng lại.",
  },
  "bìa karnaugh (k-map)": {
    plainMeaning: "Bảng đồ họa trực quan dùng mã Gray để nhóm các số 1 liền kề nhằm tối thiểu hóa biểu thức hàm Boole về dạng mạch gọn nhất.",
    analogy: "Trò chơi ghép hình tetris: gom các khối ô vuông kề nhau thành những mảng lớn để dọn bàn nhanh nhất.",
  },
  "ma trận kề & danh sách kề": {
    plainMeaning: "Hai cấu trúc dữ liệu kinh điển để lưu đồ thị: ma trận kề tra cứu cạnh trong O(1) nhưng tốn O(V²) bộ nhớ, danh sách kề tối ưu cho đồ thị thưa O(V+E).",
    analogy: "Ma trận kề giống bảng kẻ ô kiểm tra mọi người có quen nhau không; danh sách kề giống cuốn danh bạ chỉ lưu những người bạn thân của từng người.",
  },
  "đường đi & chu trình euler": {
    plainMeaning: "Đường đi qua mọi cạnh của đồ thị đúng một lần; tồn tại khi và chỉ khi đồ thị liên thông và mọi đỉnh đều có bậc chẵn (hoặc đúng 2 đỉnh bậc lẻ).",
    analogy: "Trò chơi vẽ hình bằng một nét liền không nhấc bút khỏi mặt giấy và không đồ lại bất kỳ đoạn thẳng nào hai lần.",
  },
  "thuật toán kruskal (disjoint set)": {
    plainMeaning: "Thuật toán tham lam tìm cây khung nhỏ nhất bằng cách sắp xếp tất cả các cạnh theo trọng số tăng dần rồi lần lượt thêm cạnh nếu không tạo chu trình.",
    analogy: "Công ty viễn thông nối cáp mạng: luôn chọn đoạn dây rẻ tiền nhất để nối hai cột điện chưa thông nhau cho đến khi cả mạng lưới được kết nối.",
  },
  "sắc số đồ thị (chromatic number)": {
    plainMeaning: "Số lượng màu tối thiểu cần dùng để tô màu các đỉnh của đồ thị sao cho hai đỉnh kề nhau không bao giờ cùng màu.",
    analogy: "Xếp lịch thi học kỳ: các môn học có chung sinh viên thi không được xếp cùng một ca thi (màu đại diện cho ca thi).",
  },
  "dfa (deterministic finite automaton)": {
    plainMeaning: "Máy trạng thái hữu hạn đơn định: tại mỗi trạng thái khi đọc một ký tự đầu vào, nó chuyển sang duy nhất một trạng thái tiếp theo xác định.",
    analogy: "Máy bán nước tự động: từ trạng thái 'chờ', bạn nhét đúng đồng 10 nghìn thì máy chuyển sang trạng thái 'nhả lon nước', hành vi hoàn toàn đoán trước được.",
  },
};

/**
 * Tra cứu giải thích khái niệm chuẩn xác từ Knowledge Base hoặc sinh giải thích ngữ cảnh thông minh
 */
function getConceptExplanation(term: string, fallbackSummary?: string): { plainMeaning: string; analogy: string } {
  const normalized = term.trim().toLowerCase();

  // 1. Tìm chính xác hoặc chứa trong Knowledge Base
  if (CONCEPT_KNOWLEDGE_BASE[normalized]) {
    return CONCEPT_KNOWLEDGE_BASE[normalized];
  }

  for (const [key, value] of Object.entries(CONCEPT_KNOWLEDGE_BASE)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return value;
    }
  }

  // 2. Fallback thông minh dựa trên ngữ cảnh thuật ngữ
  const plainMeaning = fallbackSummary
    ? fallbackSummary
    : `Bản chất nguyên lý của "${term}": Mắt xích quan trọng giúp hệ thống vận hành ổn định và đảm bảo tính đúng đắn logic của bài toán.`;

  const analogy = `Có thể liên hệ với một quy trình quen thuộc trong đời sống (như dòng chảy nước qua đường ống, luật chơi thể thao, hay việc xếp hàng) để người nghe dễ hình dung cơ chế.`;

  return { plainMeaning, analogy };
}

/**
 * Tìm kiếm bài giảng theo Tiêu đề, Slug hoặc ID
 */
export function findLectureData(query: string): CatalogTopic | undefined {
  if (!query) return undefined;
  const q = query.trim().toLowerCase();

  // 1. Tìm trong ACADEMIC_TOPICS
  const fromAcademic = ACADEMIC_TOPICS.find(
    (t) =>
      t.id.toLowerCase() === q ||
      t.slug.toLowerCase() === q ||
      t.title.toLowerCase() === q ||
      (t.titleVi && t.titleVi.toLowerCase() === q)
  );
  if (fromAcademic) return fromAcademic;

  // 2. Tìm trong THREE_TIER_LECTURES
  const fromThreeTier = THREE_TIER_LECTURES.find(
    (t) =>
      t.id.toLowerCase() === q ||
      t.slug.toLowerCase() === q ||
      t.title.toLowerCase() === q
  );
  if (fromThreeTier) return fromThreeTier;

  // 3. Tìm gần đúng
  return (
    ACADEMIC_TOPICS.find((t) => t.title.toLowerCase().includes(q)) ||
    THREE_TIER_LECTURES.find((t) => t.title.toLowerCase().includes(q))
  );
}

/**
 * Sinh bộ nội dung Raw và Chú thích chi tiết cho bài giảng với khớp nối 1-1 hoàn hảo
 */
export function buildLectureContent(
  topicQuery?: string,
  domainSlugQuery?: string,
  subjectSlugQuery?: string
): LectureContentData {
  // 1. Xác định bài học mục tiêu
  let topic = topicQuery ? findLectureData(topicQuery) : undefined;
  if (!topic) {
    topic = ACADEMIC_TOPICS[0] || THREE_TIER_LECTURES[0];
  }

  // 2. Xác định Domain & Subject
  const subjectSlug = topic.subjectSlug || subjectSlugQuery || "toan-roi-rac";
  const subjectObj = getSubjectBySlug(subjectSlug);
  const subjectName = topic.subjectName || subjectObj?.name || "Toán Rời Rạc & Lý Thuyết Đồ Thị";

  const domainSlug = domainSlugQuery || subjectObj?.domainSlug || "cong-nghe-thong-tin";
  const domainObj = getDomainBySlug(domainSlug);
  const domainName = topic.domainName || domainObj?.name || "Công Nghệ Thông Tin";

  const groundTruthSummary =
    topic.summary ||
    topic.groundTruthVi ||
    `Khái niệm '${topic.title}' là nền tảng cốt lõi trong môn ${subjectName}. Bản chất là hiểu rõ cơ chế vận hành thực tế thay vì ghi nhớ công thức hình thức.`;

  // 3. Khởi tạo danh mục Chú thích (Annotations)
  const annotations: Record<string, LectureAnnotation> = {};

  // (A) CHÚ THÍCH CHO CHÍNH BÀI HỌC (TOPIC ROOT) - ID: topic-main
  const topicAnnotationId = "topic-main";
  const topicExpl = getConceptExplanation(topic.title, groundTruthSummary);
  annotations[topicAnnotationId] = {
    id: topicAnnotationId,
    term: topic.title,
    type: "CORE_CONCEPT",
    badgeLabel: "Thuật ngữ trọng tâm",
    plainMeaning: topicExpl.plainMeaning,
    trapWarning: "",
    analogy: topic.starterAnalogies?.[0]?.metaphor || topicExpl.analogy,
    socraticTip: `Hãy bắt đầu bằng một ví dụ đời thường quen thuộc trước khi nói về định nghĩa chuyên ngành!`,
  };

  // (B) CHÚ THÍCH CHO CÁC KHÁI NIỆM NỀN TẢNG (REQUIRED CONCEPTS)
  const conceptList: string[] = Array.isArray(topic.requiredConcepts) ? topic.requiredConcepts : [];
  conceptList.forEach((c, idx) => {
    const id = `concept-${idx + 1}`;
    const expl = getConceptExplanation(c);
    annotations[id] = {
      id,
      term: c,
      type: "CORE_CONCEPT",
      badgeLabel: "Khái niệm cốt lõi",
      plainMeaning: expl.plainMeaning,
      trapWarning: "",
      analogy: expl.analogy,
      socraticTip: `Giải thích cho Bé Bắp bằng đồ chơi hoặc giải thích cho Bác Năm bằng công việc đồng áng.`,
    };
  });

  // (C) CHÚ THÍCH CHO BẪY THUẬT NGỮ (JARGON TRAPS)
  const jargonList: JargonTrapItem[] = Array.isArray(topic.jargonTraps) ? topic.jargonTraps : [];
  jargonList.forEach((j, idx) => {
    const id = `jargon-${idx + 1}`;
    annotations[id] = {
      id,
      term: j.term,
      type: "JARGON_TRAP",
      badgeLabel: "Thuật ngữ chuyên sâu",
      plainMeaning: j.feynmanTranslation || j.explanation || `Bản chất của ${j.term} diễn giải bằng ngôn ngữ đời thường đơn giản.`,
      trapWarning: j.trap || `Người học thường dùng từ '${j.term}' như một buzzword mà không hiểu cơ chế toán học/kỹ thuật đằng sau.`,
      analogy: j.recommendedAnalogy || `Giống như việc dùng một đồ vật quen thuộc trong đời sống hàng ngày để so sánh.`,
      socraticTip: `Nếu Khán giả AI vặn vẹo về '${j.term}', hãy lập tức dùng ví dụ trực quan thay vì định nghĩa hàn lâm!`,
    };
  });

  // (D) CHÚ THÍCH CHO CÁC ĐIỂM DỄ NGỘ NHẬN CÓ DẤU SAO (*)
  const starId1 = "nuance-star-1";
  annotations[starId1] = {
    id: starId1,
    term: `Điều kiện biên & Ngoại lệ bất biến`,
    type: "DIFFICULT_NUANCE",
    badgeLabel: "Điểm dễ ngộ nhận (*)",
    hasStar: true,
    plainMeaning: `Trường hợp hệ thống gặp dữ liệu dị biệt hoặc điều kiện biên khiến các giả định thông thường không còn đúng.`,
    trapWarning: `90% người học bỏ qua bước kiểm tra điều kiện này, dẫn đến thuật ngữ bị sai lệch hoàn toàn khi áp dụng thực tế.`,
    analogy: `Giống như một cây cầu chịu tải 10 tấn, nếu có xe 10.01 tấn đi qua thì cơ chế an toàn sẽ phản ứng thế nào.`,
    socraticTip: `Thầy Tuấn rất thích vặn vào điểm này để xem bạn có hiểu bản chất và kỹ thuật tối ưu thực tế không!`,
  };

  const starId2 = "nuance-star-2";
  annotations[starId2] = {
    id: starId2,
    term: `Đánh đổi hiệu năng (Trade-off)`,
    type: "DIFFICULT_NUANCE",
    badgeLabel: "Đánh đổi bản chất (*)",
    hasStar: true,
    plainMeaning: `Không có giải pháp nào hoàn hảo 100%: Muốn nhanh hơn thì tốn bộ nhớ hơn, muốn an toàn hơn thì độ phức tạp cao hơn.`,
    trapWarning: `Khẳng định tuyệt đối rằng phương pháp này 'luôn tốt nhất trong mọi trường hợp' là sai lầm chết người.`,
    analogy: `Giống như chọn đi máy bay (nhanh nhưng đắt) hay đi xe buýt (chậm nhưng tiết kiệm chi phí).`,
    socraticTip: `Hãy chuẩn bị sẵn câu trả lời: Trong trường hợp nào thì KHÔNG NÊN dùng phương pháp này!`,
  };

  // 4. Tạo các Phân đoạn văn bản Raw chứa Interactive Tokens ĐƯỢC ÁNH XẠ 1-1 CHÍNH XÁC
  const c1 = conceptList[0] ? annotations["concept-1"] : undefined;
  const c2 = conceptList[1] ? annotations["concept-2"] : undefined;
  const c3 = conceptList[2] ? annotations["concept-3"] : undefined;
  const c4 = conceptList[3] ? annotations["concept-4"] : undefined;
  const j1 = jargonList[0] ? annotations["jargon-1"] : undefined;
  const s1 = annotations[starId1];
  const s2 = annotations[starId2];

  const sections: RawSection[] = [
    {
      heading: "1. Đặt Vấn Đề & Bản Chất Hiện Tượng",
      tokens: [
        { text: "Trong môn học " },
        { text: subjectName },
        { text: ", chủ đề " },
        // Token này là chính Tên bài giảng, được gắn ĐÚNG vào topicAnnotationId
        { text: topic.title, annotationId: topicAnnotationId, type: "CORE_CONCEPT" },
        { text: " xuất phát từ nhu cầu giải quyết bài toán và biểu diễn tri thức trong thực tế. Thay vì tiếp cận bằng các định nghĩa hình thức trừu tượng, bản chất vấn đề nằm ở việc thiết lập chuỗi quan hệ nguyên nhân - kết quả mạch lạc. " },
        ...(j1
          ? [
              { text: "Khi người học tiếp cận, một trong những thách thức là hiểu đúng " },
              { text: j1.term, annotationId: j1.id, type: "JARGON_TRAP" as const },
              { text: " mà không bị sa vào thuật ngữ hình thức khô khan." },
            ]
          : []),
      ],
    },
    {
      heading: "2. Cơ Chế Vận Hành & Các Khái Niệm Cốt Lõi",
      tokens: [
        { text: "Để cơ chế này hoạt động chính xác, người học cần nắm vững các mắt xích nền tảng gồm " },
        ...(c1 ? [{ text: c1.term, annotationId: c1.id, type: "CORE_CONCEPT" as const }] : []),
        ...(c2 ? [{ text: " và " }, { text: c2.term, annotationId: c2.id, type: "CORE_CONCEPT" as const }] : []),
        ...(c3 ? [{ text: ", đi kèm với " }, { text: c3.term, annotationId: c3.id, type: "CORE_CONCEPT" as const }] : []),
        ...(c4 ? [{ text: " cũng như kỹ thuật mở rộng " }, { text: c4.term, annotationId: c4.id, type: "CORE_CONCEPT" as const }] : []),
        { text: ". Các thành phần này liên tục tác động qua lại: mỗi bước làm tiền đề vững chắc cho bước kế tiếp để đảm bảo tính đúng đắn và chặt chẽ của toàn bộ lời giải." },
      ],
    },
    {
      heading: "3. Cạm Bẫy Tư Duy & Điểm Dễ Ngộ Nhận (*)",
      tokens: [
        { text: "Một sai lầm rất phổ biến là coi nhẹ " },
        { text: s1.term, annotationId: s1.id, type: "DIFFICULT_NUANCE", hasStar: true },
        { text: ". Khi các điều kiện giả định ban đầu bị vi phạm, hệ thống có thể rơi vào trạng thái bế tắc hoặc cho ra kết quả sai lệch mà không có cảnh báo. Ngoài ra, người học cần đặc biệt lưu tâm tới " },
        { text: s2.term, annotationId: s2.id, type: "DIFFICULT_NUANCE", hasStar: true },
        { text: " giữa chi phí tính toán và độ chính xác của lời giải." },
      ],
    },
    {
      heading: "4. Ứng Dụng Thực Tiễn & Kỹ Năng Bình Dân Hóa",
      tokens: [
        { text: "Khi mang chủ đề này lên Giảng Đài Socrates để giải thích cho Khán Giả AI (như Bé Bắp 10 tuổi hay Bác Năm nông dân), bạn phải tuyệt đối tránh nói suông. Hãy tưởng tượng toàn bộ cơ chế này như một hiện tượng sinh động ngoài đời thực: " },
        { text: topic.starterAnalogies?.[0]?.metaphor || topicExpl.analogy || "một chuỗi các mắt xích tương tác ăn khớp hoàn hảo trong đời sống." },
        { text: " Nắm vững bản chất này sẽ giúp bạn vượt qua mọi câu hỏi vặn vẹo của AI!" },
      ],
    },
  ];

  return {
    topic,
    domainName,
    domainSlug,
    subjectName,
    subjectSlug,
    groundTruthSummary,
    sections,
    annotations,
    annotationList: Object.values(annotations),
  };
}
