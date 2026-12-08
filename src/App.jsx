import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroAndOverview from './components/HeroAndOverview';
import ClassroomPortal from './components/ClassroomPortal';
import CurriculumSteps from './components/CurriculumSteps';
import PhysicalAndEthicsHub from './components/PhysicalAndEthicsHub';
import ProjectShowcase from './components/ProjectShowcase';
import WorksheetsAndRubric from './components/WorksheetsAndRubric';
import ResultsDashboard from './components/ResultsDashboard';
import GeneralizationHub from './components/GeneralizationHub';
import Footer from './components/Footer';

/**
 * 전체 웹사이트의 메인 조립 컴포넌트(App)입니다.
 * 1) 상단 네비게이션 (Navbar)
 * 2) 히어로 배너 · 선정 배경 · 운영 개요 · [그림 8] 특색 사업 도식 (HeroAndOverview)
 * 3) 교사 회원가입 · 활동별 학급 개설 · 학생 코드+번호 참여 포털 (ClassroomPortal)
 * 4) 4단계 10차시 수업 모델 · SDGs 17 탐색기 · SDGs×알고리즘(순차·반복·선택) 체험관 (CurriculumSteps)
 * 5) 기존 피지컬 사이트 4종(robot·scibot·cpm·ponybot) 연계 · AI 윤리 · 사회정서학습(SEL) (PhysicalAndEthicsHub)
 * 6) 주요 작품 3종 인터랙티브 웹 시뮬레이터 (ProjectShowcase)
 * 7) 작성·자동저장·A4 인쇄 활동지 4종 & 과정 중심 평가 루브릭 채점기 (WorksheetsAndRubric)
 * 8) 수치 편집 가능한 운영 성과 대시보드 (ResultsDashboard)
 * 9) 일반화 및 활용 방안 허브 (GeneralizationHub)
 * 10) 하단 푸터 및 개인정보 보호 안내 (Footer)
 */
export default function App() {
  const [activeWorksheetTab, setActiveWorksheetTab] = useState('sheet1');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />

      <main>
        {/* 1~2장: 비전, 선정 배경, 운영 개요, [그림 8] 학교 특색 사업 운영 도식 */}
        <HeroAndOverview />

        {/* 교사 회원가입 · 활동별 학급 개설 · 학생(참여 코드+번호) 입장 운영실 */}
        <ClassroomPortal />

        {/* 3장: 4단계 10차시 운영 모델 + SDGs 17 탐색기 + 순차·반복·선택 알고리즘 체험관 */}
        <CurriculumSteps onSelectWorksheet={(sheetId) => setActiveWorksheetTab(sheetId)} />

        {/* 피지컬 사이트 4종(robot, scibot, cpm, ponybot) 연계 + AI 윤리 + 사회정서학습(SEL) */}
        <PhysicalAndEthicsHub />

        {/* 주요 작품 3종 인터랙티브 체험 시뮬레이터 */}
        <ProjectShowcase />

        {/* 붙임 자료: 작성·인쇄 가능한 활동지 4종 + 4개 영역 과정 중심 평가 루브릭 채점기 */}
        <WorksheetsAndRubric
          activeTab={activeWorksheetTab}
          onChangeTab={(tabId) => setActiveWorksheetTab(tabId)}
        />

        {/* 운영 결과 및 성과 대시보드 (선생님 실제 수치 편집 모드 지원) */}
        <ResultsDashboard />

        {/* 일반화 및 활용 방안 (저비용 비교 토글 · 자료실 · 지원 네트워크) */}
        <GeneralizationHub />
      </main>

      <Footer />
    </div>
  );
}
