import React from 'react';
import { ShieldCheck, Leaf } from 'lucide-react';

/**
 * 하단 푸터(Footer) 컴포넌트
 * - 프로젝트 출처 및 개인정보 보호 안내(브라우저 로컬 저장 원칙)를 표시합니다.
 */
export default function Footer() {
  return (
    <footer className="no-print border-t border-slate-200 bg-slate-900 pb-24 pt-10 text-slate-300 lg:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-white">
              <div className="inline-flex items-center rounded-lg bg-white px-2.5 py-1 shadow-sm">
                <img
                  src="/munbaek-logo.jpg"
                  alt="서울문백초등학교 로고"
                  className="h-6 w-auto object-contain"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <Leaf className="h-4 w-4 text-emerald-400" />
                <span className="font-extrabold">
                  서울문백초등학교 AI 중점학교 · SDGs 실천 지속가능한 미래학교
                </span>
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              AI 중점학교 · AI·IoT 선도학교 · 혁신학교 연계 4단계 10차시 AI 융합 프로젝트 웹 플랫폼
              {' · '}
              <a
                href="https://kfcman.link/aiclass/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-300 underline decoration-emerald-400/50 underline-offset-2 hover:text-emerald-200"
              >
                서울문백초 AI융합교실 (kfcman.link/aiclass) ↗
              </a>
            </p>
          </div>

          {/* 보안 및 개인정보 보호 안내 배지 */}
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-xs text-slate-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-bold text-white">개인정보 보호 원칙 준수</p>
              <p className="mt-0.5 text-slate-400">
                활동지 및 성과 입력 데이터는 외부 서버로 전송되지 않으며, 현재 기기 브라우저에만
                안전하게 저장됩니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
