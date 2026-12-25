import sqlNotes from "./sql-notes.json";
const duke = "https://arc.duke.edu/self-explanation/";
const ml = "https://scikit-learn.org/stable/";
export const lessonNotes: Record<string, {url:string; definitions:Record<string,string>; example:string}> = {
  ...sqlNotes,
  "top-feynman-practice-01": { url:duke, definitions:{
    "Tự giải thích":"Diễn đạt lại cách một ý tưởng hoạt động bằng lời của mình rồi kiểm tra điều vừa nói.",
    "Người nghe":"Người bạn đang giải thích cho. Kiến thức họ đã có quyết định những từ cần giải nghĩa.",
    "Ví dụ cụ thể":"Một tình huống quan sát được trong đó quy tắc đang học được áp dụng."
  },example:"Lan đến quầy vé trước Nam. Nếu quầy phục vụ theo thứ tự đến, Lan sẽ mua vé trước." },
  "top-feynman-practice-02": {url:duke,definitions:{
    "Lỗ hổng kiến thức":"Điểm bạn chưa giải thích được vì sao một bước dẫn tới bước tiếp theo.",
    "Đối chiếu":"So từng ý vừa giảng với tài liệu để tìm ý thiếu hoặc chưa chính xác.",
    "Phản hồi":"Thông tin từ người nghe giúp bạn biết phần nào cần giải thích lại."
  },example:"Nếu người nghe hỏi vì sao Lan được mua vé trước, hãy nêu quy tắc xếp hàng thay vì lặp lại kết quả."},
  "top-feynman-practice-03": {url:duke,definitions:{
    "Phép ví von":"Dùng một tình huống quen thuộc để giải thích cấu trúc của một ý tưởng khác.",
    "Điểm tương đồng":"Quan hệ được giữ nguyên khi chuyển từ ví dụ sang khái niệm thật.",
    "Phản ví dụ":"Một trường hợp cho thấy phát biểu tổng quát không luôn đúng."
  },example:"Quầy ưu tiên có thể phục vụ người đến sau trước. Cần nói rõ điều kiện áp dụng của ví dụ hàng chờ."},
  "top-tri-tue-nhan-tao-machine-learning-11": {url:ml+"common_pitfalls.html#data-leakage",definitions:{
    "đặc trưng":"Một thuộc tính đầu vào được dùng để đưa ra dự đoán.",
    "thời điểm dự báo":"Mốc quyết định thông tin nào đã có sẵn để mô hình sử dụng.",
    "tập kiểm tra":"Các quan sát được giữ riêng để đo hiệu quả sau khi đã chọn mô hình."
  },example:"Khi dự đoán lượng hàng bán vào sáng thứ Hai, đưa doanh số cuối ngày thứ Hai vào đầu vào sẽ làm lộ kết quả."},
  "top-tri-tue-nhan-tao-machine-learning-13": {url:ml+"modules/classification_threshold.html",definitions:{
    "dương tính giả":"Thư hợp lệ bị đánh dấu là thư rác.",
    "âm tính giả":"Thư rác bị bỏ qua và chuyển vào hộp thư đến.",
    "ngưỡng phân loại":"Mức điểm từ đó hệ thống chuyển sang dự đoán lớp dương."
  },example:"Nếu điểm thư rác là 0,6 thì hạ ngưỡng từ 0,7 xuống 0,5 sẽ đổi quyết định cho thư này."},
  "top-tri-tue-nhan-tao-machine-learning-14": {url:ml+"modules/cross_validation.html#cross-validation-iterators-for-grouped-data",definitions:{
    "đơn vị quan sát":"Một mẫu được ghi nhận, chẳng hạn một ảnh của một người.",
    "nhóm độc lập":"Nhóm được giữ tách khỏi các nhóm khác khi chia dữ liệu, chẳng hạn toàn bộ ảnh của một người.",
    "khả năng tổng quát hóa":"Khả năng dự đoán trên mẫu mới ngoài tập dùng để học."
  },example:"Để kiểm tra trên người mới, giữ mọi ảnh của cùng một người ở cùng phía của mỗi lần chia."}
};
