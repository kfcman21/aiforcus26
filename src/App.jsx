import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroAndOverview from './components/HeroAndOverview';
import ClassroomPortal from './components/ClassroomPortal';
import CurriculumSteps from './components/CurriculumSteps';
import PhysicalAndEthicsHub from './components/PhysicalAndEthicsHub';
import ProjectShowcase from './components/ProjectShowcase';
import WorksheetsAndRubric from './components/WorksheetsAndRubric';
import ResultsDashboard from './components/ResultsDashboard';
import ActivityGallery from './components/ActivityGallery';
import GeneralizationHub from './components/GeneralizationHub';
import Footer from './components/Footer';

/**
 * 전체 웹사이트의 메인 조립 컴포넌트(App)입니다.
 * - loggedInTeacher 상태를 공유하여, 학급 운영실에서 로그인한 교사가
 *   운영 성과 대시보드의 실제 수치를 Upstash Redis 클라우드에 바로 반영할 수 있도록 연결합니다.
 */
export default function App() {
  const [activeWorksheetTab, setActiveWorksheetTab] = useState('sheet1');
  const [loggedInTeacher, setLoggedInTeacher] = useState(null);
  // 알고리즘 아이디어 설계 스튜디오 → 활동지 2 자동 연동 상태
  const [importedAlgoIdea, setImportedAlgoIdea] = useState(null);

  const handleExportIdeaToWorksheet = (ideaPayload) => {
    setImportedAlgoIdea({ ...ideaPayload, timestamp: Date.now() });
    setActiveWorksheetTab('sheet2');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />

      <main>
        {/* 1~2장: 비전, 선정 배경, 운영 개요, [그림 8] 학교 특색 사업 운영 도식 */}
        <HeroAndOverview />

        {/* 교사 회원가입 · 활동별 학급 개설 · 학생(참여 코드+번호) 입장 운영실 */}
        <ClassroomPortal onTeacherAuthChange={(teacher) => setLoggedInTeacher(teacher)} />

        {/* 3장: 4단계 10차시 운영 모델 + SDGs 17 탐색기 + 순차·반복·선택 알고리즘 아이디어 설계 스튜디오 */}
        <CurriculumSteps
          onSelectWorksheet={(sheetId) => setActiveWorksheetTab(sheetId)}
          onExportIdeaToWorksheet={handleExportIdeaToWorksheet}
        />

        {/* 피지컬 사이트 4종(robot, scibot, cpm, ponybot) 연계 + AI 윤리 + 사회정서학습(SEL) */}
        <PhysicalAndEthicsHub />

        {/* 주요 작품 3종 인터랙티브 체험 시뮬레이터 */}
        <ProjectShowcase />

        {/* 붙임 자료: 작성·인쇄 가능한 활동지 4종 + 4개 영역 과정 중심 평가 루브릭 채점기 */}
        <WorksheetsAndRubric
          activeTab={activeWorksheetTab}
          onChangeTab={(tabId) => setActiveWorksheetTab(tabId)}
          importedIdea={importedAlgoIdea}
        />

        {/* 운영 결과 및 성과 대시보드 (교사 로그인 시 Upstash Redis 전체 공유 지원) */}
        <ResultsDashboard loggedInTeacher={loggedInTeacher} />

        {/* 서울문백 AI 중점학교 실제 활동사진 갤러리 (학생 얼굴 스티커 초상권 보호 완료) */}
        <ActivityGallery />

        {/* 일반화 및 활용 방안 (저비용 비교 토글 · 자료실 · 지원 네트워크) */}
        <GeneralizationHub />
      </main>

      <Footer />
    </div>
  );
}
