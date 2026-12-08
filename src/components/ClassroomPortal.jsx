import React, { useState, useEffect } from 'react';
import {
  Lock,
  UserPlus,
  LogIn,
  LogOut,
  PlusCircle,
  Copy,
  Check,
  KeyRound,
  Send,
  ShieldCheck,
  Users,
  Database,
  RefreshCw,
  MessageSquare,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import {
  detectBackendMode,
  registerTeacher,
  loginTeacher,
  createClassroom,
  getTeacherClassrooms,
  toggleClassroomOpen,
  findClassroomByJoinCode,
  submitStudentWork,
  getClassroomSubmissions,
  saveTeacherFeedback,
  updateStudentWork,
  deleteStudentWork,
  getStudentOwnSubmissions,
  getPublicPortalOverview,
} from '../services/classroomService';
import ClassroomDashboard from './ClassroomDashboard';
import PublicPortalOverview from './PublicPortalOverview';

// 교사가 활동별 학급을 개설할 때 선택할 수 있는 활동 목록
const ACTIVITY_OPTIONS = [
  '1단계: SDGs 문제 발견 카드 (관찰·설문·SciBot)',
  '2단계: AI 문제해결 설계도 (순차·반복·선택 알고리즘)',
  '3단계: 제작·개선 기록지 (Teachable Machine·엔트리)',
  '4단계: 발표 및 성찰지 (동료 평가·SDGs 다짐)',
  '피지컬 AI 연계: kfcman.link/robot · scibot · cpm · ponybot',
  'AI 윤리 · 사회정서학습(SEL) 실천 활동',
];

const PLATFORM_OPTIONS = [
  'kfcman.link/aiclass (서울문백초 AI융합교실)',
  'Teachable Machine + 엔트리 AI 블록',
  'kfcman.link/robot (햄스터S 웹 코딩)',
  'kfcman.link/scibot (센서 측정·그래프)',
  'kfcman.link/cpm (좌표·라쿤봇 스마트팩토리)',
  'kfcman.link/ponybot (포니봇 피지컬 AI)',
  'sen스쿨 연계 서울시교육청 AI 서비스',
];

/**
 * 교사 회원가입 · 활동별 학급 개설 · 학생(참여 코드 + 번호) 참여 및 결과물 수정/삭제 포털 컴포넌트
 * - 교사 운영실: 회원가입/로그인, 활동별 학급 개설, 학생 번호별 제출물 수정·삭제·피드백 저장
 * - 학생 참여실: 이름 없이 [6자리 코드 + 출석 번호]로 입장, 제출 및 본인 결과물 수정·삭제, 교사 피드백 확인
 */
export default function ClassroomPortal({ onTeacherAuthChange }) {
  // 상단 역할 전환 탭: 'teacher' | 'student'
  const [portalRole, setPortalRole] = useState('teacher');

  // ---------- 교사 인증 및 학급 관리 상태 ----------
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [teacher, setTeacher] = useState(null);
  const [authForm, setAuthForm] = useState({
    username: '',
    password: '',
    schoolName: '',
    displayName: '',
  });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // 활동별 학급 개설 폼
  const [classForm, setClassForm] = useState({
    className: '',
    activityType: ACTIVITY_OPTIONS[0],
    linkedPlatform: PLATFORM_OPTIONS[0],
    description: '',
  });
  const [classrooms, setClassrooms] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [copiedCode, setCopiedCode] = useState('');
  const [feedbackDrafts, setFeedbackDrafts] = useState({});
  const [teacherMessage, setTeacherMessage] = useState('');

  // 교사용 결과물 인라인 수정 상태
  const [teacherEditingId, setTeacherEditingId] = useState(null);
  const [teacherEditForm, setTeacherEditForm] = useState({
    title: '',
    content: '',
    reflection: '',
  });
  // 대시보드용 학급별 제출 건수 집계 & 제출물 필터 상태
  const [allClassCounts, setAllClassCounts] = useState({});
  const [selectedNumberFilter, setSelectedNumberFilter] = useState(null);
  const [feedbackFilter, setFeedbackFilter] = useState('all'); // 'all' | 'pending' | 'done'

  // ---------- 학생 참여(코드 + 번호) 및 내 결과물 관리 상태 ----------
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [studentNumberInput, setStudentNumberInput] = useState('');
  const [joinedClass, setJoinedClass] = useState(null);
  const [studentError, setStudentError] = useState('');
  const [studentSuccess, setStudentSuccess] = useState('');
  const [studentWorkForm, setStudentWorkForm] = useState({
    title: '',
    content: '',
    reflection: '',
  });
  const [mySubmissions, setMySubmissions] = useState([]);
  // 학생용 결과물 인라인 수정 상태
  const [studentEditingId, setStudentEditingId] = useState(null);
  const [studentEditForm, setStudentEditForm] = useState({
    title: '',
    content: '',
    reflection: '',
  });

  // 현재 자동 연결된 백엔드 모드 ('upstash' | 'supabase' | 'local')
  const [backendMode, setBackendMode] = useState('local');
  // 로그인 없이 표시하는 학급운영실 전반 공개 통계 상태
  const [publicOverview, setPublicOverview] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(false);

  const loadPublicOverview = async () => {
    setOverviewLoading(true);
    try {
      const stats = await getPublicPortalOverview();
      setPublicOverview(stats);
    } catch {
      // 예외 무시
    } finally {
      setOverviewLoading(false);
    }
  };

  useEffect(() => {
    detectBackendMode().then((mode) => setBackendMode(mode));
    loadPublicOverview();
  }, []);

  // 교사 로그인 시 개설된 학급 목록과 학급별 제출 건수 불러오기
  const loadClassrooms = async (teacherId) => {
    try {
      const list = await getTeacherClassrooms(teacherId);
      setClassrooms(list);
      if (list.length > 0 && !selectedClass) {
        setSelectedClass(list[0]);
      }
      // 대시보드 막대 그래프용 학급별 제출 건수 병렬 집계
      const countEntries = await Promise.all(
        list.map(async (cls) => {
          try {
            const subs = await getClassroomSubmissions(cls.id);
            return [cls.id, subs.length];
          } catch {
            return [cls.id, 0];
          }
        })
      );
      setAllClassCounts(Object.fromEntries(countEntries));
    } catch (err) {
      setTeacherMessage(err.message);
    }
  };

  // 교사용: 선택된 학급의 전체 학생 제출물(복호화) 불러오기
  const loadSubmissions = async (classroomId) => {
    if (!classroomId) return;
    try {
      const list = await getClassroomSubmissions(classroomId);
      setSubmissions(list);
      setAllClassCounts((prev) => ({ ...prev, [classroomId]: list.length }));
      const draftInit = {};
      list.forEach((s) => {
        draftInit[s.id] = s.feedback || '';
      });
      setFeedbackDrafts(draftInit);
    } catch (err) {
      setTeacherMessage(err.message);
    }
  };

  // 학생용: 현재 학급에서 내 번호로 제출한 결과물만 불러오기
  const loadMySubmissions = async (classroomId, studentNum) => {
    if (!classroomId || !studentNum) return;
    try {
      const mine = await getStudentOwnSubmissions(classroomId, studentNum);
      setMySubmissions(mine);
    } catch (err) {
      setStudentError(err.message);
    }
  };

  useEffect(() => {
    if (selectedClass?.id) {
      loadSubmissions(selectedClass.id);
      setTeacherEditingId(null);
      setSelectedNumberFilter(null);
      setFeedbackFilter('all');
    }
  }, [selectedClass?.id]);

  // 교사용 대시보드: 선택 학급 제출물을 한글 엑셀(UTF-8 BOM CSV)로 내보내기
  const handleExportCsv = () => {
    if (!selectedClass || submissions.length === 0) return;
    const escapeCsv = (val) =>
      `"${String(val ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
    const headers = [
      '학급명',
      '활동유형',
      '출석번호',
      '제출제목',
      '활동내용',
      'AI윤리·SEL성찰',
      '교사피드백',
      '제출시각',
    ];
    const rows = submissions.map((s) => [
      selectedClass.class_name,
      selectedClass.activity_type,
      `${s.studentNumber}번`,
      s.title,
      s.content,
      s.reflection,
      s.feedback,
      new Date(s.submittedAt).toLocaleString('ko-KR'),
    ]);
    const csvContent =
      '\uFEFF' +
      [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedClass.class_name}_제출현황.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 대시보드 필터(출석 번호 + 피드백 상태)가 적용된 교사 제출물 목록
  const filteredTeacherSubmissions = submissions.filter((sub) => {
    if (
      selectedNumberFilter !== null &&
      Number(sub.studentNumber) !== Number(selectedNumberFilter)
    ) {
      return false;
    }
    const hasFb = String(sub.feedback || '').trim().length > 0;
    if (feedbackFilter === 'done' && !hasFb) return false;
    if (feedbackFilter === 'pending' && hasFb) return false;
    return true;
  });

  // 교사 로그인 또는 회원가입 처리
  const handleTeacherAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const loggedIn =
        authMode === 'register'
          ? await registerTeacher(authForm)
          : await loginTeacher({
              username: authForm.username,
              password: authForm.password,
            });
      setTeacher(loggedIn);
      if (onTeacherAuthChange) onTeacherAuthChange(loggedIn);
      setAuthForm({ username: '', password: '', schoolName: '', displayName: '' });
      await loadClassrooms(loggedIn.id);
    } catch (err) {
      setAuthError(err.message || '인증 처리 중 오류가 발생했습니다.');
    } finally {
      setAuthLoading(false);
    }
  };

  // 활동별 학급 개설 처리
  const handleCreateClassroom = async (e) => {
    e.preventDefault();
    setTeacherMessage('');
    try {
      const created = await createClassroom({
        teacherId: teacher.id,
        ...classForm,
      });
      setClassrooms((prev) => [created, ...prev]);
      setSelectedClass(created);
      setClassForm({
        className: '',
        activityType: ACTIVITY_OPTIONS[0],
        linkedPlatform: PLATFORM_OPTIONS[0],
        description: '',
      });
      setTeacherMessage(`학급이 개설되었습니다! 학생 참여 코드: ${created.join_code}`);
      await loadPublicOverview();
    } catch (err) {
      setTeacherMessage(err.message);
    }
  };

  // 참여 코드 클립보드 복사
  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(''), 2000);
    } catch {
      setCopiedCode(code);
    }
  };

  // 학급 열기/마감 토글
  const handleToggleOpen = async (cls) => {
    const updated = await toggleClassroomOpen(cls.id, !cls.is_open);
    setClassrooms((prev) => prev.map((c) => (c.id === cls.id ? updated : c)));
    if (selectedClass?.id === cls.id) {
      setSelectedClass(updated);
    }
    await loadPublicOverview();
  };

  // 교사 피드백 암호화 저장
  const handleSaveFeedback = async (submissionId) => {
    if (!selectedClass?.id) return;
    await saveTeacherFeedback(selectedClass.id, submissionId, feedbackDrafts[submissionId] || '');
    setTeacherMessage('학생 번호 제출물에 암호화된 교사 피드백이 저장되었습니다.');
    await loadSubmissions(selectedClass.id);
  };

  // 교사용: 학생 결과물 수정 시작
  const startTeacherEdit = (sub) => {
    setTeacherEditingId(sub.id);
    setTeacherEditForm({
      title: sub.title || '',
      content: sub.content || '',
      reflection: sub.reflection || '',
    });
  };

  // 교사용: 학생 결과물 수정 저장 (AES-256-GCM 재암호화)
  const handleTeacherSaveEdit = async (submissionId) => {
    if (!selectedClass?.id) return;
    try {
      await updateStudentWork({
        classroomId: selectedClass.id,
        submissionId,
        ...teacherEditForm,
      });
      setTeacherEditingId(null);
      setTeacherMessage('학생 결과물이 안전하게 수정(암호화) 저장되었습니다.');
      await loadSubmissions(selectedClass.id);
    } catch (err) {
      setTeacherMessage(`수정 오류: ${err.message}`);
    }
  };

  // 교사용: 학생 결과물 삭제 (확인 후 안전 삭제)
  const handleTeacherDeleteSubmission = async (sub) => {
    if (!selectedClass?.id) return;
    const confirmed = window.confirm(
      `${sub.studentNumber}번 학생의 제출물 "${sub.title}"을(를) 정말 삭제하시겠습니까?\n삭제된 결과물은 복구할 수 없습니다.`
    );
    if (!confirmed) return;

    try {
      await deleteStudentWork({
        classroomId: selectedClass.id,
        submissionId: sub.id,
      });
      setTeacherMessage(`${sub.studentNumber}번 학생의 제출물이 삭제되었습니다.`);
      await loadSubmissions(selectedClass.id);
      await loadPublicOverview();
    } catch (err) {
      setTeacherMessage(`삭제 오류: ${err.message}`);
    }
  };

  // 학생: 참여 코드 + 번호로 입장
  const handleStudentJoin = async (e) => {
    e.preventDefault();
    setStudentError('');
    setStudentSuccess('');
    const num = Number(studentNumberInput);
    if (!Number.isInteger(num) || num < 1 || num > 99) {
      setStudentError('번호는 1~99 사이의 숫자만 입력해 주세요. (이름은 적지 마세요!)');
      return;
    }
    try {
      const cls = await findClassroomByJoinCode(joinCodeInput);
      setJoinedClass(cls);
      await loadMySubmissions(cls.id, num);
    } catch (err) {
      setStudentError(err.message);
    }
  };

  // 학생: 활동 결과 암호화 제출
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    setStudentError('');
    setStudentSuccess('');
    try {
      await submitStudentWork({
        classroomId: joinedClass.id,
        studentNumber: Number(studentNumberInput),
        ...studentWorkForm,
      });
      setStudentSuccess(
        `${joinedClass.class_name} ${studentNumberInput}번 학생의 활동 내용이 암호화되어 안전하게 제출되었습니다!`
      );
      setStudentWorkForm({ title: '', content: '', reflection: '' });
      await loadMySubmissions(joinedClass.id, Number(studentNumberInput));
      await loadPublicOverview();
    } catch (err) {
      setStudentError(err.message);
    }
  };

  // 학생용: 내 결과물 수정 시작
  const startStudentEdit = (sub) => {
    setStudentEditingId(sub.id);
    setStudentEditForm({
      title: sub.title || '',
      content: sub.content || '',
      reflection: sub.reflection || '',
    });
    setStudentError('');
    setStudentSuccess('');
  };

  // 학생용: 내 결과물 수정 저장
  const handleStudentSaveEdit = async (submissionId) => {
    if (!joinedClass?.id) return;
    try {
      await updateStudentWork({
        classroomId: joinedClass.id,
        submissionId,
        ...studentEditForm,
      });
      setStudentEditingId(null);
      setStudentSuccess('내 결과물이 안전하게 수정되었습니다!');
      await loadMySubmissions(joinedClass.id, Number(studentNumberInput));
    } catch (err) {
      setStudentError(err.message);
    }
  };

  // 학생용: 내 결과물 삭제
  const handleStudentDelete = async (sub) => {
    if (!joinedClass?.id) return;
    const confirmed = window.confirm(
      `내가 제출한 "${sub.title}" 결과물을 정말 삭제할까요?`
    );
    if (!confirmed) return;

    try {
      await deleteStudentWork({
        classroomId: joinedClass.id,
        submissionId: sub.id,
      });
      setStudentSuccess('선택한 결과물이 삭제되었습니다.');
      await loadMySubmissions(joinedClass.id, Number(studentNumberInput));
      await loadPublicOverview();
    } catch (err) {
      setStudentError(err.message);
    }
  };

  return (
    <section
      id="classroom-portal"
      className="no-print border-b border-slate-200 bg-gradient-to-b from-white to-slate-100/80 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 상단 헤더 및 연동/보안 상태 배지 */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                <Lock className="h-3.5 w-3.5 text-emerald-400" />
                교사 · 학생 학급 운영실
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${
                  backendMode === 'upstash'
                    ? 'bg-emerald-100 text-emerald-800'
                    : backendMode === 'supabase'
                    ? 'bg-sky-100 text-sky-800'
                    : 'bg-indigo-100 text-indigo-800'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                {backendMode === 'upstash'
                  ? 'Upstash Redis 클라우드 DB 연동됨 (Vercel 실시간 운영)'
                  : backendMode === 'supabase'
                  ? 'Supabase 클라우드 DB 연동됨 (Vercel 실시간 운영)'
                  : '암호화 로컬 체험 모드 (Vercel에서 Upstash 연결 시 자동 전환)'}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              활동별 학급 개설 &amp; 참여 코드·번호 간편 입장
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              교사는 아이디·비밀번호로 안전하게 회원가입 후 활동별 학급을 개설·관리할 수 있으며,
              학생은 <strong>개인정보(이름) 없이 6자리 참여 코드와 번호만</strong>으로 결과물을
              제출·수정·삭제할 수 있습니다.
            </p>
          </div>

          {/* 역할 전환 탭 버튼 (모바일 반반 2열 풀너비 터치 최적화) */}
          <div className="grid w-full grid-cols-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm lg:inline-flex lg:w-auto">
            <button
              type="button"
              onClick={() => setPortalRole('teacher')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold transition sm:px-4 sm:text-sm ${
                portalRole === 'teacher'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="h-4 w-4 shrink-0" />
              <span className="truncate">교사 운영실</span>
            </button>
            <button
              type="button"
              onClick={() => setPortalRole('student')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold transition sm:px-4 sm:text-sm ${
                portalRole === 'student'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <KeyRound className="h-4 w-4 shrink-0" />
              <span className="truncate">학생 참여실</span>
            </button>
          </div>
        </div>

        {/* 보안·암호화 적용 안내 바 */}
        <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <p>
            <strong>강력한 보안 및 암호화 적용:</strong> 교사 비밀번호는{' '}
            <code>PBKDF2-SHA256 (100,000회 + 랜덤 Salt)</code>로 단방향 해싱되며, 교사 프로필과
            학생 제출·수정 결과물은 저장·전송 전 <code>AES-256-GCM</code>으로 암호화됩니다.
          </p>
        </div>

        {/* 로그인 없이 누구나 확인하는 학급운영실 전반 대시보드 (참여·생성·주제·플랫폼 현황) */}
        <PublicPortalOverview
          overview={publicOverview}
          loading={overviewLoading}
          onRefresh={loadPublicOverview}
        />

        {/* =========================================================
            모드 A: 교사 운영실 (회원가입 / 로그인 / 학급 개설 / 제출물 수정·삭제)
           ========================================================= */}
        {portalRole === 'teacher' && (
          <div>
            {!teacher ? (
              <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex gap-2 rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setAuthError('');
                    }}
                    className={`flex-1 rounded-lg py-2 text-xs font-extrabold transition sm:text-sm ${
                      authMode === 'login'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <LogIn className="mr-1.5 inline h-4 w-4" />
                    교사 로그인
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('register');
                      setAuthError('');
                    }}
                    className={`flex-1 rounded-lg py-2 text-xs font-extrabold transition sm:text-sm ${
                      authMode === 'register'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <UserPlus className="mr-1.5 inline h-4 w-4" />
                    교사 회원가입
                  </button>
                </div>

                <form onSubmit={handleTeacherAuth} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700">
                      교사 아이디 (3자 이상)
                    </label>
                    <input
                      type="text"
                      required
                      value={authForm.username}
                      onChange={(e) =>
                        setAuthForm((prev) => ({ ...prev, username: e.target.value }))
                      }
                      placeholder="예: munbaek_ai"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700">
                      비밀번호 (6자 이상 · PBKDF2 암호화 저장)
                    </label>
                    <input
                      type="password"
                      required
                      value={authForm.password}
                      onChange={(e) =>
                        setAuthForm((prev) => ({ ...prev, password: e.target.value }))
                      }
                      placeholder="비밀번호 입력"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  {authMode === 'register' && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          학교명 (AES-256 암호화)
                        </label>
                        <input
                          type="text"
                          value={authForm.schoolName}
                          onChange={(e) =>
                            setAuthForm((prev) => ({ ...prev, schoolName: e.target.value }))
                          }
                          placeholder="예: 서울문백초등학교"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          교사 표시명
                        </label>
                        <input
                          type="text"
                          value={authForm.displayName}
                          onChange={(e) =>
                            setAuthForm((prev) => ({ ...prev, displayName: e.target.value }))
                          }
                          placeholder="예: 5학년 정보 담당 교사"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {authError && (
                    <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full rounded-xl bg-slate-900 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-600 disabled:opacity-60"
                  >
                    {authLoading
                      ? '암호화 인증 처리 중...'
                      : authMode === 'register'
                      ? '안전하게 교사 회원가입하기'
                      : '교사 운영실 로그인'}
                  </button>
                </form>
              </div>
            ) : (
              /* 로그인 완료 상태: 활동별 학급 개설 + 제출물 조회/수정/삭제 대시보드 */
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                  <div>
                    <p className="text-xs font-bold text-emerald-700">{teacher.schoolName}</p>
                    <p className="text-base font-extrabold text-slate-900">
                      {teacher.displayName} 님 환영합니다!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTeacher(null);
                      if (onTeacherAuthChange) onTeacherAuthChange(null);
                      setClassrooms([]);
                      setSelectedClass(null);
                      setSubmissions([]);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <LogOut className="h-4 w-4" />
                    로그아웃
                  </button>
                </div>

                {teacherMessage && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
                    {teacherMessage}
                  </div>
                )}

                {/* 교사 전용 학급운영실 통합 대시보드 (KPI · 출석 번호 현황판 · 학급별 막대 차트 · CSV 내보내기) */}
                <ClassroomDashboard
                  classrooms={classrooms}
                  selectedClass={selectedClass}
                  submissions={submissions}
                  allClassCounts={allClassCounts}
                  selectedNumberFilter={selectedNumberFilter}
                  onSelectNumberFilter={setSelectedNumberFilter}
                  feedbackFilter={feedbackFilter}
                  onChangeFeedbackFilter={setFeedbackFilter}
                  onExportCsv={handleExportCsv}
                />

                <div className="grid gap-6 lg:grid-cols-12">
                  {/* 좌측(5칸): 활동별 새 학급 개설 폼 */}
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
                    <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
                      <PlusCircle className="h-5 w-5 text-emerald-600" />
                      활동별 새 학급 개설하기
                    </h3>
                    <form onSubmit={handleCreateClassroom} className="mt-4 space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">학급명</label>
                        <input
                          type="text"
                          required
                          value={classForm.className}
                          onChange={(e) =>
                            setClassForm((prev) => ({ ...prev, className: e.target.value }))
                          }
                          placeholder="예: 5학년 2반 (AI 프로젝트 주간)"
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          개설할 프로젝트 활동 선택
                        </label>
                        <select
                          value={classForm.activityType}
                          onChange={(e) =>
                            setClassForm((prev) => ({ ...prev, activityType: e.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold focus:border-emerald-500 focus:outline-none sm:text-sm"
                        >
                          {ACTIVITY_OPTIONS.map((opt) => (
                            <option key={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          연계 피지컬 · AI 플랫폼
                        </label>
                        <select
                          value={classForm.linkedPlatform}
                          onChange={(e) =>
                            setClassForm((prev) => ({ ...prev, linkedPlatform: e.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold focus:border-emerald-500 focus:outline-none sm:text-sm"
                        >
                          {PLATFORM_OPTIONS.map((opt) => (
                            <option key={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          학생 안내 메시지 (선택)
                        </label>
                        <textarea
                          rows={2}
                          value={classForm.description}
                          onChange={(e) =>
                            setClassForm((prev) => ({ ...prev, description: e.target.value }))
                          }
                          placeholder="예: 모둠 토의 후 순차·반복·선택 아이디어를 번호로 제출해 주세요!"
                          className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-xs focus:border-emerald-500 focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-extrabold text-white transition hover:bg-emerald-700"
                      >
                        학급 개설 및 6자리 참여 코드 발급
                      </button>
                    </form>
                  </div>

                  {/* 우측(7칸): 개설된 학급 목록 & 학생 번호별 제출물(수정/삭제/피드백) */}
                  <div className="space-y-5 lg:col-span-7">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="text-lg font-extrabold text-slate-900">
                        개설한 활동별 학급 목록 ({classrooms.length}개)
                      </h3>

                      {classrooms.length === 0 ? (
                        <p className="mt-4 rounded-2xl bg-slate-50 p-5 text-center text-xs text-slate-500">
                          아직 개설된 학급이 없습니다. 왼쪽에서 활동별 학급을 개설하면 학생 참여
                          코드가 자동으로 발급됩니다.
                        </p>
                      ) : (
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          {classrooms.map((cls) => {
                            const isSelected = selectedClass?.id === cls.id;
                            return (
                              <div
                                key={cls.id}
                                onClick={() => setSelectedClass(cls)}
                                className={`cursor-pointer rounded-2xl border p-4 transition ${
                                  isSelected
                                    ? 'border-emerald-500 bg-emerald-50/60 ring-2 ring-emerald-200'
                                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-extrabold text-slate-900">
                                    {cls.class_name}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleToggleOpen(cls);
                                    }}
                                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                                      cls.is_open
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-slate-200 text-slate-600'
                                    }`}
                                  >
                                    {cls.is_open ? '참여 열림' : '마감됨'}
                                  </button>
                                </div>
                                <p className="mt-1 text-xs font-semibold text-indigo-700">
                                  {cls.activity_type}
                                </p>
                                <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-3 py-2">
                                  <span className="text-xs font-bold text-slate-500">참여 코드</span>
                                  <div className="flex items-center gap-2">
                                    <code className="text-base font-black tracking-widest text-slate-900">
                                      {cls.join_code}
                                    </code>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleCopyCode(cls.join_code);
                                      }}
                                      className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-emerald-100 hover:text-emerald-700"
                                      title="참여 코드 복사"
                                    >
                                      {copiedCode === cls.join_code ? (
                                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                                      ) : (
                                        <Copy className="h-3.5 w-3.5" />
                                      )}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* 선택한 학급의 학생 번호별 제출물 관리 (수정 · 삭제 · 피드백) */}
                    {selectedClass && (
                      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-base font-extrabold text-slate-900">
                              [{selectedClass.class_name}] 학생 번호별 제출 현황 ({submissions.length}건)
                            </h4>
                            <p className="text-xs text-slate-500">
                              암호화된 제출물이 자동 복호화되며, 교사가 직접 수정·삭제·피드백할 수 있습니다.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => loadSubmissions(selectedClass.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            새로고침
                          </button>
                        </div>

                        {filteredTeacherSubmissions.length === 0 ? (
                          <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-center text-xs text-slate-500">
                            {submissions.length === 0 ? (
                              <>
                                아직 제출된 활동이 없습니다. 학생 참여실 탭에서 참여 코드{' '}
                                <strong>{selectedClass.join_code}</strong>와 번호를 입력해 테스트해
                                보세요!
                              </>
                            ) : (
                              '현재 선택한 번호 또는 피드백 필터 조건에 해당하는 제출물이 없습니다. 대시보드에서 [전체 번호 보기] 또는 [전체] 필터를 눌러보세요.'
                            )}
                          </p>
                        ) : (
                          <div className="mt-4 space-y-3">
                            {filteredTeacherSubmissions.map((sub) => {
                              const isEditing = teacherEditingId === sub.id;
                              return (
                                <div
                                  key={sub.id}
                                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                      <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-white">
                                        {sub.studentNumber}번 학생
                                      </span>
                                      <span className="text-[11px] text-slate-400">
                                        {new Date(sub.submittedAt).toLocaleString('ko-KR')}
                                      </span>
                                    </div>

                                    {/* 교사용 결과물 수정 / 삭제 버튼 */}
                                    {!isEditing && (
                                      <div className="flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => startTeacherEdit(sub)}
                                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700"
                                        >
                                          <Pencil className="h-3 w-3" />
                                          수정
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleTeacherDeleteSubmission(sub)}
                                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                                        >
                                          <Trash2 className="h-3 w-3" />
                                          삭제
                                        </button>
                                      </div>
                                    )}
                                  </div>

                                  {isEditing ? (
                                    /* 교사 인라인 수정 폼 */
                                    <div className="mt-3 space-y-2.5 rounded-xl border border-indigo-200 bg-white p-3.5">
                                      <input
                                        type="text"
                                        value={teacherEditForm.title}
                                        onChange={(e) =>
                                          setTeacherEditForm((prev) => ({
                                            ...prev,
                                            title: e.target.value,
                                          }))
                                        }
                                        placeholder="활동 제목"
                                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold focus:border-indigo-500 focus:outline-none"
                                      />
                                      <textarea
                                        rows={3}
                                        value={teacherEditForm.content}
                                        onChange={(e) =>
                                          setTeacherEditForm((prev) => ({
                                            ...prev,
                                            content: e.target.value,
                                          }))
                                        }
                                        placeholder="활동 내용"
                                        className="w-full rounded-lg border border-slate-300 p-2.5 text-xs focus:border-indigo-500 focus:outline-none"
                                      />
                                      <input
                                        type="text"
                                        value={teacherEditForm.reflection}
                                        onChange={(e) =>
                                          setTeacherEditForm((prev) => ({
                                            ...prev,
                                            reflection: e.target.value,
                                          }))
                                        }
                                        placeholder="성찰 · 다짐 (선택)"
                                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                                      />
                                      <div className="flex justify-end gap-2">
                                        <button
                                          type="button"
                                          onClick={() => setTeacherEditingId(null)}
                                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                                        >
                                          <X className="h-3.5 w-3.5" />
                                          취소
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleTeacherSaveEdit(sub.id)}
                                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                        >
                                          <Check className="h-3.5 w-3.5" />
                                          수정 저장
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      <p className="mt-2 text-sm font-extrabold text-slate-900">
                                        {sub.title}
                                      </p>
                                      <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                                        {sub.content}
                                      </p>
                                      {sub.reflection && (
                                        <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs text-emerald-900">
                                          <strong>성찰 · 다짐:</strong> {sub.reflection}
                                        </p>
                                      )}
                                    </>
                                  )}

                                  {/* 교사 한줄 피드백 입력 (모바일 좁은 화면 줄바꿈 대응) */}
                                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                                    <input
                                      type="text"
                                      value={feedbackDrafts[sub.id] || ''}
                                      onChange={(e) =>
                                        setFeedbackDrafts((prev) => ({
                                          ...prev,
                                          [sub.id]: e.target.value,
                                        }))
                                      }
                                      placeholder="교사 격려·개선 피드백 입력 (암호화 저장)"
                                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-indigo-500 focus:outline-none"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => handleSaveFeedback(sub.id)}
                                      className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                                    >
                                      <MessageSquare className="h-3.5 w-3.5" />
                                      피드백 저장
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            모드 B: 학생 참여실 (코드 + 번호 입장 · 제출 · 본인 결과물 수정/삭제)
           ========================================================= */}
        {portalRole === 'student' && (
          <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
            {!joinedClass ? (
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  학생 활동 입장하기 (회원가입 불필요)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  개인정보 보호를 위해 <strong>이름은 입력하지 않습니다.</strong> 선생님이 알려주신{' '}
                  <strong>6자리 참여 코드</strong>와 <strong>본인 출석 번호</strong>만 입력해
                  입장하세요!
                </p>

                <form onSubmit={handleStudentJoin} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700">
                      학급 참여 코드 (6자리)
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={joinCodeInput}
                      onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                      placeholder="예: A7K3P9"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-lg font-black tracking-widest uppercase focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700">
                      내 출석 번호 (숫자만)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={99}
                      required
                      value={studentNumberInput}
                      onChange={(e) => setStudentNumberInput(e.target.value)}
                      placeholder="예: 12"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-lg font-black focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  {studentError && (
                    <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 sm:col-span-2">
                      {studentError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-700 sm:col-span-2"
                  >
                    참여 코드와 번호로 학급 입장하기
                  </button>
                </form>
              </div>
            ) : (
              /* 학생 입장 완료: 새 활동 제출 + 본인 제출 내역 수정·삭제 */
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                      {joinedClass.class_name} · {studentNumberInput}번 학생 입장 중
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                      {joinedClass.activity_type}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-indigo-700">
                      연계 도구: {joinedClass.linked_platform}
                    </p>
                    {joinedClass.description && (
                      <p className="mt-1.5 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
                        📢 선생님 안내: {joinedClass.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setJoinedClass(null);
                      setMySubmissions([]);
                      setStudentEditingId(null);
                      setStudentSuccess('');
                    }}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    다른 학급 입장
                  </button>
                </div>

                {/* 새 활동 결과 제출 폼 */}
                <form onSubmit={handleStudentSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700">
                      활동 제목 (또는 우리 모둠 작품명)
                    </label>
                    <input
                      type="text"
                      required
                      value={studentWorkForm.title}
                      onChange={(e) =>
                        setStudentWorkForm((prev) => ({ ...prev, title: e.target.value }))
                      }
                      placeholder="예: SDG 12 스마트 분리수거함 순차·반복·선택 설계"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700">
                      활동 내용 정리 (관찰 데이터 · 알고리즘 · 개선 결과 등)
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={studentWorkForm.content}
                      onChange={(e) =>
                        setStudentWorkForm((prev) => ({ ...prev, content: e.target.value }))
                      }
                      placeholder="이름 등 개인정보는 적지 말고, 활동한 핵심 내용을 자유롭게 정리해 주세요."
                      className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700">
                      AI 윤리 · 사회정서(SEL) 한 줄 성찰
                    </label>
                    <input
                      type="text"
                      value={studentWorkForm.reflection}
                      onChange={(e) =>
                        setStudentWorkForm((prev) => ({ ...prev, reflection: e.target.value }))
                      }
                      placeholder="예: 친구와 역할을 나누어 오류를 함께 고치니 뿌듯했고, 개인정보를 지켜 촬영했다."
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  {studentError && (
                    <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                      {studentError}
                    </p>
                  )}
                  {studentSuccess && (
                    <p className="rounded-xl bg-emerald-50 px-3.5 py-3 text-xs font-extrabold text-emerald-800">
                      ✅ {studentSuccess}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-600"
                  >
                    <Send className="h-4 w-4" />
                    암호화하여 선생님 학급으로 제출하기
                  </button>
                </form>

                {/* 학생 본인 제출 내역 (수정 · 삭제 · 교사 피드백 확인) */}
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-extrabold text-slate-900">
                      내가 제출한 결과물 ({studentNumberInput}번 · {mySubmissions.length}건)
                    </h4>
                    <button
                      type="button"
                      onClick={() =>
                        loadMySubmissions(joinedClass.id, Number(studentNumberInput))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50"
                    >
                      <RefreshCw className="h-3 w-3" />
                      새로고침
                    </button>
                  </div>

                  {mySubmissions.length === 0 ? (
                    <p className="mt-3 rounded-xl bg-slate-50 p-4 text-center text-xs text-slate-500">
                      아직 제출한 결과물이 없습니다. 위에서 작성해 제출하면 이곳에서 수정하거나
                      선생님 피드백을 확인할 수 있어요.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-3">
                      {mySubmissions.map((sub) => {
                        const isEditing = studentEditingId === sub.id;
                        return (
                          <div
                            key={sub.id}
                            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-semibold text-slate-400">
                                {new Date(sub.submittedAt).toLocaleString('ko-KR')}
                              </span>
                              {!isEditing && (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => startStudentEdit(sub)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:border-emerald-400 hover:text-emerald-700"
                                  >
                                    <Pencil className="h-3 w-3" />
                                    수정
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleStudentDelete(sub)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-600 hover:text-white"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                    삭제
                                  </button>
                                </div>
                              )}
                            </div>

                            {isEditing ? (
                              <div className="mt-3 space-y-2.5 rounded-xl border border-emerald-200 bg-white p-3.5">
                                <input
                                  type="text"
                                  value={studentEditForm.title}
                                  onChange={(e) =>
                                    setStudentEditForm((prev) => ({
                                      ...prev,
                                      title: e.target.value,
                                    }))
                                  }
                                  placeholder="활동 제목"
                                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold focus:border-emerald-500 focus:outline-none"
                                />
                                <textarea
                                  rows={3}
                                  value={studentEditForm.content}
                                  onChange={(e) =>
                                    setStudentEditForm((prev) => ({
                                      ...prev,
                                      content: e.target.value,
                                    }))
                                  }
                                  placeholder="활동 내용"
                                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs focus:border-emerald-500 focus:outline-none"
                                />
                                <input
                                  type="text"
                                  value={studentEditForm.reflection}
                                  onChange={(e) =>
                                    setStudentEditForm((prev) => ({
                                      ...prev,
                                      reflection: e.target.value,
                                    }))
                                  }
                                  placeholder="성찰 · 다짐"
                                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-emerald-500 focus:outline-none"
                                />
                                <div className="flex justify-end gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setStudentEditingId(null)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                    취소
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleStudentSaveEdit(sub.id)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                    수정 완료
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <p className="mt-1.5 text-sm font-extrabold text-slate-900">
                                  {sub.title}
                                </p>
                                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                                  {sub.content}
                                </p>
                                {sub.reflection && (
                                  <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs text-emerald-900">
                                    <strong>내 성찰:</strong> {sub.reflection}
                                  </p>
                                )}
                                {sub.feedback && (
                                  <p className="mt-2 rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs text-indigo-950">
                                    <strong>👩‍🏫 선생님 피드백:</strong> {sub.feedback}
                                  </p>
                                )}
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
