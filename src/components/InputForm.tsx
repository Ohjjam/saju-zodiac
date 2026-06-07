import { useEffect, useMemo, useState } from 'react';
import type { BirthInput } from '../core';
import { REGIONS, REGION_GROUPS, DEFAULT_REGION_ID } from '../core';
import type { CalendarType, Gender } from '../core';
import { Card, Field, Segmented, Select, PrimaryButton } from './ui';
import { daysInSolarMonth, hourToSijin, yearOptions } from '../lib/birth';

export function InputForm({ onSubmit }: { onSubmit: (input: BirthInput) => void }) {
  const years = useMemo(() => yearOptions(1930), []);
  const [calendar, setCalendar] = useState<CalendarType>('solar');
  const [isLeapMonth, setIsLeapMonth] = useState(false);
  const [year, setYear] = useState(1995);
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [regionId, setRegionId] = useState(DEFAULT_REGION_ID);
  const [gender, setGender] = useState<Gender>('female');
  const [error, setError] = useState('');

  const maxDay = calendar === 'lunar' ? 30 : daysInSolarMonth(year, month);
  const dayList = useMemo(() => Array.from({ length: maxDay }, (_, i) => i + 1), [maxDay]);

  // 월/년/달력이 바뀌어 일이 범위를 넘으면 보정
  useEffect(() => {
    if (day > maxDay) setDay(maxDay);
  }, [maxDay, day]);

  const regionsByGroup = useMemo(
    () => REGION_GROUPS.map((g) => ({ group: g, items: REGIONS.filter((r) => r.group === g) })),
    [],
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (day > maxDay) {
      setError('해당 월에 없는 날짜예요. 날짜를 확인해 주세요.');
      return;
    }
    if (calendar === 'solar') {
      const d = new Date(year, month - 1, day);
      if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
        setError('올바르지 않은 날짜예요.');
        return;
      }
    }
    setError('');
    onSubmit({
      year, month, day, calendar, isLeapMonth: calendar === 'lunar' && isLeapMonth,
      hour: timeUnknown ? null : hour,
      minute: timeUnknown ? null : minute,
      regionId, gender,
    });
  }

  return (
    <Card className="mx-auto w-full max-w-lg p-6 sm:p-8 animate-pop">
      <div className="mb-6 text-center">
        <div className="text-4xl">🔮</div>
        <h1 className="mt-2 font-round text-2xl text-night">내 사주 · 별자리 보기</h1>
        <p className="mt-1 text-sm text-ink-soft">태어난 정보를 알려주면 한 번에 풀어드려요</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* 양력/음력 */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented<CalendarType>
            ariaLabel="달력 종류"
            value={calendar}
            onChange={setCalendar}
            options={[{ value: 'solar', label: '양력 ☀️' }, { value: 'lunar', label: '음력 🌙' }]}
          />
          {calendar === 'lunar' && (
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={isLeapMonth}
                onChange={(e) => setIsLeapMonth(e.target.checked)}
                className="h-4 w-4 accent-night"
              />
              윤달
            </label>
          )}
        </div>

        {/* 생년월일 */}
        <Field label="생년월일">
          <div className="grid grid-cols-3 gap-2">
            <Select ariaLabel="년" value={year} onChange={(v) => setYear(Number(v))}>
              {years.map((y) => <option key={y} value={y}>{y}년</option>)}
            </Select>
            <Select ariaLabel="월" value={month} onChange={(v) => setMonth(Number(v))}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>{m}월</option>
              ))}
            </Select>
            <Select ariaLabel="일" value={Math.min(day, maxDay)} onChange={(v) => setDay(Number(v))}>
              {dayList.map((d) => <option key={d} value={d}>{d}일</option>)}
            </Select>
          </div>
        </Field>

        {/* 태어난 시간 */}
        <Field label="태어난 시간" hint={timeUnknown ? '시간을 모르면 시주(時柱)는 제외하고 풀이해요' : hourToSijin(hour)}>
          <div className="flex items-center gap-2">
            <Select
              ariaLabel="시"
              value={hour}
              onChange={(v) => setHour(Number(v))}
              className="flex-1 disabled:opacity-40"
            >
              {Array.from({ length: 24 }, (_, i) => i).map((h) => (
                <option key={h} value={h}>{String(h).padStart(2, '0')}시</option>
              ))}
            </Select>
            <Select
              ariaLabel="분"
              value={minute}
              onChange={(v) => setMinute(Number(v))}
              className="flex-1 disabled:opacity-40"
            >
              {[0, 10, 20, 30, 40, 50].map((m) => (
                <option key={m} value={m}>{String(m).padStart(2, '0')}분</option>
              ))}
            </Select>
            <label className="flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl bg-night-mist px-3 py-2.5 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={timeUnknown}
                onChange={(e) => setTimeUnknown(e.target.checked)}
                className="h-4 w-4 accent-night"
              />
              모름
            </label>
          </div>
        </Field>

        {/* 출생 지역 */}
        <Field label="출생 지역" hint="진태양시(실제 태양 기준 시각)를 보정해 시주를 정확히 계산해요">
          <Select ariaLabel="출생 지역" value={regionId} onChange={setRegionId}>
            {regionsByGroup.map(({ group, items }) => (
              <optgroup key={group} label={group}>
                {items.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
              </optgroup>
            ))}
          </Select>
        </Field>

        {/* 성별 */}
        <Field label="성별">
          <Segmented<Gender>
            ariaLabel="성별"
            value={gender}
            onChange={setGender}
            options={[{ value: 'female', label: '여성 🌸' }, { value: 'male', label: '남성 🌟' }]}
          />
        </Field>

        {error && <p className="text-sm text-blossom" role="alert">{error}</p>}

        <PrimaryButton type="submit" className="mt-1 w-full">✨ 내 운세 보기</PrimaryButton>
      </form>
    </Card>
  );
}
