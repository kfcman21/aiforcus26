# SDGs 실천 'AI 메이커로 만드는 지속가능한 미래학교' 웹 플랫폼

메이커거점센터 · AI·IoT 선도학교 · 혁신학교 역량을 바탕으로 **4~6학년 4단계 10차시 SDGs AI 메이커 프로젝트**를 운영·체험·공유하기 위한 통합 웹 플랫폼입니다.

## 주요 기능
1. **프로그램 선정 배경 · 운영 개요 · `[그림 8]` 학교 특색 사업 운영 도식**
2. **4단계 10차시 표준 운영 모델 + SDGs 17 목표 탐색기 + 알고리즘(순차·반복·선택) 실행 체험관**
3. **기존 피지컬 컴퓨팅 사이트 4종 연계** (`kfcman.link/robot`, `scibot`, `cpm`, `ponybot`)
4. **AI 윤리(4대 원칙 자가점검) & 사회정서학습(CASEL 5대 SEL 역량) 연계 활동**
5. **주요 작품 3종 인터랙티브 웹 시뮬레이터** (스마트 분리수거함 · 스마트 화분 · 교실 에너지 모니터링)
6. **작성·자동저장·A4 인쇄 가능한 활동지 4종 & 과정 중심 평가 루브릭 채점기**
7. **선생님 수치 편집형 운영 성과 대시보드 & 일반화·저비용 비교 허브**
8. **교사 회원가입 · 활동별 학급 개설 · 학생(참여 코드 + 번호) 참여 운영실**
   - **보안/암호화**: 교사 비밀번호 `PBKDF2-SHA256 (100,000회 + 랜덤 Salt)` 해싱 + 민감 데이터 `AES-256-GCM` 암호화
   - **학생 개인정보 무수집**: 실명 없이 `6자리 참여 코드 + 번호`만 입력
   - **Upstash Redis 자동 연동**: Vercel Serverless API (`/api/classroom`)로 Upstash 토큰을 서버에 안전하게 격리

---

## Vercel 배포 & Upstash Redis 1분 연동 방법

### 1단계: Vercel에 GitHub 저장소 연결
1. [Vercel](https://vercel.com) 로그인 → **Add New Project** → `kfcman21/aiforcus26` 선택
2. Framework Preset이 **Vite**로 자동 감지됩니다. **Deploy** 클릭!

### 2단계: Upstash Redis 클릭 한 번으로 연결하기
1. 배포된 Vercel 프로젝트 화면에서 상단 **Storage** 탭 클릭
2. **Create Database → Marketplace → Upstash (Upstash for Redis)** 선택 후 무료 플랜(Free) 생성
3. **Connect Project**를 눌러 `aiforcus26` 프로젝트에 연결하면 `UPSTASH_REDIS_REST_URL`과 `UPSTASH_REDIS_REST_TOKEN` (또는 `KV_REST_API_*`) 환경변수가 자동 주입됩니다!
4. (권장) **Settings → Environment Variables**에 `VITE_ENCRYPTION_KEY`(32자 이상 임의 비밀 문자열)를 추가한 뒤 **Redeploy**를 누르면, 학급 운영실 상단이 **`Upstash Redis 클라우드 DB 연동됨`**으로 자동 전환됩니다!

### 3단계: Supabase 연동 + 무료 플랜 자동 유지(Keep-Alive)
Supabase 무료 플랜은 7일간 DB 활동이 없으면 자동 일시정지됩니다. 본 프로젝트는 이를 막기 위해 **Vercel Cron Job(`vercel.json`)**이 매일 자동으로 `/api/supabase-keepalive`를 호출해 단일 행 하트비트를 유지합니다.
1. Supabase SQL Editor에서 `supabase/migrations/` 폴더의 `001` ~ `005` SQL 파일을 순서대로 실행합니다.
   - `005_create_keepalive_and_results_table.sql`: 무료 유지용 단일 행 `keepalive_logs` + 성과 대시보드 공용 저장용 `site_results`
2. Vercel 환경변수에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_ENCRYPTION_KEY` 등록 후 재배포하면 매일 오전 9시(KST) 자동 Keep-Alive가 작동합니다.

### 4단계: (선택) 추후 코드 수정 후 GitHub 자동 재배포
`N:` 드라이브 환경에서 점(`.git`) 폴더 생성이 제한될 경우, 프로젝트 폴더의 `deploy-github.ps1` 스크립트를 실행하면 자동으로 최신 코드를 GitHub(`kfcman21/aiforcus26`)에 푸시하고 Vercel이 즉시 재배포합니다.
```powershell
powershell -ExecutionPolicy Bypass -File .\deploy-github.ps1 "수정 내용 메모"
```
