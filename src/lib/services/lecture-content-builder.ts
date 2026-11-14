/**
 * File: src/lib/services/lecture-content-builder.ts
 * Mục đích: Xây dựng nội dung bài giảng Kiến Thức Raw & Danh mục Chú thích Feynman tương tác cho trang Luyện tập (/stage/new).
 * Hỗ trợ:
 *   - Phân tích từ khóa cốt lõi (CORE_CONCEPT - Xanh dương)
 *   - Bẫy thuật ngữ chuyên ngành (JARGON_TRAP - Đỏ hồng)
 *   - Nội dung khó / Điểm dễ ngộ nhận có dấu sao (DIFFICULT_NUANCE - Hổ phách)
 *   - Chú thích 4 tầng: Bản chất đời thường, Cảnh báo bẫy ngộ nhận, Phép ví von, và Mẹo phản xạ Socrates.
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
  plainMeaning: string; // Bản chất đời thường (ELI5)
  trapWarning: string;  // Cảnh báo bẫy ngộ nhận
  analogy: string;      // Phép ví von đời thường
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
 * Sinh bộ nội dung Raw và Chú thích chi tiết cho bất kỳ bài học nào
 */
export function buildLectureContent(
  topicQuery?: string,
  domainSlugQuery?: string,
  subjectSlugQuery?: string
): LectureContentData {
  // 1. Xác định bài học mục tiêu
  let topic = topicQuery ? findLectureData(topicQuery) : undefined;
  if (!topic) {
    // Mặc định nạp bài mẫu giàu nội dung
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

  // Nạp Jargon Traps có sẵn nếu có
  const jargonList: JargonTrapItem[] = Array.isArray(topic.jargonTraps) ? topic.jargonTraps : [];
  jargonList.forEach((j, idx) => {
    const id = `jargon-${idx + 1}`;
    annotations[id] = {
      id,
      term: j.term,
      type: "JARGON_TRAP",
      badgeLabel: "🚨 Bẫy Thuật Ngữ Cần Tránh",
      plainMeaning: j.feynmanTranslation || j.explanation || `Bản chất của ${j.term} diễn giải bằng ngôn ngữ đời thường đơn giản.`,
      trapWarning: j.trap || `Người học thường dùng từ '${j.term}' như một buzzword mà không hiểu cơ chế toán học/kỹ thuật đằng sau.`,
      analogy: j.recommendedAnalogy || `Giống như việc dùng một đồ vật quen thuộc trong đời sống hàng ngày để so sánh.`,
      socraticTip: `Nếu Khán giả AI vặn vẹo về '${j.term}', hãy lập tức dùng ví dụ trực quan thay vì định nghĩa hàn lâm!`,
    };
  });

  // Nạp Required Concepts
  const conceptList: string[] = Array.isArray(topic.requiredConcepts) ? topic.requiredConcepts : [];
  conceptList.forEach((c, idx) => {
    const id = `concept-${idx + 1}`;
    if (!annotations[id]) {
      annotations[id] = {
        id,
        term: c,
        type: "CORE_CONCEPT",
        badgeLabel: "🔑 Khái Niệm Cốt Lõi",
        plainMeaning: `Bản chất nguyên lý của "${c}": Điều kiện tiên quyết để hệ thống hoạt động chính xác.`,
        trapWarning: `Tránh nói chung chung không có dẫn chứng. Khán giả AI sẽ hỏi tại sao điều này lại xảy ra.`,
        analogy: `Có thể liên hệ với quy trình xếp hàng mua vé, dòng nước chảy qua đường ống hoặc luật chơi cờ vua.`,
        socraticTip: `Giải thích cho Bé Bắp bằng đồ chơi hoặc giải thích cho Bác Năm bằng công việc đồng áng.`,
      };
    }
  });

  // Bổ sung ít nhất 1-2 điểm khó có dấu sao (*)
  const starId1 = "nuance-star-1";
  annotations[starId1] = {
    id: starId1,
    term: `Điều kiện biên & Ngoại lệ bất biến`,
    type: "DIFFICULT_NUANCE",
    badgeLabel: "⚠️ Điểm Dễ Ngộ Nhận (*)",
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
    badgeLabel: "⚠️ Đánh Đổi Bản Chất (*)",
    hasStar: true,
    plainMeaning: `Không có giải pháp nào hoàn hảo 100%: Muốn nhanh hơn thì tốn bộ nhớ hơn, muốn an toàn hơn thì độ phức tạp cao hơn.`,
    trapWarning: `Khẳng định tuyệt đối rằng phương pháp này 'luôn tốt nhất trong mọi trường hợp' là sai lầm chết người.`,
    analogy: `Giống như chọn đi máy bay (nhanh nhưng đắt) hay đi xe lửa (chậm nhưng ngắm cảnh và chở được nhiều đồ).`,
    socraticTip: `Hãy chuẩn bị sẵn câu trả lời: Trong trường hợp nào thì KHÔNG NÊN dùng phương pháp này!`,
  };

  // 4. Tạo các Section văn bản Raw chứa Interactive Tokens
  const annotationList = Object.values(annotations);

  const j1 = annotationList.find((a) => a.type === "JARGON_TRAP");
  const c1 = annotationList.find((a) => a.type === "CORE_CONCEPT");
  const c2 = annotationList.filter((a) => a.type === "CORE_CONCEPT")[1];
  const s1 = annotations[starId1];
  const s2 = annotations[starId2];

  const sections: RawSection[] = [
    {
      heading: "1. Đặt Vấn Đề & Bản Chất Hiện Tượng",
      tokens: [
        { text: "Trong môn học " },
        { text: subjectName },
        { text: ", chủ đề " },
        { text: topic.title, annotationId: c1?.id, type: "CORE_CONCEPT" },
        { text: " xuất phát từ nhu cầu giải quyết bài toán tối ưu và biểu diễn tri thức trong thực tế. Thay vì tiếp cận bằng các định nghĩa hình thức trừu tượng, bản chất vấn đề nằm ở việc thiết lập chuỗi quan hệ nguyên nhân - kết quả mạch lạc. Khi người học tiếp cận, một trong những bẫy phổ biến nhất là lạm dụng " },
        { text: j1 ? j1.term : "thuật ngữ chuyên môn", annotationId: j1?.id, type: "JARGON_TRAP" },
        { text: " khiến người nghe mất phương hướng và không nắm được bức tranh tổng thể." },
      ],
    },
    {
      heading: "2. Cơ Chế Vận Hành & Các Khái Niệm Cốt Lõi",
      tokens: [
        { text: "Để cơ chế này hoạt động chính xác, hệ thống phải thỏa mãn các mắt xích nền tảng gồm " },
        { text: c1 ? c1.term : "Mắt xích nguyên lý cốt lõi", annotationId: c1?.id, type: "CORE_CONCEPT" },
        { text: " và " },
        { text: c2 ? c2.term : "Quy trình kiểm chứng độc lập", annotationId: c2?.id, type: "CORE_CONCEPT" },
        { text: ". Các thành phần này liên tục tác động qua lại: mỗi khi trạng thái đầu vào biến thiên, thuật toán sẽ tự động điều chỉnh tham số để đảm bảo tính hội tụ và bảo toàn tính đúng đắn của dữ liệu." },
      ],
    },
    {
      heading: "3. Cạm Bẫy Tư Duy & Điểm Dễ Ngộ Nhận (*)",
      tokens: [
        { text: "Một sai lầm rất phổ biến là coi nhẹ " },
        { text: s1.term + " *", annotationId: s1.id, type: "DIFFICULT_NUANCE", hasStar: true },
        { text: ". Khi các điều kiện giả định ban đầu bị vi phạm, hệ thống có thể rơi vào trạng thái bế tắc hoặc cho ra kết quả sai lệch mà không có cảnh báo. Ngoài ra, người học cần đặc biệt lưu tâm tới " },
        { text: s2.term + " *", annotationId: s2.id, type: "DIFFICULT_NUANCE", hasStar: true },
        { text: " giữa chi phí tính toán và độ chính xác của lời giải." },
      ],
    },
    {
      heading: "4. Ứng Dụng Thực Tiễn & Kỹ Năng Bình Dân Hóa",
      tokens: [
        { text: "Khi mang chủ đề này lên Giảng Đài Socrates để giải thích cho Khán Giả AI (như Bé Bắp 10 tuổi hay Bác Năm nông dân), bạn phải tuyệt đối tránh nói suông. Hãy tưởng tượng toàn bộ cơ chế này như một hiện tượng sinh động ngoài đời thực: " },
        { text: topic.starterAnalogies?.[0]?.metaphor || "một dây chuyền sản xuất đồ chơi nơi các mảnh ghép kết nối ăn khớp với nhau hoàn hảo." },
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
    annotationList,
  };
}

