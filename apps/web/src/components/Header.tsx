"use client";

interface HeaderProps {
  isRealityMode: boolean;
  onToggle: () => void;
}

export default function Header({ isRealityMode, onToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#162c49] bg-[#050b15]/95">
      <div className="mx-auto flex h-[60px] max-w-[1320px] items-center px-4 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="What Are The Odds? home">
          <span className="flex h-8 w-8 items-center justify-center rounded border border-[#2785e8] bg-[#0b2444] text-[11px] font-extrabold tracking-tight text-[#59b5ff]">
            W/O
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#f2f4f7] sm:block">
            WHAT ARE THE ODDS?
          </span>
        </a>

        <nav className="ml-8 hidden h-full items-center gap-6 text-[13px] lg:flex" aria-label="Main navigation">
          <a href="#top" className="flex h-full items-center border-b-2 border-[#398fff] px-1 text-[#f2f4f7]">
            Overview
          </a>
          <a href="#builder" className="text-[#a6adb8] hover:text-white">Bet builder</a>
          <a href="#analysis" className="text-[#a6adb8] hover:text-white">Odds analysis</a>
          <a href="#simulator" className="text-[#a6adb8] hover:text-white">Simulator</a>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <span className={`hidden text-[11px] font-black tracking-wide sm:block ${isRealityMode ? "text-[#687386]" : "text-[#38f05c] drop-shadow-[0_0_8px_rgba(56,240,92,0.55)]"}`}>
            PROMOTED
          </span>
          <button
            type="button"
            role="switch"
            aria-label="Switch between promoted and reality view"
            aria-checked={isRealityMode}
            onClick={onToggle}
            className={`relative h-7 w-[52px] rounded-full border transition-colors ${
              isRealityMode
                ? "border-[#a9273a] bg-[#721d2b]"
                : "border-[#3d4a5b] bg-[#1a2330]"
            }`}
          >
            <span className={`absolute left-0 top-[3px] h-[19px] w-[19px] rounded-full transition-all ${
              isRealityMode
                ? "translate-x-[28px] bg-[#ff5868] shadow-[0_0_10px_rgba(255,76,93,0.6)]"
                : "translate-x-1 bg-[#8491a3]"
            }`} />
          </button>
          <span className={`hidden text-[11px] font-black tracking-wide sm:block ${isRealityMode ? "text-[#ff4c5d] drop-shadow-[0_0_8px_rgba(255,76,93,0.45)]" : "text-[#687386]"}`}>
            REALITY
          </span>
        </div>
      </div>
    </header>
  );
}
