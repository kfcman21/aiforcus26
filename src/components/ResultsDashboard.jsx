import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Edit3,
  Check,
  RotateCcw,
  TrendingUp,
  MessageSquareQuote,
  Users,
  Trophy,
  Sparkles,
  CloudUpload,
  Lock,
} from 'lucide-react';
import { DEFAULT_RESULTS_DATA } from '../data/projectData';
import {
  detectBackendMode,
  fetchSharedResultsData,
  saveSharedResultsData,
  resetSharedResultsData,
} from '../services/classroomService';

/**
 * 운영 결과 및 성과 대시보드 컴포넌트 (Upstash Redis 실시간 공용 동기화 지원)
 * - Upstash 연결 시: 학급 운영실에 로그인한 교사가 수치를 저장하면 Upstash Redis에 반영되어
 *   모든 방문자(학부모·학생·교육청 심사위원)에게 실제 학교 성과 그래프가 공유됩니다.
 * - 비로그인 또는 로컬 모드 시: 내 브라우저에만 안전하게 임시 반영되어 미리보기할 수 있습니다.
 */
export default function ResultsDashboard({ loggedInTeacher }) {
  const [data, setData] = useState(DEFAULT_RESULTS_DATA);
  const [editMode, setEditMode] = useState(false);
  const [backendMode, setBackendMode] = useState('local');
  const [cloudSynced, setCloudSynced] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [saving, setSaving] = useState(false);

  // 페이지 처음 로드 시 Upstash Redis(또는 로컬 캐시)에서 저장된 성과 수치 불러오기
  useEffect(() => {
    let mounted = true;
    (async () => {
      const mode = await detectBackendMode();
      if (mounted) setBackendMode(mode);

      const loaded = await fetchSharedResultsData();
      if (mounted && loaded.data) {
        setData({ ...DEFAULT_RESULTS_DATA, ...loaded.data });
        setCloudSynced(loaded.source === 'upstash' || loaded.source === 'supabase');
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // 향상폭 자동 계산
  const literacyDiff = Number((data.literacyOctober - data.literacyMarch).toFixed(1));
  const efficacyDiff = Number((data.efficacyPost - data.efficacyPre).toFixed(1));

  // 입력 필드 변경 핸들러
  const handleNumberChange = (field, rawValue) => {
    const parsed = Number(rawValue);
    setData((prev) => ({
      ...prev,
      isSample: false,
      [field]: Number.isNaN(parsed) ? 0 : parsed,
    }));
  };

  // [저장 / 클라우드 반영] 버튼 클릭 처리
  const handleSaveResults = async () => {
    setSaving(true);
    setStatusMessage('');
    try {
      const result = await saveSharedResultsData(data, loggedInTeacher);
      setData({ ...DEFAULT_RESULTS_DATA, ...result.data });
      if (result.syncedToCloud) {
        setCloudSynced(true);
        setStatusMessage(
          `${backendMode === 'upstash' ? 'Upstash Redis' : 'Supabase'} 클라우드에 저장되었습니다! 이제 모든 방문자에게 실제 학교 수치가 공유됩니다.`
        );
      } else {
        setCloudSynced(false);
        setStatusMessage(
          backendMode === 'upstash' || backendMode === 'supabase'
            ? '내 브라우저에 임시 저장되었습니다. 전체 방문자에게 공개하려면 상단 [학급 운영실]에서 교사 로그인 후 저장해 주세요.'
            : '내 기기 브라우저에 안전하게 저장되었습니다. (Vercel에서 Upstash 또는 Supabase 연결 + 교사 로그인 시 전체 공유 가능)'
        );
      }
      setEditMode(false);
    } catch (err) {
      setStatusMessage(`저장 중 오류: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  // [예시값 복원] 버튼 클릭 처리
  const handleReset = async () => {
    setSaving(true);
    setStatusMessage('');
    try {
      await resetSharedResultsData(loggedInTeacher);
      setData(DEFAULT_RESULTS_DATA);
      setCloudSynced(false);
      setEditMode(false);
      setStatusMessage('기본 예시 수치로 복원되었습니다.');
    } catch (err) {
      setStatusMessage(`초기화 중 오류: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="results" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* 상단 제목 및 선생님 수치 편집 버튼 */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
              <BarChart3 className="h-3.5 w-3.5" />
              09. 운영 결과 및 성과 대시보드
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                data.isSample
                  ? 'bg-amber-100 text-amber-800'
                  : cloudSynced
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {data.isSample
                ? '예시 수치 표시 중 (편집 가능)'
                : cloudSynced
                ? `${backendMode === 'upstash' ? 'Upstash' : 'Supabase'} 클라우드 실제 수치 전체 공개 중`
                : '학교 실제 수치 반영됨 (로컬 저장)'}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            데이터로 확인하는 AI·디지털 리터러시 및 SDGs 실천 성과
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            보고서의 진단 점수·설문 응답률 수치를 선생님이 직접 입력하면 향상폭과 그래프가 즉시
            계산되며, <strong>교사 로그인 + Upstash 연결 시 모든 방문자에게 실시간 공유</strong>
            됩니다.
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          {!editMode ? (
            <button
              type="button"
              onClick={() => {
                setEditMode(true);
                setStatusMessage('');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-600"
            >
              <Edit3 className="h-4 w-4" />
              실제 수치 입력 · 수정
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveResults}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {(backendMode === 'upstash' || backendMode === 'supabase') && loggedInTeacher ? (
                <CloudUpload className="h-4 w-4" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              {saving
                ? '저장 중...'
                : (backendMode === 'upstash' || backendMode === 'supabase') && loggedInTeacher
                ? `${backendMode === 'upstash' ? 'Upstash' : 'Supabase'} 클라우드에 반영 (전체 공개)`
                : '수치 저장 완료'}
            </button>
          )}
          {!data.isSample && (
            <button
              type="button"
              disabled={saving}
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              예시값 복원
            </button>
          )}
        </div>
      </div>

      {/* 저장/동기화 상태 알림 메시지 */}
      {statusMessage && (
        <div className="no-print mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
          ✅ {statusMessage}
        </div>
      )}

      {/* 선생님 전용 수치 편집 패널 */}
      {editMode && (
        <div className="no-print mb-8 rounded-3xl border-2 border-indigo-300 bg-indigo-50/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-indigo-950">
              선생님 전용 · 보고서 실제 성과 수치 입력 패널
            </h3>
            {!loggedInTeacher && (
              <a
                href="#classroom-portal"
                className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1 text-xs font-bold text-indigo-700 shadow-sm hover:bg-indigo-100"
              >
                <Lock className="h-3.5 w-3.5" />
                교사 로그인 후 저장하면 Upstash 전체 공개 가능 →
              </a>
            )}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block text-xs font-bold text-slate-700">
              참여 학생 수 (명)
              <input
                type="number"
                value={data.participants}
                onChange={(e) => handleNumberChange('participants', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              AI 리터러시 3월 평균 (점)
              <input
                type="number"
                step="0.1"
                value={data.literacyMarch}
                onChange={(e) => handleNumberChange('literacyMarch', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              AI 리터러시 10월 평균 (점)
              <input
                type="number"
                step="0.1"
                value={data.literacyOctober}
                onChange={(e) => handleNumberChange('literacyOctober', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              5학년 본검사 7월 평균 (점)
              <input
                type="number"
                step="0.1"
                value={data.grade5JulyScore}
                onChange={(e) => handleNumberChange('grade5JulyScore', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              학생 설문 응답 인원 (명)
              <input
                type="number"
                value={data.surveyCount}
                onChange={(e) => handleNumberChange('surveyCount', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              문제해결 긍정 응답 사전 (%)
              <input
                type="number"
                step="0.1"
                value={data.efficacyPre}
                onChange={(e) => handleNumberChange('efficacyPre', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              문제해결 긍정 응답 사후 (%)
              <input
                type="number"
                step="0.1"
                value={data.efficacyPost}
                onChange={(e) => handleNumberChange('efficacyPost', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              프로젝트 전반 만족도 (%)
              <input
                type="number"
                step="0.1"
                value={data.satisfaction}
                onChange={(e) => handleNumberChange('satisfaction', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700 sm:col-span-2 lg:col-span-4">
              5학년 본검사 요약 문구
              <input
                type="text"
                value={data.grade5JulyNote}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    isSample: false,
                    grade5JulyNote: e.target.value,
                  }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
              />
            </label>
          </div>
        </div>
      )}

      {/* 1) 참여 현황 3종 요약 카드 */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">4~6학년 프로젝트 참여</span>
            <Users className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-black text-slate-900">{data.participants}명</p>
          <p className="mt-1 text-xs text-slate-500">12개 학급 전 학생 주도 참여</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">모둠 프로젝트 제작 작품</span>
            <Sparkles className="h-5 w-5 text-indigo-600" />
          </div>
          <p className="mt-2 text-3xl font-black text-slate-900">{data.totalProjects}점</p>
          <p className="mt-1 text-xs text-slate-500">하드웨어 + AI 소프트웨어 융합 시제품</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">성과 공유회(11월) 전시</span>
            <Trophy className="h-5 w-5 text-amber-500" />
          </div>
          <p className="mt-2 text-3xl font-black text-slate-900">{data.exhibitedProjects}점</p>
          <p className="mt-1 text-xs text-slate-500">교내·관내 공유 및 수업 동영상 제작</p>
        </div>
      </div>

      {/* 2) 정량 성과 차트 2단 구성 */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* 좌측: AI·디지털 리터러시 진단 */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                AI · 디지털 리터러시 진단 결과
              </h3>
              <p className="text-xs text-slate-500">3월 사전 진단 vs 10월 사후 진단 비교</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
              <TrendingUp className="h-3.5 w-3.5" />
              {literacyDiff >= 0 ? `+${literacyDiff}` : literacyDiff}점 향상
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-sm font-bold text-slate-700">
                <span>3월 사전 진단 평균</span>
                <span>{data.literacyMarch}점</span>
              </div>
              <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  style={{ width: `${Math.min(100, Math.max(0, data.literacyMarch))}%` }}
                  className="h-full rounded-full bg-slate-400 transition-all duration-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-extrabold text-emerald-800">
                <span>10월 사후 진단 평균</span>
                <span>{data.literacyOctober}점</span>
              </div>
              <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-emerald-50">
                <div
                  style={{ width: `${Math.min(100, Math.max(0, data.literacyOctober))}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-indigo-800">
                  5학년 본검사 (7월 실시)
                </span>
                <span className="text-base font-black text-indigo-950">
                  {data.grade5JulyScore}점
                </span>
              </div>
              <p className="mt-1 text-xs text-indigo-900">{data.grade5JulyNote}</p>
            </div>
          </div>
        </div>

        {/* 우측: 학생 설문 결과 */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                학생 설문 결과 (응답 {data.surveyCount}명)
              </h3>
              <p className="text-xs text-slate-500">
                &ldquo;AI로 생활 속 문제를 해결할 수 있다&rdquo; 긍정 응답 및 만족도
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-800">
              <TrendingUp className="h-3.5 w-3.5" />
              {efficacyDiff >= 0 ? `+${efficacyDiff}` : efficacyDiff}%p 상승
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-sm font-bold text-slate-700">
                <span>AI 문제해결 효능감 (사전)</span>
                <span>{data.efficacyPre}%</span>
              </div>
              <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  style={{ width: `${Math.min(100, Math.max(0, data.efficacyPre))}%` }}
                  className="h-full rounded-full bg-slate-400 transition-all duration-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-extrabold text-indigo-800">
                <span>AI 문제해결 효능감 (사후)</span>
                <span>{data.efficacyPost}%</span>
              </div>
              <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-indigo-50">
                <div
                  style={{ width: `${Math.min(100, Math.max(0, data.efficacyPost))}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 transition-all duration-500"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-900">
                  프로젝트 전반 학생 만족도
                </span>
                <span className="text-xl font-black text-emerald-700">{data.satisfaction}%</span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white">
                <div
                  style={{ width: `${Math.min(100, Math.max(0, data.satisfaction))}%` }}
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3) 정성적 성과 (학생 성찰지 & 교사 관찰 기록) */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white">
          <div className="flex items-center gap-2 text-emerald-300">
            <MessageSquareQuote className="h-5 w-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              정성적 성과 · 학생 성찰지
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            &ldquo;처음에는 코딩과 센서가 어렵게만 느껴졌는데, 우리 학교 분리수거 문제를 해결하려고
            직접 사진을 찍어 AI를 학습시키고 오류를 고치다 보니, 기술로 지구를 도울 수 있다는
            자신감이 생겼어요!&rdquo;
          </p>
          <p className="mt-3 text-xs font-semibold text-emerald-300">
            → 하드웨어+소프트웨어 결합 실제 문제해결 경험으로 SDGs 실천 의지 및 자기효능감 향상
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-indigo-700">
            <MessageSquareQuote className="h-5 w-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              정성적 성과 · 교사 관찰 기록
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            &ldquo;단순 도구 익히기 수업에서는 수동적이던 학생들도 모둠 내에서 촬영·데이터 정리·
            엔트리 코딩·하드웨어 조립 역할을 자발적으로 나누며, 실패 시 서로 격려하고 개선하는
            사회정서적 협업 역량이 눈에 띄게 성장함.&rdquo;
          </p>
          <p className="mt-3 text-xs font-semibold text-indigo-700">
            → 담임교사·정보 담당 교사 협력 지도 및 과정 중심 평가 기반 협업 역량 신장 확인
          </p>
        </div>
      </div>
    </section>
  );
}
