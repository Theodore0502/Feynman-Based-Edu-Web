const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { CNTT_37_SUBJECTS } = require('./data/cntt_37_subjects.cjs');
const { ALL_37_LECTURES } = require('./data/all_37_lectures.cjs');

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || "https://gvhxqjoggnoyijtguvxb.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function deploy() {
  console.log("================================================================================");
  console.log("🚀 BẮT ĐẦU TRIỂN KHAI TOÀN BỘ 37 MÔN HỌC CNTT ĐẶC THÙ & 555 BÀI HỌC VÀO SUPABASE");
  console.log("================================================================================");

  // 1. Cập nhật / Upsert Domain dom-it
  console.log("\n1. Cập nhật nhóm ngành Công Nghệ Thông Tin (dom-it)...");
  const { error: domErr } = await supabase.from('academic_domains').upsert({
    id: "dom-it",
    slug: "cong-nghe-thong-tin",
    name: "Công Nghệ Thông Tin",
    description: "Chương trình đào tạo Công nghệ Thông tin chuẩn hóa gồm 37 môn học đặc thù với 555 bài học chuyên sâu.",
    icon_name: "Cpu",
    order_index: 1
  }, { onConflict: 'id' });

  if (domErr) {
    console.error("❌ Lỗi cập nhật domain:", domErr);
  } else {
    console.log("✓ Đã cập nhật domain dom-it thành công!");
  }

  // 2. Upsert 37 Môn học vào academic_subjects
  console.log("\n2. Đồng bộ 37 Môn học vào bảng academic_subjects...");
  const subjectRows = CNTT_37_SUBJECTS.map(s => ({
    id: s.id,
    name: s.name,
    slug: s.slug,
    description: s.description,
    order_index: s.orderIndex,
    difficulty_level: s.difficultyLevel
  }));

  const { error: subErr } = await supabase.from('academic_subjects').upsert(subjectRows, { onConflict: 'id' });
  if (subErr) {
    console.error("❌ Lỗi upsert môn học:", subErr);
  } else {
    console.log(`✓ Đã nạp thành công ${subjectRows.length} môn học vào academic_subjects!`);
  }

  // 3. Upsert liên kết domain_subjects
  console.log("\n3. Đồng bộ liên kết domain_subjects cho dom-it...");
  // Xóa các liên kết cũ của dom-it
  await supabase.from('domain_subjects').delete().eq('domain_id', 'dom-it');

  const domainSubjectRows = CNTT_37_SUBJECTS.map((s, idx) => ({
    domain_id: "dom-it",
    subject_id: s.id,
    is_core: true,
    order_index: idx + 1
  }));

  const { error: dsErr } = await supabase.from('domain_subjects').insert(domainSubjectRows);
  if (dsErr) {
    console.warn("Lưu ý domain_subjects:", dsErr.message);
  } else {
    console.log(`✓ Đã đồng bộ ${domainSubjectRows.length} liên kết domain_subjects cho dom-it!`);
  }

  // 4. Batch Upsert 555 Bài học vào academic_topics
  console.log(`\n4. Đồng bộ 555 bài học vào academic_topics...`);
  const BATCH_SIZE = 50;
  for (let i = 0; i < ALL_37_LECTURES.length; i += BATCH_SIZE) {
    const batch = ALL_37_LECTURES.slice(i, i + BATCH_SIZE);
    const topicRows = batch.map(t => ({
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
      active_session_id: null
    }));

    const { error: topErr } = await supabase.from('academic_topics').upsert(topicRows, { onConflict: 'id' });
    if (topErr) {
      console.error(`❌ Lỗi batch [${i} - ${i + batch.length}]:`, topErr);
    } else {
      console.log(`  ✓ Đã nạp batch [${i + 1} - ${Math.min(i + BATCH_SIZE, ALL_37_LECTURES.length)} / ${ALL_37_LECTURES.length}]`);
    }
  }

  console.log("\n================================================================================");
  console.log("🎉 HOÀN TẤT ĐỒNG BỘ 37 MÔN HỌC & 555 BÀI HỌC CHO NGÀNH CÔNG NGHỆ THÔNG TIN LÊN SUPABASE!");
  console.log("================================================================================");
}

deploy().catch(err => {
  console.error("Lỗi thực thi deploy:", err);
});
