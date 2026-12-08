import React, { useState } from 'react';
import {
  Leaf,
  Cpu,
  Menu,
  X,
  Lock,
  Home,
  Lightbulb,
  FileText,
  Camera,
} from 'lucide-react';

/**
 * 상단 고정 네비게이션 바 + 모바일 하단 고정 엄지 퀵바(Bottom Nav) 컴포넌트
 * - PC/태블릿: 상단 가로 메뉴
 * - 모바일(스마트폰): 상단 콤팩트 헤더 + 화면 하단 엄지손가락 5대 핵심 바로가기 바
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

const MOBILE_BOTTOM_LINKS = [
  { href: '#top', label: '홈', icon: Home },
  { href: '#classroom-portal', label: '학급실', icon: Lock },
  { href: '#curriculum', label: '알고리즘', icon: Lightbulb },
  { href: '#worksheets', label: '활동지', icon: FileText },
  { href: '#gallery', label: '활동사진', icon: Camera },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="no-print sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          {/* 좌측 서울문백초등학교 공식 로고 및 AI 중점학교 제목 */}
          <a
            href="#top"
            className="flex min-w-0 items-center gap-2.5 text-slate-900 transition hover:opacity-90"
          >
            <img
              src="/munbaek-logo.jpg"
              alt="서울문백초등학교 로고"
              className="h-7 w-auto shrink-0 object-contain sm:h-9"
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

          {/* 모바일/태블릿 우측 액션 버튼 */}
          <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
            <a
              href="#classroom-portal"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-2 text-[11px] font-extrabold text-white sm:px-3 sm:text-xs"
            >
              <Lock className="h-3.5 w-3.5 text-emerald-300" />
              학급실
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="전체 메뉴 열기 또는 닫기"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* 모바일/태블릿 전체 메뉴 드롭다운 */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-3 py-3 shadow-lg xl:hidden">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl bg-slate-50 px-3 py-3 text-center text-xs font-bold text-slate-700 transition active:scale-95 hover:bg-emerald-50 hover:text-emerald-700 sm:text-sm"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* 모바일 전용 하단 고정 퀵 내비게이션 바 (스마트폰 엄지 터치 최적화) */}
      <nav
        aria-label="모바일 하단 빠른 메뉴"
        className="no-print safe-bottom fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/90 bg-white/95 px-2 pt-1.5 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {MOBILE_BOTTOM_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center rounded-xl py-1.5 text-slate-600 transition active:bg-indigo-50 active:text-indigo-700"
              >
                <Icon className="h-4 w-4" />
                <span className="mt-0.5 text-[10px] font-extrabold">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
