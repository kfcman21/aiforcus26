import React from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  FileCheck2,
  CheckCircle2,
  Users,
  Download,
  Filter,
  BarChart2,
} from 'lucide-react';

/**
 * 교사 전용 학급운영실 통합 대시보드 컴포넌트
 * 1) 전체 개설 학급 · 누적 제출 · 피드백 완료율 KPI 요약 카드 4종
 * 2) 선택 학급 1~30번 출석 번호별 제출·피드백 현황 보드 (클릭 시 해당 번호 필터링)
 * 3) 개설 학급별 제출 건수 비교 막대 그래프
 * 4) 선택 학급 제출 결과 한글 엑셀(CSV) 원클릭 다운로드
 */
export default function ClassroomDashboard({
  classrooms,
  selectedClass,
  submissions,
  allClassCounts,
  selectedNumberFilter,
  onSelectNumberFilter,
  feedbackFilter,
  onChangeFeedbackFilter,
  onExportCsv,
}) {
  // 전체 개설 학급 통계 계산
  const totalClasses = classrooms.length;
  const openClasses = classrooms.filter((c) => c.is_open).length;
  const totalAllSubmissions = Object.values(allClassCounts || {}).reduce(
    (sum, cnt) => sum + cnt,
    0
  );

  // 선택된 학급의 통계 계산
  const uniqueSubmittedNumbers = Array.from(
    new Set(submissions.map((s) => Number(s.studentNumber)))
  );
  const feedbackDoneNumbers = new Set(
    submissions
      .filter((s) => String(s.feedback || '').trim().length > 0)
      .map((s) => Number(s.studentNumber))
  );
  const feedbackDoneCount = submissions.filter(
    (s) => String(s.feedback || '').trim().length > 0
  ).length;
  const feedbackRate =
    submissions.length > 0
      ? Math.round((feedbackDoneCount / submissions.length) * 100)
      : 0;

  // 1~30번까지 출석 번호 그리드 (30번 이상 제출자가 있으면 그 최대 번호까지 자동 확장)
  const maxNumber = Math.max(30, ...uniqueSubmittedNumbers, 30);
  const numberSlots = Array.from({ length: maxNumber }, (_, idx) => idx + 1);

  // 학급별 막대 그래프 최대값 계산
  const maxClassSubCount = Math.max(1, ...Object.values(allClassCounts || { a: 1 }));

  return (
    <div className="space-y-5 rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 via-white to-emerald-50/60 p-5 shadow-sm sm:p-6">
      {/* 대시보드 상단 제목 + CSV 다운로드 버튼 */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-indigo-800">
            <LayoutDashboard className="h-5 w-5" />
            <h3 className="text-base font-extrabold sm:text-lg">
              교사 학급운영실 실시간 대시보드
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            개설된 활동별 학급 현황, 출석 번호별 제출 여부, 교사 피드백 진행률을 한눈에 관리합니다.
          </p>
        </div>

        {selectedClass && (
          <button
            type="button"
            onClick={onExportCsv}
            disabled={submissions.length === 0}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            [{selectedClass.class_name}] 엑셀(CSV) 내보내기
          </button>
        )}
      </div>

      {/* 1) 핵심 지표 KPI 카드 4종 */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">개설 활동 학급</span>
            <FolderKanban className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-slate-900">{totalClasses}개</p>
          <p className="mt-0.5 text-[11px] font-semibold text-emerald-700">
            참여 열림 {openClasses}개 · 마감 {totalClasses - openClasses}개
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">전체 누적 제출</span>
            <FileCheck2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-slate-900">{totalAllSubmissions}건</p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            현재 학급 {submissions.length}건
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">현재 학급 참여 번호</span>
            <Users className="h-4 w-4 text-sky-600" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-slate-900">
            {uniqueSubmittedNumbers.length}명
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            실명 없이 번호 기준 익명 집계
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">교사 피드백 완료율</span>
            <CheckCircle2 className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-1.5 text-2xl font-black text-indigo-700">{feedbackRate}%</p>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              style={{ width: `${feedbackRate}%` }}
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
            />
          </div>
        </div>
      </div>

      {/* 2) 하단 2단 구성: 출석 번호 현황 보드(좌) + 학급별 제출 분포 차트(우) */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* 좌측(7칸): 선택 학급 1~30번 출석 번호 제출 체크 보드 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">
                {selectedClass
                  ? `[${selectedClass.class_name}] 출석 번호별 제출 현황판`
                  : '학급을 선택하면 출석 번호별 현황이 표시됩니다'}
              </h4>
              <p className="text-[11px] text-slate-500">
                번호를 클릭하면 해당 학생의 제출물만 아래에서 빠르게 모아볼 수 있습니다.
              </p>
            </div>

            {selectedNumberFilter !== null && (
              <button
                type="button"
                onClick={() => onSelectNumberFilter(null)}
                className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-600"
              >
                전체 번호 보기
              </button>
            )}
          </div>

          {/* 범례 */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              제출 + 피드백 완료
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
              제출 완료 (피드백 대기)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
              미제출
            </span>
          </div>

          {/* 1~30번 타일 그리드 (모바일 5열 큰 터치 영역 · 태블릿/PC 10열) */}
          <div className="mt-3 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
            {numberSlots.map((num) => {
              const submitted = uniqueSubmittedNumbers.includes(num);
              const hasFeedback = feedbackDoneNumbers.has(num);
              const isSelected = selectedNumberFilter === num;

              let tileStyle =
                'border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-300';
              if (submitted && hasFeedback) {
                tileStyle =
                  'border-emerald-400 bg-emerald-500 text-white font-extrabold hover:bg-emerald-600';
              } else if (submitted) {
                tileStyle =
                  'border-sky-400 bg-sky-500 text-white font-extrabold hover:bg-sky-600';
              }

              return (
                <button
                  key={num}
                  type="button"
                  onClick={() =>
                    onSelectNumberFilter(isSelected ? null : num)
                  }
                  className={`rounded-lg border py-1.5 text-center text-xs transition ${tileStyle} ${
                    isSelected ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                  }`}
                  title={
                    submitted
                      ? `${num}번 학생 제출 완료 (클릭하여 필터링)`
                      : `${num}번 학생 미제출`
                  }
                >
                  {num}
                </button>
              );
            })}
          </div>

          {/* 피드백 상태 빠른 필터 버튼 */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
            <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
              <Filter className="h-3.5 w-3.5" />
              제출물 필터:
            </span>
            {[
              { id: 'all', label: `전체 (${submissions.length})` },
              {
                id: 'pending',
                label: `피드백 대기 (${submissions.length - feedbackDoneCount})`,
              },
              { id: 'done', label: `피드백 완료 (${feedbackDoneCount})` },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => onChangeFeedbackFilter(btn.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition ${
                  feedbackFilter === btn.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* 우측(5칸): 개설 학급별 제출 분포 막대 그래프 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-5">
          <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
            <BarChart2 className="h-4 w-4 text-indigo-600" />
            개설 학급별 제출 현황 비교
          </h4>
          <p className="mt-0.5 text-[11px] text-slate-500">
            활동별로 학생 참여가 얼마나 진행되었는지 비교합니다.
          </p>

          {classrooms.length === 0 ? (
            <p className="mt-6 text-center text-xs text-slate-400">
              학급을 개설하면 활동별 제출 그래프가 여기에 표시됩니다.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {classrooms.slice(0, 6).map((cls) => {
                const count = (allClassCounts && allClassCounts[cls.id]) || 0;
                const widthPct = Math.round((count / maxClassSubCount) * 100);
                const isCurrent = selectedClass?.id === cls.id;
                return (
                  <div key={cls.id}>
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`truncate pr-2 font-bold ${
                          isCurrent ? 'text-indigo-700' : 'text-slate-700'
                        }`}
                      >
                        {cls.class_name}
                        <span className="ml-1 font-normal text-slate-400">
                          ({cls.activity_type.split(':')[0]})
                        </span>
                      </span>
                      <span className="shrink-0 font-extrabold text-slate-900">
                        {count}건
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${count > 0 ? Math.max(8, widthPct) : 0}%` }}
                        className={`h-full rounded-full transition-all duration-500 ${
                          isCurrent
                            ? 'bg-gradient-to-r from-indigo-500 to-emerald-500'
                            : 'bg-slate-400'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
