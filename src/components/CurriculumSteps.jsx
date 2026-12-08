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
  Lightbulb,
  Wand2,
  Send,
} from 'lucide-react';
import {
  CURRICULUM_STEPS,
  SDGS_GOALS,
  ALGORITHM_SDGS_ACTIVITIES,
} from '../data/projectData';

// 초등학생이 아이디어 설계 시 클릭해 바로 참고할 수 있는 빠른 추천 칩
const QUICK_IDEAS = {
  sequence: [
    '카메라 촬영 → AI 분류 → LED·소리 안내',
    '센서 측정 → 기준값 비교 → 모터 작동 → 횟수 기록',
    '음성 인식 → 문제 상황 판단 → OLED 안내 문구 출력',
  ],
  loop: [
    '전원이 켜진 동안 초음파 센서로 접근을 계속 반복 감지',
    '10분마다 토양 수분·온도 센서를 주기적으로 반복 측정',
    '쉬는 시간 동안 1초마다 교실 소음과 조도를 계속 확인',
  ],
  selection: [
    {
      cond: 'AI 분류 신뢰도 ≥ 85% 이고 플라스틱이면',
      yes: '플라스틱 수거함 뚜껑 열기 + 초록 LED 점등',
      no: '노란 LED 점멸 + "사람이 다시 확인해 주세요" 안내',
    },
    {
      cond: '교실에 움직임이 없고 조도가 높으면',
      yes: '"빈 교실 전등을 꺼주세요!" 절전 경고음 울리기',
      no: '초록 LED 유지 (절전 우수 교실 표시)',
    },
    {
      cond: '토양 수분 센서 값 < 30% 이면',
      yes: '워터펌프 3초 자동 급수 + 빨간 LED 알림',
      no: '급수 중지 + "식물이 건강해요" 화면 표시',
    },
  ],
};

/**
 * 4단계 10차시 표준 운영 모델 + SDGs 17 목표 탐색기 +
 * [강조] SDGs × 3대 알고리즘(순차·반복·선택) 아이디어 설계 스튜디오 컴포넌트
 */
export default function CurriculumSteps({ onSelectWorksheet, onExportIdeaToWorksheet }) {
  // 현재 선택된 수업 단계 (1~4)
  const [activeStep, setActiveStep] = useState(1);
  // SDGs 17개 목표 탐색기 선택 번호
  const [selectedSdgId, setSelectedSdgId] = useState(12);
  // 대표 알고리즘 사례 선택 ID
  const [selectedAlgoId, setSelectedAlgoId] = useState(ALGORITHM_SDGS_ACTIVITIES[0].id);
  // 대표 사례 블록 한 단계씩 실행 포인터
  const [runningBlockIdx, setRunningBlockIdx] = useState(-1);

  // ✨ 학생 참여형 「나만의 SDGs × 3대 알고리즘 아이디어 설계 빌더」 상태
  const [ideaForm, setIdeaForm] = useState({
    sdgGoal: 'SDG 12 · 지속가능한 소비와 생산',
    problemSummary: '복도 분리수거함에 플라스틱과 캔이 섞여 버려지는 문제',
    sequenceIdea: '카메라로 쓰레기 촬영 → Teachable Machine 분류 → 안내 표시 및 모터 작동',
    loopIdea: '전원이 켜진 동안 초음파 센서로 물체 접근을 계속 반복 감지하기',
    selectionCond: '분류 결과 = 플라스틱 AND 신뢰도 ≥ 85%',
    selectionTrue: '플라스틱 수거함 뚜껑 열기 + "바르게 분리했어요!" 소리 안내',
    selectionFalse: '뚜껑 열지 않고 노란 LED 점멸 + "사람이 직접 확인해 주세요" 안내',
  });
  const [exportNotice, setExportNotice] = useState('');

  const currentStepData =
    CURRICULUM_STEPS.find((item) => item.step === activeStep) || CURRICULUM_STEPS[0];
  const selectedSdg =
    SDGS_GOALS.find((goal) => goal.id === selectedSdgId) || SDGS_GOALS[11];
  const currentAlgo =
    ALGORITHM_SDGS_ACTIVITIES.find((a) => a.id === selectedAlgoId) ||
    ALGORITHM_SDGS_ACTIVITIES[0];

  const blockBadgeStyle = {
    sequence: 'bg-sky-100 text-sky-800 border-sky-200',
    loop: 'bg-violet-100 text-violet-800 border-violet-200',
    selection: 'bg-amber-100 text-amber-800 border-amber-200',
  };

  const handleSelectAlgoMission = (missionId) => {
    setSelectedAlgoId(missionId);
    setRunningBlockIdx(-1);
  };

  const handleStepExecute = () => {
    setRunningBlockIdx((prev) => {
      if (prev >= currentAlgo.blocks.length - 1) return 0;
      return prev + 1;
    });
  };

  // 현재 보고 있는 대표 사례를 아이디어 설계 빌더로 복사해 변형하기 쉽게 불러오기
  const handleLoadMissionToBuilder = () => {
    setIdeaForm({
      sdgGoal: currentAlgo.sdgBadge,
      problemSummary: currentAlgo.summary,
      sequenceIdea: currentAlgo.concepts.sequence,
      loopIdea: currentAlgo.concepts.loop,
      selectionCond: `${currentAlgo.title} 핵심 조건 충족 시`,
      selectionTrue: currentAlgo.concepts.selection,
      selectionFalse: '안전 대기 상태 유지 및 사용자 안내 표시',
    });
    setExportNotice('현재 사례 아이디어를 아래 설계 빌더로 불러왔습니다! 우리 모둠에 맞게 자유롭게 고쳐 보세요.');
  };

  // 설계한 순차·반복·선택 아이디어를 [활동지 2: AI 문제해결 설계도]로 원클릭 전송
  const handleSendIdeaToSheet2 = () => {
    if (onExportIdeaToWorksheet) {
      onExportIdeaToWorksheet({
        sdgGoal: ideaForm.sdgGoal,
        solutionIdea: ideaForm.problemSummary,
        algoSeq: ideaForm.sequenceIdea,
        algoLoop: ideaForm.loopIdea,
        algoSel: `만약 [${ideaForm.selectionCond}] 라면 → ${ideaForm.selectionTrue} / 아니면 → ${ideaForm.selectionFalse}`,
      });
    }
    setExportNotice(
      '설계한 순차·반복·선택 아이디어가 [활동지 2: AI 문제해결 설계도]에 자동 입력되었습니다!'
    );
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
        <div>
          <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <Globe2 className="h-5 w-5 text-emerald-600" />
            SDGs 17개 지속가능발전목표 × 학교·마을 문제 탐색기
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            목표 번호를 클릭하면 우리 학교·마을에서 AI 중점학교 프로젝트로 해결할 수 있는 주제를 볼 수 있습니다.
          </p>
        </div>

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
          <button
            type="button"
            onClick={() =>
              setIdeaForm((prev) => ({
                ...prev,
                sdgGoal: `SDG ${selectedSdg.id} · ${selectedSdg.name}`,
                problemSummary: selectedSdg.schoolExample,
              }))
            }
            className="no-print shrink-0 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-indigo-700"
          >
            이 주제로 아래 알고리즘 설계하기 ↓
          </button>
        </div>
      </div>

      {/* =========================================================
          3. [핵심 강조] SDGs 문제 해결 3대 알고리즘 (순차·반복·선택) 아이디어 설계 스튜디오
         ========================================================= */}
      <div className="mt-14 rounded-3xl border-2 border-indigo-400/50 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-white shadow-2xl sm:p-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/20 px-3 py-1 text-xs font-extrabold text-emerald-200">
                <Lightbulb className="h-3.5 w-3.5 text-amber-300" />
                핵심 강조 · SDGs 알고리즘 아이디어 설계 스튜디오
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-200">
                <Sparkles className="h-3.5 w-3.5" />
                실과(정보) × AI 중점학교 컴퓨팅 사고력
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              SDGs 문제 해결에 쓰이는 3대 알고리즘 (순차 · 반복 · 선택) 아이디어 설계
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              코딩을 시작하기 전에{' '}
              <strong className="text-sky-300">① 무엇을 차례대로 실행할지(순차)</strong>,{' '}
              <strong className="text-violet-300">② 무엇을 계속 감시·측정할지(반복)</strong>,{' '}
              <strong className="text-amber-300">③ 어떤 조건에서 어떻게 판단할지(선택)</strong>를
              아이디어로 먼저 설계하는 것이 AI 문제해결의 핵심입니다.
            </p>
          </div>
        </div>

        {/* 순차·반복·선택 아이디어 발상 질문 가이드 카드 3종 */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-sky-400/40 bg-sky-500/15 p-4">
            <div className="flex items-center gap-2 text-sky-300">
              <ListOrdered className="h-5 w-5" />
              <span className="font-extrabold">1. 순차 아이디어 (Sequence)</span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-white">
              &ldquo;문제 해결을 위해 어떤 순서로 작동해야 할까?&rdquo;
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              입력(센서·카메라) → AI 분석(모델 판단) → 출력(모터·LED·알림)의 작업 흐름을 차례대로 설계합니다.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-400/40 bg-violet-500/15 p-4">
            <div className="flex items-center gap-2 text-violet-300">
              <Repeat className="h-5 w-5" />
              <span className="font-extrabold">2. 반복 아이디어 (Loop)</span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-white">
              &ldquo;사람 대신 기계가 계속 지켜봐야 할 일은 무엇일까?&rdquo;
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              쓰레기 접근 감지, 10분마다 토양 수분 측정, 빈 교실 전력 감시처럼 지치지 않고 되풀이할 일을 설계합니다.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/40 bg-amber-500/15 p-4">
            <div className="flex items-center gap-2 text-amber-300">
              <GitBranch className="h-5 w-5" />
              <span className="font-extrabold">3. 선택 아이디어 (Selection)</span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-white">
              &ldquo;만약 어떤 조건일 때 다르게 행동해야 할까?&rdquo;
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              신뢰도 기준(≥85%), 수분 임계치(&lt;30%), AI 윤리 안전장치 등 조건에 따른 분기 판단을 설계합니다.
            </p>
          </div>
        </div>

        {/* =======================================================
            ✨ 파트 A: 직접 해보는 「나만의 SDGs 알고리즘 아이디어 설계 빌더」
           ======================================================= */}
        <div className="mt-8 rounded-3xl border-2 border-emerald-400/50 bg-white p-5 text-slate-900 shadow-lg sm:p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                <Wand2 className="h-3.5 w-3.5" />
                직접 설계하기 · 모둠 아이디어 빌더
              </span>
              <h4 className="mt-2 text-lg font-extrabold text-slate-900 sm:text-xl">
                우리 모둠만의 SDGs × 순차 · 반복 · 선택 아이디어 설계하기
              </h4>
              <p className="mt-0.5 text-xs text-slate-500">
                아래 칸을 채우거나 추천 칩을 클릭하면 우측에 알고리즘 설계도가 자동 완성되며,{' '}
                <strong>[활동지 2: AI 문제해결 설계도]</strong>로 바로 보낼 수 있습니다.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadMissionToBuilder}
              className="shrink-0 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-extrabold text-indigo-800 transition hover:bg-indigo-100"
            >
              아래 대표 사례 불러와서 수정하기
            </button>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-12">
            {/* 좌측(7칸): 아이디어 설계 입력 폼 */}
            <div className="space-y-4 lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    ① 해결할 SDGs 목표
                  </label>
                  <select
                    value={ideaForm.sdgGoal}
                    onChange={(e) =>
                      setIdeaForm((prev) => ({ ...prev, sdgGoal: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold focus:border-emerald-500 focus:outline-none"
                  >
                    {SDGS_GOALS.map((g) => (
                      <option key={g.id} value={`SDG ${g.id} · ${g.name}`}>
                        SDG {g.id} · {g.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    ② 해결하고 싶은 학교·마을 문제
                  </label>
                  <input
                    type="text"
                    value={ideaForm.problemSummary}
                    onChange={(e) =>
                      setIdeaForm((prev) => ({ ...prev, problemSummary: e.target.value }))
                    }
                    placeholder="예: 빈 교실 전등이 계속 켜져 있는 문제"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* 순차 아이디어 카드 */}
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5">
                <label className="block text-xs font-extrabold text-sky-900">
                  ▶ 순차(Sequence) 아이디어 — 어떤 순서대로 실행할까요?
                </label>
                <input
                  type="text"
                  value={ideaForm.sequenceIdea}
                  onChange={(e) =>
                    setIdeaForm((prev) => ({ ...prev, sequenceIdea: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold focus:border-sky-500 focus:outline-none"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUICK_IDEAS.sequence.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setIdeaForm((prev) => ({ ...prev, sequenceIdea: chip }))
                      }
                      className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-sky-800 shadow-sm hover:bg-sky-100"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              </div>

              {/* 반복 아이디어 카드 */}
              <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-3.5">
                <label className="block text-xs font-extrabold text-violet-900">
                  ↻ 반복(Loop) 아이디어 — 무엇을 계속/주기적으로 확인할까요?
                </label>
                <input
                  type="text"
                  value={ideaForm.loopIdea}
                  onChange={(e) =>
                    setIdeaForm((prev) => ({ ...prev, loopIdea: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-violet-200 bg-white px-3 py-2 text-xs font-semibold focus:border-violet-500 focus:outline-none"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUICK_IDEAS.loop.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setIdeaForm((prev) => ({ ...prev, loopIdea: chip }))}
                      className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-violet-800 shadow-sm hover:bg-violet-100"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              </div>

              {/* 선택 아이디어 카드 (조건 / 참 / 거짓 3단 구조화) */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5">
                <p className="text-xs font-extrabold text-amber-900">
                  ⑂ 선택(Selection) 아이디어 — 조건에 따라 어떻게 다르게 행동할까요?
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  <div>
                    <label className="block text-[11px] font-bold text-amber-800">
                      만약 [조건] 이라면
                    </label>
                    <input
                      type="text"
                      value={ideaForm.selectionCond}
                      onChange={(e) =>
                        setIdeaForm((prev) => ({ ...prev, selectionCond: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-amber-200 bg-white px-2.5 py-1.5 text-xs font-semibold focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-emerald-800">
                      참(YES)일 때 동작
                    </label>
                    <input
                      type="text"
                      value={ideaForm.selectionTrue}
                      onChange={(e) =>
                        setIdeaForm((prev) => ({ ...prev, selectionTrue: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-rose-800">
                      거짓(NO)일 때 동작
                    </label>
                    <input
                      type="text"
                      value={ideaForm.selectionFalse}
                      onChange={(e) =>
                        setIdeaForm((prev) => ({ ...prev, selectionFalse: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUICK_IDEAS.selection.map((preset) => (
                    <button
                      key={preset.cond}
                      type="button"
                      onClick={() =>
                        setIdeaForm((prev) => ({
                          ...prev,
                          selectionCond: preset.cond,
                          selectionTrue: preset.yes,
                          selectionFalse: preset.no,
                        }))
                      }
                      className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-amber-900 shadow-sm hover:bg-amber-100"
                    >
                      + {preset.cond}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 우측(5칸): 실시간 자동 생성 알고리즘 아이디어 설계도 프리뷰 */}
            <div className="flex flex-col justify-between rounded-2xl bg-slate-900 p-5 text-white lg:col-span-5">
              <div>
                <p className="text-xs font-extrabold text-emerald-300">
                  실시간 조립된 우리 모둠 알고리즘 설계도
                </p>
                <p className="mt-1 text-sm font-extrabold text-white">{ideaForm.sdgGoal}</p>
                <p className="mt-0.5 text-xs text-slate-300">{ideaForm.problemSummary}</p>

                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="rounded-xl border border-violet-400/40 bg-violet-500/20 p-3">
                    <span className="rounded bg-violet-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                      ↻ 반복
                    </span>
                    <p className="mt-1.5 font-semibold text-violet-100">{ideaForm.loopIdea}</p>
                  </div>

                  <div className="ml-3 rounded-xl border border-sky-400/40 bg-sky-500/20 p-3">
                    <span className="rounded bg-sky-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                      ▶ 순차
                    </span>
                    <p className="mt-1.5 font-semibold text-sky-100">{ideaForm.sequenceIdea}</p>
                  </div>

                  <div className="ml-3 rounded-xl border border-amber-400/40 bg-amber-500/20 p-3">
                    <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                      ⑂ 선택
                    </span>
                    <p className="mt-1.5 font-bold text-amber-200">
                      만약 [{ideaForm.selectionCond}] 이라면
                    </p>
                    <p className="mt-1 pl-2 text-emerald-200">↳ YES: {ideaForm.selectionTrue}</p>
                    <p className="mt-0.5 pl-2 text-rose-200">↳ NO: {ideaForm.selectionFalse}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                {exportNotice && (
                  <p className="rounded-xl bg-emerald-500/20 px-3 py-2 text-[11px] font-bold text-emerald-200">
                    ✅ {exportNotice}
                  </p>
                )}
                <a
                  href="#worksheets"
                  onClick={handleSendIdeaToSheet2}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-xs font-black text-slate-950 shadow-md transition hover:bg-emerald-300"
                >
                  <Send className="h-4 w-4" />
                  이 아이디어를 [활동지 2: AI 문제해결 설계도]로 바로 보내기
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =======================================================
            파트 B: 대표 SDGs 작품 4종 알고리즘 사례 & 한 단계씩 실행 체험
           ======================================================= */}
        <div className="mt-8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-300">
            참고 사례 탐색 · 대표 SDGs 작품별 순차 · 반복 · 선택 실행 흐름
          </p>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
            {ALGORITHM_SDGS_ACTIVITIES.map((mission) => {
              const active = mission.id === selectedAlgoId;
              return (
                <button
                  key={mission.id}
                  type="button"
                  onClick={() => handleSelectAlgoMission(mission.id)}
                  className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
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
        </div>

        <div className="mt-5 grid gap-6 rounded-2xl border border-white/15 bg-white/5 p-5 lg:grid-cols-12">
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
                <span className="font-extrabold text-sky-300">▶ 순차 설계: </span>
                <span className="text-slate-200">{currentAlgo.concepts.sequence}</span>
              </div>
              <div className="rounded-xl border border-violet-400/25 bg-violet-950/50 p-3">
                <span className="font-extrabold text-violet-300">↻ 반복 설계: </span>
                <span className="text-slate-200">{currentAlgo.concepts.loop}</span>
              </div>
              <div className="rounded-xl border border-amber-400/25 bg-amber-950/50 p-3">
                <span className="font-extrabold text-amber-300">⑂ 선택 설계: </span>
                <span className="text-slate-200">{currentAlgo.concepts.selection}</span>
              </div>
            </div>
          </div>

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
