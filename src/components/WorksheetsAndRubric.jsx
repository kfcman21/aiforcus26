import React, { useState, useEffect } from 'react';
import {
  FileText,
  Printer,
  Sparkles,
  RotateCcw,
  ShieldAlert,
  ClipboardCheck,
  CheckCircle2,
} from 'lucide-react';
import { RUBRIC_CRITERIA } from '../data/projectData';

// 브라우저 로컬 저장소 키 (외부 서버로 전송되지 않습니다)
const STORAGE_KEY_SHEETS = 'aiforcus26_worksheets_v1';

// 활동지 4종 기본 빈 양식
const EMPTY_SHEETS = {
  teamName: '',
  sheet1: {
    sdgGoal: '',
    observation: '',
    surveyData: '',
    empathyTarget: '',
    coreProblem: '',
  },
  sheet2: {
    cause: '',
    solutionIdea: '',
    aiType: '이미지 분류 (Teachable Machine)',
    inputOutput: '',
    algoSeq: '',
    algoLoop: '',
    algoSel: '',
    ethicsPlan: '',
  },
  sheet3: {
    tmClasses: '',
    linkedPlatform: '엔트리 AI 블록 + 피지컬 보드',
    test1Result: '',
    test1Fix: '',
    test2Result: '',
    selMindset: '',
  },
  sheet4: {
    projectTitle: '',
    presentationPoints: '',
    peerFeedback: '',
    selfReflection: '',
    sdgsPledge: '',
  },
};

// 초보자·수업 시연용 예시 채우기 데이터 (스마트 분리수거함 사례)
const SAMPLE_SHEETS = {
  teamName: '5학년 2반 AI에코 모둠 (실명 미기재)',
  sheet1: {
    sdgGoal: 'SDG 12 (지속가능한 소비와 생산)',
    observation: '점심시간 후 복도 분리수거함을 관찰하니 플라스틱과 캔, 일반 쓰레기가 섞여 버려지는 경우가 많았음.',
    surveyData: '우리 반 24명 설문 결과: "분리배출 기준이 헷갈린 적 있다" 18명(75%)',
    empathyTarget: '매일 섞인 쓰레기를 다시 정리하시는 학교 미화원 선생님과 지구 환경',
    coreProblem: '학생들이 쓰레기를 쉽고 정확하게 분리배출할 수 있도록 도와주는 스마트 분리수거함이 필요하다.',
  },
  sheet2: {
    cause: '쓰레기 종류를 확인하지 않고 급하게 버리거나, 재활용 기준을 잘 모름',
    solutionIdea: '카메라로 쓰레기를 비추면 AI가 재질을 인식해 해당 분리수거함 뚜껑을 자동으로 열어준다.',
    aiType: '이미지 분류 (Teachable Machine)',
    inputOutput: '입력: 웹캠 + 초음파 센서 / 출력: 서보모터 2개 + 안내 LED + 음성 알림',
    algoSeq: '물체 접근 감지 → 카메라 촬영 → AI 모델 분류 → 뚜껑 열기 → 3초 후 닫기',
    algoLoop: '전원이 켜진 동안 초음파 센서로 쓰레기 접근을 계속 반복 감지',
    algoSel: '만약 플라스틱 신뢰도 ≥ 85%이면 1번 모터 열기, 캔이면 2번 모터, 85% 미만이면 "다시 확인" 안내',
    ethicsPlan: '밝은 곳·어두운 곳 등 다양한 각도의 쓰레기 사진 50장씩 수집, 친구 얼굴이 찍히지 않게 주의',
  },
  sheet3: {
    tmClasses: '플라스틱(55장), 캔(52장), 종이(50장), 배경(40장)',
    linkedPlatform: 'Teachable Machine + 엔트리 AI 블록 + kfcman.link/cpm(라쿤봇 연계)',
    test1Result: '1차 테스트: 구겨진 페트병을 캔으로 잘못 인식함 (정확도 60%)',
    test1Fix: '개선: 구겨진 페트병과 라벨 붙은 병 사진을 20장 추가 학습시키고 신뢰도 기준을 85%로 상향함',
    test2Result: '2차 테스트: 10회 시도 중 9회 정확히 뚜껑이 열렸고, 애매한 컵은 안전 안내음이 울림',
    selMindset: '처음 오분류됐을 때 속상했지만 모둠 친구들과 원인을 찾아 데이터를 보강하니 성공해서 뿌듯했다!',
  },
  sheet4: {
    projectTitle: '지구를 지키는 AI 스마트 분리수거함',
    presentationPoints: '1) 설문으로 찾은 문제 2) 순차·반복·선택 알고리즘 3) 85% 미만 AI 윤리 안전장치 시연',
    peerFeedback: '좋았던 점: 실제 뚜껑이 열리는 시연이 신기함 / 제안: 종이류 칸도 하나 더 추가하면 좋겠음',
    selfReflection: '코딩 역할과 상자 제작 역할을 나누어 협력하면서 친구 의견에 귀 기울이는 법을 배웠다.',
    sdgsPledge: '앞으로 학교와 집에서 페트병 라벨을 꼭 떼고 헹궈서 분리배출을 실천하겠다!',
  },
};

/**
 * 활동지 4종(직접 작성·임시저장·예시채우기·A4 인쇄) + 과정 중심 평가 루브릭 채점기 컴포넌트
 */
export default function WorksheetsAndRubric({ activeTab, onChangeTab, importedIdea }) {
  // 현재 선택된 탭: 'sheet1' | 'sheet2' | 'sheet3' | 'sheet4' | 'rubric'
  const [internalTab, setInternalTab] = useState('sheet1');
  const currentTab = activeTab || internalTab;
  const setTab = (tabId) => {
    setInternalTab(tabId);
    if (onChangeTab) onChangeTab(tabId);
  };

  // 활동지 입력 데이터 상태 (브라우저 localStorage에서 불러오기)
  const [sheets, setSheets] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SHEETS);
      return saved ? JSON.parse(saved) : EMPTY_SHEETS;
    } catch {
      return EMPTY_SHEETS;
    }
  });

  // 과정 중심 평가 루브릭 채점 상태 (각 영역 ID별 1~3점)
  const [rubricScores, setRubricScores] = useState({
    problem: 3,
    ai: 3,
    collab: 3,
    presentation: 3,
  });
  const [rubricGroupName, setRubricGroupName] = useState('5학년 2반 AI에코 모둠');

  // 활동지 내용이 바뀔 때마다 브라우저에 자동 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SHEETS, JSON.stringify(sheets));
    } catch {
      // 저장 공간 제한 등 예외 무시
    }
  }, [sheets]);

  // 알고리즘 아이디어 설계 스튜디오에서 전달받은 아이디어를 [활동지 1·2]에 자동 반영
  useEffect(() => {
    if (!importedIdea) return;
    setSheets((prev) => ({
      ...prev,
      sheet1: {
        ...prev.sheet1,
        sdgGoal: importedIdea.sdgGoal || prev.sheet1.sdgGoal,
      },
      sheet2: {
        ...prev.sheet2,
        solutionIdea: importedIdea.solutionIdea || prev.sheet2.solutionIdea,
        algoSeq: importedIdea.algoSeq || prev.sheet2.algoSeq,
        algoLoop: importedIdea.algoLoop || prev.sheet2.algoLoop,
        algoSel: importedIdea.algoSel || prev.sheet2.algoSel,
      },
    }));
  }, [importedIdea]);

  // 특정 활동지의 특정 필드 값을 업데이트하는 도우미 함수
  const updateField = (sheetKey, field, value) => {
    setSheets((prev) => ({
      ...prev,
      [sheetKey]: {
        ...prev[sheetKey],
        [field]: value,
      },
    }));
  };

  // 루브릭 총점 및 맞춤형 피드백 계산
  const totalRubricScore = Object.values(rubricScores).reduce((sum, v) => sum + v, 0);
  const rubricPercent = Math.round((totalRubricScore / 12) * 100);
  const rubricFeedback =
    totalRubricScore >= 11
      ? 'SDGs 문제 발견부터 알고리즘·AI 윤리 적용, 모둠 협업 및 성찰까지 매우 우수하게 수행한 모범 사례입니다!'
      : totalRubricScore >= 8
      ? '핵심 문제와 AI 모델을 잘 연결하여 시제품을 완성했습니다. 테스트 개선 근거를 조금 더 구체화하면 더욱 완성도가 높아집니다.'
      : '기초 아이디어와 참여 태도가 좋습니다. 교사·동료의 피드백을 바탕으로 데이터 보강과 역할 협업을 함께 다듬어 봅시다.';

  const tabs = [
    { id: 'sheet1', label: '활동지 1 · 문제 발견' },
    { id: 'sheet2', label: '활동지 2 · AI 설계도' },
    { id: 'sheet3', label: '활동지 3 · 제작·개선' },
    { id: 'sheet4', label: '활동지 4 · 발표·성찰' },
    { id: 'rubric', label: '과정 중심 평가 루브릭' },
  ];

  return (
    <section
      id="worksheets"
      className="border-y border-slate-200 bg-slate-100/70 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 상단 헤더 */}
        <div className="no-print mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <FileText className="h-3.5 w-3.5" />
              08. 붙임 자료 · 인터랙티브 활동지 4종 &amp; 평가 루브릭
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              웹에서 바로 작성하고 A4로 인쇄하는 활동지 · 과정 중심 루브릭
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              아이뮤즈탭, 크롬북이나 PC에서 학생들이 직접 입력하고 자동 임시저장할 수 있으며,{' '}
              <strong>[A4 인쇄 / PDF 저장]</strong> 버튼으로 깔끔하게 출력할 수 있습니다.
            </p>
          </div>

          {/* 편의 액션 버튼 모음 */}
          <div className="flex flex-wrap gap-2">
            {currentTab !== 'rubric' && (
              <>
                <button
                  type="button"
                  onClick={() => setSheets(SAMPLE_SHEETS)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-bold text-indigo-800 transition hover:bg-indigo-100"
                >
                  <Sparkles className="h-4 w-4" />
                  예시 내용 채우기
                </button>
                <button
                  type="button"
                  onClick={() => setSheets(EMPTY_SHEETS)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  비우기
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-600"
            >
              <Printer className="h-4 w-4" />
              현재 양식 A4 인쇄 / PDF 저장
            </button>
          </div>
        </div>

        {/* 개인정보 보호 안내 배너 */}
        <div className="no-print mb-6 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>
            <strong>개인정보 보호 안내:</strong> 활동지에는 학생 실명·전화번호 등 민감한
            개인정보를 입력하지 말고 <strong>학반과 모둠명(예: 5-2 AI에코 모둠)</strong>만
            작성해 주세요. 입력 내용은 외부 서버에 전송되지 않고 이 기기 브라우저에만 저장됩니다.
          </p>
        </div>

        {/* 탭 선택 버튼 (모바일 부드러운 가로 스와이프 탭 바) */}
        <div className="no-print no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
          {tabs.map((tab) => {
            const active = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTab(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                  active
                    ? tab.id === 'rubric'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-emerald-600 text-white shadow-md'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* =========================================================
            활동지 1~4 인쇄/작성 카드 영역
           ========================================================= */}
        {currentTab !== 'rubric' ? (
          <div className="print-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {/* 공통 활동지 상단 머리말 (서울문백초등학교 로고 포함) */}
            <div className="flex flex-col justify-between gap-4 border-b-2 border-slate-900 pb-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2.5">
                  <img
                    src="/munbaek-logo.jpg"
                    alt="서울문백초등학교 로고"
                    className="h-7 w-auto object-contain"
                  />
                  <span className="text-xs font-bold text-indigo-700">
                    서울문백초등학교 AI 중점학교 · SDGs 실천 지속가능한 미래학교
                  </span>
                </div>
                <h3 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
                  {currentTab === 'sheet1' && '[활동지 1] SDGs 문제 발견 카드 (1단계 · 2차시)'}
                  {currentTab === 'sheet2' && '[활동지 2] AI 문제해결 설계도 (2단계 · 2차시)'}
                  {currentTab === 'sheet3' && '[활동지 3] 제작 · 개선 기록지 (3단계 · 4차시)'}
                  {currentTab === 'sheet4' && '[활동지 4] 발표 및 성찰지 (4단계 · 2차시)'}
                </h3>
              </div>
              <div className="w-full sm:w-72">
                <label className="block text-xs font-bold text-slate-500">
                  학반 · 모둠명 (실명 제외)
                </label>
                <input
                  type="text"
                  value={sheets.teamName}
                  onChange={(e) => setSheets((prev) => ({ ...prev, teamName: e.target.value }))}
                  placeholder="예: 5학년 2반 AI에코 모둠"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {/* 활동지 1 내용 */}
            {currentTab === 'sheet1' && (
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="block text-xs font-extrabold text-slate-700">
                    1. 우리 모둠이 선택한 SDGs 목표
                  </label>
                  <input
                    type="text"
                    value={sheets.sheet1.sdgGoal}
                    onChange={(e) => updateField('sheet1', 'sdgGoal', e.target.value)}
                    placeholder="예: SDG 12 지속가능한 소비와 생산 / SDG 7 깨끗한 에너지"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    2. 학교 · 마을 현장 관찰 및 SciBot 센서 측정 기록
                  </label>
                  <textarea
                    rows={4}
                    value={sheets.sheet1.observation}
                    onChange={(e) => updateField('sheet1', 'observation', e.target.value)}
                    placeholder="교실, 복도, 화단, 분리수거장에서 관찰한 사실이나 SciBot 측정값을 적어 보세요."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    3. 친구·선생님 설문 조사 데이터 (익명 집계)
                  </label>
                  <textarea
                    rows={4}
                    value={sheets.sheet1.surveyData}
                    onChange={(e) => updateField('sheet1', 'surveyData', e.target.value)}
                    placeholder="예: 24명 중 18명이 분리배출 기준이 헷갈린다고 응답함 (75%)"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    4. [사회정서학습 · 공감] 이 문제로 어려움을 겪는 대상은 누구인가요?
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet1.empathyTarget}
                    onChange={(e) => updateField('sheet1', 'empathyTarget', e.target.value)}
                    placeholder="사람, 학교 식물, 지구 생태계 등 공감의 대상을 적어 보세요."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-emerald-800">
                    5. 우리 모둠의 핵심 문제 정의 (한 문장으로 정리하기)
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet1.coreProblem}
                    onChange={(e) => updateField('sheet1', 'coreProblem', e.target.value)}
                    placeholder="예: 학생들이 쉽고 정확하게 분리배출할 수 있는 AI 분리수거함이 필요하다."
                    className="mt-1.5 w-full rounded-xl border border-emerald-300 bg-emerald-50/40 p-3 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* 활동지 2 내용 */}
            {currentTab === 'sheet2' && (
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    1. 문제의 핵심 원인 분석
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet2.cause}
                    onChange={(e) => updateField('sheet2', 'cause', e.target.value)}
                    placeholder="왜 이 문제가 계속 발생할까요?"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    2. AI 문제해결 아이디어
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet2.solutionIdea}
                    onChange={(e) => updateField('sheet2', 'solutionIdea', e.target.value)}
                    placeholder="AI와 피지컬 컴퓨팅으로 어떻게 해결할지 적어 보세요."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    3. 활용할 AI 모델 유형
                  </label>
                  <select
                    value={sheets.sheet2.aiType}
                    onChange={(e) => updateField('sheet2', 'aiType', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  >
                    <option>이미지 분류 (Teachable Machine)</option>
                    <option>소리 분류 (Teachable Machine)</option>
                    <option>센서 데이터 조건 판단 (피지컬 보드 · SciBot)</option>
                    <option>웹 AI 비전 자율주행 (포니봇 연계)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    4. 입력(센서·카메라) → 출력(모터·LED·소리) 연결 구성
                  </label>
                  <input
                    type="text"
                    value={sheets.sheet2.inputOutput}
                    onChange={(e) => updateField('sheet2', 'inputOutput', e.target.value)}
                    placeholder="예: 입력(웹캠·토양수분센서) → 출력(서보모터·워터펌프·LED)"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* 순차 · 반복 · 선택 알고리즘 설계 블록 */}
                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 md:col-span-2">
                  <p className="text-xs font-extrabold text-indigo-900">
                    5. 알고리즘 설계 (순차 · 반복 · 선택 구조로 정리하기)
                  </p>
                  <div className="mt-3 grid gap-3 md:grid-cols-3">
                    <div>
                      <label className="block text-[11px] font-extrabold text-sky-800">
                        ▶ 순차 (차례대로 실행)
                      </label>
                      <textarea
                        rows={3}
                        value={sheets.sheet2.algoSeq}
                        onChange={(e) => updateField('sheet2', 'algoSeq', e.target.value)}
                        placeholder="1단계 → 2단계 → 3단계 순서"
                        className="mt-1 w-full rounded-xl border border-sky-200 bg-white p-2.5 text-xs focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-extrabold text-violet-800">
                        ↻ 반복 (계속/횟수 반복)
                      </label>
                      <textarea
                        rows={3}
                        value={sheets.sheet2.algoLoop}
                        onChange={(e) => updateField('sheet2', 'algoLoop', e.target.value)}
                        placeholder="계속 감지하거나 주기적으로 반복할 일"
                        className="mt-1 w-full rounded-xl border border-violet-200 bg-white p-2.5 text-xs focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-extrabold text-amber-800">
                        ⑂ 선택 (만약 ~라면)
                      </label>
                      <textarea
                        rows={3}
                        value={sheets.sheet2.algoSel}
                        onChange={(e) => updateField('sheet2', 'algoSel', e.target.value)}
                        placeholder="조건에 따라 다르게 작동할 동작"
                        className="mt-1 w-full rounded-xl border border-amber-200 bg-white p-2.5 text-xs focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-extrabold text-rose-800">
                    6. [AI 윤리 사전 점검] 데이터 편향 방지 및 개인정보·초상권 보호 약속
                  </label>
                  <input
                    type="text"
                    value={sheets.sheet2.ethicsPlan}
                    onChange={(e) => updateField('sheet2', 'ethicsPlan', e.target.value)}
                    placeholder="예: 다양한 조명에서 골고루 촬영하고 친구 얼굴은 찍히지 않게 주의한다."
                    className="mt-1.5 w-full rounded-xl border border-rose-200 bg-rose-50/40 px-3.5 py-2.5 text-sm focus:border-rose-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* 활동지 3 내용 */}
            {currentTab === 'sheet3' && (
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    1. Teachable Machine 클래스 구성 및 학습 데이터 수
                  </label>
                  <input
                    type="text"
                    value={sheets.sheet3.tmClasses}
                    onChange={(e) => updateField('sheet3', 'tmClasses', e.target.value)}
                    placeholder="예: 플라스틱(50장), 캔(50장), 종이(50장), 배경(40장)"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    2. 연동한 소프트웨어 및 피지컬 플랫폼
                  </label>
                  <input
                    type="text"
                    value={sheets.sheet3.linkedPlatform}
                    onChange={(e) => updateField('sheet3', 'linkedPlatform', e.target.value)}
                    placeholder="예: 엔트리 AI 블록, kfcman.link/robot, scibot, cpm, ponybot"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    3. 1차 테스트 결과 및 발견한 문제점 (오작동·오분류)
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet3.test1Result}
                    onChange={(e) => updateField('sheet3', 'test1Result', e.target.value)}
                    placeholder="시제품을 테스트했을 때 어떤 오류가 발생했나요?"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    4. 개선 방법 (데이터 보강 · 알고리즘 조건 수정)
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet3.test1Fix}
                    onChange={(e) => updateField('sheet3', 'test1Fix', e.target.value)}
                    placeholder="문제를 해결하기 위해 데이터나 코드를 어떻게 고쳤나요?"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-emerald-800">
                    5. 2차 재테스트 결과 (개선 후 성공률)
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet3.test2Result}
                    onChange={(e) => updateField('sheet3', 'test2Result', e.target.value)}
                    placeholder="예: 10번 테스트 중 9번 정확히 작동함!"
                    className="mt-1.5 w-full rounded-xl border border-emerald-300 bg-emerald-50/40 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-indigo-800">
                    6. [사회정서학습 · 자기관리] 오류를 극복하며 느낀 점
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet3.selMindset}
                    onChange={(e) => updateField('sheet3', 'selMindset', e.target.value)}
                    placeholder="어려웠던 순간을 모둠과 함께 어떻게 이겨냈나요?"
                    className="mt-1.5 w-full rounded-xl border border-indigo-200 bg-indigo-50/40 p-3 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* 활동지 4 내용 */}
            {currentTab === 'sheet4' && (
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="block text-xs font-extrabold text-slate-700">
                    1. 우리 모둠의 최종 작품명
                  </label>
                  <input
                    type="text"
                    value={sheets.sheet4.projectTitle}
                    onChange={(e) => updateField('sheet4', 'projectTitle', e.target.value)}
                    placeholder="예: 지구를 지키는 AI 스마트 분리수거함"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    2. 발표 핵심 포인트 (문제 · 알고리즘 · AI 윤리 시연)
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet4.presentationPoints}
                    onChange={(e) => updateField('sheet4', 'presentationPoints', e.target.value)}
                    placeholder="친구들에게 꼭 소개하고 싶은 우리 작품의 장점과 작동 원리"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    3. 동료 평가 피드백 (좋았던 점 &amp; 발전 제안)
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet4.peerFeedback}
                    onChange={(e) => updateField('sheet4', 'peerFeedback', e.target.value)}
                    placeholder="다른 모둠 친구들이 전해주었던 따뜻한 칭찬과 제안"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">
                    4. 자기 성찰 (협업과 AI 문제 해결을 통해 성장한 점)
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet4.selfReflection}
                    onChange={(e) => updateField('sheet4', 'selfReflection', e.target.value)}
                    placeholder="프로젝트 전과 후, 나의 생각과 역량은 어떻게 달라졌나요?"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-emerald-800">
                    5. 나의 SDGs 생활 실천 다짐
                  </label>
                  <textarea
                    rows={3}
                    value={sheets.sheet4.sdgsPledge}
                    onChange={(e) => updateField('sheet4', 'sdgsPledge', e.target.value)}
                    placeholder="교실과 가정에서 매일 실천할 나만의 약속을 적어 보세요."
                    className="mt-1.5 w-full rounded-xl border border-emerald-300 bg-emerald-50/40 p-3 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          /* =========================================================
             과정 중심 평가 루브릭 & 클릭 채점기
             ========================================================= */
          <div className="print-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b-2 border-slate-900 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-indigo-700">
                  <ClipboardCheck className="h-4 w-4" />
                  붙임 자료 · 4개 영역 과정 중심 평가 루브릭
                </p>
                <h3 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
                  문제 정의 · AI 활용 · 협업(SEL) · 발표 평가 채점표
                </h3>
              </div>
              <div className="w-full sm:w-72">
                <label className="block text-xs font-bold text-slate-500">평가 대상 모둠명</label>
                <input
                  type="text"
                  value={rubricGroupName}
                  onChange={(e) => setRubricGroupName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <p className="no-print mt-4 text-xs text-slate-500">
              💡 각 영역의 성취 수준 카드를 클릭하면 총점과 맞춤형 교사 관찰 피드백이 자동으로 계산됩니다.
            </p>

            {/* 루브릭 4개 영역 테이블형 카드 */}
            <div className="mt-5 space-y-4">
              {RUBRIC_CRITERIA.map((criterion) => (
                <div
                  key={criterion.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-base font-extrabold text-slate-900">
                      {criterion.area}
                      <span className="ml-2 text-xs font-semibold text-slate-500">
                        (반영 비율 {criterion.weight}%)
                      </span>
                    </h4>
                    <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-extrabold text-indigo-800">
                      선택 점수: {rubricScores[criterion.id]} / 3점
                    </span>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    {[3, 2, 1].map((level) => {
                      const info = criterion.levels[level];
                      const selected = rubricScores[criterion.id] === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() =>
                            setRubricScores((prev) => ({ ...prev, [criterion.id]: level }))
                          }
                          className={`rounded-xl border p-3.5 text-left transition ${
                            selected
                              ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-extrabold">
                            <span>{info.label}</span>
                            {selected && <CheckCircle2 className="h-4 w-4 text-emerald-300" />}
                          </div>
                          <p
                            className={`mt-1.5 text-xs leading-relaxed ${
                              selected ? 'text-indigo-50' : 'text-slate-600'
                            }`}
                          >
                            {info.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* 자동 합산 점수 및 종합 피드백 */}
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl bg-slate-900 p-5 text-white md:flex-row md:items-center">
              <div>
                <p className="text-xs font-bold text-emerald-300">
                  {rubricGroupName || '평가 대상 모둠'} · 과정 중심 평가 종합 결과
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{rubricFeedback}</p>
              </div>
              <div className="shrink-0 rounded-2xl bg-white/10 px-5 py-3 text-center">
                <p className="text-xs text-slate-300">총점 (12점 만점)</p>
                <p className="text-2xl font-black text-emerald-300">
                  {totalRubricScore}점{' '}
                  <span className="text-sm font-bold text-white">({rubricPercent}%)</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
