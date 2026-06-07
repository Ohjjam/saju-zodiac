import { useRef, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import type { AnalysisReport } from '../core';
import { formatOffset } from '../core';
import { saveNodeAsImage } from '../lib/share';
import { Card, PrimaryButton, GhostButton } from './ui';
import { SummaryBanner } from './SummaryBanner';
import { DayMasterCard } from './DayMasterCard';
import { ZodiacCard } from './ZodiacCard';
import { SajuTable } from './SajuTable';
import { ElementChart } from './ElementChart';
import { StarsPanel } from './StarsPanel';
import { LuckTimeline } from './LuckTimeline';
import { InterpretationList } from './InterpretationList';

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

function fmt(iso: string): string {
  const [d, t] = iso.split('T');
  return `${d.replaceAll('-', '.')} ${t}`;
}

function TrueSolarNote({ report }: { report: AnalysisReport }) {
  const t = report.saju.trueSolarTime;
  return (
    <Card className="p-4 text-center text-xs leading-relaxed text-ink-soft">
      🛰️ <b className="text-night">{t.regionName}</b> 기준 진태양시 {formatOffset(t.offsetMinutes)} 보정
      {report.saju.meta.hasTime
        ? ` · 입력 ${fmt(t.inputISO)} → 실제 태양시 ${fmt(t.correctedISO)}`
        : ' · 시간 미입력(시주 제외)'}
      <br />
      절기 기준 만세력으로 계산했어요 · 재미로 즐기는 운세입니다 🌟
    </Card>
  );
}

export function Report({ report, onReset }: { report: AnalysisReport; onReset: () => void }) {
  const captureRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const { saju, zodiac, sajuInterpretation, zodiacInterpretation } = report;

  async function handleSave() {
    if (!captureRef.current) return;
    setSaving(true);
    try {
      await saveNodeAsImage(captureRef.current, `사주별자리_${saju.dayMaster}일간.png`);
    } catch (e) {
      console.error(e);
      alert('이미지 저장에 실패했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <motion.div
        ref={captureRef}
        className="space-y-5"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.07 } } }}
      >
        <motion.div variants={item}>
          <SummaryBanner report={report} />
        </motion.div>

        <motion.div variants={item} className="grid items-start gap-5 md:grid-cols-2">
          <DayMasterCard saju={saju} interp={sajuInterpretation} />
          <ZodiacCard sign={zodiac} ascendant={report.ascendant} />
        </motion.div>

        <motion.div variants={item}>
          <SajuTable saju={saju} />
        </motion.div>

        <motion.div variants={item} className="grid gap-5 md:grid-cols-2">
          <ElementChart saju={saju} />
          <StarsPanel saju={saju} />
        </motion.div>

        <motion.div variants={item}>
          <LuckTimeline saju={saju} />
        </motion.div>

        <motion.div variants={item} className="grid gap-5 md:grid-cols-2">
          <InterpretationList
            title="사주 풀이" emoji="🀄"
            headline={sajuInterpretation.headline}
            blocks={sajuInterpretation.blocks}
          />
          <InterpretationList
            title="별자리 풀이" emoji="⭐"
            headline={zodiacInterpretation.headline}
            blocks={zodiacInterpretation.blocks}
          />
        </motion.div>

        <motion.div variants={item}>
          <TrueSolarNote report={report} />
        </motion.div>
      </motion.div>

      <div className="mt-6 flex justify-center gap-3">
        <GhostButton onClick={onReset}>↩ 다시 입력</GhostButton>
        <PrimaryButton onClick={handleSave}>{saving ? '저장 중…' : '📷 이미지로 저장'}</PrimaryButton>
      </div>
    </div>
  );
}
