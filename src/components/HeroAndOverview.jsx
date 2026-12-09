import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Users,
  BookOpen,
  Cpu,
  Handshake,
  CheckCircle2,
  Layers,
  Target,
  Lightbulb,
  Info,
  HeartHandshake,
  Camera,
  Calendar,
} from 'lucide-react';
import {
  HERO_METRICS,
  BACKGROUND_PILLARS,
  OVERVIEW_ITEMS,
  OPERATION_DIAGRAM_DATA,
  PIO_MENTORING_SPECIAL_ACTIVITY,
} from '../data/projectData';

/**
 * 히어로 배너 + 프로그램 선정 배경 + 운영 개요 + [그림 8] 학교 특색 사업 운영 도식 컴포넌트
 * 보고서의 1~2장 내용을 시각적이고 인터랙티브하게 표현합니다.
 */
export default function HeroAndOverview() {
  // [그림 8] 운영 도식에서 사용자가 클릭한 항목의 상세 설명을 보여주기 위한 상태입니다.
  const [selectedNode, setSelectedNode] = useState({
    label: '항목을 클릭해 상세 역할을 확인해 보세요',
    desc: '아래 운영 도식의 기반 인프라, 교육과정 연계, 확산 성과 카드를 클릭하면 각 요소가 프로젝트에서 어떤 역할을 담당하는지 자세히 볼 수 있습니다.',
  });

  // 운영 개요 카드별 아이콘 매핑
  const overviewIcons = {
    target: Users,
    curriculum: BookOpen,
    resources: Cpu,
    operation: Handshake,
  };

  // 히어로 핵심 수치 카드별 강조 색상 스타일
  const metricStyles = {
    emerald: 'border-emerald-200 bg-emerald-50/70 text-emerald-700',
    indigo: 'border-indigo-200 bg-indigo-50/70 text-indigo-700',
    sky: 'border-sky-200 bg-sky-50/70 text-sky-700',
    amber: 'border-amber-200 bg-amber-50/70 text-amber-700',
  };

  return (
    <div id="top">
      {/* =========================================================
          1. 히어로 배너 섹션 (프로젝트 비전 & 핵심 수치)
         ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-indigo-950 py-12 text-white sm:py-24">
        {/* 은은한 배경 장식 원형 그라데이션 */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 서울문백초등학교 공식 로고 배지 + AI 중점학교 핵심 배지 모음 */}
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-1.5 shadow-md">
              <img
                src="/munbaek-logo.jpg"
                alt="서울문백초등학교 로고"
                className="h-7 w-auto object-contain sm:h-8"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300/70 bg-indigo-500/35 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              AI 중점학교
            </span>
            <span className="inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
              AI·IoT 선도학교 (2023~2025)
            </span>
            <span className="inline-flex items-center rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200">
              혁신학교 (2017~)
            </span>
            <span className="inline-flex items-center rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-200">
              2022 개정 교육과정 연계
            </span>
          </div>

          {/* 메인 타이틀 */}
          <div className="max-w-4xl">
            <p className="text-sm font-bold tracking-wider text-indigo-300 sm:text-base">
              서울문백초등학교 AI 중점학교 · SDGs 실천 특색 프로젝트
            </p>
            <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              AI 중점학교가 만드는
              <span className="bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                {' '}지속가능한 미래학교
              </span>
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              AI를 단순히 배우는 대상에서{' '}
              <strong className="font-semibold text-white">실생활 문제를 해결하는 도구</strong>로
              전환하는 서울문백초등학교 AI 중점학교 핵심 모델입니다. 4~6학년 학생들이
              지속가능발전목표(SDGs)를 주제로 학교와 마을의 실제 환경·에너지 문제를 발견하고,
              데이터·AI 알고리즘·피지컬 컴퓨팅 융합으로 직접 해법을 만들어갑니다.
            </p>
          </div>

          {/* 바로가기 행동 버튼 (모바일 터치 최적화) */}
          <div className="no-print mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
            <a
              href="#classroom-portal"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 sm:w-auto"
            >
              교사 · 학생 학급운영실 바로가기
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#aiclass-live"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-300/40 bg-indigo-500/25 px-5 py-3.5 text-sm font-extrabold text-white backdrop-blur transition hover:bg-indigo-500/40 sm:w-auto"
            >
              서울문백초 AI융합교실 라이브 보기 ↓
            </a>
            <a
              href="#diagram"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
            >
              학교 특색 사업 운영 도식 보기
            </a>
          </div>

          {/* 핵심 수치 4종 카드 */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition hover:bg-white/15"
              >
                <p className="text-xs font-medium text-slate-300">{metric.label}</p>
                <p className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-emerald-200/90">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          2. 프로그램 선정 배경 (As-Is 한계 → To-Be 해결 방향)
         ========================================================= */}
      <section id="overview" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <Target className="h-3.5 w-3.5" />
            01. 프로그램 선정 배경
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            도구 활용을 넘어, AI 중점학교 실생활 문제 해결 교육으로
          </h2>
          <p className="mt-2 text-slate-600">
            서울문백초등학교가 축적해 온 AI·IoT 선도학교, 미래체험실, 혁신학교 역량을 2022 개정
            교육과정과 결합하여 AI 중점학교 대표 SDGs 실천 프로젝트로 발전시켰습니다.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {BACKGROUND_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                    {pillar.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">{pillar.period}</span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">{pillar.title}</h3>

                {/* 기존 한계 (As-Is) */}
                <div className="mt-4 rounded-xl bg-slate-50 p-3.5">
                  <p className="text-xs font-bold text-slate-500">기존 현황 및 한계 (As-Is)</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{pillar.asIs}</p>
                </div>

                {/* 개선 방향 (To-Be) */}
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                  <p className="flex items-center gap-1 text-xs font-bold text-emerald-800">
                    <Lightbulb className="h-3.5 w-3.5" />
                    프로젝트 전환 방향 (To-Be)
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-emerald-950">
                    {pillar.toBe}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* =========================================================
            3. 운영 개요 4대 핵심 영역
           ========================================================= */}
        <div className="mt-20">
          <div className="mb-8 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
              <Layers className="h-3.5 w-3.5" />
              02. 운영 개요
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              교육과정 · 공간 · 에듀테크 · 협력 지도의 유기적 결합
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {OVERVIEW_ITEMS.map((item) => {
              const IconComponent = overviewIcons[item.key] || Layers;
              return (
                <div
                  key={item.key}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                      <p className="mt-0.5 text-sm font-semibold text-emerald-700">
                        {item.summary}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {item.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. [그림 8] 학교 특색 사업 운영 도식 (인터랙티브 다이어그램)
         ========================================================= */}
      <section id="diagram" className="border-y border-slate-200 bg-slate-100/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                붙임 [그림 8] 시각화
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                학교 특색 사업 운영 도식
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                학교 기반 역량 → 교육과정 재구성 → 4단계 10차시 프로젝트 → 성과 공유 및 일반화로
                이어지는 전체 선순환 구조입니다. (각 카드를 클릭해 상세 설명을 확인하세요!)
              </p>
            </div>
          </div>

          {/* 도식 본체: 4단 흐름 구조 */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* 열 1: 학교 기반 인프라 (3칸) */}
              <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-3">
                <div className="mb-3 text-center text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  ① 학교 기반 인프라
                </div>
                <div className="flex flex-1 flex-col justify-center gap-2.5">
                  {OPERATION_DIAGRAM_DATA.foundation.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNode(node)}
                      className={`rounded-xl border p-3 text-left text-sm font-bold transition ${
                        selectedNode.label === node.label
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40'
                      }`}
                    >
                      {node.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 열 2: 교육과정 연계 (3칸) */}
              <div className="flex flex-col rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 lg:col-span-3">
                <div className="mb-3 text-center text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  ② 교육과정 재구성
                </div>
                <div className="flex flex-1 flex-col justify-center gap-2.5">
                  {OPERATION_DIAGRAM_DATA.curriculum.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() =>
                        setSelectedNode({
                          label: `${node.label} (${node.sub})`,
                          desc: node.desc,
                        })
                      }
                      className={`rounded-xl border p-3 text-left transition ${
                        selectedNode.label === `${node.label} (${node.sub})`
                          ? 'border-indigo-500 bg-indigo-100 text-indigo-950 ring-2 ring-indigo-200'
                          : 'border-indigo-100 bg-white text-slate-800 hover:border-indigo-300'
                      }`}
                    >
                      <div className="text-sm font-extrabold">{node.label}</div>
                      <div className="mt-0.5 text-xs font-medium text-indigo-700">{node.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 열 3: 4단계 10차시 핵심 프로젝트 (3칸) */}
              <div className="flex flex-col rounded-2xl border border-emerald-300 bg-gradient-to-b from-emerald-50 to-teal-50 p-4 lg:col-span-3">
                <div className="mb-3 text-center text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  ③ 4단계 10차시 프로젝트
                </div>
                <div className="flex flex-1 flex-col justify-center gap-2">
                  {OPERATION_DIAGRAM_DATA.process.map((proc, index) => (
                    <div
                      key={proc.step}
                      className="flex items-center justify-between rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 shadow-sm"
                    >
                      <div>
                        <span className="text-xs font-bold text-emerald-600">{proc.step}</span>
                        <span className="ml-1.5 text-sm font-extrabold text-slate-900">
                          {proc.title}
                        </span>
                      </div>
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                        {proc.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-lg bg-emerald-700 px-3 py-1.5 text-center text-xs font-bold text-white">
                  과정 중심 평가 루브릭 (4개 영역)
                </div>
              </div>

              {/* 열 4: 심화·공유·일반화 (3칸) */}
              <div className="flex flex-col rounded-2xl border border-amber-200 bg-amber-50/50 p-4 lg:col-span-3">
                <div className="mb-3 text-center text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  ④ 심화 · 공유 · 확산
                </div>
                <div className="flex flex-1 flex-col justify-center gap-2.5">
                  {OPERATION_DIAGRAM_DATA.outcomes.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNode(node)}
                      className={`rounded-xl border p-3 text-left text-sm font-bold transition ${
                        selectedNode.label === node.label
                          ? 'border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-200'
                          : 'border-amber-100 bg-white text-slate-800 hover:border-amber-300'
                      }`}
                    >
                      {node.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 선택한 도식 노드 상세 안내 패널 */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white sm:p-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-extrabold text-emerald-300">{selectedNode.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{selectedNode.desc}</p>
              </div>
            </div>
          </div>

          {/* =========================================================
              5. AI 중점학교 특색 추가 활동: 4·2학년 '삐오' 코딩 멘토링
             ========================================================= */}
          <div
            id="special-mentoring"
            className="mt-10 overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-sm"
          >
            {/* 상단 헤더 + 공식 타이틀 배너 */}
            <div className="grid items-center gap-6 bg-gradient-to-br from-amber-50/90 via-white to-sky-50/70 p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                    <HeartHandshake className="h-3.5 w-3.5 text-amber-700" />
                    {PIO_MENTORING_SPECIAL_ACTIVITY.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200">
                    <Calendar className="h-3 w-3 text-indigo-600" />
                    {PIO_MENTORING_SPECIAL_ACTIVITY.date}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  {PIO_MENTORING_SPECIAL_ACTIVITY.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {PIO_MENTORING_SPECIAL_ACTIVITY.summary}
                </p>

                {/* 핵심 운영 정보 태그 */}
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-indigo-800">
                    👥 대상: {PIO_MENTORING_SPECIAL_ACTIVITY.target}
                  </span>
                  <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800">
                    🤖 교구: {PIO_MENTORING_SPECIAL_ACTIVITY.tool}
                  </span>
                </div>
              </div>

              {/* 대표 배너 이미지 */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-amber-200/80 bg-white shadow-md">
                  <img
                    src={PIO_MENTORING_SPECIAL_ACTIVITY.bannerSrc}
                    alt={PIO_MENTORING_SPECIAL_ACTIVITY.title}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 중단: 3단계 멘토링 운영 흐름 */}
            <div className="border-t border-slate-100 p-6 sm:p-8">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h4 className="text-base font-extrabold text-slate-900">
                  특색 추가 활동 운영 과정 (3단계 나눔·배움 멘토링)
                </h4>
                <a
                  href="#gallery"
                  className="no-print inline-flex items-center gap-1.5 self-start rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-extrabold text-indigo-700 transition hover:bg-indigo-600 hover:text-white sm:self-auto"
                >
                  <Camera className="h-3.5 w-3.5" />
                  삐오 코딩 멘토링 현장사진 보기
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {PIO_MENTORING_SPECIAL_ACTIVITY.phases.map((phase) => (
                  <div
                    key={phase.step}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-amber-300 hover:bg-amber-50/30"
                  >
                    <span className="inline-block rounded-lg bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900">
                      {phase.step}
                    </span>
                    <h5 className="mt-2.5 text-sm font-extrabold text-slate-900">{phase.title}</h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{phase.desc}</p>
                  </div>
                ))}
              </div>

              {/* 하단: 교육적 의의 및 기대 효과 3가지 */}
              <div className="mt-5 grid gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 sm:p-5 md:grid-cols-3">
                {PIO_MENTORING_SPECIAL_ACTIVITY.highlights.map((item) => (
                  <div key={item.label} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-xs font-extrabold text-emerald-950">{item.label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
