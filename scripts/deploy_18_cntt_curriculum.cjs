const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { CNTT_18_SUBJECTS } = require('./data/cntt_18_subjects.cjs');

const SUPABASE_URL = "https://gvhxqjoggnoyijtguvxb.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

console.log("=== BẮT ĐẦU TRIỂN KHAI 18 MÔN HỌC CHUẨN HÓA NGÀNH CNTT ===");
console.log(`Số lượng môn học: ${CNTT_18_SUBJECTS.length}`);
CNTT_18_SUBJECTS.forEach(s => {
  console.log(`  ${String(s.orderIndex).padStart(2, '0')}. [${s.id}] ${s.name} (${s.topicCount} bài)`);
});

