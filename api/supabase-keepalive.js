// ============================================================================
// Vercel Cron Serverless Function: Supabase 무료 플랜 자동 유지 (/api/supabase-keepalive)
//
// [역할]
// - Supabase 무료 플랜은 7일 동안 DB 활동이 없으면 자동으로 프로젝트가 일시정지(Paused)됩니다.
// - vercel.json의 Cron 설정(매일 1회, Vercel 무료 플랜 공식 지원)이 이 API를 자동 호출하여
//   초경량 읽기/쓰기(단일 행 UPSERT)를 수행함으로써 프로젝트가 멈추지 않게 유지합니다.
// - 환경변수: SUPABASE_URL 또는 VITE_SUPABASE_URL, SUPABASE_ANON_KEY 또는 VITE_SUPABASE_ANON_KEY
// ============================================================================

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  // 선택적 보안: Vercel 환경변수에 CRON_SECRET을 설정한 경우 Authorization 헤더 검증
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ ok: false, error: 'Unauthorized Cron Request' });
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    '';

  if (!supabaseUrl || !supabaseKey) {
    return res.status(200).json({
      ok: true,
      active: false,
      message: 'Supabase 환경변수가 아직 설정되지 않아 Keep-Alive를 건너뛰었습니다.',
      timestamp: new Date().toISOString(),
    });
  }

  const baseUrl = supabaseUrl.replace(/\/$/, '');
  const commonHeaders = {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    'Content-Type': 'application/json',
  };

  try {
    // 1단계: keepalive_logs 단일 행(id=1)을 가볍게 UPSERT하여 쓰기 활성 상태 유지
    const upsertRes = await fetch(`${baseUrl}/rest/v1/keepalive_logs?on_conflict=id`, {
      method: 'POST',
      headers: {
        ...commonHeaders,
        Prefer: 'resolution=merge-duplicates,return=representation',
      },
      body: JSON.stringify({
        id: 1,
        last_ping_at: new Date().toISOString(),
        note: 'Vercel Cron 자동 하트비트 성공',
      }),
    });

    if (upsertRes.ok) {
      return res.status(200).json({
        ok: true,
        active: true,
        method: 'keepalive_logs_upsert',
        message: 'Supabase 무료 플랜 활성 유지(Keep-Alive) 하트비트가 정상 완료되었습니다.',
        timestamp: new Date().toISOString(),
      });
    }

    // 2단계 폴백: 005 SQL을 아직 실행하지 않은 경우라도 teachers 테이블 1건 경량 조회로 활성 유지
    const fallbackRes = await fetch(`${baseUrl}/rest/v1/teachers?select=id&limit=1`, {
      method: 'GET',
      headers: commonHeaders,
    });

    if (fallbackRes.ok) {
      return res.status(200).json({
        ok: true,
        active: true,
        method: 'teachers_select_fallback',
        message: 'Supabase 경량 조회로 무료 플랜 활성 상태를 유지했습니다.',
        timestamp: new Date().toISOString(),
      });
    }

    const errText = await fallbackRes.text();
    return res.status(502).json({
      ok: false,
      error: `Supabase Keep-Alive 응답 오류 (${fallbackRes.status}): ${errText}`,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err.message || 'Supabase Keep-Alive 처리 중 오류가 발생했습니다.',
    });
  }
}
