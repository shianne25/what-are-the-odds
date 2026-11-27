"use client";

export default function Footer() {
  return (
    <footer id="about" className="border-t border-[#2d323a] bg-[#171a20] py-5">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-col gap-2 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <p className="max-w-xl text-xs leading-5 text-[#929aa6]">
            <strong className="font-medium text-[#cbd0d8]">What Are The Odds?</strong> — An educational tool for understanding sportsbook pricing and probability.
          </p>
          <p className="text-xs leading-5 text-[#929aa6]">
            Gambling support: <strong className="font-medium text-[#cbd0d8]">1-800-522-4700</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
