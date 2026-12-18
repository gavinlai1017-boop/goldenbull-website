type GoldInputs = {
  riskUsd: number;
  stopUsdPerOz: number;
  ouncesPerLot: number;
  lotStep: number;
  minLot: number;
};

function positive(value: number) {
  return Number.isFinite(value) && value > 0;
}

// Use integer decimal arithmetic for step and minimum comparisons: a floating
// point epsilon could authorize an extra step just above the risk budget.
function decimal(value: number): [bigint, number] {
  const [mantissa, exponent = '0'] = value.toString().split('e');
  const [whole, fraction = ''] = mantissa.split('.');
  return [BigInt(whole + fraction), Number(exponent) - fraction.length];
}

export function sizeXauusd({ riskUsd, stopUsdPerOz, ouncesPerLot, lotStep, minLot }: GoldInputs) {
  if (![riskUsd, stopUsdPerOz, ouncesPerLot, lotStep, minLot].every(positive)) return null;

  const [risk, r] = decimal(riskUsd);
  const [stop, s] = decimal(stopUsdPerOz);
  const [ounces, o] = decimal(ouncesPerLot);
  const [step, t] = decimal(lotStep);
  const [minimum, m] = decimal(minLot);
  const shift = r - s - o - t;
  const ten = BigInt(10);
  const count = (risk * ten ** BigInt(Math.max(shift, 0))) /
    (stop * ounces * step * ten ** BigInt(Math.max(-shift, 0)));
  const lotUnits = count * step;
  const scale = Math.min(t, m);
  if (lotUnits * ten ** BigInt(t - scale) < minimum * ten ** BigInt(m - scale)) {
    return { lots: 0, riskAtStopUsd: 0 };
  }

  const lots = Number(`${lotUnits}e${t}`);
  const riskAtStopUsd = Number(`${lotUnits * stop * ounces}e${t + s + o}`);
  // Reject lot sizes that cannot round-trip through a JS number without
  // changing the order size (including extreme combinations of inputs).
  if (!positive(lots) || !Number.isFinite(riskAtStopUsd)) return null;
  const [displayUnits, d] = decimal(lots);
  const displayScale = Math.min(t, d);
  if (displayUnits * ten ** BigInt(d - displayScale) !== lotUnits * ten ** BigInt(t - displayScale)) {
    return null;
  }
  return { lots, riskAtStopUsd };
}

function validPercent(value: number) {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

export function recoveryPercent(drawdownPct: number) {
  if (!validPercent(drawdownPct)) return null;
  return drawdownPct === 100 ? Infinity : (drawdownPct / (100 - drawdownPct)) * 100;
}

type CopyInputs = {
  equityUsd: number;
  allocationPct: number;
  providerDrawdownPct: number;
  multiplier: number;
  otherLossPct: number;
};

export function copyStress({ equityUsd, allocationPct, providerDrawdownPct, multiplier, otherLossPct }: CopyInputs) {
  if (!positive(equityUsd) || !Number.isFinite(multiplier) || multiplier < 1 ||
      ![allocationPct, providerDrawdownPct, otherLossPct].every(validPercent)) return null;

  const allocationUsd = equityUsd * (allocationPct / 100);
  const copyLossPct = (allocationPct / 100) * providerDrawdownPct * multiplier;
  const combinedLossPct = copyLossPct + otherLossPct;
  const copyLossUsd = equityUsd * (copyLossPct / 100);
  const otherLossUsd = equityUsd * (otherLossPct / 100);
  const combinedLossUsd = copyLossUsd + otherLossUsd;
  if (![combinedLossUsd, combinedLossPct].every(Number.isFinite)) return null;
  return { allocationUsd, copyLossUsd, copyLossPct, otherLossUsd, combinedLossUsd, combinedLossPct };
}
