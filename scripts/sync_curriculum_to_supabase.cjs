const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = "https://gvhxqjoggnoyijtguvxb.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function run() {
  console.log("1. Đọc 15 bài học mới của sub-db từ three-tier-curriculum.data.ts...");
  const content = fs.readFileSync('src/data/three-tier-curriculum.data.ts', 'utf8');

  const idPos = content.indexOf('"id": "top-co-so-du-lieu-sql-01"');
  const startIndex = content.lastIndexOf('{', idPos);
  const nextIdPos = content.indexOf('"id": "top-mang-may-tinh-truyen-thong-01"');
  const endIndex = content.lastIndexOf('{', nextIdPos);

  const slice = content.substring(startIndex, endIndex).trim().replace(/,\s*$/, '');
  const topics = JSON.parse('[' + slice + ']');

  console.log(`Đã đọc ${topics.length} bài học chuẩn hóa!`);

  console.log("2. Cập nhật / Upsert 15 bài học vào Supabase academic_topics...");
  for (const t of topics) {
    const row = {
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
    };

    const { error } = await supabase.from('academic_topics').upsert(row, { onConflict: 'id' });
    if (error) {
      console.error(`Lỗi upsert bài ${t.orderIndex} (${t.id}):`, error);
    } else {
      console.log(`✓ Đã cập nhật Bài ${t.orderIndex}: ${t.title}`);
    }
  }

  console.log("3. Reset toàn bộ 479 bài học trong Supabase về NOT_STARTED (xóa sạch dữ liệu mock cũ)...");
  const { error: resetErr } = await supabase
    .from('academic_topics')
    .update({
      status: 'NOT_STARTED',
      highest_clarity_score: null,
      active_session_id: null,
    })
    .neq('status', 'NOT_STARTED');

  if (resetErr) {
    console.error("Lỗi reset status toàn bộ bài học:", resetErr);
  } else {
    console.log("✓ Đã reset sạch toàn bộ trạng thái bài học trên Supabase về NOT_STARTED!");
  }

  console.log("4. Kiểm tra lại dữ liệu sub-db trên Supabase...");
  const { data: checkData, error: checkErr } = await supabase
    .from('academic_topics')
    .select('order_index, title, difficulty_level, status')
    .eq('subject_id', 'sub-db')
    .order('order_index', { ascending: true });

  if (checkErr) {
    console.error("Lỗi kiểm tra:", checkErr);
  } else {
    console.log("Dữ liệu mới trên Supabase:");
    checkData.forEach(d => {
      console.log(`  ${String(d.order_index).padStart(2, '0')} [Cấp ${d.difficulty_level}] ${d.title} (${d.status})`);
    });
  }
}

run();

