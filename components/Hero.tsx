import Link from "next/link";

interface HeroProps {
  latestVideoTitle?: string;
}

export default function Hero({ latestVideoTitle }: HeroProps) {
  return (
    <section id="top" className="pt-8 md:pt-10">
      <div className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-8 items-center">
        {/* Left Column */}
        <div className="min-w-0">
          <h1 className="text-[2.05rem] sm:text-5xl md:text-[3.4rem] mb-4">
            Keep your studies{" "}
            <br className="sm:hidden" />
            <span className="relative inline-block whitespace-nowrap">
              on track
              <svg
                className="absolute -left-1 -bottom-1.5 w-[calc(100%+8px)] h-4"
                viewBox="0 0 210 18"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  className="stroke-draw"
                  d="M3 12C48 4 132 3 207 10"
                  stroke="#FF9D02"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="text-lg text-[#5A534D] mb-6 max-w-md">
            Notes, papers and videos for Class 9 and 10.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link href="#class-9" className="btn-primary">
              Start with Class 9
            </Link>
            <Link href="#c9-papers" className="btn-secondary">
              Question papers
            </Link>
          </div>

          {/* Looping teal doodle arrow */}
          <div className="mt-4" aria-hidden="true">
            <svg width="110" height="44" viewBox="0 0 110 44" fill="none">
              <path
                className="stroke-draw-loop"
                d="M6 12C24 34 46 34 52 20C57 9 43 6 40 16C36 28 66 34 98 22"
                stroke="#2B7E76"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                className="stroke-draw-loop"
                d="M90 16L100 22L92 31"
                stroke="#2B7E76"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Right Column: Original Student-with-books SVG over offset teal blocks */}
        <div className="flex justify-center" aria-hidden="true">
          <div className="relative w-full max-w-[390px] pr-3.5 pb-3.5">
            <div className="absolute top-4 left-4 right-0 bottom-0 bg-deep-teal/30 rounded-[24px]" />
            <div className="relative bg-teal rounded-[24px] pt-6 px-5 overflow-hidden min-h-[285px] flex items-end justify-center">
              {/* Twinkling orange spark marks */}
              <svg
                className="absolute top-3.5 left-4 pointer-events-none"
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
              >
                <path
                  className="spark-twinkle"
                  d="M14 6V20M7 13H21"
                  stroke="#FF9D02"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  className="spark-twinkle spark-delay-1"
                  d="M40 14L44 24M36 21L48 17"
                  stroke="#FF9D02"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  className="spark-twinkle spark-delay-2"
                  d="M24 34L28 42M21 39L31 37"
                  stroke="#FF9D02"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>

              {/* White line doodles on teal */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 360 300"
                fill="none"
              >
                <circle
                  cx="42"
                  cy="48"
                  r="14"
                  stroke="#FBF7F4"
                  strokeWidth="2"
                  opacity="0.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M295 45L308 32M312 52L328 48"
                  stroke="#FBF7F4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                <path
                  d="M32 238C45 224 62 246 76 232"
                  stroke="#FBF7F4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                <rect
                  x="284"
                  y="218"
                  width="28"
                  height="22"
                  rx="4"
                  stroke="#FBF7F4"
                  strokeWidth="2"
                  opacity="0.55"
                />
                <line
                  x1="290"
                  y1="226"
                  x2="306"
                  y2="226"
                  stroke="#FBF7F4"
                  strokeWidth="2"
                  opacity="0.55"
                />
                <line
                  x1="290"
                  y1="233"
                  x2="302"
                  y2="233"
                  stroke="#FBF7F4"
                  strokeWidth="2"
                  opacity="0.55"
                />
              </svg>

              {/* Student with books illustration */}
              <svg className="relative z-10 w-[240px] h-auto" viewBox="0 0 280 280" fill="none">
                <path
                  d="M68 270C72 214 102 192 140 192C178 192 208 214 212 270H68Z"
                  fill="#FBF7F4"
                  stroke="#25211E"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M118 194C126 206 154 206 162 194"
                  stroke="#25211E"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <rect
                  x="128"
                  y="166"
                  width="24"
                  height="28"
                  rx="10"
                  fill="#E8B89A"
                  stroke="#25211E"
                  strokeWidth="2.8"
                />
                <circle
                  cx="140"
                  cy="126"
                  r="46"
                  fill="#E8B89A"
                  stroke="#25211E"
                  strokeWidth="3"
                />
                <path
                  d="M94 122C94 92 114 72 140 72C166 72 186 92 186 122C180 104 164 96 140 96C116 96 100 104 94 122Z"
                  fill="#25211E"
                />
                <circle cx="140" cy="68" r="16" fill="#25211E" />
                <circle cx="124" cy="128" r="4" fill="#25211E" />
                <circle cx="156" cy="128" r="4" fill="#25211E" />
                <path
                  d="M128 145C135 152 145 152 152 145"
                  stroke="#25211E"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="114" cy="138" r="5" fill="#FF9D02" opacity="0.45" />
                <circle cx="166" cy="138" r="5" fill="#FF9D02" opacity="0.45" />
                <rect
                  x="82"
                  y="218"
                  width="116"
                  height="24"
                  rx="6"
                  fill="#FF9D02"
                  stroke="#25211E"
                  strokeWidth="2.8"
                />
                <line
                  x1="96"
                  y1="230"
                  x2="184"
                  y2="230"
                  stroke="#25211E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <rect
                  x="90"
                  y="194"
                  width="102"
                  height="24"
                  rx="6"
                  fill="#2B7E76"
                  stroke="#25211E"
                  strokeWidth="2.8"
                />
                <line
                  x1="104"
                  y1="206"
                  x2="176"
                  y2="206"
                  stroke="#FBF7F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <rect
                  x="98"
                  y="172"
                  width="88"
                  height="22"
                  rx="6"
                  fill="#EFEFEF"
                  stroke="#25211E"
                  strokeWidth="2.8"
                />
                <circle
                  cx="88"
                  cy="216"
                  r="10"
                  fill="#E8B89A"
                  stroke="#25211E"
                  strokeWidth="2.6"
                />
                <circle
                  cx="192"
                  cy="216"
                  r="10"
                  fill="#E8B89A"
                  stroke="#25211E"
                  strokeWidth="2.6"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Two Small Hero Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="#videos"
          className="hover-card flex items-center gap-4 bg-card-grey rounded-[24px] p-5 no-underline text-ink"
        >
          <span className="card-doodle w-12 h-12 rounded-2xl bg-teal text-white flex items-center justify-center shrink-0">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          </span>
          <span className="flex-1 min-w-0">
            <strong className="block font-[family-name:var(--font-heading)] text-2xl font-normal leading-tight">
              Latest video
            </strong>
            <span className="block text-sm text-[#5A534D] truncate">
              {latestVideoTitle || "Watch step-by-step chapter explanations."}
            </span>
          </span>
          <span className="card-arrow text-xl font-bold text-deep-teal" aria-hidden="true">
            &rarr;
          </span>
        </Link>

        <Link
          href="#c9-papers"
          className="hover-card flex items-center gap-4 bg-card-grey rounded-[24px] p-5 no-underline text-ink"
        >
          <span className="card-doodle w-12 h-12 rounded-2xl bg-teal text-white flex items-center justify-center shrink-0">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </span>
          <span className="flex-1 min-w-0">
            <strong className="block font-[family-name:var(--font-heading)] text-2xl font-normal leading-tight">
              Previous question papers
            </strong>
            <span className="block text-sm text-[#5A534D]">
              School, practice &amp; CBSE sample papers.
            </span>
          </span>
          <span className="card-arrow text-xl font-bold text-deep-teal" aria-hidden="true">
            &rarr;
          </span>
        </Link>
      </div>
    </section>
  );
}
