"use client";

export default function MoreMatcha() {
  return (
    <section className="relative w-full bg-[#C1D4B6] overflow-hidden flex flex-col items-center">
      {/* Upper Spacer / Ribbon Container */}
      <div className="relative w-full h-[150px] md:h-[200px]">
        {/* Arching Ribbon Divider */}
        <div className="absolute top-0 left-[-15%] right-[-15%] w-[130%] z-30 pointer-events-none">
          <svg viewBox="0 0 1440 500" className="w-full h-auto drop-shadow-2xl" preserveAspectRatio="xMidYMax slice">
            {/* Create the arch */}
            <path
              id="arch-ribbon"
              d="M -100 500 Q 720 0 1540 500"
              fill="transparent"
              stroke="#234A28"
              strokeWidth="180"
            />
            <text 
              className="text-[90px] md:text-[130px] font-black fill-[#C1D4B6] uppercase tracking-[-0.04em]"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="central"
            >
              <textPath href="#arch-ribbon" startOffset="50%" textAnchor="middle">
                - IT'S A MATCH(A) - IT'S A MATCH(A) - IT'S A MATCH(A) - 
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* New Content Section (Below Ribbon) */}
      <div className="relative z-10 w-full pt-20 pb-32 md:pt-32 md:pb-48 px-4 flex flex-col items-center text-center gap-2">
        <h2 className="text-[#234A28] text-5xl md:text-[110px] font-black tracking-tighter leading-[0.85] uppercase">
          You deserve the best.
        </h2>
        <h2 className="text-[#234A28] text-5xl md:text-[110px] font-black tracking-tighter leading-[0.85] uppercase">
          You deserve More:
        </h2>
        <h2 className="text-[#8FB781] text-5xl md:text-[110px] font-black tracking-tighter leading-[0.85] uppercase">
          Iced Matcha Latte.
        </h2>
      </div>
    </section>
  );
}