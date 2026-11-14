import json
import re

with open("scripts/data/cntt_37_curriculum.json", "r", encoding="utf-8") as f:
    cntt_data = json.load(f)

new_subjects = cntt_data["subjects"]
new_lectures = cntt_data["lectures"]

with open("src/data/three-tier-curriculum.data.ts", "r", encoding="utf-8") as f:
    ts = f.read()

# 1. Update dom-it in THREE_TIER_DOMAINS
dom_pattern = r'\{\s*"id":\s*"dom-it",[\s\S]*?"topicCount":\s*\d+\s*\}'
replacement_dom = f'''{{
    "id": "dom-it",
    "slug": "cong-nghe-thong-tin",
    "name": "Công Nghệ Thông Tin",
    "description": "Chương trình đào tạo Công nghệ Thông tin chuẩn hóa 37 môn học đặc thù với 555 bài học chuyên sâu.",
    "iconName": "Cpu",
    "color": "#3B82F6",
    "colorHex": "#3B82F6",
    "accentBg": "bg-blue-500/10",
    "orderIndex": 1,
    "subjectCount": {len(new_subjects)},
    "totalLectures": {len(new_lectures)},
    "completedLectures": 0,
    "completionRate": 0,
    "topicCount": {len(new_lectures)}
  }}'''
ts = re.sub(dom_pattern, replacement_dom, ts, count=1)

# 2. Insert new subjects into THREE_TIER_SUBJECTS
sub_marker = "\n];\n\nexport const THREE_TIER_DOMAIN_SUBJECTS"
sub_idx = ts.find(sub_marker)
assert sub_idx != -1, "Cannot find end of THREE_TIER_SUBJECTS"

new_sub_formatted = []
for s in new_subjects:
    item = {
        "id": s["id"],
        "slug": s["slug"],
        "name": s["name"],
        "description": s["description"],
        "difficultyLevel": s["difficultyLevel"],
        "orderIndex": s["orderIndex"],
        "topicCount": s["topicCount"],
        "completedCount": 0
    }
    new_sub_formatted.append("  " + json.dumps(item, ensure_ascii=False, indent=2))

sub_insert = ",\n" + ",\n".join(new_sub_formatted)
ts = ts[:sub_idx] + sub_insert + ts[sub_idx:]

# 3. Update THREE_TIER_DOMAIN_SUBJECTS
ds_pattern = r'export const THREE_TIER_DOMAIN_SUBJECTS\s*(?::\s*[^=]+)?=\s*(\[[\s\S]*?\]);'
ds_match = re.search(ds_pattern, ts)
assert ds_match, "Cannot find THREE_TIER_DOMAIN_SUBJECTS array"

existing_ds = json.loads(ds_match.group(1))
# remove existing dom-it
filtered_ds = [d for d in existing_ds if d.get("domain_id") != "dom-it"]

# create 37 new dom-it links
new_ds_links = [
    {
        "domain_id": "dom-it",
        "subject_id": s["id"],
        "is_core": True,
        "order_index": idx + 1
    }
    for idx, s in enumerate(new_subjects)
]
combined_ds = new_ds_links + filtered_ds
new_ds_code = "export const THREE_TIER_DOMAIN_SUBJECTS: any[] = " + json.dumps(combined_ds, ensure_ascii=False, indent=2) + ";"
ts = ts[:ds_match.start()] + new_ds_code + ts[ds_match.end():]

# 4. Insert new lectures into THREE_TIER_LECTURES
lec_marker = "\n];\n\n// Helper: Query Domain by Slug"
lec_idx = ts.find(lec_marker)
assert lec_idx != -1, "Cannot find end of THREE_TIER_LECTURES"

new_lec_formatted = []
for l in new_lectures:
    new_lec_formatted.append("  " + json.dumps(l, ensure_ascii=False, indent=2))

lec_insert = ",\n" + ",\n".join(new_lec_formatted)
ts = ts[:lec_idx] + lec_insert + ts[lec_idx:]

with open("src/data/three-tier-curriculum.data.ts", "w", encoding="utf-8") as f:
    f.write(ts)

print("Updated src/data/three-tier-curriculum.data.ts cleanly!")
