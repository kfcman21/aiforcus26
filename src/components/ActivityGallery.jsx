import React, { useState } from 'react';
import {
  Camera,
  ShieldCheck,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Calendar,
} from 'lucide-react';

/**
 * 서울문백초등학교 AI 중점학교 현장 활동사진 갤러리 데이터
 * - 모든 학생 얼굴에 초상권 보호용 파스텔 스마일 스티커를 이미지에 영구 합성하여 안전하게 게시합니다.
 */
const ACTIVITY_PHOTOS = [
  {
    id: 'p20',
    category: '교감단 연수',
    date: '2026.10.14',
    title: '경기도교육청미래과학교육원 교감 대상 교원 연수 환영 스크린 (몰입형 교실)',
    desc: '경기도교육청미래과학교육원 주관·(사)한국능률협회 운영 「2026 교감 대상 실행중심 AI·디지털 기반 교육혁신 교원 연수(총 5기)」 선도학교 방문 일정으로 본교 3면 파노라마 몰입형 교실에서 교감단을 맞이했습니다.',
    src: '/photos/photo_20_viceprincipal_welcome.jpg',
    stickerProtected: false,
  },
  {
    id: 'p21',
    category: '교감단 연수',
    date: '2026.10.14',
    title: '서울문백초 AI·융합교육 혁신 비전 특강 (교감단 연수 3기)',
    desc: '박찬규 교사가 ‘디지털 대전환과 미래 교육의 변화’를 주제로 서울문백초등학교의 AI 중점학교 비전 수립 과정과 SDGs·피지컬 AI 교육혁신 전략을 경기도 교감단과 공유하는 현장입니다.',
    src: '/photos/photo_21_viceprincipal_lecture.jpg',
    stickerProtected: false,
  },
  {
    id: 'p22',
    category: '교감단 연수',
    date: '2026.10.14',
    title: 'AI·SW 미래체험실 현장 사례 공유 및 교육혁신 전략 토의',
    desc: '경기도 초·중등 교감 선생님들이 본교 AI·SW 미래체험실 인프라와 3D·피지컬 컴퓨팅 교구 운영 사례를 살펴보며 단위학교 디지털 기반 교육혁신 방안을 함께 논의했습니다.',
    src: '/photos/photo_22_viceprincipal_session.jpg',
    stickerProtected: false,
  },
  {
    id: 'p16',
    category: '코딩 멘토링',
    date: '2026.12.08',
    title: "4·2학년 '삐오' 코딩 멘토링 — 4학년 꼬마 선생님의 명령어 설명",
    desc: "4학년 멘토 학생이 전자칠판 앞에서 언플러그드 코딩 로봇 '삐오(Pio)'의 '앞으로 가기' 버튼 명령어와 미션 해결 방법을 2학년 동생들에게 직접 설명하는 모습입니다.",
    src: '/photos/photo_16_mentoring_1.jpg',
    stickerProtected: true,
  },
  {
    id: 'p17',
    category: '코딩 멘토링',
    date: '2026.12.08',
    title: "나눔과 배움이 자라는 4·2학년 '삐오' 1:1 코딩 멘토링 현장",
    desc: '4학년 선배 멘토와 2학년 후배 멘티가 1:1 짝을 이루어 삐오 로봇과 활동판 위에서 순차·방향 코딩 미션을 함께 해결하며 배움을 나누는 교실 현장입니다.',
    src: '/photos/photo_17_mentoring_2.jpg',
    stickerProtected: true,
  },
  {
    id: 'p18',
    category: '코딩 멘토링',
    date: '2026.12.08',
    title: "삐오(Pio) '길을 찾고 코딩해 보세요' 맞춤형 협력 코칭",
    desc: '4학년 멘토들이 2학년 동생들의 속도에 맞춰 로봇 버튼을 함께 눌러보고 경로를 수정(디버깅)하며 친절하게 코딩 원리를 안내하는 모습입니다.',
    src: '/photos/photo_18_mentoring_3.jpg',
    stickerProtected: true,
  },
  {
    id: 'p19',
    category: '코딩 멘토링',
    date: '2026.12.08',
    title: "눈높이를 맞춘 따뜻한 '운동장 한 바퀴' 삐오 코딩 멘토링",
    desc: '4학년 선배가 2학년 동생 책상 옆에 무릎을 꿇고 눈높이를 맞추며 삐오 로봇의 이동 경로를 함께 설계하는 공감과 배려(SEL)의 현장입니다.',
    src: '/photos/photo_19_mentoring_4.jpg',
    stickerProtected: true,
  },
  {
    id: 'p1',
    category: '공개수업',
    date: '2026.05.22',
    title: 'AI 중점학교 공개수업 (노트북 AI 문제해결 실습)',
    desc: '4~6학년 학생들이 아이뮤즈탭·크롬북을 활용해 데이터를 탐색하고 AI 문제해결 프로젝트를 수행하는 공개수업 현장입니다.',
    src: '/photos/photo_01_openclass_1.jpg',
    stickerProtected: true,
  },
  {
    id: 'p2',
    category: '공개수업',
    date: '2026.06.09',
    title: '전자칠판 연계 4학년 AI·사회 융합 공개수업',
    desc: '사회 교과 단원과 AI·디지털 소양을 융합해 실생활 문제를 함께 탐구하는 학급 공개수업 장면입니다.',
    src: '/photos/photo_02_openclass_2.jpg',
    stickerProtected: true,
  },
  {
    id: 'p3',
    category: '로봇캠프',
    date: '2026.11.15',
    title: '서울문백초등학교 AI 중점학교 로봇 캠프',
    desc: '강당에서 모둠별로 자율주행 로봇 미션을 코딩하고 트랙 주행을 테스트하는 AI 중점학교 로봇 캠프 현장입니다.',
    src: '/photos/photo_07_robot_camp.jpg',
    stickerProtected: true,
  },
  {
    id: 'p4',
    category: '로봇캠프',
    date: '2026.10.27',
    title: '포니봇 메카넘휠 AI 비전 인식 · 자율주행 코딩',
    desc: 'kfcman.link/ponybot 연계 활동으로 정지·안전 표지판을 AI로 인식시켜 메카넘휠 로봇을 제어하는 실습입니다.',
    src: '/photos/photo_06_robot_2.jpg',
    stickerProtected: true,
  },
  {
    id: 'p5',
    category: '로봇캠프',
    date: '2026.07.07',
    title: '4축 로봇팔(라쿤봇) 스마트 분류 원리 탐구',
    desc: 'kfcman.link/cpm 연계 스마트 팩토리·분리배출 자동화 공정의 핵심인 4축 로봇팔 작동 원리를 탐구했습니다.',
    src: '/photos/photo_05_robot_1.jpg',
    stickerProtected: true,
  },
  {
    id: 'p6',
    category: 'AI 정보윤리',
    date: '2026.06.15',
    title: '포용성과 책임을 배우는 AI 정보윤리 수업',
    desc: '사회적 약자를 배려하는 AI 개발과 데이터 공정성, 개인정보 보호 원칙을 토의하는 AI 윤리 연계 수업입니다.',
    src: '/photos/photo_12_ethics_1.jpg',
    stickerProtected: true,
  },
  {
    id: 'p7',
    category: '디지털 리터러시',
    date: '2026.06.08',
    title: '디지털 시민성 체험형 게임 활동',
    desc: '게이미피케이션 콘텐츠를 통해 올바른 디지털 소통 예절과 정보 보안 수칙을 즐겁게 익히는 활동입니다.',
    src: '/photos/photo_08_literacy_1.jpg',
    stickerProtected: false,
  },
  {
    id: 'p8',
    category: '디지털 리터러시',
    date: '2026.10.06',
    title: '퀴즈형 웹 플랫폼 기반 디지털 리터러시 진단·활동',
    desc: '크롬북과 웹 퀴즈 활동을 연계하여 과학·정보 교과 개념과 디지털 리터러시 역량을 점검하는 수업입니다.',
    src: '/photos/photo_09_literacy_2.jpg',
    stickerProtected: true,
  },
  {
    id: 'p9',
    category: '헬로메이플',
    date: '2026.06.29',
    title: '헬로메이플 SW·AI 가상월드 제작 체험',
    desc: '학생들이 직접 월드와 규칙을 설계하며 순차·반복·선택 알고리즘 사고력을 기르는 창작 코딩 활동입니다.',
    src: '/photos/photo_10_maple_1.jpg',
    stickerProtected: false,
  },
  {
    id: 'p10',
    category: '헬로메이플',
    date: '2026.09.11',
    title: '헬로메이플 블록 코딩 알고리즘 구현 실습',
    desc: '조건문과 반복문 블록을 조합하여 스스로 구상한 게임·문제해결 시나리오를 구현하는 실습 장면입니다.',
    src: '/photos/photo_11_maple_2.jpg',
    stickerProtected: false,
  },
  {
    id: 'p11',
    category: '교원연수',
    date: '2026.06.23',
    title: '서울문백 AI 중점학교 교내 교원 역량 강화 연수',
    desc: '담임교사와 정보 담당 교사가 함께 AI 수업 도구와 프로젝트형 교육과정 재구성을 연구하는 교원학습공동체 연수입니다.',
    src: '/photos/photo_03_training_1.jpg',
    stickerProtected: false,
  },
  {
    id: 'p12',
    category: '교원연수',
    date: '2026.10.30',
    title: '컴퓨터실 실습형 AI 에듀테크 교원 연수',
    desc: '모션·비전 인식 등 최신 AI 체험 서비스를 선생님들이 직접 체험하며 수업 적용 방안을 나누는 현장입니다.',
    src: '/photos/photo_04_training_2.jpg',
    stickerProtected: false,
  },
  {
    id: 'p13',
    category: '국제교류',
    date: '2026.11.30',
    title: '대만 교육방문단 AI 중점학교 국제교류 환영식',
    desc: '대만 교직원 방문단을 서울문백초등학교에 초청하여 본교 AI 중점학교 교육과정과 SDGs 미래학교 사례를 공유했습니다.',
    src: '/photos/photo_13_taiwan_welcome.jpg',
    stickerProtected: false,
  },
  {
    id: 'p14',
    category: '국제교류',
    date: '2026.11.30',
    title: '대만 교직원 방문단 라쿤봇(4축 로봇팔) AI 수업 참관',
    desc: '대만 교직원 방문단이 학생들의 피지컬 AI 로봇팔 코딩 및 스마트 분류 실습 수업을 직접 참관하며 국제 수업 교류를 진행했습니다.',
    src: '/photos/photo_14_taiwan_class.jpg',
    stickerProtected: true,
  },
  {
    id: 'p15',
    category: '국제교류',
    date: '2026.11.30',
    title: '대만 교육방문단 AI 미래체험실(몰입형 교실) 견학',
    desc: '서울문백초등학교의 대형 파노라마 몰입형 교실과 미래체험실 인프라를 둘러보며 에듀테크 활용 방안을 나누었습니다.',
    src: '/photos/photo_15_taiwan_immersion.jpg',
    stickerProtected: false,
  },
];

const CATEGORIES = [
  '전체',
  '교감단 연수',
  '코딩 멘토링',
  '국제교류',
  '공개수업',
  '로봇캠프',
  'AI 정보윤리',
  '디지털 리터러시',
  '헬로메이플',
  '교원연수',
];

/**
 * 서울문백초등학교 AI 중점학교 활동사진 갤러리 컴포넌트
 * - 카테고리별 필터링 + 클릭 시 큰 화면 라이트박스 보기 지원
 */
export default function ActivityGallery() {
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredPhotos =
    selectedCategory === '전체'
      ? ACTIVITY_PHOTOS
      : ACTIVITY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const activePhoto = lightboxIdx !== null ? filteredPhotos[lightboxIdx] : null;

  const handlePrev = () => {
    setLightboxIdx((prev) => (prev <= 0 ? filteredPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIdx((prev) => (prev >= filteredPhotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* 상단 헤더 */}
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
              <Camera className="h-3.5 w-3.5" />
              11. 서울문백 AI 중점학교 현장 활동사진 아카이브
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              학생 얼굴 스티커 초상권 보호 완료
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            생생한 AI 중점학교 수업 · 교감단 연수 · 코딩 멘토링 · 국제교류 현장
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            경기도교육청 교감단 선도학교 방문 연수(총 5기), 4·2학년 삐오 코딩 멘토링, 대만 교직원
            국제교류, 공개수업, AI 로봇캠프, AI 정보윤리, 디지털 리터러시, 헬로메이플, 교내
            교원연수까지 서울문백초등학교의 실제 운영 기록입니다. 사진을 클릭하면 크게 확대해 볼 수
            있습니다.
          </p>
        </div>
      </div>

      {/* 카테고리 필터 탭 (모바일 가로 스와이프 최적화) */}
      <div className="no-print no-scrollbar mb-7 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          const count =
            cat === '전체'
              ? ACTIVITY_PHOTOS.length
              : ACTIVITY_PHOTOS.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIdx(null);
              }}
              className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition sm:text-sm ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
              }`}
            >
              {cat} <span className="ml-1 opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* 반응형 사진 카드 그리드 */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPhotos.map((photo, index) => (
          <article
            key={photo.id}
            onClick={() => setLightboxIdx(index)}
            className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            {/* 16:10 썸네일 컨테이너 */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute left-3 top-3 flex items-center gap-1.5">
                <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-sm">
                  {photo.category}
                </span>
                {photo.stickerProtected && (
                  <span className="rounded-full bg-emerald-600/90 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                    초상권 보호
                  </span>
                )}
              </div>
              <div className="absolute bottom-3 right-3 rounded-full bg-black/55 p-2 text-white opacity-0 transition group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </div>
            </div>

            {/* 카드 설명 본문 */}
            <div className="p-5">
              <p className="flex items-center gap-1 text-xs font-semibold text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                {photo.date}
              </p>
              <h3 className="mt-1.5 text-base font-extrabold text-slate-900 group-hover:text-indigo-700">
                {photo.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                {photo.desc}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* 큰 화면 확대 보기(라이트박스) 모달 */}
      {activePhoto && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            {/* 닫기 버튼 */}
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-900/75 p-2 text-white transition hover:bg-rose-600"
              aria-label="닫기"
            >
              <X className="h-5 w-5" />
            </button>

            {/* 이미지 영역 + 좌우 넘기기 버튼 */}
            <div className="relative bg-slate-900">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white transition hover:bg-black/80"
                    aria-label="이전 사진"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white transition hover:bg-black/80"
                    aria-label="다음 사진"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {/* 하단 캡션 */}
            <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-extrabold text-indigo-800">
                    {activePhoto.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">{activePhoto.date}</span>
                </div>
                <h4 className="mt-1 text-lg font-extrabold text-slate-900">
                  {activePhoto.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {activePhoto.desc}
                </p>
              </div>
              <span className="shrink-0 text-xs font-bold text-slate-400">
                {lightboxIdx + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
