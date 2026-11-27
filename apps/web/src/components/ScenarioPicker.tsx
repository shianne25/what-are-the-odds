"use client";

import type { Scenario } from "@/lib/types";

interface ScenarioPickerProps {
  scenarios: Scenario[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function ScenarioPicker({
  scenarios,
  selectedId,
  onSelect,
}: ScenarioPickerProps) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto border-b border-[#30343d]">
      {scenarios.map((scenario) => (
        <button
          key={scenario.id}
          onClick={() => onSelect(scenario.id)}
          className={`relative shrink-0 px-4 py-3 text-[12px] font-bold transition-all ${
            selectedId === scenario.id
              ? "text-white after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-[#2f73f4]"
              : "text-[#9da4af] hover:text-white"
          }`}
        >
          <span className="hidden sm:inline">{scenario.matchup}</span>
          <span className="sm:hidden">{scenario.title}</span>
        </button>
      ))}
    </div>
  );
}
