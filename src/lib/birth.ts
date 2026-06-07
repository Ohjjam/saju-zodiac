// 생년월일 입력 보조
export function daysInSolarMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

const SIJIN: { name: string; hanja: string }[] = [
  { name: '자시', hanja: '子' }, { name: '축시', hanja: '丑' }, { name: '인시', hanja: '寅' },
  { name: '묘시', hanja: '卯' }, { name: '진시', hanja: '辰' }, { name: '사시', hanja: '巳' },
  { name: '오시', hanja: '午' }, { name: '미시', hanja: '未' }, { name: '신시', hanja: '申' },
  { name: '유시', hanja: '酉' }, { name: '술시', hanja: '戌' }, { name: '해시', hanja: '亥' },
];

/** 시(0~23) → 시진 이름. 23~01시=자시 ... */
export function hourToSijin(hour: number): string {
  const idx = Math.floor(((hour + 1) % 24) / 2);
  const s = SIJIN[idx];
  return `${s.name}(${s.hanja})`;
}

export function yearOptions(from = 1930): number[] {
  const now = new Date().getFullYear();
  const arr: number[] = [];
  for (let y = now; y >= from; y--) arr.push(y);
  return arr;
}
