import React, { useState } from 'react';
import {
  Share2,
  Package,
  Laptop,
  BookOpenCheck,
  Video,
  CheckCircle2,
  Users,
  Printer,
} from 'lucide-react';

/**
 * 일반화 및 활용 방안 허브 컴포넌트
 * - 표준 운영 모델 자료집 보급 안내
 * - 학교 여건별 적용 비교 토글 (메이커 교구 보유교 Full 모델 vs 교구 부족교 저비용 무료 SW 모델)
 * - 메이커거점센터 교구 대여 & 남부 AI 중점학교 교원학습공동체 컨설팅 안내
 * - 수업 동영상 및 성과 공유회(11월)·교육청 워크숍 공유 영역
 */
export default function GeneralizationHub() {
  // 'lowcost' (저비용 무료 SW 모델) | 'full' (교구 보유교 Full 모델)
  const [schoolMode, setSchoolMode] = useState('lowcost');

  const modeDetails = {
    lowcost: {
      title: 'AI 중점학교 SW 중심 모델 (교구가 부족한 학교 추천)',
      subtitle: '태블릿과 무료 AI 웹 도구만으로 1~2단계 및 소프트웨어 시제품 중심 운영',
      cost: '추가 예산 0원 (기존 학교 태블릿·크롬북 활용)',
      steps: [
        '1단계(문제 인식): SDGs 17 탐색 + kfcman.link/scibot 가상 시뮬레이션 측정 + 활동지 1',
        '2단계(솔루션 설계): sen스쿨 연계 AI 서비스 + 순차·반복·선택 알고리즘 설계 + 활동지 2',
        '3단계(제작·실행): Teachable Machine(무료) + 엔트리 AI 블록(무료)으로 화면 알림·음성 출력 SW 시제품 제작',
        '4단계(발표·공유): 태블릿 시연 발표회 + 과정 중심 평가 루브릭 + 활동지 4',
      ],
    },
    full: {
      title: 'AI 중점학교 피지컬 AI Full 모델 (교구 보유·대여교)',
      subtitle: 'AI 모델과 피지컬 컴퓨팅 보드·센서·로봇을 완전 연동한 실물 시제품 제작',
      cost: '본교 교구 활용 또는 AI 중점학교 교구 대여 신청',
      steps: [
        '1단계(문제 인식): SciBot 실물 브리지 센서 측정(온도·빛·소리·거리) + 현장 관찰 데이터 수집',
        '2단계(솔루션 설계): kfcman.link/cpm 좌표·로봇 협동 알고리즘 설계 + 입출력 회로 설계도',
        '3단계(제작·실행): Teachable Machine + 엔트리/피지컬 보드·햄스터S·포니봇 연동 실물 시제품 제작·개선',
        '4단계(발표·공유): 실물 작동 부스 시연 + AI 중점학교 동아리 심화 + 11월 성과 공유회 전시',
      ],
    },
  };

  const currentMode = modeDetails[schoolMode];

  return (
    <section
      id="generalization"
      className="border-t border-slate-200 bg-slate-100/70 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <Share2 className="h-3.5 w-3.5" />
            10. 일반화 및 활용 방안
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            어떤 학교에서도 바로 적용할 수 있는 표준 확산 모델
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            학교자율시간 또는 실과(정보) 단원에 즉시 도입할 수 있도록 자료집 보급, 저비용 SW
            대안 모델, 교구 대여 및 교원학습공동체 컨설팅을 함께 지원합니다.
          </p>
        </div>

        {/* 1) 학교 여건별 적용 비교 토글 카드 */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">
                우리 학교 교구 여건에 맞는 운영 모델 선택하기
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                버튼을 눌러 교구 보유 여부에 따른 4단계 적용 방식을 비교해 보세요.
              </p>
            </div>
            <div className="grid w-full grid-cols-2 rounded-2xl bg-slate-100 p-1.5 md:inline-flex md:w-auto">
              <button
                type="button"
                onClick={() => setSchoolMode('lowcost')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold transition sm:px-4 ${
                  schoolMode === 'lowcost'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Laptop className="h-4 w-4 shrink-0" />
                <span>저비용 무료 SW</span>
              </button>
              <button
                type="button"
                onClick={() => setSchoolMode('full')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold transition sm:px-4 ${
                  schoolMode === 'full'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Package className="h-4 w-4 shrink-0" />
                <span>피지컬 AI Full</span>
              </button>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-lg font-extrabold text-slate-900">{currentMode.title}</h4>
                <p className="mt-0.5 text-sm text-slate-600">{currentMode.subtitle}</p>
              </div>
              <span className="rounded-xl bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
                {currentMode.cost}
              </span>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {currentMode.steps.map((stepText) => (
                <div
                  key={stepText}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{stepText}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2) 일반화 3대 지원 축 카드 */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <BookOpenCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-slate-900">표준 운영 모델 자료집 보급</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              문제 인식–솔루션 설계–제작·실행–발표 4단계 10차시 표준 모델과 활동지 4종, 4개 영역
              과정 중심 평가 루브릭을 자료집으로 정리해 관내 학교에 공유합니다.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:bg-emerald-600 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              전체 운영 안내 인쇄하기
            </button>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-slate-900">AI 중점학교 교구 · 인적 지원 네트워크</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              <strong>남부 AI 중점학교 교원학습공동체</strong>를 중심으로 수업 공개와 상호
              컨설팅을 주도하며, 본교 미래체험실의 <strong>피지컬 AI 교구 대여</strong>를 통해
              관내 학교의 AI 교육 확산을 지원합니다.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                #남부AI중점학교
              </span>
              <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                #피지컬AI교구대여
              </span>
              <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                #수업공개컨설팅
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Video className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-slate-900">수업 동영상 · 운영 사례 공유</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              4단계 실제 수업 장면과 학생 작품 시연 동영상, 운영 사례를{' '}
              <strong>성과 공유회(11월)</strong> 및 <strong>교육청 워크숍</strong>에서 공유하며,
              관련 수업 동영상은 별도 제출 자료와 연계됩니다.
            </p>
            <div className="mt-4 rounded-xl border border-dashed border-amber-300 bg-amber-50/70 px-3.5 py-2.5 text-xs font-semibold text-amber-900">
              🎬 성과 공유회(11월) 전시작 5점 &amp; 수업 사례 동영상 아카이브 연계 구역
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
