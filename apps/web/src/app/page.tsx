"use client";

import { useBetState } from "@/hooks/useBetState";
import Header from "@/components/Header";
import ScenarioPicker from "@/components/ScenarioPicker";
import BetBuilder from "@/components/BetBuilder";
import BetSlip from "@/components/BetSlip";
import Simulator from "@/components/Simulator";
import Footer from "@/components/Footer";

export default function Home() {
  const {
    isRealityMode,
    selectedScenario,
    selectedScenarioId,
    scenarios,
    activeLegIds,
    wagerAmount,
    mathResult,
    toggleLeg,
    selectAllLegs,
    clearLegs,
    selectScenario,
    setWagerAmount,
    toggleRealityMode,
  } = useBetState();

  // Calculate payout multiplier for simulator (decimal odds - 1)
  const payoutMultiplier = mathResult.combinedDecimalOdds > 0
    ? mathResult.combinedDecimalOdds - 1
    : 0;

  return (
    <div id="top" className="odds-grid flex min-h-screen flex-col">
      <Header isRealityMode={isRealityMode} onToggle={toggleRealityMode} />

      <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 pb-8 pt-5 sm:px-6">
        <div className="mb-3">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#929aa6]">
            Educational sportsbook example <span className="px-1 text-[#5b626d]">/</span> NBA
          </p>
          <ScenarioPicker
            scenarios={scenarios}
            selectedId={selectedScenarioId}
            onSelect={selectScenario}
          />
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(390px,0.92fr)]">
          <div id="builder">
            <BetBuilder
              scenario={selectedScenario}
              isRealityMode={isRealityMode}
              activeLegIds={activeLegIds}
              onToggleLeg={toggleLeg}
              onSelectAll={selectAllLegs}
              onClear={clearLegs}
            />
          </div>

          <BetSlip
            isRealityMode={isRealityMode}
            wager={wagerAmount}
            onWagerChange={setWagerAmount}
            mathResult={mathResult}
          />
        </div>

        <details id="simulator" className="mt-4 overflow-hidden rounded border border-[#30343d] bg-[#191c22]">
          <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-[#d5d9df] hover:bg-[#20242b]">
            Bankroll simulator
            <span className="ml-2 text-xs font-normal text-[#858d98]">Run an illustrative Monte Carlo projection</span>
          </summary>
          <div className="border-t border-[#30343d] p-4">
            <Simulator
              isRealityMode={isRealityMode}
              winProbability={mathResult.trueProbability}
              payoutMultiplier={payoutMultiplier}
              wagerAmount={wagerAmount}
            />
          </div>
        </details>
      </main>

      <Footer />
    </div>
  );
}
