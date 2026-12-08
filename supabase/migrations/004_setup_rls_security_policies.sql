-- ============================================================================
-- 004_setup_rls_security_policies.sql
-- 목적: Row Level Security(RLS) 활성화 및 프로젝트 기본 접근 정책 설정
-- 주의: 본 프로젝트는 클라이언트 Web Crypto API(PBKDF2 + AES-256-GCM)로
--       민감 데이터를 암호화한 뒤 저장·조회하는 경량 교육용 아키텍처를 사용합니다.
--       운영 환경에서 Supabase Auth를 추가 연동할 경우 auth.uid() 기반 정책으로 고도화할 수 있습니다.
-- ============================================================================

ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classrooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

-- 기존 정책이 있다면 안전하게 재생성
DROP POLICY IF EXISTS "teachers_select_policy" ON public.teachers;
DROP POLICY IF EXISTS "teachers_insert_policy" ON public.teachers;
DROP POLICY IF EXISTS "classrooms_all_policy" ON public.classrooms;
DROP POLICY IF EXISTS "submissions_all_policy" ON public.submissions;

-- 1) 교사 테이블: 회원가입(INSERT) 및 로그인 해시 확인(SELECT) 허용 (민감 정보는 해시/암호화 상태)
CREATE POLICY "teachers_select_policy" ON public.teachers
  FOR SELECT USING (true);

CREATE POLICY "teachers_insert_policy" ON public.teachers
  FOR INSERT WITH CHECK (true);

-- 2) 학급 테이블: 학급 개설, 참여 코드 조회, 상태 변경 허용
CREATE POLICY "classrooms_all_policy" ON public.classrooms
  FOR ALL USING (true) WITH CHECK (true);

-- 3) 제출물 테이블: 학생 번호 제출(암호문) 및 교사 조회·피드백 저장 허용
CREATE POLICY "submissions_all_policy" ON public.submissions
  FOR ALL USING (true) WITH CHECK (true);
