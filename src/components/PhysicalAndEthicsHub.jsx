import React, { useState } from 'react';
import {
  ExternalLink,
  Cpu,
  ShieldCheck,
  HeartHandshake,
  CheckSquare,
  Square,
  Award,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Monitor,
  Maximize2,
  Minimize2,
  RotateCw,
} from 'lucide-react';
import {
  PHYSICAL_SITES_LINKS,
  AI_ETHICS_PRINCIPLES,
  SEL_COMPETENCIES,
} from '../data/projectData';

/**
 * 기존 피지컬 컴퓨팅 사이트 4종 연계 활동 + AI 윤리 & 사회정서학습(SEL) 통합 허브 컴포넌트
 * - kfcman.link/robot, scibot, cpm, ponybot 연계 시나리오
 * - AI 윤리 4대 원칙 딜레마/해결 + 학생 자가 점검 체크리스트
 * - 사회정서학습(SEL, CASEL 5대 역량) 연계 활동 및 대화 문장 가이드
 */
export default function PhysicalAndEthicsHub() {
  // AI 윤리 자가점검 체크 상태 (항목 ID별 true/false)
  const [ethicsChecked, setEthicsChecked] = useState({});
  // 사회정서학습(SEL) 5대 역량 중 현재 선택된 역량 ID
  const [activeSelId, setActiveSelId] = useState(SEL_COMPETENCIES[0].id);
  // 라이브 임베드 뷰어에서 현재 보고 있는 플랫폼 ID (기본값: 서울문백초 AI융합교실)
  const [liveSiteId, setLiveSiteId] = useState('site-aiclass');
  const [isExpandedView, setIsExpandedView] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const activeLiveSite =
    PHYSICAL_SITES_LINKS.find((s) => s.id === liveSiteId) || PHYSICAL_SITES_LINKS[0];

  // 체크된 AI 윤리 항목 개수 계산
  const checkedCount = Object.values(ethicsChecked).filter(Boolean).length;
  const allEthicsChecked = checkedCount === AI_ETHICS_PRINCIPLES.length;

  const toggleEthicsCheck = (id) => {
    setEthicsChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeSel =
    SEL_COMPETENCIES.find((item) => item.id === activeSelId) || SEL_COMPETENCIES[0];

  // 사이트별 카드 강조 색상 매핑
  const siteAccentStyles = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    sky: 'border-sky-200 bg-sky-50 text-sky-800',
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    amber: 'border-amber-200 bg-amber-50 text-amber-800',
  };

  return (
    <section
      id="physical-ethics"
      className="border-y border-slate-200 bg-slate-100/60 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =========================================================
            1. 기존 피지컬 컴퓨팅 사이트 4종 연계 활동
           ========================================================= */}
        <div className="mb-8 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
            <Cpu className="h-3.5 w-3.5" />
            04. 서울문백초 AI융합교실 · 피지컬 웹 플랫폼 연계
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            서울문백초 AI융합교실 · 피지컬 컴퓨팅 사이트 5종 연계 가이드
          </h2>
          <p className="mt-2 text-slate-600">
            서울문백초등학교 AI융합교실(kfcman.link/aiclass)과 4개의 피지컬 컴퓨팅 웹 플랫폼을
            아래 라이브 화면에서 바로 살펴보고, 4단계 프로젝트 및 알고리즘 활동에 유기적으로
            연결할 수 있습니다.
          </p>
        </div>

        {/* =========================================================
            ✨ 서울문백초 AI융합교실(kfcman.link/aiclass) 실시간 라이브 뷰어
           ========================================================= */}
        <div
          id="aiclass-live"
          className="mb-10 overflow-hidden rounded-3xl border-2 border-indigo-200 bg-white shadow-lg"
        >
          {/* 상단 브라우저 스타일 컨트롤 바 */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-slate-900 px-4 py-3.5 text-white sm:px-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white">
                <Monitor className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-white">
                  {activeLiveSite.name} — 실시간 화면 미리보기
                </p>
                <p className="truncate text-[11px] text-emerald-300">{activeLiveSite.url}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIframeKey((k) => k + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
                title="현재 화면 새로고침"
              >
                <RotateCw className="h-3.5 w-3.5" />
                새로고침
              </button>
              <button
                type="button"
                onClick={() => setIsExpandedView((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                {isExpandedView ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    기본 크기
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    크게 보기
                  </>
                )}
              </button>
              <a
                href={activeLiveSite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400"
              >
                새 창으로 열기
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* 플랫폼 전환 탭 바 (기본: 서울문백초 AI융합교실 + 4종 피지컬 사이트 전환 가능) */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50 px-3 py-2.5 sm:px-5">
            {PHYSICAL_SITES_LINKS.map((site) => {
              const active = site.id === liveSiteId;
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setLiveSiteId(site.id)}
                  className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                  }`}
                >
                  {site.id === 'site-aiclass'
                    ? '★ AI융합교실 (aiclass)'
                    : site.shortUrl.replace('kfcman.link/', '') + ` · ${site.name.split(' ')[0]}`}
                </button>
              );
            })}
          </div>

          {/* 실제 웹페이지 실시간 임베드 iframe */}
          <div
            className={`relative w-full bg-slate-100 transition-all duration-300 ${
              isExpandedView ? 'h-[78vh] min-h-[560px]' : 'h-[520px] sm:h-[640px]'
            }`}
          >
            <iframe
              key={`${activeLiveSite.id}-${iframeKey}`}
              src={activeLiveSite.url}
              title={activeLiveSite.name}
              className="h-full w-full border-0 bg-white"
              loading="lazy"
              allow="camera; microphone; fullscreen"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {PHYSICAL_SITES_LINKS.map((site) => (
            <article
              key={site.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div>
                {/* 상단 배지 및 사이트 바로가기 버튼 */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-extrabold ${
                      siteAccentStyles[site.accent]
                    }`}
                  >
                    {site.badge}
                  </span>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
                  >
                    {site.shortUrl}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* 사이트 이름 및 설명 */}
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">{site.name}</h3>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  활용 교구·센서: {site.hardware}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {site.description}
                </p>

                {/* SDGs × 알고리즘 구체적 연계 활동 2종 */}
                <div className="mt-5 space-y-3">
                  {site.sdgsActivities.map((act) => (
                    <div
                      key={act.title}
                      className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <p className="text-xs font-extrabold text-emerald-800">{act.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {act.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 하단 알고리즘 키워드 태그 */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                <span className="text-xs font-bold text-slate-400">핵심 알고리즘:</span>
                {site.algorithmTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* =========================================================
            2. AI 윤리(AI Ethics) 연계 활동 & 모둠 자가점검 체크리스트
           ========================================================= */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                05. AI 윤리(AI Ethics) 연계 활동
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                따뜻하고 공정한 기술을 만드는 AI 윤리 4대 실천 원칙
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Teachable Machine 데이터 수집부터 시제품 발표까지, 학생들이 실제 교실 딜레마를
                토의하고 아래 체크리스트를 직접 점검하며 윤리적 AI 중점학교 인재로 성장합니다.
              </p>
            </div>

            {/* 진행률 배지 */}
            <div
              className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-extrabold ${
                allEthicsChecked
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              <Award
                className={`h-5 w-5 ${
                  allEthicsChecked ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              {allEthicsChecked
                ? 'AI 윤리 실천 서약 완료! (4/4)'
                : `윤리 자가점검 ${checkedCount} / ${AI_ETHICS_PRINCIPLES.length}`}
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {AI_ETHICS_PRINCIPLES.map((item) => {
              const checked = !!ethicsChecked[item.id];
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base font-extrabold text-slate-900">{item.title}</h4>
                      <span className="rounded-md bg-white px-2.5 py-0.5 text-xs font-bold text-slate-500 shadow-sm">
                        {item.stage}
                      </span>
                    </div>

                    {/* 교실 속 실제 딜레마 */}
                    <div className="mt-3 rounded-xl bg-amber-50/90 p-3 text-xs leading-relaxed text-amber-950">
                      <span className="inline-flex items-center gap-1 font-extrabold text-amber-800">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        교실 딜레마
                      </span>
                      <p className="mt-1">{item.dilemma}</p>
                    </div>

                    {/* 윤리적 해결 가이드 */}
                    <div className="mt-2.5 rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-700">
                      <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        실천 해결책
                      </span>
                      <p className="mt-1">{item.solution}</p>
                    </div>
                  </div>

                  {/* 클릭 가능한 체크박스 */}
                  <button
                    type="button"
                    onClick={() => toggleEthicsCheck(item.id)}
                    className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-bold transition ${
                      checked
                        ? 'border-emerald-400 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span>{item.checkQuestion}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            3. 사회정서학습(SEL, CASEL 5대 역량) 연계 활동
           ========================================================= */}
        <div className="mt-12 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 shadow-sm sm:p-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <HeartHandshake className="h-3.5 w-3.5" />
              06. 사회정서학습(SEL) 연계 활동
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
              기술에 공감과 협력을 더하는 CASEL 5대 사회정서 역량 프로젝트
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              혁신학교의 학생 주도·배려 문화를 바탕으로, 4~5명 모둠 협력과 실패 극복(디버깅)
              과정 속에 사회정서학습 5대 핵심 역량을 자연스럽게 녹여냈습니다.
            </p>
          </div>

          {/* 5대 역량 탭 선택 버튼 (모바일 가로 스와이프 지원) */}
          <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
            {SEL_COMPETENCIES.map((sel) => {
              const isSelected = sel.id === activeSelId;
              return (
                <button
                  key={sel.id}
                  type="button"
                  onClick={() => setActiveSelId(sel.id)}
                  className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                    isSelected
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                  }`}
                >
                  {sel.name.split(' (')[0]}
                </button>
              );
            })}
          </div>

          {/* 선택된 SEL 역량 상세 카드 */}
          <div className="mt-5 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800">
                  {activeSel.name}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                  적용 시점: {activeSel.stage}
                </span>
              </div>
              <h4 className="mt-3 text-xl font-extrabold text-slate-900">
                {activeSel.activityTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activeSel.description}
              </p>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 lg:col-span-5">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-800">
                <Sparkles className="h-4 w-4" />
                수업 중 학생 대화 · 성찰 문장 틀
              </p>
              <p className="mt-2.5 text-sm font-bold leading-relaxed text-indigo-950">
                {activeSel.prompt}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
