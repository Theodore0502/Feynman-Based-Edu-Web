import json
import os
import re

def slugify(text):
    text = text.lower()
    text = re.sub(r'[àáạảãâầấậẩẫăằắặẳẵ]', 'a', text)
    text = re.sub(r'[èéẹẻẽêềếệểễ]', 'e', text)
    text = re.sub(r'[ìíịỉĩ]', 'i', text)
    text = re.sub(r'[òóọỏõôồốộổỗơờớợởỡ]', 'o', text)
    text = re.sub(r'[ùúụủũưừứựửữ]', 'u', text)
    text = re.sub(r'[ỳýỵỷỹ]', 'y', text)
    text = re.sub(r'[đ]', 'd', text)
    text = re.sub(r'[^a-z0-9\s-]', '', text)
    text = re.sub(r'[\s_]+', '-', text)
    text = re.sub(r'-+', '-', text)
    return text.strip('-')

with open("scratch/full_curriculum.json", "r", encoding="utf-8") as f:
    data = json.load(f)

academic_courses = data["academic_courses"]
academic_courses.sort(key=lambda x: (x["sem"], x["id"]))

print(f"Loaded {len(academic_courses)} academic courses.")

subjects_list = []
all_lectures = []

for idx, c in enumerate(academic_courses, 1):
    base_slug = slugify(c["name_vi"])
    sub_slug = f"cntt-{base_slug}"
    sub_id = f"sub-cntt-{c['id']}"
    
    sem = c["sem"]
    diff = 1 if sem <= 2 else (2 if sem <= 5 else 3)
    
    # Remove any course code from description completely
    clean_desc = re.sub(r'\[?\b0101\d+\b\]?\s*:?\s*', '', c["desc"]).strip()
    
    subject_obj = {
        "id": sub_id,
        "code": c["id"],
        "slug": sub_slug,
        "name": c["name_vi"],
        "nameEn": c["name_en"],
        "semester": sem,
        "credits": c["credits"],
        "theoryHours": c["lt"],
        "practiceHours": c["th"],
        "description": clean_desc,
        "difficultyLevel": diff,
        "orderIndex": idx,
        "topicCount": len(c["lessons"]),
        "completedCount": 0
    }
    subjects_list.append(subject_obj)
    
    for l in c["lessons"]:
        num = l["num"]
        lec_id = f"top-cntt-{c['id']}-{num:02d}"
        lec_slug = f"{sub_slug}-{num}"
        
        raw_concepts = [w.strip() for w in re.split(r'[,:;()]', l["title"] + ", " + l["content"]) if len(w.strip()) > 3]
        clean_concepts = []
        for rc in raw_concepts:
            if rc not in clean_concepts and not any(skip in rc.lower() for skip in ['bài toán', 'khái niệm', 'tổng quan', 'nguyên lý', 'thao tác', 'xây dựng', 'tìm hiểu']):
                clean_concepts.append(rc[:40])
            if len(clean_concepts) >= 4:
                break
        if len(clean_concepts) < 2:
            clean_concepts = [l["title"], c["name_vi"]]

        lec_diff = 1 if num <= 5 else (2 if num <= 11 else 3)

        topic_obj = {
            "id": lec_id,
            "subjectId": sub_id,
            "subjectSlug": sub_slug,
            "subjectName": c["name_vi"],
            "title": l["title"],
            "slug": lec_slug,
            "summary": l["content"],
            "difficultyLevel": lec_diff,
            "orderIndex": num,
            "estimatedReadingMinutes": 10 + (lec_diff * 2),
            "requiredConcepts": clean_concepts,
            "status": "NOT_STARTED",
            "highestClarityScore": None,
            "activeSessionId": None
        }
        all_lectures.append(topic_obj)

print(f"Generated {len(subjects_list)} subjects and {len(all_lectures)} lectures without course codes in descriptions.")

os.makedirs("scripts/data", exist_ok=True)

# 1. Output JSON
curriculum_export = {
    "domain": {
        "id": "dom-it",
        "slug": "cong-nghe-thong-tin",
        "name": "Công Nghệ Thông Tin",
        "description": "Chương trình đào tạo Công nghệ Thông tin chuẩn hóa 37 môn học đặc thù với 555 bài học chuyên sâu.",
        "subjectCount": len(subjects_list),
        "totalLectures": len(all_lectures)
    },
    "subjects": subjects_list,
    "lectures": all_lectures
}

with open("scripts/data/cntt_37_curriculum.json", "w", encoding="utf-8") as f:
    json.dump(curriculum_export, f, ensure_ascii=False, indent=2)

# 2. Output scripts/data/cntt_37_subjects.cjs
with open("scripts/data/cntt_37_subjects.cjs", "w", encoding="utf-8") as f:
    f.write("/**\n * File: scripts/data/cntt_37_subjects.cjs\n * Danh mục 37 Môn Học Công Nghệ Thông Tin Đặc Thù (Chuẩn hóa toàn diện)\n */\n\n")
    f.write("const CNTT_37_SUBJECTS = ")
    json.dump(subjects_list, f, ensure_ascii=False, indent=2)
    f.write(";\n\nmodule.exports = { CNTT_37_SUBJECTS };\n")

# 3. Output scripts/data/all_37_lectures.cjs
with open("scripts/data/all_37_lectures.cjs", "w", encoding="utf-8") as f:
    f.write("/**\n * File: scripts/data/all_37_lectures.cjs\n * Danh sách 555 bài học chi tiết cho 37 môn học CNTT đặc thù (mỗi môn 15 bài)\n */\n\n")
    f.write("const ALL_37_LECTURES = ")
    json.dump(all_lectures, f, ensure_ascii=False, indent=2)
    f.write(";\n\nmodule.exports = { ALL_37_LECTURES };\n")

print("Generated scripts/data files successfully!")
