-- ============================================================================
-- 005_create_keepalive_and_results_table.sql
-- 목적:
--   1) Supabase 무료 플랜(7일 미사용 시 일시정지) 방지를 위한 초경량 하트비트 테이블(keepalive_logs)
--   2) 운영 성과 대시보드 수치를 여러 기기에서 공유하기 위한 site_results 테이블
-- 용량 관리: keepalive_logs는 항상 id=1 단일 행만 갱신(UPSERT)하므로 DB 용량이 전혀 늘어나지 않습니다.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.keepalive_logs (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  last_ping_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ping_count BIGINT NOT NULL DEFAULT 1,
  note TEXT NOT NULL DEFAULT 'Vercel Cron 자동 무료 유지 하트비트'
);

-- 초기 1행 삽입
INSERT INTO public.keepalive_logs (id, last_ping_at, ping_count, note)
VALUES (1, NOW(), 1, 'Supabase 무료 플랜 활성 유지 초기화')
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.site_results (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  results_json JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS 활성화 및 정책 설정
ALTER TABLE public.keepalive_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_results ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "keepalive_all_policy" ON public.keepalive_logs;
DROP POLICY IF EXISTS "site_results_all_policy" ON public.site_results;

CREATE POLICY "keepalive_all_policy" ON public.keepalive_logs
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "site_results_all_policy" ON public.site_results
  FOR ALL USING (true) WITH CHECK (true);

COMMENT ON TABLE public.keepalive_logs IS 'Supabase 무료 플랜 일시정지 방지용 단일 행 하트비트 테이블';
COMMENT ON TABLE public.site_results IS '운영 성과 대시보드 실제 수치 공용 저장 테이블';
