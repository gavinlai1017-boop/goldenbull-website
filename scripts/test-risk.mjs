import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Transpile the dependency-free module in memory (also works on Node 20).
const { outputText } = ts.transpileModule(readFileSync(new URL('../src/lib/risk.ts', import.meta.url), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
});
const risk = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
const { sizeXauusd } = risk;

test('drawdown is recovered from the smaller remaining balance', () => {
  assert.equal(risk.recoveryPercent(20), 25);
  assert.equal(risk.recoveryPercent(50), 100);
  assert.equal(risk.recoveryPercent(0), 0);
});

test('full loss has no finite recovery; invalid drawdowns are rejected', () => {
  assert.equal(risk.recoveryPercent(100), Infinity);
  for (const value of [-1, 101, NaN, Infinity]) assert.equal(risk.recoveryPercent(value), null);
});

const copy = { equityUsd: 10000, allocationPct: 25, providerDrawdownPct: 20, multiplier: 2, otherLossPct: 5 };

test('copy stress adds simultaneous losses on the same account equity basis', () => {
  assert.deepEqual(risk.copyStress(copy), {
    allocationUsd: 2500, copyLossUsd: 1000, copyLossPct: 10,
    otherLossUsd: 500, combinedLossUsd: 1500, combinedLossPct: 15,
  });
});

test('copy stress allows zero allocation, zero loss, and an unscaled scenario', () => {
  assert.equal(risk.copyStress({ ...copy, allocationPct: 0 }).combinedLossUsd, 500);
  assert.equal(risk.copyStress({ ...copy, providerDrawdownPct: 0, otherLossPct: 0 }).combinedLossUsd, 0);
  assert.equal(risk.copyStress({ ...copy, multiplier: 1, otherLossPct: 0 }).combinedLossUsd, 500);
});

test('copy stress shows scenarios above 100% without capping or hiding them', () => {
  const scenario = { ...copy, allocationPct: 100, providerDrawdownPct: 75, otherLossPct: 10 };
  assert.equal(risk.copyStress(scenario).combinedLossPct, 160);
});

test('copy stress rejects invalid ranges and calculation overflow', () => {
  for (const overrides of [
    { equityUsd: 0 }, { equityUsd: Infinity }, { allocationPct: 101 },
    { providerDrawdownPct: -1 }, { otherLossPct: NaN }, { multiplier: 0.5 },
    { multiplier: Infinity }, { equityUsd: Number.MAX_VALUE, multiplier: 100 },
  ]) assert.equal(risk.copyStress({ ...copy, ...overrides }), null);
});

const gold = { riskUsd: 100, stopUsdPerOz: 12, ouncesPerLot: 100, lotStep: 0.01, minLot: 0.01 };

test('XAUUSD sizing rounds down to a whole number of lot steps', () => {
  assert.deepEqual(sizeXauusd(gold), { lots: 0.08, riskAtStopUsd: 96 });
});

test('the exact decimal step boundary is not rounded down an extra step', () => {
  assert.deepEqual(sizeXauusd({ ...gold, riskUsd: 30, stopUsdPerOz: 10 }), {
    lots: 0.03, riskAtStopUsd: 30,
  });
});

test('a budget just below the step boundary cannot round up', () => {
  assert.deepEqual(sizeXauusd({ ...gold, riskUsd: 29.999999999999996, stopUsdPerOz: 10 }), {
    lots: 0.02, riskAtStopUsd: 20,
  });
});

test('a lot size below the broker minimum means no trade', () => {
  assert.deepEqual(sizeXauusd({ ...gold, minLot: 0.09 }), { lots: 0, riskAtStopUsd: 0 });
});

test('the minimum does not override the lot step', () => {
  const spec = { ...gold, stopUsdPerOz: 10, lotStep: 0.05, minLot: 0.07 };
  assert.deepEqual(sizeXauusd({ ...spec, riskUsd: 90 }), { lots: 0, riskAtStopUsd: 0 });
  assert.deepEqual(sizeXauusd(spec), { lots: 0.1, riskAtStopUsd: 100 });
});

test('sizing rejects nonpositive or nonfinite inputs', () => {
  for (const field of Object.keys(gold)) {
    for (const value of [0, -1, NaN, Infinity]) {
      assert.equal(sizeXauusd({ ...gold, [field]: value }), null, `${field}: ${value}`);
    }
  }
});
