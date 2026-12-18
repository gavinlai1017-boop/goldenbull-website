'use client';

import { useId, useState, type ReactNode } from 'react';
import { copyStress, recoveryPercent, sizeXauusd } from '@/lib/risk';

const goldDefaults = { riskUsd: '100', stopUsdPerOz: '12', ouncesPerLot: '100', lotStep: '0.01', minLot: '0.01' };
const copyDefaults = { equityUsd: '10000', allocationPct: '25', providerDrawdownPct: '20', multiplier: '2', otherLossPct: '5' };

function numberFrom(raw: string) {
  return raw.trim() === '' ? NaN : Number(raw);
}

function NumberField({ label, value, onChange, zh, rule = 'positive' }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  zh: boolean;
  rule?: 'positive' | 'percent' | 'multiplier';
}) {
  const id = useId();
  const n = numberFrom(value);
  const invalid = !Number.isFinite(n) || (rule === 'percent' ? n < 0 || n > 100 : rule === 'multiplier' ? n < 1 : n <= 0);
  const messages = {
    positive: zh ? '請輸入大於 0 的數字。' : 'Enter a number greater than 0.',
    percent: zh ? '請輸入 0 至 100 之間的數字。' : 'Enter a number from 0 to 100.',
    multiplier: zh ? '請輸入至少為 1 的倍數。' : 'Enter a multiplier of at least 1.',
  };
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-100">{label}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step="any"
        min={rule === 'multiplier' ? 1 : 0}
        max={rule === 'percent' ? 100 : undefined}
        required
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="w-full rounded-md border border-slate-500 bg-slate-950 px-3 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 aria-invalid:border-rose-400"
      />
      {invalid && <p id={`${id}-error`} className="mt-1 text-sm text-rose-300">{messages[rule]}</p>}
    </div>
  );
}

function Calculator({ title, intro, children, result }: { title: string; intro: string; children: ReactNode; result: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="rounded-xl border border-slate-700 bg-slate-900 p-4 sm:p-6">
      <h2 id={id} className="text-xl font-semibold text-amber-300">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{intro}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
      <div role="status" aria-atomic="true" className="mt-4 space-y-2 rounded-md border border-amber-300/30 bg-slate-950 p-3 text-sm leading-relaxed text-slate-200">
        {result}
      </div>
    </section>
  );
}

export default function RiskTools({ zh }: { zh: boolean }) {
  const [gold, setGold] = useState(goldDefaults);
  const [drawdown, setDrawdown] = useState('20');
  const [copy, setCopy] = useState(copyDefaults);

  const size = sizeXauusd({
    riskUsd: numberFrom(gold.riskUsd), stopUsdPerOz: numberFrom(gold.stopUsdPerOz),
    ouncesPerLot: numberFrom(gold.ouncesPerLot), lotStep: numberFrom(gold.lotStep), minLot: numberFrom(gold.minLot),
  });
  const recovery = recoveryPercent(numberFrom(drawdown));
  const stress = copyStress({
    equityUsd: numberFrom(copy.equityUsd), allocationPct: numberFrom(copy.allocationPct),
    providerDrawdownPct: numberFrom(copy.providerDrawdownPct), multiplier: numberFrom(copy.multiplier),
    otherLossPct: numberFrom(copy.otherLossPct),
  });

  const locale = zh ? 'zh-HK' : 'en-US';
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', currencyDisplay: 'code' });
  const percent = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const lots = new Intl.NumberFormat(locale, { maximumSignificantDigits: 21 });
  const invalidResult = zh ? '無法計算。請檢查輸入值，或改用較接近實際情況的數值。' : 'Cannot calculate. Check the inputs or try values closer to real-world trading conditions.';

  const goldFields = [
    ['riskUsd', 'Risk budget (USD)', '可承受的虧損（美元）'],
    ['stopUsdPerOz', 'Stop distance (USD per oz)', '止損距離（美元／盎司）'],
    ['ouncesPerLot', 'Troy ounces per lot', '每手金衡盎司數'],
    ['lotStep', 'Lot step', '手數增量'],
    ['minLot', 'Minimum lot size', '最低手數'],
  ] as const;
  const copyFields = [
    ['equityUsd', 'Total account equity (USD)', '帳戶總淨值（美元）', 'positive'],
    ['allocationPct', 'Allocated to copying (% of equity)', '跟單配置（佔帳戶淨值 %）', 'percent'],
    ['providerDrawdownPct', 'Provider’s historical drawdown (%)', '策略供應者的歷史回撤（%）', 'percent'],
    ['multiplier', 'Stress multiplier (×)', '壓力倍數（×）', 'multiplier'],
    ['otherLossPct', 'Other positions’ scenario loss (% of equity)', '其他倉位的情境虧損（佔帳戶淨值 %）', 'percent'],
  ] as const;

  return (
    <div lang={zh ? 'zh-Hant' : 'en'} className="space-y-5 [overflow-wrap:anywhere]">
      <p className="text-sm text-slate-300">
        {zh ? '僅供學習，不構成投資建議。所有計算都在瀏覽器內完成，輸入資料不會被傳送或儲存。' : 'For education, not investment advice. Calculations run in your browser; your inputs are not sent or saved.'}
      </p>
      <Calculator
        title={zh ? 'XAUUSD 黃金手數計算器' : 'XAUUSD position size'}
        intro={zh
          ? '止損距離是入場價與止損價相差多少美元／盎司，不是止損價本身。用虧損預算除以每手在止損時的虧損，再按手數增量向下取整，避免超出預算。每手盎司數、增量和最低手數請以券商規格為準。'
          : 'Stop distance is the difference between your entry and stop prices in dollars per ounce, not the stop price itself. Divide your risk budget by the loss per lot at the stop, then round down to a whole lot step. Check your broker for the contract size, step and minimum.'}
        result={size === null ? <p>{invalidResult}</p> : size.lots === 0 ? (
          <p className="font-semibold text-amber-200">{zh ? '0 手：預算不足以開立符合最低手數和增量的倉位，請勿向上取整。' : '0 lots: your budget cannot cover the smallest size that meets both the lot step and minimum. Do not round up.'}</p>
        ) : (
          <>
            <p className="font-semibold text-amber-200">{zh ? '向下取整後的手數：' : 'Position size, rounded down: '}{lots.format(size.lots)}</p>
            <p>{zh ? '估計止損虧損：' : 'Estimated loss at the stop: '}{money.format(size.riskAtStopUsd)}</p>
            <p className="text-slate-400">{zh ? '未計點差、費用、跳空及滑點。實際虧損可能更大；此工具不檢查保證金。' : 'Excludes spread, fees, gaps and slippage. Actual losses may be larger; this does not check margin.'}</p>
          </>
        )}
      >
        {goldFields.map(([key, en, chinese]) => (
          <NumberField key={key} label={zh ? chinese : en} value={gold[key]} zh={zh}
            onChange={(value) => setGold((previous) => ({ ...previous, [key]: value }))} />
        ))}
      </Calculator>
      <Calculator
        title={zh ? '回撤後需要多少升幅？' : 'Drawdown recovery'}
        intro={zh
          ? '回撤是帳戶淨值從高點跌了多少百分比。回本時，升幅是用剩餘資金來算：例如從 100 跌到 80，要再賺 20，相當於剩餘資金的 25%。假設沒有存款或提款。'
          : 'Drawdown is the percentage your account equity fell from its peak. The gain to break even is measured from what remains: if 100 falls to 80, you need to earn 20, or 25% of the remaining 80. This assumes no deposits or withdrawals.'}
        result={recovery === null ? <p>{invalidResult}</p> : recovery === Infinity ? (
          <p className="font-semibold text-amber-200">{zh ? '回撤 100% 後資金為零；不注入新資金，無法靠任何有限升幅回本。' : 'A 100% drawdown leaves zero equity. No finite gain can restore it without adding capital.'}</p>
        ) : (
          <p className="font-semibold text-amber-200">{zh ? '回到原來高點所需的升幅：' : 'Gain needed to return to the peak: '}{percent.format(recovery)}%</p>
        )}
      >
        <NumberField label={zh ? '回撤（%）' : 'Drawdown (%)'} value={drawdown} onChange={setDrawdown} rule="percent" zh={zh} />
      </Calculator>
      <Calculator
        title={zh ? '跟單風險壓力測試' : 'Copy trading risk stress test'}
        intro={zh
          ? '將跟單配置金額乘以策略的歷史回撤和壓力倍數（1 倍等於不放大）。再加上同一情境下其他倉位的假設虧損。其他虧損以帳戶總淨值的百分比輸入，請勿重複計入跟單倉位。'
          : 'Multiply your copy allocation by the provider’s historical drawdown and a stress multiplier (1× leaves it unchanged). Add the assumed losses on other positions in the same scenario. Enter those losses as a share of total account equity, without double-counting copied positions.'}
        result={stress === null ? <p>{invalidResult}</p> : (
          <>
            <p>{zh ? '跟單配置金額：' : 'Copy allocation: '}{money.format(stress.allocationUsd)}</p>
            <p>{zh ? '跟單情境虧損：' : 'Copy scenario loss: '}{money.format(stress.copyLossUsd)} ({percent.format(stress.copyLossPct)}%)</p>
            <p>{zh ? '其他倉位情境虧損：' : 'Other positions’ scenario loss: '}{money.format(stress.otherLossUsd)}</p>
            <p className="font-semibold text-amber-200">{zh ? '合計情境虧損：' : 'Combined scenario loss: '}{money.format(stress.combinedLossUsd)} ({percent.format(stress.combinedLossPct)}% {zh ? '的帳戶淨值' : 'of account equity'})</p>
            {stress.combinedLossPct >= 100 && <p className="text-rose-300">{zh ? '此情境的虧損達到或超過帳戶淨值。' : 'This scenario reaches or exceeds your total account equity.'}</p>}
            <p className="text-slate-400">{zh ? '這是同時虧損的假設情境，不是預測或虧損上限。策略的歷史回撤不一定反映你跟單後的跌幅；重疊倉位、槓桿和滑點都可能擴大虧損。' : 'This assumes losses occur together. It is not a forecast or a loss limit. The provider’s past drawdown may not match yours; overlapping positions, leverage and slippage can worsen losses.'}</p>
          </>
        )}
      >
        {copyFields.map(([key, en, chinese, rule]) => (
          <NumberField key={key} label={zh ? chinese : en} value={copy[key]} rule={rule} zh={zh}
            onChange={(value) => setCopy((previous) => ({ ...previous, [key]: value }))} />
        ))}
      </Calculator>
    </div>
  );
}
