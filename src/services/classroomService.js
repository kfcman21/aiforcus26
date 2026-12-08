// ============================================================================
// 교사 회원가입 · 활동별 학급 개설 · 학생(코드+번호) 제출 통합 서비스
//
// [자동 3단 클라우드/로컬 모드 지원]
// 1순위) Upstash Redis (Vercel Serverless API `/api/classroom`)
//        → Vercel에 Upstash Redis 통합(UPSTASH_REDIS_REST_URL/TOKEN) 시 자동 활성화!
// 2순위) Supabase 클라우드 DB (`VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`)
// 3순위) 브라우저 암호화 로컬 체험 모드 (키 미설정 또는 오프라인 시 자동 작동)
//
// ※ 모든 모드에서 교사 비밀번호 PBKDF2-SHA256 해싱 + 민감 데이터 AES-256-GCM 암호화를 적용합니다.
// ============================================================================

import {
  sha256Hash,
  hashPassword,
  verifyPassword,
  encryptData,
  decryptData,
  generateJoinCode,
  generateSafeId,
} from '../utils/cryptoSecurity';
import { DEFAULT_PORTAL_CLASSROOMS } from '../data/projectData';

const SUPABASE_URL = (import.meta.env && import.meta.env.VITE_SUPABASE_URL) || '';
const SUPABASE_ANON_KEY = (import.meta.env && import.meta.env.VITE_SUPABASE_ANON_KEY) || '';

// Upstash 서버리스 API 연결 상태 캐시 (최초 1회 확인)
let cachedBackendMode = null; // 'upstash' | 'supabase' | 'local'

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

/**
 * 현재 사용 가능한 최적의 저장소 백엔드를 자동 감지합니다.
 * 반환값: 'upstash' | 'supabase' | 'local'
 */
export async function detectBackendMode() {
  if (cachedBackendMode) return cachedBackendMode;

  // 1순위: Vercel Upstash Redis 서버리스 API 확인
  try {
    const res = await fetch('/api/classroom', { method: 'GET' });
    if (res.ok) {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (data && data.connected === true) {
          cachedBackendMode = 'upstash';
          return cachedBackendMode;
        }
      }
    }
  } catch {
    // 로컬 정적 미리보기(vite preview)에서는 /api/classroom이 없으므로 자연스럽게 다음 단계로 넘어갑니다.
  }

  // 2순위: Supabase 환경변수 확인
  if (isSupabaseConfigured()) {
    cachedBackendMode = 'supabase';
    return cachedBackendMode;
  }

  // 3순위: 암호화 로컬 체험 모드
  cachedBackendMode = 'local';
  return cachedBackendMode;
}

/**
 * Upstash 서버리스 API(`/api/classroom`) POST 호출 도우미
 */
async function upstashApiRequest(payload) {
  const response = await fetch('/api/classroom', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Upstash API 오류 (${response.status})`);
  }
  return data;
}

// 로컬 체험 모드 저장소 키
const LOCAL_KEYS = {
  teachers: 'aiforcus26_sec_teachers_v1',
  classrooms: 'aiforcus26_sec_classrooms_v1',
  submissions: 'aiforcus26_sec_submissions_v1',
};

function readLocalTable(tableName) {
  try {
    const raw = localStorage.getItem(LOCAL_KEYS[tableName]);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalTable(tableName, rows) {
  localStorage.setItem(LOCAL_KEYS[tableName], JSON.stringify(rows));
}

/**
 * Supabase REST API 공용 호출 도우미
 */
async function supabaseRequest(path, options = {}) {
  const url = `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Supabase 통신 오류 (${response.status}): ${errorText}`);
  }

  const text = await response.text();
  return text ? JSON.parse(text) : [];
}

/**
 * 1. 교사 회원가입
 */
export async function registerTeacher({ username, password, schoolName, displayName }) {
  const cleanUsername = String(username || '').trim();
  if (cleanUsername.length < 3) {
    throw new Error('교사 아이디는 3자 이상 입력해 주세요.');
  }
  if (String(password || '').length < 6) {
    throw new Error('안전한 보안을 위해 비밀번호는 6자 이상 입력해 주세요.');
  }

  const usernameHash = await sha256Hash(cleanUsername);
  const { saltHex, hashHex } = await hashPassword(password);
  const encryptedProfile = await encryptData({
    username: cleanUsername,
    schoolName: String(schoolName || '미래학교').trim(),
    displayName: String(displayName || `${cleanUsername} 선생님`).trim(),
  });

  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    const newId = generateSafeId();
    const { teacher } = await upstashApiRequest({
      action: 'registerTeacher',
      id: newId,
      usernameHash,
      passwordSalt: saltHex,
      passwordHash: hashHex,
      encryptedProfile,
    });
    const profile = await decryptData(teacher.encrypted_profile);
    return { id: teacher.id, usernameHash, ...profile };
  }

  if (mode === 'supabase') {
    const existing = await supabaseRequest(
      `teachers?username_hash=eq.${encodeURIComponent(usernameHash)}&select=id`
    );
    if (existing.length > 0) {
      throw new Error('이미 사용 중인 교사 아이디입니다. 다른 아이디를 입력해 주세요.');
    }

    const inserted = await supabaseRequest('teachers', {
      method: 'POST',
      body: JSON.stringify({
        username_hash: usernameHash,
        password_salt: saltHex,
        password_hash: hashHex,
        encrypted_profile: encryptedProfile,
      }),
    });

    const row = inserted[0];
    const profile = await decryptData(row.encrypted_profile);
    return { id: row.id, usernameHash, ...profile };
  }

  // 로컬 암호화 체험 모드
  const teachers = readLocalTable('teachers');
  if (teachers.some((t) => t.username_hash === usernameHash)) {
    throw new Error('이미 사용 중인 교사 아이디입니다. 다른 아이디를 입력해 주세요.');
  }

  const newTeacher = {
    id: generateSafeId(),
    username_hash: usernameHash,
    password_salt: saltHex,
    password_hash: hashHex,
    encrypted_profile: encryptedProfile,
    created_at: new Date().toISOString(),
  };

  writeLocalTable('teachers', [...teachers, newTeacher]);
  const profile = await decryptData(newTeacher.encrypted_profile);
  return { id: newTeacher.id, usernameHash, ...profile };
}

/**
 * 2. 교사 로그인
 */
export async function loginTeacher({ username, password }) {
  const usernameHash = await sha256Hash(username);
  const mode = await detectBackendMode();
  let teacherRow = null;

  if (mode === 'upstash') {
    const data = await upstashApiRequest({
      action: 'getTeacherByUsernameHash',
      usernameHash,
    });
    teacherRow = data.teacher || null;
  } else if (mode === 'supabase') {
    const rows = await supabaseRequest(
      `teachers?username_hash=eq.${encodeURIComponent(usernameHash)}&select=*`
    );
    teacherRow = rows[0] || null;
  } else {
    const teachers = readLocalTable('teachers');
    teacherRow = teachers.find((t) => t.username_hash === usernameHash) || null;
  }

  if (!teacherRow) {
    throw new Error('존재하지 않는 교사 아이디이거나 비밀번호가 일치하지 않습니다.');
  }

  const valid = await verifyPassword(
    password,
    teacherRow.password_salt,
    teacherRow.password_hash
  );
  if (!valid) {
    throw new Error('존재하지 않는 교사 아이디이거나 비밀번호가 일치하지 않습니다.');
  }

  const profile = (await decryptData(teacherRow.encrypted_profile)) || {
    username,
    schoolName: '미래학교',
    displayName: `${username} 선생님`,
  };

  return { id: teacherRow.id, usernameHash, ...profile };
}

/**
 * 3. 활동별 학급 개설 (교사 전용)
 */
export async function createClassroom({
  teacherId,
  className,
  activityType,
  linkedPlatform,
  description,
}) {
  const cleanClass = String(className || '').trim();
  if (!cleanClass) {
    throw new Error('학급명(예: 5학년 2반)을 입력해 주세요.');
  }

  const joinCode = generateJoinCode();
  const mode = await detectBackendMode();

  const newClassroom = {
    id: generateSafeId(),
    teacher_id: teacherId,
    class_name: cleanClass,
    activity_type: activityType,
    linked_platform: linkedPlatform || '엔트리 AI 블록',
    description: String(description || '').trim(),
    join_code: joinCode,
    is_open: true,
    created_at: new Date().toISOString(),
  };

  if (mode === 'upstash') {
    const { classroom } = await upstashApiRequest({
      action: 'createClassroom',
      classroom: newClassroom,
    });
    return classroom;
  }

  if (mode === 'supabase') {
    const { id: _ignoreId, created_at: _ignoreCreated, ...insertBody } = newClassroom;
    const inserted = await supabaseRequest('classrooms', {
      method: 'POST',
      body: JSON.stringify(insertBody),
    });
    return inserted[0];
  }

  const classrooms = readLocalTable('classrooms');
  writeLocalTable('classrooms', [newClassroom, ...classrooms]);
  return newClassroom;
}

/**
 * 4. 교사가 개설한 활동별 학급 목록 조회
 */
export async function getTeacherClassrooms(teacherId) {
  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    const { classrooms } = await upstashApiRequest({
      action: 'getTeacherClassrooms',
      teacherId,
    });
    return classrooms || [];
  }

  if (mode === 'supabase') {
    return supabaseRequest(
      `classrooms?teacher_id=eq.${encodeURIComponent(teacherId)}&order=created_at.desc`
    );
  }

  return readLocalTable('classrooms')
    .filter((c) => c.teacher_id === teacherId)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

/**
 * 5. 학급 참여 열기/닫기 토글
 */
export async function toggleClassroomOpen(classroomId, nextOpen) {
  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    const { classroom } = await upstashApiRequest({
      action: 'toggleClassroomOpen',
      classroomId,
      isOpen: nextOpen,
    });
    return classroom;
  }

  if (mode === 'supabase') {
    const updated = await supabaseRequest(
      `classrooms?id=eq.${encodeURIComponent(classroomId)}`,
      {
        method: 'PATCH',
        body: JSON.stringify({ is_open: nextOpen }),
      }
    );
    return updated[0];
  }

  const classrooms = readLocalTable('classrooms').map((c) =>
    c.id === classroomId ? { ...c, is_open: nextOpen } : c
  );
  writeLocalTable('classrooms', classrooms);
  return classrooms.find((c) => c.id === classroomId);
}

/**
 * 6. 학생용: 6자리 참여 코드로 개설된 활동 학급 찾기
 */
export async function findClassroomByJoinCode(rawCode) {
  const cleanCode = String(rawCode || '').trim().toUpperCase();
  if (cleanCode.length !== 6) {
    throw new Error('6자리 학급 참여 코드를 정확히 입력해 주세요.');
  }

  const mode = await detectBackendMode();
  let found = null;

  if (mode === 'upstash') {
    const { classroom } = await upstashApiRequest({
      action: 'findClassroomByJoinCode',
      joinCode: cleanCode,
    });
    found = classroom || null;
  } else if (mode === 'supabase') {
    const rows = await supabaseRequest(
      `classrooms?join_code=eq.${encodeURIComponent(cleanCode)}&select=*`
    );
    found = rows[0] || null;
  } else {
    found =
      readLocalTable('classrooms').find((c) => c.join_code === cleanCode) || null;
  }

  if (!found) {
    throw new Error('해당 참여 코드의 학급을 찾을 수 없습니다. 코드를 다시 확인해 주세요.');
  }
  if (!found.is_open) {
    throw new Error('현재 선생님이 이 활동 학급의 참여를 마감한 상태입니다.');
  }
  return found;
}

/**
 * 7. 학생용: 번호(1~99)와 활동 내용을 AES-256-GCM으로 암호화하여 제출
 */
export async function submitStudentWork({
  classroomId,
  studentNumber,
  title,
  content,
  reflection,
}) {
  const num = Number(studentNumber);
  if (!Number.isInteger(num) || num < 1 || num > 99) {
    throw new Error('학생 번호는 1부터 99 사이의 숫자로 입력해 주세요.');
  }
  if (!String(content || '').trim()) {
    throw new Error('활동 내용을 입력한 뒤 제출해 주세요.');
  }

  // DB 전송·저장 전 반드시 AES-256-GCM 암호화 적용
  const encryptedPayload = await encryptData({
    title: String(title || '활동 제출물').trim(),
    content: String(content).trim(),
    reflection: String(reflection || '').trim(),
  });

  const mode = await detectBackendMode();
  const newSub = {
    id: generateSafeId(),
    classroom_id: classroomId,
    student_number: num,
    encrypted_payload: encryptedPayload,
    encrypted_feedback: null,
    submitted_at: new Date().toISOString(),
  };

  if (mode === 'upstash') {
    const { submission } = await upstashApiRequest({
      action: 'submitStudentWork',
      submission: newSub,
    });
    return submission;
  }

  if (mode === 'supabase') {
    const inserted = await supabaseRequest('submissions', {
      method: 'POST',
      body: JSON.stringify({
        classroom_id: classroomId,
        student_number: num,
        encrypted_payload: encryptedPayload,
      }),
    });
    return inserted[0];
  }

  const submissions = readLocalTable('submissions');
  writeLocalTable('submissions', [newSub, ...submissions]);
  return newSub;
}

/**
 * 8. 교사용: 특정 학급의 학생(번호별) 제출물 목록 조회 및 자동 복호화
 */
export async function getClassroomSubmissions(classroomId) {
  const mode = await detectBackendMode();
  let rows = [];

  if (mode === 'upstash') {
    const { submissions } = await upstashApiRequest({
      action: 'getClassroomSubmissions',
      classroomId,
    });
    rows = submissions || [];
  } else if (mode === 'supabase') {
    rows = await supabaseRequest(
      `submissions?classroom_id=eq.${encodeURIComponent(classroomId)}&order=submitted_at.desc`
    );
  } else {
    rows = readLocalTable('submissions')
      .filter((s) => s.classroom_id === classroomId)
      .sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at));
  }

  const decryptedList = await Promise.all(
    rows.map(async (row) => {
      const payload = (await decryptData(row.encrypted_payload)) || {
        title: '복호화 불가 (암호화 키 확인 필요)',
        content: '',
        reflection: '',
      };
      const feedback = row.encrypted_feedback
        ? await decryptData(row.encrypted_feedback)
        : '';
      return {
        id: row.id,
        studentNumber: row.student_number,
        submittedAt: row.submitted_at,
        title: payload.title,
        content: payload.content,
        reflection: payload.reflection,
        feedback: typeof feedback === 'string' ? feedback : '',
      };
    })
  );

  return decryptedList;
}

/**
 * 9. 교사용: 학생 제출물에 암호화된 교사 피드백 저장
 */
export async function saveTeacherFeedback(classroomId, submissionId, feedbackText) {
  const encryptedFeedback = await encryptData(String(feedbackText || '').trim());
  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    await upstashApiRequest({
      action: 'saveTeacherFeedback',
      classroomId,
      submissionId,
      encryptedFeedback,
    });
    return true;
  }

  if (mode === 'supabase') {
    await supabaseRequest(`submissions?id=eq.${encodeURIComponent(submissionId)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        encrypted_feedback: encryptedFeedback,
        updated_at: new Date().toISOString(),
      }),
    });
    return true;
  }

  const submissions = readLocalTable('submissions').map((s) =>
    s.id === submissionId ? { ...s, encrypted_feedback: encryptedFeedback } : s
  );
  writeLocalTable('submissions', submissions);
  return true;
}

/**
 * 9-1. 학생 제출물 수정 (교사 또는 본인 번호 학생)
 * - 수정된 제목·내용·성찰도 저장 전 반드시 AES-256-GCM 암호화를 적용합니다.
 */
export async function updateStudentWork({
  classroomId,
  submissionId,
  title,
  content,
  reflection,
}) {
  if (!String(content || '').trim()) {
    throw new Error('활동 내용은 비워둘 수 없습니다.');
  }

  const encryptedPayload = await encryptData({
    title: String(title || '활동 제출물').trim(),
    content: String(content).trim(),
    reflection: String(reflection || '').trim(),
  });

  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    await upstashApiRequest({
      action: 'updateStudentWork',
      classroomId,
      submissionId,
      encryptedPayload,
    });
    return true;
  }

  if (mode === 'supabase') {
    await supabaseRequest(`submissions?id=eq.${encodeURIComponent(submissionId)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        encrypted_payload: encryptedPayload,
        updated_at: new Date().toISOString(),
      }),
    });
    return true;
  }

  const submissions = readLocalTable('submissions').map((s) =>
    s.id === submissionId
      ? {
          ...s,
          encrypted_payload: encryptedPayload,
          updated_at: new Date().toISOString(),
        }
      : s
  );
  writeLocalTable('submissions', submissions);
  return true;
}

/**
 * 9-2. 학생 제출물 삭제 (교사 또는 본인 번호 학생)
 */
export async function deleteStudentWork({ classroomId, submissionId }) {
  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    await upstashApiRequest({
      action: 'deleteStudentWork',
      classroomId,
      submissionId,
    });
    return true;
  }

  if (mode === 'supabase') {
    await supabaseRequest(`submissions?id=eq.${encodeURIComponent(submissionId)}`, {
      method: 'DELETE',
    });
    return true;
  }

  const submissions = readLocalTable('submissions').filter(
    (s) => s.id !== submissionId
  );
  writeLocalTable('submissions', submissions);
  return true;
}

/**
 * 9-3. 학생용: 현재 입장한 학급에서 내 출석 번호로 제출한 결과물만 조회·복호화
 */
export async function getStudentOwnSubmissions(classroomId, studentNumber) {
  const all = await getClassroomSubmissions(classroomId);
  const targetNum = Number(studentNumber);
  return all.filter((item) => Number(item.studentNumber) === targetNum);
}

// ============================================================================
// 10. 운영 성과 대시보드 수치 Upstash Redis 공용 동기화 API
// ============================================================================

const LOCAL_RESULTS_KEY = 'aiforcus26_results_v1';

/**
 * 성과 대시보드 수치를 불러옵니다.
 * - Upstash 연결 시 클라우드에 저장된 최신 학교 실제 수치를 우선 반환합니다.
 * - 저장된 값이 없으면 null을 반환하여 화면에서 기본 예시값을 표시합니다.
 */
export async function fetchSharedResultsData() {
  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    try {
      const { results } = await upstashApiRequest({ action: 'getResultsData' });
      if (results) {
        return { data: results, source: 'upstash' };
      }
    } catch {
      // 클라우드 조회 실패 시 로컬 폴백
    }
  }

  if (mode === 'supabase') {
    try {
      const rows = await supabaseRequest('site_results?id=eq.1&select=results_json');
      if (rows[0]?.results_json) {
        return { data: rows[0].results_json, source: 'supabase' };
      }
    } catch {
      // site_results 테이블 미생성 시 로컬 폴백
    }
  }

  try {
    const saved = localStorage.getItem(LOCAL_RESULTS_KEY);
    if (saved) {
      return { data: JSON.parse(saved), source: 'local' };
    }
  } catch {
    // 예외 무시
  }

  return { data: null, source: mode };
}

/**
 * 성과 대시보드 수치를 저장합니다.
 * - Upstash 모드 + 교사 로그인 상태: Upstash Redis에 저장하여 모든 방문자에게 공유!
 * - Supabase 모드 + 교사 로그인 상태: Supabase site_results 테이블에 저장하여 전체 공유!
 * - 그 외: 현재 기기 브라우저(localStorage)에 안전하게 임시 저장
 */
export async function saveSharedResultsData(resultsData, teacherSession) {
  const mode = await detectBackendMode();
  const nextPayload = { ...resultsData, isSample: false };

  // 내 브라우저에도 즉시 캐시 저장
  try {
    localStorage.setItem(LOCAL_RESULTS_KEY, JSON.stringify(nextPayload));
  } catch {
    // 예외 무시
  }

  if (mode === 'upstash' && teacherSession?.usernameHash) {
    const { results } = await upstashApiRequest({
      action: 'saveResultsData',
      teacherUsernameHash: teacherSession.usernameHash,
      results: nextPayload,
    });
    return { data: results, syncedToCloud: true };
  }

  if (mode === 'supabase' && teacherSession?.usernameHash) {
    await supabaseRequest('site_results?on_conflict=id', {
      method: 'POST',
      headers: {
        Prefer: 'resolution=merge-duplicates,return=representation',
      },
      body: JSON.stringify({
        id: 1,
        results_json: nextPayload,
        updated_at: new Date().toISOString(),
      }),
    });
    return { data: nextPayload, syncedToCloud: true };
  }

  return { data: nextPayload, syncedToCloud: false };
}

/**
 * 성과 대시보드 수치를 기본 예시값으로 초기화합니다.
 */
export async function resetSharedResultsData(teacherSession) {
  try {
    localStorage.removeItem(LOCAL_RESULTS_KEY);
  } catch {
    // 예외 무시
  }

  const mode = await detectBackendMode();
  if (mode === 'upstash' && teacherSession?.usernameHash) {
    await upstashApiRequest({
      action: 'resetResultsData',
      teacherUsernameHash: teacherSession.usernameHash,
    });
    return { syncedToCloud: true };
  }

  if (mode === 'supabase' && teacherSession?.usernameHash) {
    await supabaseRequest('site_results?id=eq.1', { method: 'DELETE' });
    return { syncedToCloud: true };
  }

  return { syncedToCloud: false };
}

// ============================================================================
// 11. 로그인 없이 열람하는 학급운영실 전반 공개 통계 조회 API
//     (참여 코드·교사 정보·학생 제출 본문은 제외하고 익명 집계 통계만 계산)
// ============================================================================

/**
 * 학급 배열(실시간 개설 + 서울문백초 기본 운영 현황)을 합산해 주제별·플랫폼별 통계를 계산합니다.
 */
function buildOverviewStats(liveClassrooms) {
  const combined = [...liveClassrooms, ...DEFAULT_PORTAL_CLASSROOMS];
  const activityCounts = {};
  const platformCounts = {};
  let totalSubmissions = 0;

  combined.forEach((cls) => {
    totalSubmissions += Number(cls.submissionCount || 0);
    const act = cls.activityType || '기타 활동';
    const plat = cls.linkedPlatform || '기본 도구';
    activityCounts[act] = (activityCounts[act] || 0) + 1;
    platformCounts[plat] = (platformCounts[plat] || 0) + 1;
  });

  return {
    totalClassrooms: combined.length,
    liveClassroomsCount: liveClassrooms.length,
    openClassrooms: combined.filter((c) => c.isOpen).length,
    totalSubmissions,
    activityCountTypes: Object.keys(activityCounts).length,
    platformCountTypes: Object.keys(platformCounts).length,
    activityBreakdown: Object.entries(activityCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    platformBreakdown: Object.entries(platformCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    recentClassrooms: combined.slice(0, 6),
  };
}

/**
 * 로그인 없이 누구나 학급운영실의 전반적인 운영 통계(개설 학급·참여·주제·플랫폼)를 조회합니다.
 */
export async function getPublicPortalOverview() {
  const mode = await detectBackendMode();

  if (mode === 'upstash') {
    try {
      const { overview } = await upstashApiRequest({
        action: 'getPublicOverviewStats',
      });
      if (overview && Array.isArray(overview.classrooms)) {
        return buildOverviewStats(overview.classrooms);
      }
    } catch {
      // 조회 실패 시 로컬 폴백
    }
  }

  if (mode === 'supabase') {
    try {
      const [classes, subs] = await Promise.all([
        supabaseRequest(
          'classrooms?select=id,class_name,activity_type,linked_platform,is_open,created_at&order=created_at.desc'
        ),
        supabaseRequest('submissions?select=classroom_id'),
      ]);
      const subMap = {};
      subs.forEach((s) => {
        subMap[s.classroom_id] = (subMap[s.classroom_id] || 0) + 1;
      });
      const sanitized = classes.map((c) => ({
        id: c.id,
        className: c.class_name,
        activityType: c.activity_type,
        linkedPlatform: c.linked_platform,
        isOpen: Boolean(c.is_open),
        createdAt: c.created_at,
        submissionCount: subMap[c.id] || 0,
      }));
      return buildOverviewStats(sanitized);
    } catch {
      // 조회 실패 시 로컬 폴백
    }
  }

  // 로컬 체험 모드 집계
  const localClasses = readLocalTable('classrooms').sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
  const localSubs = readLocalTable('submissions');
  const subMap = {};
  localSubs.forEach((s) => {
    subMap[s.classroom_id] = (subMap[s.classroom_id] || 0) + 1;
  });

  const sanitized = localClasses.map((c) => ({
    id: c.id,
    className: c.class_name,
    activityType: c.activity_type,
    linkedPlatform: c.linked_platform,
    isOpen: Boolean(c.is_open),
    createdAt: c.created_at,
    submissionCount: subMap[c.id] || 0,
  }));

  return buildOverviewStats(sanitized);
}
