import { useState } from 'react';
import { analyze } from './core';
import type { AnalysisReport, BirthInput } from './core';
import { StarField } from './components/StarField';
import { InputForm } from './components/InputForm';
import { Report } from './components/Report';

export default function App() {
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [error, setError] = useState('');

  function handleSubmit(input: BirthInput) {
    try {
      const result = analyze(input);
      setReport(result);
      setError('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      console.error(e);
      setError('입력한 날짜로 계산할 수 없어요. 음력 날짜(특히 윤달·말일)를 확인해 주세요.');
    }
  }

  return (
    <>
      <StarField />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <header className="mb-7 text-center">
          <h1 className="font-round text-xl text-night">🌙 별이네 사주 · 별자리</h1>
          <p className="mt-0.5 text-xs text-ink-soft">생년월일 하나로, 사주와 별자리를 한 번에</p>
        </header>

        {report ? (
          <Report report={report} onReset={() => setReport(null)} />
        ) : (
          <>
            {error && (
              <div
                role="alert"
                className="mx-auto mb-4 max-w-lg rounded-2xl bg-blossom-soft/70 px-4 py-3 text-center text-sm text-night"
              >
                {error}
              </div>
            )}
            <InputForm onSubmit={handleSubmit} />
          </>
        )}

        <footer className="mt-12 text-center text-xs text-ink-soft">
          절기 기준 만세력 · 진태양시 보정 · 재미로 보는 운세예요 🌟
        </footer>
      </div>
    </>
  );
}
