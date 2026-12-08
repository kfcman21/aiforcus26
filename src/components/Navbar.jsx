import React, { useState } from 'react';
import { Leaf, Cpu, Menu, X, Lock } from 'lucide-react';

/**
 * 상단 고정 네비게이션 바(Navbar) 컴포넌트
 * - 프로젝트 전체 섹션 이동 + [학급 운영실] 강조 바로가기 버튼 포함
 */
const NAV_LINKS = [
  { href: '#overview', label: '배경 · 개요' },
  { href: '#curriculum', label: '4단계 · 알고리즘' },
  { href: '#physical-ethics', label: '피지컬 · 윤리/SEL' },
  { href: '#showcase', label: '작품 체험' },
  { href: '#worksheets', label: '활동지 · 루브릭' },
  { href: '#results', label: '운영 성과' },
  { href: '#gallery', label: '활동사진' },
  { href: '#generalization', label: '일반화' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* 좌측 서울문백초등학교 공식 로고 및 프로젝트 제목 */}
        <a
          href="#top"
          className="flex items-center gap-3 text-slate-900 transition hover:opacity-90"
        >
          <img
            src="/munbaek-logo.jpg"
            alt="서울문백초등학교 로고"
            className="h-8 w-auto shrink-0 object-contain sm:h-9"
          />
          <div className="hidden h-7 w-px bg-slate-200 sm:block" />
          <div className="hidden leading-tight sm:block">
            <div className="flex items-center gap-1 text-[11px] font-bold text-indigo-700">
              <Cpu className="h-3 w-3 text-indigo-600" />
              <span>AI 중점학교</span>
              <Leaf className="h-3 w-3 text-emerald-600" />
            </div>
            <span className="text-xs font-extrabold tracking-tight text-slate-800">
              SDGs 지속가능 미래학교
            </span>
          </div>
        </a>

        {/* 데스크톱 가로 메뉴 */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="주요 메뉴">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#classroom-portal"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-600"
          >
            <Lock className="h-3.5 w-3.5 text-emerald-300" />
            학급 운영실
          </a>
        </nav>

        {/* 모바일/태블릿 메뉴 토글 */}
        <div className="flex items-center gap-2 xl:hidden">
          <a
            href="#classroom-portal"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-extrabold text-white"
          >
            <Lock className="h-3.5 w-3.5 text-emerald-300" />
            학급 운영실
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="메뉴 열기 또는 닫기"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* 모바일/태블릿 드롭다운 메뉴 */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg xl:hidden">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 px-3 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
