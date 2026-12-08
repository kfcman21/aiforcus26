import React from 'react';
import {
  Activity,
  FolderOpen,
  Users,
  Layers,
  Cpu,
  RefreshCw,
  Clock,
  Lock,
} from 'lucide-react';

// 학급이 아직 개설되지 않았을 때도 지원하는 6대 주제를 안내하기 위한 기준 목록
const SUPPORTED_TOPICS = [
  '1단계: SDGs 문제 발견 카드 (관찰·설문·SciBot)',
  '2단계: AI 문제해결 설계도 (순차·반복·선택 알고리즘)',
  '3단계: 제작·개선 기록지 (Teachable Machine·엔트리)',
  '4단계: 발표 및 성찰지 (동료 평가·SDGs 다짐)',
  '피지컬 AI 연계: kfcman.link/robot · scibot · cpm · ponybot',
  'AI 윤리 · 사회정서학습(SEL) 실천 활동',
];

/**
 * 로그인 없이 누구나 확인할 수 있는 「학급운영실 전반 현황 대시보드」 컴포넌트
 * - 개설 학급 수, 참여 열림 현황, 누적 제출(참여) 건수, 활동 주제별 분포, 연계 AI·피지컬 플랫폼 현황을 표시합니다.
 * - 보안 원칙: 참여 코드(join_code), 교사 계정 정보, 학생 제출 원문은 절대 노출하지 않습니다.
 */
export default function PublicPortalOverview({ overview, loading, onRefresh }) {
  const stats = overview || {
    totalClassrooms: 0,
    openClassrooms: 0,
    totalSubmissions: 0,
    activityCountTypes: 0,
    platformCountTypes: 0,
    activityBreakdown: [],
    platformBreakdown: [],
    recentClassrooms: [],
  };

  // 주제별 막대 그래프용 데이터 (개설 0건일 때도 6대 지원 주제를 0건으로 깔끔하게 시각화)
  const topicCountMap = {};
  stats.activityBreakdown.forEach((item) => {
    topicCountMap[item.name] = item.count;
  });

  const topicRows = SUPPORTED_TOPICS.map((topicName) => ({
    name: topicName,
    shortLabel: topicName.split(' (')[0],
    count: topicCountMap[topicName] || 0,
  }));

  // 혹시 사용자 정의/기타 주제가 있으면 함께 추가
  stats.activityBreakdown.forEach((item) => {
    if (!SUPPORTED_TOPICS.includes(item.name)) {
      topicRows.push({
        name: item.name,
        shortLabel: item.name,
        count: item.count,
      });
    }
  });

  const maxTopicCount = Math.max(1, ...topicRows.map((r) => r.count));

  return (
    <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* 대시보드 헤더 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-800">
              <Activity className="h-3.5 w-3.5" />
              학급운영실 실시간 전체 현황 (로그인 없이 열람 가능)
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              서울문백초 기본 6학급 + 실시간 신규 {stats.liveClassroomsCount || 0}학급 합산
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            서울문백 AI 중점학교 학급운영실에서 개설된 활동 학급, 학생 참여 규모, 주제별·도구별
            분포를 익명 통계로 한눈에 확인할 수 있습니다.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          현황 새로고침
        </button>
      </div>

      {/* 1) 전반 요약 KPI 카드 4종 (모바일 한글 어절 줄바꿈 break-keep 최적화) */}
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-1 text-indigo-700">
            <span className="break-keep text-xs font-extrabold">개설 활동 학급</span>
            <FolderOpen className="h-4 w-4 shrink-0" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-slate-900">
            {stats.totalClassrooms}개
          </p>
          <p className="mt-0.5 break-keep text-[11px] font-semibold text-emerald-700">
            참여 열림 {stats.openClassrooms} · 마감{' '}
            {Math.max(0, stats.totalClassrooms - stats.openClassrooms)}
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-1 text-emerald-700">
            <span className="break-keep text-xs font-extrabold">누적 학생 제출</span>
            <Users className="h-4 w-4 shrink-0" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-slate-900">
            {stats.totalSubmissions}건
          </p>
          <p className="mt-0.5 break-keep text-[11px] text-slate-500">
            암호화 저장 · 실명 미수집
          </p>
        </div>

        <div className="rounded-2xl border border-sky-100 bg-sky-50/50 p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-1 text-sky-700">
            <span className="break-keep text-xs font-extrabold">운영 주제 종류</span>
            <Layers className="h-4 w-4 shrink-0" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-slate-900">
            {stats.activityCountTypes}
            <span className="text-sm font-bold text-slate-400"> / 6종</span>
          </p>
          <p className="mt-0.5 break-keep text-[11px] text-slate-500">
            1~4단계 · 피지컬 AI · 윤리
          </p>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-amber-50/50 p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-1 text-amber-700">
            <span className="break-keep text-xs font-extrabold">연계 AI 플랫폼</span>
            <Cpu className="h-4 w-4 shrink-0" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-slate-900">
            {stats.platformCountTypes}
            <span className="text-sm font-bold text-slate-400"> / 6종</span>
          </p>
          <p className="mt-0.5 break-keep text-[11px] text-slate-500">
            엔트리 · robot · scibot · cpm
          </p>
        </div>
      </div>

      {/* 2) 하단 2단 구성: 활동 주제별 분포(좌) + 연계 도구 및 최근 개설 현황(우) */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* 좌측(7칸): 활동 주제 종류별 생성 현황 */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 lg:col-span-7">
          <h4 className="text-xs font-extrabold text-slate-800 sm:text-sm">
            활동 주제 종류별 학급 개설 현황 (6대 표준 주제)
          </h4>
          <div className="mt-3 space-y-2.5">
            {topicRows.map((row) => {
              const widthPct =
                row.count > 0 ? Math.max(10, Math.round((row.count / maxTopicCount) * 100)) : 0;
              return (
                <div key={row.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate pr-2 font-semibold text-slate-700">
                      {row.shortLabel}
                    </span>
                    <span
                      className={`shrink-0 font-extrabold ${
                        row.count > 0 ? 'text-indigo-700' : 'text-slate-400'
                      }`}
                    >
                      {row.count}개 학급
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                    <div
                      style={{ width: `${widthPct}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 우측(5칸): 연계 도구 분포 + 최근 개설 학급(참여코드 비공개) */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 lg:col-span-5">
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 sm:text-sm">
              연계 AI · 피지컬 플랫폼 활용 현황
            </h4>
            {stats.platformBreakdown.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                아래 교사 운영실에서 학급을 개설하면 사용 중인 플랫폼 분포가 자동 집계됩니다.
              </p>
            ) : (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {stats.platformBreakdown.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-800"
                  >
                    <span>{item.name.split(' (')[0]}</span>
                    <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-black">
                      {item.count}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-200/80 pt-3">
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-1 text-xs font-extrabold text-slate-800">
                <Clock className="h-3.5 w-3.5 text-emerald-600" />
                최근 개설 학급 현황
              </h4>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400">
                <Lock className="h-3 w-3" />
                참여 코드 비공개
              </span>
            </div>

            {stats.recentClassrooms.length === 0 ? (
              <p className="mt-2 rounded-xl bg-white p-3 text-center text-xs text-slate-400">
                아직 개설된 학급이 없습니다. 첫 학급을 개설해 보세요!
              </p>
            ) : (
              <ul className="mt-2 space-y-1.5">
                {stats.recentClassrooms.slice(0, 4).map((cls) => (
                  <li
                    key={cls.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-white px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-extrabold text-slate-800">{cls.className}</p>
                      <p className="truncate text-[11px] text-slate-500">
                        {cls.activityType.split(' (')[0]}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                        제출 {cls.submissionCount}건
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          cls.isOpen
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {cls.isOpen ? '진행중' : '마감'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
