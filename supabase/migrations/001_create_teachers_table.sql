-- ============================================================================
-- 001_create_teachers_table.sql
-- 목적: 교사 회원가입 계정 정보를 안전하게 저장하는 테이블 생성
-- 보안 원칙:
--   1) 교사 아이디는 중복 조회용 단방향 SHA-256 해시(username_hash)로 저장합니다.
--   2) 비밀번호는 절대 평문으로 저장하지 않고 PBKDF2-SHA256 해시와 랜덤 솔트만 저장합니다.
--   3) 학교명·교사 표시명 등 프로필은 AES-256-GCM으로 암호화하여 encrypted_profile에 저장합니다.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.teachers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username_hash TEXT NOT NULL UNIQUE,          -- 아이디 SHA-256 단방향 해시
  password_salt TEXT NOT NULL,                 -- PBKDF2 랜덤 솔트 (Hex)
  password_hash TEXT NOT NULL,                 -- PBKDF2-SHA256 (100,000회) 해시값
  encrypted_profile TEXT NOT NULL,             -- AES-256-GCM 암호화된 교사 프로필 JSON
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.teachers IS 'SDGs AI 메이커 프로젝트 교사 계정 테이블 (비밀번호 해싱 및 프로필 암호화)';
