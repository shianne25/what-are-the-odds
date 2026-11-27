"use client";

import type { BetMathResult } from "@/lib/types";
import { formatCurrency, formatOdds, formatPct } from "@/lib/betMath";

interface BetSlipProps {
  isRealityMode: boolean;
  wager: number;
  onWagerChange: (wager: number) => void;
  mathResult: BetMathResult;
}

export default function BetSlip({
  isRealityMode,
  wager,
  onWagerChange,
  mathResult,
}: BetSlipProps) {
  const hasLegs = mathResult.legs.length > 0;

  return (
    <section
      id="analysis"
      className={`overflow-hidden rounded border ${
        isRealityMode
          ? "border-[#6f2732] bg-[#080b12]"
          : "border-[#123d6d] bg-[#081525]"
      }`}
      aria-labelledby="analysis-heading"
    >
      <header className={`flex min-h-12 items-center justify-between border-b px-4 ${
        isRealityMode ? "border-[#4c222b] bg-[#100c14]" : "border-[#123d6d] bg-[#0b1c31]"
      }`}>
        <h2 id="analysis-heading" className={`text-sm font-semibold ${isRealityMode ? "text-[#ff5665]" : "text-[#e7f2ff]"}`}>
          {isRealityMode ? "Reality check" : "Parlay preview"}
        </h2>
        <span className={`text-xs ${isRealityMode ? "text-[#ff8890]" : "text-[#62b7ff]"}`}>
          {hasLegs
            ? `${mathResult.legs.length} ${mathResult.legs.length === 1 ? "pick" : "picks"}`
            : "No picks"}
        </span>
      </header>

      <div className="p-4">
        <label htmlFor="wager-amount" className="mb-2 block text-xs font-medium text-[#aebbd0]">
          Example wager
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-32 flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#8d95a2]">
              $
            </span>
            <input
              id="wager-amount"
              type="number"
              value={wager}
              onChange={(event) => onWagerChange(Math.max(1, Number(event.target.value)))}
              className={`h-10 w-full rounded border bg-[#060b13] pl-7 pr-3 text-sm text-white outline-none ${
                isRealityMode ? "border-[#682832] focus:border-[#ff4658]" : "border-[#164d83] focus:border-[#3895ff]"
              }`}
              min={1}
            />
          </div>
          {[10, 25, 50, 100].map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => onWagerChange(amount)}
              aria-pressed={wager === amount}
              className={`h-10 rounded border px-3 text-xs ${
                wager === amount
                  ? isRealityMode
                    ? "border-[#ff4658] bg-[#d62f43] text-white"
                    : "border-[#3895ff] bg-[#1166bf] text-white"
                  : "border-[#34445b] bg-[#101b2a] text-[#c1cce0] hover:bg-[#17263a]"
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>

        {!hasLegs ? (
          <p className={`mt-8 border-t py-8 text-center text-sm ${
            isRealityMode ? "border-[#49232c] text-[#b77d84]" : "border-[#163557] text-[#84a9ce]"
          }`}>
            Choose one or more markets to compare the displayed odds with the estimated probability.
          </p>
        ) : isRealityMode ? (
          <RealityView mathResult={mathResult} wager={wager} />
        ) : (
          <PromotedView mathResult={mathResult} wager={wager} />
        )}

        <p className="mt-4 border-t border-[#28364b] pt-3 text-[11px] leading-5 text-[#8998ad]">
          Educational example only. No wagers are placed, and the figures are illustrative rather than live odds.
        </p>
      </div>
    </section>
  );
}

function PromotedView({
  mathResult,
  wager,
}: {
  mathResult: BetMathResult;
  wager: number;
}) {
  return (
    <div className="mt-5">
      <div className="mb-4 grid grid-cols-2 gap-3">
        <Metric label="Displayed parlay odds" value={`${mathResult.combinedDecimalOdds.toFixed(2)}x`} emphasis="blue" />
        <Metric label="Potential return" value={formatCurrency(mathResult.potentialPayout)} emphasis="green" />
      </div>
      <div className="mb-2 flex items-center justify-between text-xs text-[#929aa6]">
        <span>Wager</span>
        <span className="text-[#e6e9ee]">{formatCurrency(wager)}</span>
      </div>
      <div className="flex items-center justify-between border-t border-[#343943] pt-2 text-xs">
        <span className="text-[#929aa6]">Potential profit</span>
        <span className="font-medium text-[#e6e9ee]">{formatCurrency(mathResult.potentialProfit)}</span>
      </div>
      <div className="mt-4 space-y-1">
        {mathResult.legs.map((leg) => (
          <div
            key={leg.id}
            className="flex items-center justify-between gap-3 border-t border-[#2d323b] py-2 text-xs"
          >
            <span className="min-w-0 truncate text-[#c3c8d0]">
              {leg.player} <span className="text-[#818995]">· {leg.prop}</span>
            </span>
            <span className="shrink-0 rounded-sm border border-[#155995] bg-[#0b3765] px-2 py-1 font-semibold text-[#72bdff]">
              {formatOdds(leg.odds)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RealityView({
  mathResult,
  wager,
}: {
  mathResult: BetMathResult;
  wager: number;
}) {
  const winChance = mathResult.trueProbability;
  const oneIn = winChance > 0 ? Math.round(1 / winChance) : 0;

  return (
    <div className="mt-5">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Metric
          label="Modelled joint chance"
          value={formatPct(winChance * 100, 2)}
          emphasis="red"
        />
        <Metric
          label="Book-implied chance"
          value={formatPct(mathResult.impliedProbability * 100, 2)}
        />
        <Metric
          label={`Expected value · ${formatCurrency(wager)}`}
          value={formatCurrency(mathResult.expectedValue)}
          emphasis="red"
        />
      </div>

      <div className="mt-5 overflow-hidden rounded border border-[#51242c]">
        <div className="grid grid-cols-[minmax(0,1.7fr)_0.7fr_0.8fr] gap-2 bg-[#21141a] px-3 py-2 text-[10px] font-medium uppercase tracking-wide text-[#c78c91]">
          <span>Selection</span>
          <span className="text-right">Odds</span>
          <span className="text-right">Est. chance</span>
        </div>
        {mathResult.legs.map((leg) => (
          <div
            key={leg.id}
            className="grid grid-cols-[minmax(0,1.7fr)_0.7fr_0.8fr] gap-2 border-t border-[#3b2229] px-3 py-2.5 text-xs"
          >
            <span className="min-w-0 truncate text-[#d2d6dc]">
              {leg.player} · {leg.prop}
            </span>
            <span className="text-right text-[#c5cad2]">{formatOdds(leg.odds)}</span>
            <span className="text-right font-medium text-[#ff707d]">{formatPct(leg.trueProb * 100)}</span>
          </div>
        ))}
        <div className="grid grid-cols-[minmax(0,1.7fr)_0.7fr_0.8fr] gap-2 border-t border-[#51242c] bg-[#2b131a] px-3 py-2.5 text-xs font-medium">
          <span className="text-[#d2d6dc]">Combined parlay</span>
          <span className="text-right text-[#c5cad2]">{mathResult.combinedDecimalOdds.toFixed(2)}x</span>
          <span className="text-right font-semibold text-[#ff4658]">{formatPct(winChance * 100)}</span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded border border-[#6e2a35] bg-[#2b1119] px-3 py-2.5 text-xs">
        <span className="text-[#e4999f]">Modelled margin vs. displayed odds</span>
        <span className="font-semibold text-[#ff4658]">{formatPct(mathResult.houseHoldPct)}</span>
      </div>
      <p className="mt-3 text-xs leading-5 text-[#a0a7b2]">
        The model estimates about 1 win in {oneIn}. It multiplies each pick&apos;s probability and assumes the picks are
        independent, so same-game correlation is not captured. Expected value: {formatCurrency(mathResult.expectedValue)} per
        {" "}{formatCurrency(wager)} example wager.
      </p>
    </div>
  );
}

function Metric({
  label,
  value,
  emphasis,
}: {
  label: string;
  value: string;
  emphasis?: "red" | "green" | "blue" | "amber";
}) {
  const emphasisClass = {
    red: "text-[#ff4658]",
    green: "text-[#32f05a]",
    blue: "text-[#49aaff]",
    amber: "text-[#ffad42]",
  }[emphasis ?? "blue"];

  return (
    <div className={`min-w-0 rounded border bg-[#070d17] p-3 ${
      emphasis === "red" ? "border-[#5a2730]" : emphasis === "amber" ? "border-[#564027]" : "border-[#183958]"
    }`}>
      <p className="text-[10px] font-medium leading-4 text-[#949ca8]">{label}</p>
      <p className={`mt-1 truncate text-xl font-semibold ${emphasisClass}`}>
        {value}
      </p>
    </div>
  );
}
