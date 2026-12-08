import React, { useState } from 'react';
import {
  Recycle,
  Sprout,
  Zap,
  Camera,
  Droplets,
  Lightbulb,
  Wind,
  Tv,
  Users,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

/**
 * 주요 작품 3종 인터랙티브 웹 시뮬레이터 컴포넌트
 * 1) 스마트 분리수거함 (Teachable Machine 이미지 분류 + 선택 구조)
 * 2) 스마트 화분 (토양 수분 센서 슬라이더 + 자동 급수 펌프)
 * 3) 교실 에너지 모니터링 장치 (기기별 소비전력 + 빈 교실 절전 경고 + 탄소 배출량)
 */

// 1번 시뮬레이터용 쓰레기 샘플 데이터
const TRASH_SAMPLES = [
  {
    id: 'plastic',
    name: '투명 페트병',
    emoji: '🧴',
    scores: { 플라스틱: 94, 캔: 3, 종이: 2, 일반: 1 },
    bin: '플라스틱 분리수거함',
    tip: '라벨을 떼고 찌그러뜨려 배출하면 재활용률이 높아져요!',
  },
  {
    id: 'can',
    name: '알루미늄 음료캔',
    emoji: '🥫',
    scores: { 플라스틱: 4, 캔: 92, 종이: 2, 일반: 2 },
    bin: '캔·고철 분리수거함',
    tip: '내용물을 깨끗이 비우고 밟아 부피를 줄여 배출해요!',
  },
  {
    id: 'paper',
    name: '깨끗한 종이 상자',
    emoji: '📦',
    scores: { 플라스틱: 2, 캔: 1, 종이: 91, 일반: 6 },
    bin: '종이류 분리수거함',
    tip: '테이프와 송장을 제거하고 펼쳐서 배출해요!',
  },
  {
    id: 'ambiguous',
    name: '오염된 컵 (AI 혼동 사례)',
    emoji: '🥤',
    scores: { 플라스틱: 48, 캔: 8, 종이: 34, 일반: 10 },
    bin: '신뢰도 85% 미만 → 사람이 직접 확인!',
    tip: 'AI 윤리 안전장치 작동! 신뢰도가 낮아 뚜껑을 열지 않고 학생에게 확인을 요청합니다.',
  },
];

export default function ProjectShowcase() {
  // 시뮬레이터 1: 스마트 분리수거함 상태
  const [selectedTrash, setSelectedTrash] = useState(TRASH_SAMPLES[0]);

  // 시뮬레이터 2: 스마트 화분 토양 수분 상태 (0~100%)
  const [moisture, setMoisture] = useState(24);

  // 시뮬레이터 3: 교실 에너지 모니터링 가전 스위치 상태
  const [devices, setDevices] = useState({
    lights: true, // 교실 LED 조명 (320W)
    ac: true, // 냉난방기 (1200W)
    board: true, // 전자칠판/TV (280W)
    purifier: false, // 공기청정기 (90W)
  });
  const [classroomOccupied, setClassroomOccupied] = useState(true);

  // 분리수거함 최고 확률 계산 (선택 구조: 85% 이상일 때만 자동 열림)
  const topScore = Math.max(...Object.values(selectedTrash.scores));
  const isConfident = topScore >= 85;

  // 화분 상태 판정 (선택 구조)
  const plantStatus =
    moisture < 30
      ? {
          state: '건조함 — 자동 워터펌프 작동 중 💧',
          badge: 'bg-rose-100 text-rose-800',
          led: 'bg-rose-500 shadow-rose-400',
          pumpOn: true,
        }
      : moisture <= 70
      ? {
          state: '적정 수분 — 식물이 건강하게 자라고 있어요 🌿',
          badge: 'bg-emerald-100 text-emerald-800',
          led: 'bg-emerald-500 shadow-emerald-400',
          pumpOn: false,
        }
      : {
          state: '과습 주의 — 급수를 중단하고 환기해 주세요 💨',
          badge: 'bg-sky-100 text-sky-800',
          led: 'bg-sky-500 shadow-sky-400',
          pumpOn: false,
        };

  // 에너지 모니터링 소비전력(W) 및 시간당 탄소 배출량(g CO₂) 계산
  const totalWatts =
    (devices.lights ? 320 : 0) +
    (devices.ac ? 1200 : 0) +
    (devices.board ? 280 : 0) +
    (devices.purifier ? 90 : 0);
  // 한국 전력 배출계수(약 0.459 kg CO₂/kWh) 기준 시간당 g 환산
  const co2PerHour = Math.round((totalWatts / 1000) * 459);
  const emptyRoomWaste = !classroomOccupied && totalWatts > 0;

  const energyGrade =
    emptyRoomWaste || totalWatts >= 1500
      ? { label: '적색 경고 (절전 필요!)', color: 'bg-rose-500', text: 'text-rose-700', bg: 'bg-rose-50 border-rose-200' }
      : totalWatts >= 700
      ? { label: '황색 주의 (보통 사용)', color: 'bg-amber-400', text: 'text-amber-800', bg: 'bg-amber-50 border-amber-200' }
      : { label: '녹색 양호 (절전 우수 교실)', color: 'bg-emerald-500', text: 'text-emerald-800', bg: 'bg-emerald-50 border-emerald-200' };

  const toggleDevice = (key) => {
    setDevices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="showcase" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
          07. 주요 작품 인터랙티브 체험관
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          학생들이 만든 대표 AI 메이커 작품 3종 직접 체험하기
        </h2>
        <p className="mt-2 text-slate-600">
          모둠 프로젝트 작품 10점 중 성과 공유회(11월) 대표 전시작 3종의 작동 원리를
          웹 시뮬레이터로 직접 조작해 볼 수 있습니다.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* =====================================================
            작품 1: 스마트 분리수거함
           ===================================================== */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
                <Recycle className="h-3.5 w-3.5" />
                SDG 12 · 스마트 분리수거함
              </span>
              <Camera className="h-5 w-5 text-slate-400" />
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              AI 쓰레기 인식 분리수거함
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Teachable Machine으로 학습한 이미지 모델이 쓰레기 종류를 분류하고 서보모터로
              알맞은 뚜껑을 열어줍니다.
            </p>

            {/* 샘플 쓰레기 선택 버튼 */}
            <div className="mt-4">
              <p className="text-xs font-bold text-slate-700">카메라에 비출 쓰레기를 선택하세요:</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {TRASH_SAMPLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTrash(item)}
                    className={`rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition ${
                      selectedTrash.id === item.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="mr-1">{item.emoji}</span>
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* AI 신뢰도(%) 막대 그래프 */}
            <div className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-3.5">
              <p className="text-[11px] font-extrabold text-slate-500">
                Teachable Machine 분류 예측 결과
              </p>
              {Object.entries(selectedTrash.scores).map(([label, score]) => (
                <div key={label} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{label}</span>
                    <span>{score}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      style={{ width: `${score}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        score >= 85
                          ? 'bg-emerald-500'
                          : score >= 30
                          ? 'bg-amber-400'
                          : 'bg-slate-400'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 선택 알고리즘 작동 결과 */}
          <div
            className={`mt-4 rounded-2xl border p-3.5 text-xs ${
              isConfident
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <div className="flex items-center gap-1.5 font-extrabold">
              {isConfident ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-amber-600" />
              )}
              <span>
                {isConfident
                  ? `[서보모터 열림] ${selectedTrash.bin}`
                  : selectedTrash.bin}
              </span>
            </div>
            <p className="mt-1 leading-relaxed opacity-90">{selectedTrash.tip}</p>
          </div>
        </div>

        {/* =====================================================
            작품 2: 스마트 화분
           ===================================================== */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                <Sprout className="h-3.5 w-3.5" />
                SDG 15 · 스마트 화분
              </span>
              <Droplets className="h-5 w-5 text-sky-500" />
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              토양 수분 감지 자동 급수 화분
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              토양 수분 센서가 흙의 습도를 반복 측정하고, 30% 미만일 때만 워터펌프를 작동시켜
              물을 절약하면서 식물을 돌봅니다.
            </p>

            {/* 화분 상태 시각화 박스 */}
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50 to-emerald-50/60 p-5 text-center">
              <div className="flex items-center gap-2">
                <span className={`h-3.5 w-3.5 rounded-full shadow-md ${plantStatus.led}`} />
                <span className="text-xs font-extrabold text-slate-600">상태 LED</span>
              </div>
              <div className="my-3 text-5xl">
                {moisture < 30 ? '🥀' : moisture <= 70 ? '🪴' : '💦🪴'}
              </div>
              <div className="text-2xl font-black text-slate-900">토양 수분 {moisture}%</div>
              <span className={`mt-2 rounded-full px-3 py-1 text-xs font-extrabold ${plantStatus.badge}`}>
                {plantStatus.state}
              </span>
            </div>

            {/* 토양 수분 슬라이더 조작 */}
            <div className="mt-5">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <label htmlFor="moisture-slider">토양 수분 센서값 조절</label>
                <span className="text-emerald-700">급수 기준: 30% 미만</span>
              </div>
              <input
                id="moisture-slider"
                type="range"
                min="0"
                max="100"
                value={moisture}
                onChange={(e) => setMoisture(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600"
              />
              <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                <span>0% (매우 건조)</span>
                <span>50% (적정)</span>
                <span>100% (과습)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
            <span className="font-bold text-slate-600">워터펌프 출력 상태</span>
            <span
              className={`rounded-lg px-2.5 py-1 font-extrabold ${
                plantStatus.pumpOn
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {plantStatus.pumpOn ? 'ON (3초 자동 급수)' : 'OFF (대기 중)'}
            </span>
          </div>
        </div>

        {/* =====================================================
            작품 3: 교실 에너지 모니터링 장치
           ===================================================== */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-800">
                <Zap className="h-3.5 w-3.5" />
                SDG 7 · 에너지 모니터링
              </span>
              <span className={`h-3.5 w-3.5 rounded-full ${energyGrade.color}`} />
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              교실 전력 · 탄소 모니터링 장치
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              교실 전자기기 전력 사용량과 빈 교실 여부를 감지해 실시간 탄소 배출량과 절전
              경고 신호등을 알려줍니다.
            </p>

            {/* 교실 재실 여부 토글 */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Users className="h-4 w-4 text-indigo-600" />
                움직임 센서 (교실 사람 여부)
              </span>
              <button
                type="button"
                onClick={() => setClassroomOccupied((prev) => !prev)}
                className={`rounded-lg px-3 py-1 text-xs font-extrabold transition ${
                  classroomOccupied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {classroomOccupied ? '학생 있음' : '빈 교실'}
              </button>
            </div>

            {/* 교실 기기 스위치 4종 */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { key: 'lights', name: '교실 전등', watt: '320W', icon: Lightbulb },
                { key: 'ac', name: '냉난방기', watt: '1,200W', icon: Wind },
                { key: 'board', name: '전자칠판', watt: '280W', icon: Tv },
                { key: 'purifier', name: '공기청정기', watt: '90W', icon: Sprout },
              ].map((dev) => {
                const Icon = dev.icon;
                const on = devices[dev.key];
                return (
                  <button
                    key={dev.key}
                    type="button"
                    onClick={() => toggleDevice(dev.key)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                      on
                        ? 'border-indigo-400 bg-indigo-50 text-indigo-950'
                        : 'border-slate-200 bg-white text-slate-400'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5" />
                      {dev.name}
                    </span>
                    <span className="text-[11px]">{on ? dev.watt : 'OFF'}</span>
                  </button>
                );
              })}
            </div>

            {/* 실시간 전력 및 탄소 환산 지표 */}
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-900 p-4 text-white">
              <div>
                <p className="text-[11px] text-slate-400">실시간 소비전력</p>
                <p className="mt-0.5 text-xl font-black text-amber-300">
                  {totalWatts.toLocaleString()} W
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">시간당 탄소 배출</p>
                <p className="mt-0.5 text-xl font-black text-emerald-300">
                  {co2PerHour} g CO₂
                </p>
              </div>
            </div>
          </div>

          {/* 신호등 LED 상태 안내 */}
          <div className={`mt-4 rounded-2xl border p-3.5 text-xs ${energyGrade.bg} ${energyGrade.text}`}>
            <p className="font-extrabold">{energyGrade.label}</p>
            <p className="mt-1">
              {emptyRoomWaste
                ? '⚠️ 빈 교실에 전원이 켜져 있습니다! 이동 수업이나 하교 시 스위치를 꼭 꺼주세요.'
                : totalWatts >= 1500
                ? '냉난방기와 조명을 함께 사용 중입니다. 적정 온도 유지와 창가 소등을 실천해 보세요.'
                : '에너지가 효율적으로 관리되고 있습니다. 우리 반 탄소 중립 실천 최고예요!'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
