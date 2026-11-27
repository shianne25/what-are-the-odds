"use client";

import type { Scenario, Leg } from "@/lib/types";
import { formatOdds, impliedProbability, formatPct } from "@/lib/betMath";

interface BetBuilderProps {
  scenario: Scenario;
  isRealityMode: boolean;
  activeLegIds: string[];
  onToggleLeg: (legId: string) => void;
  onSelectAll: () => void;
  onClear: () => void;
}

export default function BetBuilder({
  scenario,
  isRealityMode,
  activeLegIds,
  onToggleLeg,
  onSelectAll,
  onClear,
}: BetBuilderProps) {
  return (
    <section className={`overflow-hidden rounded border ${
      isRealityMode ? "border-[#53252d] bg-[#080d16]" : "border-[#12345b] bg-[#061426]"
    }`} aria-labelledby="builder-heading">
      {/* Matchup Header */}
      <header className={`border-b px-4 py-3 ${isRealityMode ? "border-[#3c2028]" : "border-[#12345b]"}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#7789a3]">
              <span className={`mr-1 inline-block h-1.5 w-1.5 rounded-full ${isRealityMode ? "bg-[#ff4658]" : "bg-[#32f05a] shadow-[0_0_8px_rgba(50,240,90,0.75)]"}`} />
              Example market <span className="px-1 text-[#59616d]">·</span> {scenario.legs.length} selections
            </p>
            <h2 id="builder-heading" className="text-[17px] font-semibold text-[#f1f3f6]">
              {scenario.matchup}
            </h2>
          </div>
          <div className="text-right">
            <span className="rounded-sm border border-[#424854] px-2 py-1 text-[10px] font-medium text-[#aeb5c0]">
              NBA
            </span>
          </div>
        </div>
      </header>

      <div className={`flex items-center justify-between border-b px-4 py-2.5 ${isRealityMode ? "border-[#382229] bg-[#14151d]" : "border-[#12345b] bg-[#0a1d34]"}`}>
        <div>
          <p className="text-xs font-medium text-[#e2e5ea]">Same-game parlay</p>
          <p className="mt-0.5 text-[11px] text-[#89919d]">{scenario.subtitle}</p>
        </div>
        <span className="text-[10px] text-[#89919d]">ILLUSTRATIVE</span>
      </div>

      {/* Prop List */}
      <div className="px-3 pt-2">
        {scenario.legs.map((leg) => (
          <PropItem
            key={leg.id}
            leg={leg}
            isSelected={activeLegIds.includes(leg.id)}
            isRealityMode={isRealityMode}
            onToggle={() => onToggleLeg(leg.id)}
          />
        ))}
      </div>

      <div className={`mx-3 mb-3 mt-2 flex items-center justify-between border-t pt-3 ${isRealityMode ? "border-[#382229]" : "border-[#12345b]"}`}>
        <span className={`text-xs font-medium ${isRealityMode ? "text-[#ff6b76]" : "text-[#38f05c]"}`}>
          {activeLegIds.length} selected
        </span>
        <div className="flex gap-2">
          <button
            onClick={onSelectAll}
            className="rounded-sm border border-[#31e852] bg-[#20c944] px-4 py-2 text-xs font-extrabold text-[#03100a] shadow-[0_0_16px_rgba(50,240,90,0.22)] hover:bg-[#39f05a]"
          >
            Add all picks
          </button>
          <button
            onClick={onClear}
            className="rounded border border-[#315174] bg-[#0d2947] px-3 py-1.5 text-xs text-[#c8ddf5] hover:bg-[#12385e]"
          >
            Clear
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Individual Prop Item ────────────────────────────────────────────────────

interface PropItemProps {
  leg: Leg;
  isSelected: boolean;
  isRealityMode: boolean;
  onToggle: () => void;
}

function PropItem({ leg, isSelected, isRealityMode, onToggle }: PropItemProps) {
  const implied = impliedProbability(leg.odds);
  return (
    <button
      onClick={onToggle}
      aria-pressed={isSelected}
      className={`flex w-full items-center justify-between gap-3 border-b px-2 py-3 text-left ${
        isRealityMode && isSelected
          ? "border-[#632831] bg-[#26151b]"
          : isSelected
            ? "border-[#145aa0] bg-[#0d2948]"
            : isRealityMode
              ? "border-[#29212a] hover:bg-[#15131b]"
              : "border-[#102b49] hover:bg-[#0b1d32]"
      }`}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
          isSelected
            ? isRealityMode ? "border-[#ff4658] bg-[#ff4658]" : "border-[#32f05a] bg-[#32f05a] shadow-[0_0_9px_rgba(50,240,90,0.55)]"
            : "border-[#53627a]"
        }`}>
          {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-[#15181e]" />}
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1.5">
            <span className="truncate text-[13px] font-medium text-[#e5e8ed]">{leg.player}</span>
            <span className="text-[10px] text-[#858d98]">{leg.team}</span>
          </span>
          <span className="mt-0.5 block truncate text-xs text-[#9ba3af]">{leg.prop}</span>
          {isRealityMode && (
            <span className="mt-1 block text-[10px] text-[#b47b80]">
              Implied {formatPct(implied * 100)} <span className="px-1">·</span> Estimated {formatPct(leg.trueProb * 100)}
            </span>
          )}
        </span>
      </span>
      <span className={`min-w-[66px] shrink-0 rounded-sm border px-3 py-2 text-center text-xs font-semibold ${
        isRealityMode
          ? "border-[#71303a] bg-[#351820] text-[#ff7480]"
          : "border-[#14589a] bg-[#0b3765] text-[#72bdff]"
      }`}>
        {formatOdds(leg.odds)}
      </span>
    </button>
  );
}
