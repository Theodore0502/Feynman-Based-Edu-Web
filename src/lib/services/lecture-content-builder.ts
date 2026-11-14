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
    socraticTip: `Shark Tuấn rất thích vặn vào điểm này để xem bạn có hiểu giới hạn thực tế của giải pháp không!`,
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
