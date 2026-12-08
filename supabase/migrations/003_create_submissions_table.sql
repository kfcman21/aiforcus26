-- ============================================================================
-- 003_create_submissions_table.sql
-- 목적: 학생이 '참여 코드 + 번호'로 입장해 제출한 활동 내용을 암호화 저장하는 테이블
-- 보안 원칙:
--   1) 학생 실명·이메일·연락처 컬럼을 아예 두지 않아 개인정보 수집을 원천 차단합니다.
--   2) 학생이 작성한 본문과 성찰은 DB 전송 전 AES-256-GCM으로 암호화됩니다.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  classroom_id UUID NOT NULL REFERENCES public.classrooms(id) ON DELETE CASCADE,
  student_number INTEGER NOT NULL CHECK (student_number >= 1 AND student_number <= 99),
  encrypted_payload TEXT NOT NULL,             -- AES-256-GCM 암호화된 활동 제출 내용(제목·내용·성찰)
  encrypted_feedback TEXT DEFAULT NULL,        -- AES-256-GCM 암호화된 교사 피드백
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_submissions_classroom_id ON public.submissions(classroom_id);

COMMENT ON TABLE public.submissions IS '학생 번호별 암호화 활동 제출물 및 교사 피드백 테이블';
