declare module 'korean-lunar-calendar' {
  export default class KoreanLunarCalendar {
    setLunarDate(year: number, month: number, day: number, intercalation: boolean): boolean;
    setSolarDate(year: number, month: number, day: number): boolean;
    getLunarCalendar(): { year: number; month: number; day: number; intercalation: boolean };
    getSolarCalendar(): { year: number; month: number; day: number };
    getGapja(): { year: string; month: string; day: string; intercalation: string };
    getChineseGapja(): { year: string; month: string; day: string; intercalation: string };
  }
}
