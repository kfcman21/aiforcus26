-- ============================================================================
-- 002_create_classrooms_table.sql
-- 목적: 교사가 활동별로 학급을 개설하고 6자리 학생 참여 코드를 관리하는 테이블 생성
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.classrooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id UUID NOT NULL REFERENCES public.teachers(id) ON DELETE CASCADE,
  class_name TEXT NOT NULL,                    -- 예: 5학년 2반
  activity_type TEXT NOT NULL,                 -- 예: 1단계 문제 인식 / 알고리즘 / 피지컬 연계 / AI 윤리·SEL
  linked_platform TEXT NOT NULL DEFAULT '엔트리 AI 블록',
  description TEXT NOT NULL DEFAULT '',
  join_code VARCHAR(6) NOT NULL UNIQUE,        -- 학생 입장용 6자리 참여 코드
  is_open BOOLEAN NOT NULL DEFAULT TRUE,       -- 참여 및 제출 열림 여부
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_classrooms_teacher_id ON public.classrooms(teacher_id);
CREATE INDEX IF NOT EXISTS idx_classrooms_join_code ON public.classrooms(join_code);

COMMENT ON TABLE public.classrooms IS '활동별 개설 학급 및 6자리 참여 코드 관리 테이블';
