// 사주 엔진 — 간지: lunar-typescript / 음력 변환·표시: KASI(korean-lunar-calendar)
import { Solar } from 'lunar-typescript';
import KoreanLunarCalendar from 'korean-lunar-calendar';
import type { BirthInput, ComputeOptions } from '../types';
import type {
  Pillar, PillarKey, Element, TenGod, SajuResult, LuckPillar, AnnualLuck, ElementStat,
} from './types';
import {
  ELEMENTS, toStem, toBranch, toElement, toTenGod, toStage, toNaYin,
  STEM_ELEMENT, STEM_POLARITY, BRANCH_ELEMENT,
} from './mappings';
import { getRegion } from '../regions';
import { correctSolarTime } from './solarTime';
import { computeShinSal, type StarPillar } from './stars';

const PILLAR_LABEL: Record<PillarKey, string> = {
  year: '년주', month: '월주', day: '일주', hour: '시주',
};

interface PillarRaw {
  key: PillarKey;
  gz: string;
  hide: string[];
  wuxing: string;
  nayin: string;
  ssg: string;
  ssz: string[];
  dishi: string;
}

function buildPillar(raw: PillarRaw, voidBranches: string[]): Pillar {
  const stem = toStem(raw.gz.charAt(0));
  const branch = toBranch(raw.gz.charAt(1));
  const stemElement = toElement(raw.wuxing.charAt(0));
  const branchElement = toElement(raw.wuxing.charAt(1));
  const hiddenStems = raw.hide.map((c, i) => ({
    stem: toStem(c),
    tenGod: toTenGod(raw.ssz[i] ?? ''),
  }));
  const branchTenGods = hiddenStems
    .map((h) => h.tenGod)
    .filter((t): t is TenGod => t !== null);

  return {
    key: raw.key,
    label: PILLAR_LABEL[raw.key],
    stem,
    branch,
    ganji: `${stem}${branch}`,
    stemElement,
    branchElement,
    stemPolarity: STEM_POLARITY[stem],
    stemTenGod: toTenGod(raw.ssg), // 日主 → null
    branchTenGods,
    hiddenStems,
    naYin: toNaYin(raw.nayin),
    twelveStage: toStage(raw.dishi),
    isVoid: voidBranches.includes(branch),
  };
}

function yearGanZhi(year: number): { stem: string; branch: string } {
  // 입춘이 지난 6월 1일 기준 → 그 해 연간지
  const gz = Solar.fromYmd(year, 6, 1).getLunar().getEightChar().getYear();
  return { stem: gz.charAt(0), branch: gz.charAt(1) };
}

export function computeSaju(input: BirthInput, options: ComputeOptions = {}): SajuResult {
  const region = getRegion(input.regionId);
  const referenceYear = options.referenceYear ?? new Date().getFullYear();
  const sect = options.sect ?? 2;
  const applyEoT = options.applyEquationOfTime ?? true;
  const hasTime = input.hour !== null;
  const h = hasTime ? (input.hour as number) : 12;
  const mi = hasTime ? (input.minute ?? 0) : 0;

  // 1) 음력 → 양력 (KASI 한국천문연구원 기준)
  let sy: number;
  let sm: number;
  let sd: number;
  if (input.calendar === 'lunar') {
    const cal = new KoreanLunarCalendar();
    const ok = cal.setLunarDate(input.year, input.month, input.day, input.isLeapMonth);
    if (!ok) throw new Error('유효하지 않은 음력 날짜입니다.');
    const s = cal.getSolarCalendar();
    sy = s.year;
    sm = s.month;
    sd = s.day;
  } else {
    sy = input.year;
    sm = input.month;
    sd = input.day;
  }

  // 2) 진태양시 보정 (UTC 기준 산술로 결정성 확보)
  const clock = new Date(Date.UTC(sy, sm - 1, sd, h, mi));
  const st = correctSolarTime(clock, region.longitude, region.meridian, applyEoT);
  const c = st.corrected;
  const cy = c.getUTCFullYear();
  const cmo = c.getUTCMonth() + 1;
  const cd = c.getUTCDate();
  const ch = c.getUTCHours();
  const cmi = c.getUTCMinutes();

  // 3) 사주팔자
  const solar = Solar.fromYmdHms(cy, cmo, cd, ch, cmi, 0);
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();
  ec.setSect(sect);

  const voidStr = ec.getDayXunKong(); // "인묘" (한자) → 공망 지지
  const voidBranches = voidStr.split('').map((c) => toBranch(c));

  const yearP = buildPillar({
    key: 'year', gz: ec.getYear(), hide: ec.getYearHideGan(), wuxing: ec.getYearWuXing(),
    nayin: ec.getYearNaYin(), ssg: ec.getYearShiShenGan(), ssz: ec.getYearShiShenZhi(), dishi: ec.getYearDiShi(),
  }, voidStr.split(''));
  const monthP = buildPillar({
    key: 'month', gz: ec.getMonth(), hide: ec.getMonthHideGan(), wuxing: ec.getMonthWuXing(),
    nayin: ec.getMonthNaYin(), ssg: ec.getMonthShiShenGan(), ssz: ec.getMonthShiShenZhi(), dishi: ec.getMonthDiShi(),
  }, voidStr.split(''));
  const dayP = buildPillar({
    key: 'day', gz: ec.getDay(), hide: ec.getDayHideGan(), wuxing: ec.getDayWuXing(),
    nayin: ec.getDayNaYin(), ssg: ec.getDayShiShenGan(), ssz: ec.getDayShiShenZhi(), dishi: ec.getDayDiShi(),
  }, voidStr.split(''));
  const hourP = hasTime
    ? buildPillar({
        key: 'hour', gz: ec.getTime(), hide: ec.getTimeHideGan(), wuxing: ec.getTimeWuXing(),
        nayin: ec.getTimeNaYin(), ssg: ec.getTimeShiShenGan(), ssz: ec.getTimeShiShenZhi(), dishi: ec.getTimeDiShi(),
      }, voidStr.split(''))
    : null;

  const dayMaster = dayP.stem;
  const presentPillars = [yearP, monthP, dayP, ...(hourP ? [hourP] : [])];

  // 4) 오행 분포
  //   표면(8글자): 천간 + 지지 본기 — 익숙한 개수 표시용
  //   전체(지장간 포함): 천간 + 각 지지의 모든 지장간 — 진짜 강약/유무 판정용
  const elementCount: Record<Element, number> = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  const elementCountHidden: Record<Element, number> = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  for (const p of presentPillars) {
    elementCount[p.stemElement] += 1;
    elementCount[p.branchElement] += 1;
    elementCountHidden[p.stemElement] += 1; // 천간
    for (const h of p.hiddenStems) elementCountHidden[STEM_ELEMENT[h.stem]] += 1; // 지장간 전부
  }
  const total = presentPillars.length * 2;
  const hiddenTotal = Object.values(elementCountHidden).reduce((a, b) => a + b, 0) || 1;
  const elementStats: ElementStat[] = ELEMENTS.map((el) => ({
    element: el,
    count: elementCount[el],
    percent: total ? Math.round((elementCount[el] / total) * 100) : 0,
  }));
  const elementStatsHidden: ElementStat[] = ELEMENTS.map((el) => ({
    element: el,
    count: elementCountHidden[el],
    percent: Math.round((elementCountHidden[el] / hiddenTotal) * 100),
  }));
  const sortedByCount = [...elementStats].sort((a, b) => b.count - a.count);
  const dominantElement = sortedByCount[0].element;
  const weakestElement = sortedByCount[sortedByCount.length - 1].element;
  // 진짜 없는 오행 = 지장간까지 봐도 0
  const lackingElements = ELEMENTS.filter((el) => elementCountHidden[el] === 0);
  // 표면엔 없지만 지장간에 숨은 오행
  const hiddenOnlyElements = ELEMENTS.filter(
    (el) => elementCount[el] === 0 && elementCountHidden[el] > 0,
  );

  // 신강/신약 — 부조(비겁+인성) vs 설극(식상+재성+관성), 월령(월지) 가중
  const GENERATED_BY: Record<Element, Element> = { 목: '수', 화: '목', 토: '화', 금: '토', 수: '금' };
  const meEl = STEM_ELEMENT[dayMaster];
  const supportEls: Element[] = [meEl, GENERATED_BY[meEl]]; // 비겁 + 인성
  let support = supportEls.reduce((s, e) => s + elementCountHidden[e], 0);
  let drain = hiddenTotal - support;
  if (supportEls.includes(monthP.branchElement)) support += 2.5; // 득령 가중
  else drain += 2.5;
  const supportRatio = support / (support + drain);
  const strengthType: '신강' | '중화' | '신약' =
    supportRatio >= 0.5 ? '신강' : supportRatio <= 0.42 ? '신약' : '중화';

  // 5) 십성 분포 (천간 십성 + 지장간 십성)
  const tenGodCount: Record<TenGod, number> = {
    비견: 0, 겁재: 0, 식신: 0, 상관: 0, 편재: 0, 정재: 0, 편관: 0, 정관: 0, 편인: 0, 정인: 0,
  };
  for (const p of presentPillars) {
    if (p.stemTenGod) tenGodCount[p.stemTenGod] += 1;
    for (const t of p.branchTenGods) tenGodCount[t] += 1;
  }

  // 6) 대운
  const genderNum = input.gender === 'male' ? 1 : 0;
  const yun = ec.getYun(genderNum);
  const forward = yun.isForward();
  const startSolar = yun.getStartSolar();
  const rawDaYun = yun.getDaYun(9).filter((d) => d.getGanZhi().length === 2);
  const birthYear = sy;
  const curAge = referenceYear - birthYear; // 만 나이 근사
  const luckPillars: LuckPillar[] = rawDaYun.map((d, i) => {
    const gz = d.getGanZhi();
    const stem = toStem(gz.charAt(0));
    const branch = toBranch(gz.charAt(1));
    return {
      index: i,
      startAge: d.getStartAge(),
      startYear: d.getStartYear(),
      stem,
      branch,
      ganji: `${stem}${branch}`,
      stemElement: STEM_ELEMENT[stem],
      branchElement: BRANCH_ELEMENT[branch],
      isCurrent: false,
    };
  });
  // 현재 대운 표시
  let currentIndex = -1;
  for (let i = 0; i < luckPillars.length; i++) {
    const lp = luckPillars[i];
    const next = luckPillars[i + 1];
    if (lp.startAge <= curAge && (!next || next.startAge > curAge)) {
      currentIndex = i;
    }
  }
  if (currentIndex >= 0) luckPillars[currentIndex].isCurrent = true;

  // 7) 세운 (현재 기준 6년)
  const annual: AnnualLuck[] = [];
  for (let y = referenceYear - 1; y <= referenceYear + 4; y++) {
    const gz = yearGanZhi(y);
    const stem = toStem(gz.stem);
    const branch = toBranch(gz.branch);
    annual.push({ year: y, age: y - birthYear + 1, stem, branch, ganji: `${stem}${branch}` });
  }

  // 8) 신살
  const starPillars: StarPillar[] = presentPillars.map((p) => ({
    key: p.key, stem: p.stem, branch: p.branch, ganji: p.ganji,
  }));
  const stars = computeShinSal({
    pillars: starPillars,
    dayStem: dayMaster,
    dayBranch: dayP.branch,
    yearBranch: yearP.branch,
    voidBranches,
  });

  // 표기 텍스트 (음력은 KASI 기준)
  const pad = (n: number) => String(n).padStart(2, '0');
  const solarText = `${sy}년 ${sm}월 ${sd}일 (양력)`;
  const lunarCal = new KoreanLunarCalendar();
  lunarCal.setSolarDate(sy, sm, sd);
  const kl = lunarCal.getLunarCalendar();
  const lunarText = `${kl.year}년 ${kl.intercalation ? '윤' : ''}${kl.month}월 ${kl.day}일 (음력)`;

  return {
    pillars: { year: yearP, month: monthP, day: dayP, hour: hourP },
    dayMaster,
    dayMasterElement: STEM_ELEMENT[dayMaster],
    dayMasterPolarity: STEM_POLARITY[dayMaster],
    elementStats,
    elementCount,
    elementStatsHidden,
    elementCountHidden,
    dominantElement,
    weakestElement,
    lackingElements,
    hiddenOnlyElements,
    strength: { type: strengthType, supportRatio: Math.round(supportRatio * 100) / 100 },
    tenGodCount,
    voidBranches,
    luck: {
      forward,
      startAge: luckPillars[0]?.startAge ?? 0,
      startYear: luckPillars[0]?.startYear ?? sy,
      pillars: luckPillars,
      currentIndex,
      annual,
    },
    stars,
    trueSolarTime: {
      inputISO: `${sy}-${pad(sm)}-${pad(sd)}T${pad(h)}:${pad(mi)}`,
      correctedISO: `${cy}-${pad(cmo)}-${pad(cd)}T${pad(ch)}:${pad(cmi)}`,
      offsetMinutes: Math.round(st.offsetMinutes),
      longitudeOffsetMin: Math.round(st.longitudeOffsetMin),
      equationOfTimeMin: Math.round(st.equationOfTimeMin * 10) / 10,
      longitude: region.longitude,
      regionName: region.name,
    },
    meta: {
      calendar: input.calendar,
      lunarText,
      solarText,
      solarDate: { year: sy, month: sm, day: sd },
      hasTime,
      gender: input.gender,
      sect,
    },
  };
}
