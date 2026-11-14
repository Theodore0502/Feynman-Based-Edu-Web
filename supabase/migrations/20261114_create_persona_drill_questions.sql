-- ==============================================================================
-- File: supabase/migrations/20261114_create_persona_drill_questions.sql
-- Purpose: Ngân hàng 400 câu hỏi Thử Thách 60 Giây (Quick Drill Flashcards) cho từng Persona AI
-- Phân hệ: Bé Bắp (10 tuổi), Chị Mai (Nhân sự), Bác Năm (Nông dân), Shark Tuấn (Nhà đầu tư)
-- Bảng tạo mới: public.persona_drill_questions
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.persona_drill_questions (
    id TEXT PRIMARY KEY,
    
    -- Định danh Persona AI
    persona_id TEXT NOT NULL,                     -- child_10yo, non_tech, farmer, investor, etc.
    persona_name TEXT NOT NULL,                   -- Bé Bắp (10 tuổi), Chị Mai, Bác Năm, Shark Tuấn
    
    -- Nội dung câu hỏi & Chủ đề
    topic TEXT NOT NULL,                          -- Tên chủ đề / khái niệm khoa học, công nghệ, đời sống
    question TEXT NOT NULL,                       -- Nội dung câu hỏi theo đúng giọng điệu nhân vật
    
    -- Tiêu chí trả lời & Đánh giá (Rubrics)
    criteria JSONB NOT NULL DEFAULT '{
        "requiredAnalogy": "",
        "bannedJargons": [],
        "rubricGuide": ""
    }'::jsonb,
    
    -- Độ khó & Thời gian làm bài (Thời gian khởi tạo)
    difficulty TEXT NOT NULL DEFAULT 'MEDIUM',    -- EASY, MEDIUM, HARD
    time_limit_seconds INTEGER NOT NULL DEFAULT 60, -- 45, 60, 90 giây
    
    -- Thời gian lưu trữ
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- CHỈ MỤC TỐI ƯU TRUY VẤN
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_drill_questions_persona_id ON public.persona_drill_questions(persona_id);
CREATE INDEX IF NOT EXISTS idx_drill_questions_difficulty ON public.persona_drill_questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_drill_questions_created_at ON public.persona_drill_questions(created_at DESC);

-- ==============================================================================
-- ROW-LEVEL SECURITY (RLS)
-- ==============================================================================
ALTER TABLE public.persona_drill_questions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow all users to read drill questions" ON public.persona_drill_questions;
CREATE POLICY "Allow all users to read drill questions"
    ON public.persona_drill_questions
    FOR SELECT
    TO public, anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "Allow admin and users to modify drill questions" ON public.persona_drill_questions;
CREATE POLICY "Allow admin and users to modify drill questions"
    ON public.persona_drill_questions
    FOR ALL
    TO public, anon, authenticated
    USING (true)
    WITH CHECK (true);

