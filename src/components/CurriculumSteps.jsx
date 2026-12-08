import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Repeat,
  GitBranch,
  ListOrdered,
  Play,
  RotateCcw,
  Globe2,
  Wrench,
  FileText,
  Sparkles,
} from 'lucide-react';
import {
  CURRICULUM_STEPS,
  SDGS_GOALS,
  ALGORITHM_SDGS_ACTIVITIES,
} from '../data/projectData';

/**
 * 4단계 10차시 표준 운영 모델 + SDGs 17 목표 탐색기 + SDGs×알고리즘(순차·반복·선택) 체험관 컴포넌트
 * - props.onSelectWorksheet: 활동지 바로가기 버튼 클릭 시 해당 활동지 탭을 열어주는 콜백 함수
 */
export default function CurriculumSteps({ onSelectWorksheet }) {
  // 현재 선택된 수업 단계 (1~4)
  const [activeStep, setActiveStep] = useState(1);
  // SDGs 17개 목표 탐색기에서 선택된 목표 번호 (기본값: 12번 지속가능한 소비와 생산)
  const [selectedSdgId, setSelectedSdgId] = useState(12);
  // 알고리즘 체험관에서 선택된 미션 ID
  const [selectedAlgoId, setSelectedAlgoId] = useState(ALGORITHM_SDGS_ACTIVITIES[0].id);
  // 알고리즘 단계 실행 시뮬레이터에서 현재 강조 중인 블록 인덱스 (-1이면 초기 상태)
  const [runningBlockIdx, setRunningBlockIdx] = useState(-1);

  const currentStepData =
    CURRICULUM_STEPS.find((item) => item.step === activeStep) || CURRICULUM_STEPS[0];
  const selectedSdg =
    SDGS_GOALS.find((goal) => goal.id === selectedSdgId) || SDGS_GOALS[11];
  const currentAlgo =
    ALGORITHM_SDGS_ACTIVITIES.find((a) => a.id === selectedAlgoId) ||
    ALGORITHM_SDGS_ACTIVITIES[0];

  // 알고리즘 블록 유형(순차/반복/선택)별 배지 색상 지정
  const blockBadgeStyle = {
    sequence: 'bg-sky-100 text-sky-800 border-sky-200',
    loop: 'bg-violet-100 text-violet-800 border-violet-200',
    selection: 'bg-amber-100 text-amber-800 border-amber-200',
  };

  // 미션 변경 시 실행 포인터 초기화
  const handleSelectAlgoMission = (missionId) => {
    setSelectedAlgoId(missionId);
    setRunningBlockIdx(-1);
  };

  // [다음 단계 실행] 버튼 클릭 시 블록을 한 줄씩 따라가며 실행
  const handleStepExecute = () => {
    setRunningBlockIdx((prev) => {
      if (prev >= currentAlgo.blocks.length - 1) return 0;
      return prev + 1;
    });
  };

  return (
    <section id="curriculum" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* =========================================================
          1. 4단계 10차시 표준 운영 모델
         ========================================================= */}
      <div className="mb-10 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          03. 단계별 운영 내용 (총 10차시)
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          문제 인식부터 발표·성찰까지 4단계 표준 운영 모델
        </h2>
        <p className="mt-2 text-slate-600">
          각 단계를 클릭하면 차시 목표, 주요 활동, 알고리즘·AI 윤리·사회정서학습(SEL) 연계 포인트,
          그리고 바로 활용할 수 있는 활동지를 확인할 수 있습니다.
        </p>
      </div>

      {/* 단계 선택 탭 버튼 4개 */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CURRICULUM_STEPS.map((item) => {
          const isActive = item.step === activeStep;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(item.step)}
              className={`rounded-2xl border p-5 text-left transition ${
                isActive
                  ? 'border-emerald-500 bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {item.step}단계
                </span>
                <span
                  className={`text-xs font-bold ${
                    isActive ? 'text-emerald-100' : 'text-slate-400'
                  }`}
                >
                  {item.hours}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
              <p
                className={`mt-1 text-xs font-medium ${
                  isActive ? 'text-emerald-50' : 'text-slate-500'
                }`}
              >
                {item.worksheetName}
              </p>
            </button>
          );
        })}
      </div>

      {/* 선택된 단계의 상세 카드 */}
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                {currentStepData.step}단계 · {currentStepData.hours}
              </span>
              <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                {currentStepData.worksheetName}
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
              {currentStepData.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {currentStepData.goal}
            </p>
          </div>

          <a
            href="#worksheets"
            onClick={() => onSelectWorksheet && onSelectWorksheet(currentStepData.worksheetId)}
            className="no-print inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-600"
          >
            <FileText className="h-4 w-4" />
            이 단계 활동지 작성·인쇄하기
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* 주요 수업 활동 */}
          <div className="lg:col-span-7">
            <h4 className="text-sm font-extrabold text-slate-900">주요 수업 활동 흐름</h4>
            <ul className="mt-3 space-y-3">
              {currentStepData.activities.map((act, idx) => (
                <li
                  key={act}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 우측: 활용 도구 + 알고리즘/윤리·SEL 포인트 */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
                <Wrench className="h-4 w-4 text-emerald-600" />
                활용 교구 및 에듀테크 도구
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {currentStepData.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
              <p className="text-xs font-extrabold text-indigo-800">핵심 알고리즘 초점</p>
              <p className="mt-1 text-sm font-semibold text-indigo-950">
                {currentStepData.algorithmFocus}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
              <p className="text-xs font-extrabold text-amber-800">AI 윤리 · 사회정서학습(SEL) 연계</p>
              <p className="mt-1 text-sm font-semibold text-amber-950">
                {currentStepData.ethicsSelFocus}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          2. SDGs 17개 목표 미니 탐색기
         ========================================================= */}
      <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <Globe2 className="h-5 w-5 text-emerald-600" />
              SDGs 17개 지속가능발전목표 × 학교·마을 문제 탐색기
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              목표 번호를 클릭하면 우리 학교·마을에서 AI 중점학교 프로젝트로 해결할 수 있는 주제를 볼 수 있습니다.
            </p>
          </div>
        </div>

        {/* 17개 목표 컬러 배지 그리드 */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9">
          {SDGS_GOALS.map((goal) => {
            const isSelected = goal.id === selectedSdgId;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => setSelectedSdgId(goal.id)}
                style={{ backgroundColor: goal.color }}
                className={`rounded-xl p-2.5 text-left text-white transition ${
                  isSelected
                    ? 'scale-105 ring-4 ring-slate-900/25 shadow-md'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <div className="text-xs font-black opacity-90">SDG {goal.id}</div>
                <div className="mt-0.5 line-clamp-2 text-[11px] font-bold leading-tight">
                  {goal.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* 선택된 SDGs 목표 상세 예시 */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span
              style={{ backgroundColor: selectedSdg.color }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white shadow-sm"
            >
              {selectedSdg.id}
            </span>
            <div>
              <p className="text-sm font-extrabold text-slate-900">
                목표 {selectedSdg.id}. {selectedSdg.name}
              </p>
              <p className="mt-0.5 text-sm font-medium text-emerald-800">
                추천 학교 프로젝트: {selectedSdg.schoolExample}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          3. SDGs 주제 × 알고리즘(순차 · 반복 · 선택) 구체적 활동관
         ========================================================= */}
      <div className="mt-14 rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl sm:p-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-200">
            <Sparkles className="h-3.5 w-3.5" />
            실과(정보) × SDGs 알고리즘 핵심 연계
          </span>
          <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            SDGs 문제 해결에 쓰이는 3대 알고리즘 (순차 · 반복 · 선택)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            AI와 피지컬 컴퓨팅은 결국{' '}
            <strong className="text-sky-300">순차(차례대로 실행)</strong>,{' '}
            <strong className="text-violet-300">반복(계속 감지·측정)</strong>,{' '}
            <strong className="text-amber-300">선택(조건에 따라 다르게 행동)</strong> 구조로
            움직입니다. 아래 미션을 골라 실제 블록 흐름을 한 단계씩 실행해 보세요!
          </p>
        </div>

        {/* 순차·반복·선택 3대 기본 개념 요약 카드 */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-sky-400/30 bg-sky-500/10 p-4">
            <div className="flex items-center gap-2 text-sky-300">
              <ListOrdered className="h-5 w-5" />
              <span className="font-extrabold">순차 구조 (Sequence)</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">
              센서 측정 → AI 분석 → 출력 작동처럼 정해진 순서대로 명령을 차례차례 실행하는 구조입니다.
            </p>
          </div>
          <div className="rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4">
            <div className="flex items-center gap-2 text-violet-300">
              <Repeat className="h-5 w-5" />
              <span className="font-extrabold">반복 구조 (Loop)</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">
              전원이 켜진 동안 계속 쓰레기 접근을 감지하거나, 10분마다 토양 수분을 측정하는 등 같은 일을 되풀이합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4">
            <div className="flex items-center gap-2 text-amber-300">
              <GitBranch className="h-5 w-5" />
              <span className="font-extrabold">선택 구조 (Selection)</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">
              &ldquo;만약 수분이 30% 미만이면 물을 주고, 아니면 멈춘다&rdquo;처럼 AI 결과나 센서 조건에 따라 행동을 결정합니다.
            </p>
          </div>
        </div>

        {/* SDGs 알고리즘 미션 선택 탭 */}
        <div className="mt-8 flex flex-wrap gap-2">
          {ALGORITHM_SDGS_ACTIVITIES.map((mission) => {
            const active = mission.id === selectedAlgoId;
            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => handleSelectAlgoMission(mission.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  active
                    ? 'bg-emerald-400 text-slate-950 shadow-md'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {mission.title}
              </button>
            );
          })}
        </div>

        {/* 선택된 미션의 구체적 알고리즘 분석 + 한 단계씩 실행 시뮬레이터 */}
        <div className="mt-6 grid gap-6 rounded-2xl border border-white/15 bg-white/5 p-5 lg:grid-cols-12">
          {/* 좌측: SDGs 배경 및 순차/반복/선택 적용 해설 */}
          <div className="space-y-4 lg:col-span-5">
            <div>
              <span
                style={{ backgroundColor: currentAlgo.sdgColor }}
                className="inline-block rounded-full px-3 py-1 text-xs font-extrabold text-white"
              >
                {currentAlgo.sdgBadge}
              </span>
              <h4 className="mt-2.5 text-xl font-extrabold text-white">{currentAlgo.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {currentAlgo.summary}
              </p>
              <p className="mt-2 text-xs font-semibold text-emerald-300">
                연계 도구: {currentAlgo.linkedSite}
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl border border-sky-400/25 bg-sky-950/50 p-3">
                <span className="font-extrabold text-sky-300">▶ 순차 적용: </span>
                <span className="text-slate-200">{currentAlgo.concepts.sequence}</span>
              </div>
              <div className="rounded-xl border border-violet-400/25 bg-violet-950/50 p-3">
                <span className="font-extrabold text-violet-300">↻ 반복 적용: </span>
                <span className="text-slate-200">{currentAlgo.concepts.loop}</span>
              </div>
              <div className="rounded-xl border border-amber-400/25 bg-amber-950/50 p-3">
                <span className="font-extrabold text-amber-300">⑂ 선택 적용: </span>
                <span className="text-slate-200">{currentAlgo.concepts.selection}</span>
              </div>
            </div>
          </div>

          {/* 우측: 인터랙티브 블록 실행 흐름 체험 */}
          <div className="flex flex-col justify-between rounded-2xl bg-white p-5 text-slate-900 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h5 className="text-sm font-extrabold text-slate-900">
                  엔트리 · 피지컬 블록 알고리즘 실행 흐름
                </h5>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleStepExecute}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {runningBlockIdx === -1 ? '한 단계씩 실행 시작' : '다음 블록 실행'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRunningBlockIdx(-1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    초기화
                  </button>
                </div>
              </div>

              <ol className="mt-4 space-y-2">
                {currentAlgo.blocks.map((block, idx) => {
                  const isRunning = idx === runningBlockIdx;
                  return (
                    <li
                      key={`${currentAlgo.id}-${idx}`}
                      onClick={() => setRunningBlockIdx(idx)}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs transition sm:text-sm ${
                        isRunning
                          ? 'scale-[1.01] border-emerald-500 bg-emerald-50 font-bold text-emerald-950 shadow-sm ring-2 ring-emerald-200'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-extrabold ${
                          blockBadgeStyle[block.type]
                        }`}
                      >
                        {block.label}
                      </span>
                      <span className="flex-1 leading-snug">{block.code}</span>
                      {isRunning && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <p className="mt-4 rounded-xl bg-slate-100 px-3.5 py-2 text-xs text-slate-600">
              {runningBlockIdx === -1
                ? '💡 [한 단계씩 실행 시작] 버튼을 누르거나 각 블록을 클릭해 알고리즘의 실행 순서를 따라가 보세요.'
                : `▶ 현재 ${runningBlockIdx + 1}번째 블록(${currentAlgo.blocks[runningBlockIdx].label} 구조)을 실행 중입니다.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
