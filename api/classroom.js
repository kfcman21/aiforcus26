// ============================================================================
// Vercel Serverless Function: Upstash Redis REST API 보안 백엔드 (/api/classroom)
//
// [보안 설계 원칙]
// 1) UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN은 서버 환경변수에서만 읽으며,
//    브라우저(클라이언트)에는 절대 노출되지 않습니다.
// 2) 교사 비밀번호는 브라우저에서 PBKDF2-SHA256(100,000회 + 랜덤 Salt) 해싱된 값만 전달됩니다.
// 3) 교사 프로필·학생 활동 제출물·교사 피드백은 AES-256-GCM으로 암호화된 문자열만 저장합니다.
// 4) Vercel Marketplace에서 Upstash를 연결할 때 자동 생성되는
//    UPSTASH_REDIS_REST_* 및 KV_REST_API_* 변수명을 모두 자동 호환합니다.
// ============================================================================

const REDIS_URL =
  process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
const REDIS_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

const KEY_PREFIX = 'aiforcus26';

/**
 * Upstash Redis REST API 단일 명령 실행기
 */
async function redisCommand(commandArray) {
  const response = await fetch(REDIS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commandArray),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Upstash Redis 요청 오류 (${response.status}): ${errText}`);
  }

  const data = await response.json();
  if (data.error) {
    throw new Error(`Upstash Redis 명령 오류: ${data.error}`);
  }
  return data.result;
}

/**
 * JSON 값을 안전하게 파싱합니다.
 */
function safeParse(raw) {
  if (!raw) return null;
  try {
    return typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  // CORS 및 JSON 응답 헤더 설정
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const isConfigured = Boolean(REDIS_URL && REDIS_TOKEN);

  // 1) GET 요청: Upstash Redis 연결 상태 확인 (헬스 체크)
  if (req.method === 'GET') {
    if (!isConfigured) {
      return res.status(200).json({ connected: false, provider: 'none' });
    }
    try {
      const pong = await redisCommand(['PING']);
      return res.status(200).json({
        connected: pong === 'PONG',
        provider: 'upstash',
      });
    } catch (err) {
      return res.status(200).json({
        connected: false,
        provider: 'upstash',
        message: err.message,
      });
    }
  }

  // 2) POST 요청만 처리
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '허용되지 않은 HTTP 메서드입니다.' });
  }

  if (!isConfigured) {
    return res.status(503).json({
      error: 'Upstash Redis 환경변수(UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN)가 설정되지 않았습니다.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { action } = body;

    // ------------------------------------------------------------------------
    // 액션 1: 교사 회원가입 (아이디 해시 중복 확인 후 암호화 저장)
    // ------------------------------------------------------------------------
    if (action === 'registerTeacher') {
      const { id, usernameHash, passwordSalt, passwordHash, encryptedProfile } = body;
      const teacherKey = `${KEY_PREFIX}:teacher:${usernameHash}`;
      const existing = await redisCommand(['GET', teacherKey]);
      if (existing) {
        return res
          .status(409)
          .json({ error: '이미 사용 중인 교사 아이디입니다. 다른 아이디를 입력해 주세요.' });
      }

      const teacherRow = {
        id,
        username_hash: usernameHash,
        password_salt: passwordSalt,
        password_hash: passwordHash,
        encrypted_profile: encryptedProfile,
        created_at: new Date().toISOString(),
      };

      await redisCommand(['SET', teacherKey, JSON.stringify(teacherRow)]);
      return res.status(200).json({ teacher: teacherRow });
    }

    // ------------------------------------------------------------------------
    // 액션 2: 교사 로그인용 해시 레코드 조회 (검증은 클라이언트 PBKDF2로 수행)
    // ------------------------------------------------------------------------
    if (action === 'getTeacherByUsernameHash') {
      const { usernameHash } = body;
      const raw = await redisCommand(['GET', `${KEY_PREFIX}:teacher:${usernameHash}`]);
      return res.status(200).json({ teacher: safeParse(raw) });
    }

    // ------------------------------------------------------------------------
    // 액션 3: 활동별 학급 개설 (전체 공개 통계용 인덱스에도 ID 기록)
    // ------------------------------------------------------------------------
    if (action === 'createClassroom') {
      const { classroom } = body;
      const classKey = `${KEY_PREFIX}:classroom:${classroom.id}`;
      const codeKey = `${KEY_PREFIX}:code:${classroom.join_code}`;
      const teacherListKey = `${KEY_PREFIX}:teacher_classes:${classroom.teacher_id}`;
      const allClassesKey = `${KEY_PREFIX}:all_classrooms`;

      await redisCommand(['SET', classKey, JSON.stringify(classroom)]);
      await redisCommand(['SET', codeKey, classroom.id]);
      await redisCommand(['LPUSH', teacherListKey, classroom.id]);
      await redisCommand(['LPUSH', allClassesKey, classroom.id]);

      return res.status(200).json({ classroom });
    }

    // ------------------------------------------------------------------------
    // 액션 4: 교사가 개설한 학급 목록 조회
    // ------------------------------------------------------------------------
    if (action === 'getTeacherClassrooms') {
      const { teacherId } = body;
      const teacherListKey = `${KEY_PREFIX}:teacher_classes:${teacherId}`;
      const classIds = (await redisCommand(['LRANGE', teacherListKey, '0', '-1'])) || [];

      const classrooms = [];
      for (const cid of classIds) {
        const raw = await redisCommand(['GET', `${KEY_PREFIX}:classroom:${cid}`]);
        const parsed = safeParse(raw);
        if (parsed) classrooms.push(parsed);
      }

      return res.status(200).json({ classrooms });
    }

    // ------------------------------------------------------------------------
    // 액션 5: 학급 열림/마감 상태 전환
    // ------------------------------------------------------------------------
    if (action === 'toggleClassroomOpen') {
      const { classroomId, isOpen } = body;
      const classKey = `${KEY_PREFIX}:classroom:${classroomId}`;
      const existing = safeParse(await redisCommand(['GET', classKey]));
      if (!existing) {
        return res.status(404).json({ error: '학급 정보를 찾을 수 없습니다.' });
      }
      const updated = { ...existing, is_open: Boolean(isOpen) };
      await redisCommand(['SET', classKey, JSON.stringify(updated)]);
      return res.status(200).json({ classroom: updated });
    }

    // ------------------------------------------------------------------------
    // 액션 6: 학생용 6자리 참여 코드로 학급 조회
    // ------------------------------------------------------------------------
    if (action === 'findClassroomByJoinCode') {
      const { joinCode } = body;
      const classId = await redisCommand(['GET', `${KEY_PREFIX}:code:${joinCode}`]);
      if (!classId) {
        return res.status(200).json({ classroom: null });
      }
      const classroom = safeParse(
        await redisCommand(['GET', `${KEY_PREFIX}:classroom:${classId}`])
      );
      return res.status(200).json({ classroom });
    }

    // ------------------------------------------------------------------------
    // 액션 7: 학생(번호) 활동 내용 암호화 제출
    // ------------------------------------------------------------------------
    if (action === 'submitStudentWork') {
      const { submission } = body;
      const subListKey = `${KEY_PREFIX}:submissions:${submission.classroom_id}`;
      await redisCommand(['LPUSH', subListKey, JSON.stringify(submission)]);
      return res.status(200).json({ submission });
    }

    // ------------------------------------------------------------------------
    // 액션 8: 학급별 학생 제출물 목록 조회 (암호문 반환 → 교사 브라우저에서 복호화)
    // ------------------------------------------------------------------------
    if (action === 'getClassroomSubmissions') {
      const { classroomId } = body;
      const subListKey = `${KEY_PREFIX}:submissions:${classroomId}`;
      const rawList = (await redisCommand(['LRANGE', subListKey, '0', '-1'])) || [];
      const submissions = rawList.map(safeParse).filter(Boolean);
      return res.status(200).json({ submissions });
    }

    // ------------------------------------------------------------------------
    // 액션 9: 교사 암호화 피드백 저장
    // ------------------------------------------------------------------------
    if (action === 'saveTeacherFeedback') {
      const { classroomId, submissionId, encryptedFeedback } = body;
      const subListKey = `${KEY_PREFIX}:submissions:${classroomId}`;
      const rawList = (await redisCommand(['LRANGE', subListKey, '0', '-1'])) || [];
      const items = rawList.map(safeParse).filter(Boolean);

      const targetIndex = items.findIndex((item) => item.id === submissionId);
      if (targetIndex === -1) {
        return res.status(404).json({ error: '해당 제출물을 찾을 수 없습니다.' });
      }

      items[targetIndex] = {
        ...items[targetIndex],
        encrypted_feedback: encryptedFeedback,
        updated_at: new Date().toISOString(),
      };

      await redisCommand([
        'LSET',
        subListKey,
        String(targetIndex),
        JSON.stringify(items[targetIndex]),
      ]);

      return res.status(200).json({ ok: true });
    }

    // ------------------------------------------------------------------------
    // 액션 9-1: 학생 제출물 수정 (AES-256-GCM 암호화된 새 본문으로 갱신)
    // ------------------------------------------------------------------------
    if (action === 'updateStudentWork') {
      const { classroomId, submissionId, encryptedPayload } = body;
      const subListKey = `${KEY_PREFIX}:submissions:${classroomId}`;
      const rawList = (await redisCommand(['LRANGE', subListKey, '0', '-1'])) || [];
      const items = rawList.map(safeParse).filter(Boolean);

      const targetIndex = items.findIndex((item) => item.id === submissionId);
      if (targetIndex === -1) {
        return res.status(404).json({ error: '수정할 제출물을 찾을 수 없습니다.' });
      }

      items[targetIndex] = {
        ...items[targetIndex],
        encrypted_payload: encryptedPayload,
        updated_at: new Date().toISOString(),
      };

      await redisCommand([
        'LSET',
        subListKey,
        String(targetIndex),
        JSON.stringify(items[targetIndex]),
      ]);

      return res.status(200).json({ submission: items[targetIndex] });
    }

    // ------------------------------------------------------------------------
    // 액션 9-2: 학생 제출물 삭제 (마커 치환 후 LREM으로 안전 제거)
    // ------------------------------------------------------------------------
    if (action === 'deleteStudentWork') {
      const { classroomId, submissionId } = body;
      const subListKey = `${KEY_PREFIX}:submissions:${classroomId}`;
      const rawList = (await redisCommand(['LRANGE', subListKey, '0', '-1'])) || [];
      const items = rawList.map(safeParse).filter(Boolean);

      const targetIndex = items.findIndex((item) => item.id === submissionId);
      if (targetIndex === -1) {
        return res.status(404).json({ error: '삭제할 제출물을 찾을 수 없습니다.' });
      }

      const deleteMarker = `__DELETED__${submissionId}`;
      await redisCommand(['LSET', subListKey, String(targetIndex), deleteMarker]);
      await redisCommand(['LREM', subListKey, '1', deleteMarker]);

      return res.status(200).json({ ok: true });
    }

    // ------------------------------------------------------------------------
    // 액션 10: 공용 운영 성과 대시보드 수치 조회 (모든 방문자 열람 가능)
    // ------------------------------------------------------------------------
    if (action === 'getResultsData') {
      const raw = await redisCommand(['GET', `${KEY_PREFIX}:site_results`]);
      return res.status(200).json({ results: safeParse(raw) });
    }

    // ------------------------------------------------------------------------
    // 액션 11: 공용 운영 성과 대시보드 수치 저장 (인증된 교사 계정만 수정 허용)
    // ------------------------------------------------------------------------
    if (action === 'saveResultsData') {
      const { teacherUsernameHash, results } = body;
      if (!teacherUsernameHash) {
        return res
          .status(401)
          .json({ error: '성과 수치를 클라우드에 반영하려면 먼저 교사 로그인을 해 주세요.' });
      }
      // 실제 가입된 교사 계정인지 Upstash에서 검증합니다.
      const teacherRaw = await redisCommand([
        'GET',
        `${KEY_PREFIX}:teacher:${teacherUsernameHash}`,
      ]);
      if (!teacherRaw) {
        return res.status(403).json({ error: '유효한 교사 계정이 아닙니다.' });
      }

      const payloadToSave = {
        ...results,
        isSample: false,
        updatedAt: new Date().toISOString(),
      };
      await redisCommand([
        'SET',
        `${KEY_PREFIX}:site_results`,
        JSON.stringify(payloadToSave),
      ]);
      return res.status(200).json({ results: payloadToSave });
    }

    // ------------------------------------------------------------------------
    // 액션 12: 공용 운영 성과 수치 초기화 (인증된 교사 계정만 허용)
    // ------------------------------------------------------------------------
    if (action === 'resetResultsData') {
      const { teacherUsernameHash } = body;
      if (!teacherUsernameHash) {
        return res.status(401).json({ error: '교사 로그인이 필요합니다.' });
      }
      const teacherRaw = await redisCommand([
        'GET',
        `${KEY_PREFIX}:teacher:${teacherUsernameHash}`,
      ]);
      if (!teacherRaw) {
        return res.status(403).json({ error: '유효한 교사 계정이 아닙니다.' });
      }
      await redisCommand(['DEL', `${KEY_PREFIX}:site_results`]);
      return res.status(200).json({ ok: true });
    }

    // ------------------------------------------------------------------------
    // 액션 13: 로그인 없이 열람 가능한 학급운영실 전반 통계 조회
    // 보안 원칙: join_code, teacher_id, 학생 제출 본문은 절대 반환하지 않고
    //           익명 집계 수치(개설 수·주제 분포·플랫폼 분포·제출 건수)만 반환합니다.
    // ------------------------------------------------------------------------
    if (action === 'getPublicOverviewStats') {
      const allIds =
        (await redisCommand(['LRANGE', `${KEY_PREFIX}:all_classrooms`, '0', '-1'])) || [];
      const classrooms = [];
      let totalSubmissions = 0;

      for (const cid of allIds) {
        const raw = await redisCommand(['GET', `${KEY_PREFIX}:classroom:${cid}`]);
        const cls = safeParse(raw);
        if (!cls) continue;
        const subCount =
          Number(await redisCommand(['LLEN', `${KEY_PREFIX}:submissions:${cid}`])) || 0;
        totalSubmissions += subCount;
        classrooms.push({
          id: cls.id,
          className: cls.class_name,
          activityType: cls.activity_type,
          linkedPlatform: cls.linked_platform,
          isOpen: Boolean(cls.is_open),
          createdAt: cls.created_at,
          submissionCount: subCount,
        });
      }

      return res.status(200).json({
        overview: {
          totalClassrooms: classrooms.length,
          openClassrooms: classrooms.filter((c) => c.isOpen).length,
          totalSubmissions,
          classrooms,
        },
      });
    }

    return res.status(400).json({ error: `알 수 없는 요청 액션입니다: ${action}` });
  } catch (err) {
    return res.status(500).json({ error: err.message || '서버 처리 중 오류가 발생했습니다.' });
  }
}
