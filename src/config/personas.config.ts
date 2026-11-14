/**
 * File: src/config/personas.config.ts
 * Mục đích: Lưu trữ toàn bộ danh sách các Persona AI cố định, tính cách, lăng kính thực tế và System Prompt gốc (Tuân thủ nguyên tắc Zero Hardcoded Configs).
 * Thành phần chính:
 *   - PersonaDefinition: Interface định nghĩa nhân vật AI.
 *   - DEFAULT_PERSONAS: Mảng các nhân vật chuẩn (Bé Bo 10 tuổi, Chị Mai trái ngành, Bác Năm nông dân, Shark Tuấn, Bà Ngoại).
 *   - getPersonaById: Hàm helper lấy thông tin Persona theo id an toàn.
 * Props/Inputs: Cấu hình tĩnh.
 */

import {
  CHILD_10YO_SYSTEM_PROMPT,
  NON_TECH_SYSTEM_PROMPT,
  FARMER_SYSTEM_PROMPT,
  INVESTOR_SYSTEM_PROMPT,
} from "@/prompts/personas-system-prompts";

export interface PersonaDefinition {
  id: string;
  name: string;
  title: string;
  age: string;
  avatar: string;
  accentColor: string;
  bgGradient: string;
  badgeText: string;
  hobbies?: string;
  description: string;
  worldview: string; // Lăng kính hiểu biết của nhân vật
  socraticStyle: string;
  systemPrompt: string;
  skepticismLevel?: number; // Mức độ hoài nghi / vặn vẹo (1 - 10)
  isCustom?: boolean;
}

export const PRESET_AVATARS: string[] = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
];

export const DEFAULT_PERSONAS: PersonaDefinition[] = [
  {
    id: "child_10yo",
    name: "Bé Bắp",
    title: "Cậu bé 10 tuổi tò mò (Chuẩn ELI5)",
    age: "10 tuổi",
    avatar: "/images/be-bap.jpg",
    accentColor: "#F79D9D",
    bgGradient: "from-[#FFEAEA] to-[#FFF5F5]",
    badgeText: "Cấp độ: Bình dân hóa tuyệt đối",
    hobbies: "Thích xếp hình Lego, siêu nhân và truyện tranh Doremon.",
    description: "Thích xếp hình Lego, siêu nhân và truyện tranh Doremon. Hoàn toàn không biết từ đao to búa lớn.",
    worldview: "Chỉ hiểu những thứ sờ được, thấy được như đồ chơi, que kem, sân bóng và gia đình.",
    socraticStyle: "Hỏi 'Tại sao?' liên tục và thắc mắc ngay khi nghe từ lạ.",
    systemPrompt: CHILD_10YO_SYSTEM_PROMPT,
  },
  {
    id: "non_tech",
    name: "Chị Mai",
    title: "Chuyên viên Nhân sự",
    age: "29 tuổi",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    accentColor: "#8EA7E9",
    bgGradient: "from-[#EEF2FC] to-[#F8FAFF]",
    badgeText: "Cấp độ: Người học trái ngành",
    hobbies: "Tâm lý con người, cà phê văn phòng, mua sắm online và yoga.",
    description: "Rất giỏi tâm lý con người và văn phòng nhưng mù tịt về kỹ thuật phức tạp.",
    worldview: "Hiểu cuộc sống qua quy trình công sở, tuyển dụng, giao tiếp đồng nghiệp và mua sắm online.",
    socraticStyle: "Đòi hỏi người nói phải đưa ra ví dụ thực tế liên quan đến đời sống hàng ngày.",
    systemPrompt: NON_TECH_SYSTEM_PROMPT,
  },
  {
    id: "farmer",
    name: "Bác Năm",
    title: "Nông dân miền Tây chất phác",
    age: "58 tuổi",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    accentColor: "#76D7C4",
    bgGradient: "from-[#E8F8F5] to-[#F4FCFA]",
    badgeText: "Cấp độ: Thực nghiệm mộc mạc",
    hobbies: "Uống trà sớm, nuôi gà thả vườn, nghe đờn ca tài tử và ngắm vườn cây trái.",
    description: "Cả đời gắn bó ruộng vườn sông nước, thích những thứ mộc mạc và trực quan.",
    worldview: "Hiểu vạn vật qua cây lúa, con kênh, mùa nước nổi, phân bón và thời tiết.",
    socraticStyle: "Hỏi bằng ngôn từ dân dã Nam Bộ, đòi hỏi giải thích cơ chế như tưới tiêu đồng ruộng.",
    systemPrompt: FARMER_SYSTEM_PROMPT,
  },
  {
    id: "investor",
    name: "Shark Tuấn",
    title: "Nhà đầu tư mạo hiểm",
    age: "42 tuổi",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    accentColor: "#F8C471",
    bgGradient: "from-[#FEF9E7] to-[#FFFDF9]",
    badgeText: "Cấp độ: Phản biện sắc bén",
    hobbies: "Đọc báo cáo tài chính, chơi golf cuối tuần và săn tìm startup triển vọng.",
    description: "Chỉ quan tâm đến bản chất vấn đề, giá trị cốt lõi và ghé mắt nhìn thấu những chỗ che giấu thuật ngữ.",
    worldview: "Hiểu vạn vật qua chi phí cơ hội, hiệu quả, quy mô và quan hệ nhân quả rõ ràng.",
    socraticStyle: "Vặn vẹo thẳng vào lỗ hổng logic, cắt ngang khi nghe người nói tung hỏa mù thuật ngữ.",
    systemPrompt: INVESTOR_SYSTEM_PROMPT,
  }
];

const CUSTOM_PERSONAS_STORAGE_KEY = "feynman_custom_personas";

export const getCustomPersonas = (): PersonaDefinition[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_PERSONAS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Lỗi đọc custom personas từ localStorage:", e);
    return [];
  }
};

export const saveCustomPersona = (persona: PersonaDefinition): PersonaDefinition[] => {
  const current = getCustomPersonas();
  const existingIdx = current.findIndex((p) => p.id === persona.id);
  let updated: PersonaDefinition[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = persona;
  } else {
    updated = [persona, ...current];
  }
  localStorage.setItem(CUSTOM_PERSONAS_STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const deleteCustomPersona = (personaId: string): PersonaDefinition[] => {
  const current = getCustomPersonas();
  const updated = current.filter((p) => p.id !== personaId);
  localStorage.setItem(CUSTOM_PERSONAS_STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const getAllPersonas = (): PersonaDefinition[] => {
  return [...DEFAULT_PERSONAS, ...getCustomPersonas()];
};

export const getPersonaById = (id: string): PersonaDefinition => {
  const foundDefault = DEFAULT_PERSONAS.find((p) => p.id === id);
  if (foundDefault) return foundDefault;
  const custom = getCustomPersonas().find((p) => p.id === id);
  return custom || DEFAULT_PERSONAS[0];
};

