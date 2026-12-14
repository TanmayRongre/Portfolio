import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import TornPaperEdge from "./TornPaperEdge";
import PortraitSticker from "./PortraitSticker";

gsap.registerPlugin(ScrollTrigger);

const NAME = "TANMAY RONGRE";
// Lowered floor (1.7rem) + whitespace-nowrap prevents 2-line wrapping on 360px phones
const NAME_SIZE = "text-[clamp(1.7rem,8.8vw,9rem)]";

/* ======================================================================
   ABOUT ME — EDIT ME! ★
   ====================================================================== */
const INFO = {
  who: {
    title: "WHO?",
    rotate: "-rotate-1 md:-rotate-2",
    lines: [
      "TANMAY RONGRE, 18",
      "FULL-STACK & APPLIED AI",
      "BUILDING FROM AMRAVATI, IN",
      "SHIP FAST, OBSESS OVER CRAFT",
    ],
  },
  statement:
    "I build high-impact products by combining AI-assisted workflows with hands-on coding knowledge to engineer scalable architectures.",
};

/**
 * Arched jagged bottom paper tear with folded/curled paper flaps & soft shadows.
 * Rises from the bottom in Phase 4 to frame the composition and transition
 * into the next section.
 */

/**
 * Inverted jagged top paper tear in black (#030202) with dark curled/folded
 * paper flaps & drop shadows hanging down over the top of the yellow sheet.
 */
function TopTornPaperCut({ className = "" }) {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <filter id="top-tear-shadow" x="-5%" y="-15%" width="110%" height="145%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="6"
            floodColor="#030202"
            floodOpacity="0.32"
          />
        </filter>
        <filter id="top-flap-shadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow
            dx="2"
            dy="5"
            stdDeviation="4"
            floodColor="#030202"
            floodOpacity="0.45"
          />
        </filter>
        {/* Subtle charcoal-to-black highlights so the folded flaps read clearly */}
        <linearGradient id="top-flap-grad-a" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2e2c2c" />
          <stop offset="55%" stopColor="#161515" />
          <stop offset="100%" stopColor="#030202" />
        </linearGradient>
        <linearGradient id="top-flap-grad-b" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#414727" />
          <stop offset="55%" stopColor="#394d03" />
          <stop offset="100%" stopColor="#030202" />
        </linearGradient>
      </defs>

      {/* Main black torn sheet hanging from the top edge */}
      <path
        filter="url(#top-tear-shadow)"
        fill="#030302"
        d="M0,0 L0,76 L54,64 L112,92 L176,80 L244,112 L310,98 L385,126 L458,108 L534,132 L610,114 L692,138 L768,118 L846,134 L924,106 L1002,122 L1086,96 L1164,110 L1242,82 L1318,94 L1386,68 L1440,78 L1440,0 Z"
      />

      {/* Curled / folded black paper flaps along the tear seam */}
      <polygon
        filter="url(#top-flap-shadow)"
        fill="url(#top-flap-grad-a)"
        points="48,66 136,88 94,32"
      />
      <polygon
        filter="url(#top-flap-shadow)"
        fill="url(#top-flap-grad-b)"
        points="296,101 388,124 348,68"
      />
      <polygon
        filter="url(#top-flap-shadow)"
        fill="url(#top-flap-grad-a)"
        points="530,131 620,116 582,66"
      />
      <polygon
        filter="url(#top-flap-shadow)"
        fill="url(#top-flap-grad-b)"
        points="842,133 932,108 886,64"
      />
      <polygon
        filter="url(#top-flap-shadow)"
        fill="url(#top-flap-grad-a)"
        points="1156,108 1246,84 1196,42"
      />
      <polygon
        filter="url(#top-flap-shadow)"
        fill="url(#top-flap-grad-b)"
        points="1340,86 1434,76 1398,28"
      />
    </svg>
  );
}

/**
 * Pronounced inverted-U (∩) jagged bottom paper tear with folded paper flaps.
 * Stays low under the side flanks and arches high in the center to tuck
 * directly beneath the centered portrait.
 */
function BottomTornPaperCut({ className = "" }) {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <filter id="tear-shadow" x="-5%" y="-15%" width="110%" height="140%">
          <feDropShadow
            dx="0"
            dy="-6"
            stdDeviation="6"
            floodColor="#030202"
            floodOpacity="0.22"
          />
        </filter>
        <filter id="flap-shadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow
            dx="2"
            dy="5"
            stdDeviation="4"
            floodColor="#030202"
            floodOpacity="0.28"
          />
        </filter>
        <linearGradient id="flap-grad-a" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#e9e2da" />
          <stop offset="100%" stopColor="#cfc6bc" />
        </linearGradient>
        <linearGradient id="flap-grad-b" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e6dfd7" />
          <stop offset="100%" stopColor="#c7beb4" />
        </linearGradient>
      </defs>

      {/* Low outer wings rising steeply into a centered inverted-U arch */}
      <path
        filter="url(#tear-shadow)"
        fill="#FFF6EF"
        data-bottom-tear-fill
        d="M0,320 L0,275 L55,282 L115,266 L180,274 L245,254 L310,260 L370,232 L425,198 L472,148 L515,114 L562,74 L615,58 L668,38 L720,46 L776,34 L832,54 L882,70 L930,110 L974,146 L1020,194 L1074,230 L1135,256 L1200,250 L1265,272 L1330,264 L1390,280 L1440,272 L1440,320 Z"
      />

      {/* Curled / folded paper flaps following the inverted-U slope */}
      <polygon
        filter="url(#flap-shadow)"
        fill="url(#flap-grad-a)"
        points="115,266 196,269 156,308"
      />
      <polygon
        filter="url(#flap-shadow)"
        fill="url(#flap-grad-b)"
        points="425,198 472,148 476,214"
      />
      <polygon
        filter="url(#flap-shadow)"
        fill="url(#flap-grad-a)"
        points="562,74 635,50 606,108"
      />
      <polygon
        filter="url(#flap-shadow)"
        fill="url(#flap-grad-b)"
        points="812,47 882,70 838,108"
      />
      <polygon
        filter="url(#flap-shadow)"
        fill="url(#flap-grad-a)"
        points="974,146 1020,194 966,210"
      />
      <polygon
        filter="url(#flap-shadow)"
        fill="url(#flap-grad-b)"
        points="1265,272 1348,268 1304,310"
      />
    </svg>
  );
}

export default function HeroSection() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    let cancelled = false;
    const mm = gsap.matchMedia(rootRef);

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isMobile, reduceMotion } = context.conditions;
        const root = rootRef.current;

        const dot = root.querySelector("[data-dot]");
        const nameLockup = root.querySelector("[data-name-lockup]");
        const nameText = root.querySelector("[data-name-text]");
        const nameReveal = root.querySelector("[data-name-reveal]");
        const nameGhost = root.querySelector("[data-name-ghost]");
        const scrollCue = root.querySelector("[data-scroll-cue]");
        const cornerNotes = root.querySelectorAll("[data-corner-note]");
        const paperSheet = root.querySelector("[data-paper-sheet]");
        const paperBg = root.querySelector("[data-paper-bg]");
        const bottomTear = root.querySelector("[data-bottom-tear]");
        const bottomTearFill = root.querySelector("[data-bottom-tear-fill]");
        const portraitSticker = root.querySelector("[data-portrait-sticker]");
        const whoCard = root.querySelector("[data-who-card]");
        const statement = root.querySelector("[data-statement]");

        const measureTravel = () =>
          Math.max(0, (nameText?.offsetWidth ?? 0) / 2 - 4);
        let travel = measureTravel();

        // Reduced motion: jump straight to the clean finished About Me frame.
        if (reduceMotion) {
          gsap.set(nameLockup, { opacity: 0, y: -80 });
          gsap.set(paperSheet, { yPercent: 0 });
          gsap.set(bottomTear, { yPercent: 0 });
          gsap.set(portraitSticker, { y: 0, rotation: -2, scale: 1, opacity: 1 });
          gsap.set([whoCard, statement], { opacity: 1, x: 0, y: 0, scale: 1 });
          gsap.set([dot, scrollCue, ...cornerNotes], { opacity: 0 });
          return;
        }

        // Initial (pre-scroll) states — set before first paint, no flash.
        gsap.set(nameReveal, { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set(paperSheet, { yPercent: 90 });
        gsap.set(bottomTear, { yPercent: 100 });
        gsap.set(portraitSticker, {
          y: isMobile ? 90 : 140,
          rotation: 5,
          scale: 0.92,
          opacity: 0,
        });
        gsap.set(whoCard, {
          opacity: 0,
          x: isMobile ? 0 : -32,
          y: 22,
          scale: 0.94,
        });
        gsap.set(statement, {
          opacity: 0,
          x: isMobile ? 0 : 32,
          y: 22,
          scale: 0.94,
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            // Shorter runway on mobile so touch-scrolling feels snappy
            end: () => `+=${window.innerHeight * (isMobile ? 4.2 : 5.4)}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              travel = measureTravel();
            },
          },
        });

        // Scroll cue & corner notes exit immediately on scroll.
        tl.to(scrollCue, { opacity: 0, y: -12, duration: 0.35, ease: "power1.out" }, 0)
          .to(cornerNotes, { opacity: 0, duration: 0.4, ease: "power1.out" }, 0.15);

        // PHASE 1 — dot travels centre → middle-left edge of the name.
        tl.to(dot, { x: () => -travel, duration: 1.1, ease: "power2.inOut" }, 0);

        // PHASE 2 — dot rebounds left → right, dragging the name into view.
        tl.to(dot, { x: () => travel, duration: 1.9, ease: "power2.inOut" }, 1.1)
          .to(
            nameReveal,
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.9, ease: "power2.inOut" },
            1.1,
          )
          .to(nameGhost, { opacity: 0.12, duration: 0.9, ease: "power1.out" }, 1.7);

        // PHASE 3 — yellow sheet rises, portrait locks in, and TANMAY RONGRE
        // slides up to the upper band (stays 100% visible).
        tl.to(paperSheet, { yPercent: 0, duration: 1.15, ease: "power2.inOut" }, 3.15)
          .to(dot, { scale: 0, opacity: 0, duration: 0.35, ease: "power1.in" }, 3.25)
          .to(
            nameLockup,
            {
              y: () => -window.innerHeight * (isMobile ? 0.34 : 0.28),
              duration: 1.05,
              ease: "power2.inOut",
            },
            3.35,
          )
          .to(
            portraitSticker,
            { y: 0, rotation: -2, scale: 1, opacity: 1, duration: 1.0, ease: "power3.out" },
            3.5,
          );

        // Short hold (4.5 → 4.85) — PFP locked in, name sits clearly above it.

        // PHASE 4 (Next scroll motion) — fade name out while bottom paper cut,
        // WHO? card, and statement enter.
        tl.to(
          nameLockup,
          {
            y: () => -window.innerHeight * (isMobile ? 0.4 : 0.35),
            opacity: 0,
            duration: 0.75,
            ease: "power2.in",
          },
          4.85,
        )
          .to(
            bottomTear,
            { yPercent: 0, duration: 0.95, ease: "power2.out" },
            4.95,
          )
          .to(
            [whoCard, statement],
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: "back.out(1.4)",
              stagger: 0.12,
            },
            5.1,
          );

        // PHASE 5 — Pinned Color Swap: invert yellow & cream before unpinning
        // into the next section.
        tl.to(
          paperBg,
          { backgroundColor: "#FFF6EF", duration: 1.0, ease: "power2.inOut" },
          6.0,
        )
          .to(
            bottomTearFill,
            { fill: "#FDD82D", duration: 1.0, ease: "power2.inOut" },
            6.0,
          )
          .to(
            whoCard,
            { backgroundColor: "#FDD82D", duration: 1.0, ease: "power2.inOut" },
            6.0,
          );
      },
    );

    // Re-measure name width once the display font finishes loading.
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      data-hero-pin
      className="relative h-svh w-full overflow-hidden bg-ink"
    >
      {/* Halftone texture bleeding in from the corners */}
      <div
        aria-hidden="true"
        className="halftone-dots-light absolute -right-16 -top-16 h-60 w-60 opacity-70 [mask-image:radial-gradient(circle,black_30%,transparent_70%)] sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="halftone-dots-light absolute -bottom-20 -left-20 h-72 w-72 opacity-50 [mask-image:radial-gradient(circle,black_25%,transparent_70%)] sm:h-96 sm:w-96"
      />

      {/* Corner notes framing the empty stage */}
      <p
        data-corner-note
        className="absolute left-4 top-4 z-30 font-mono text-[9px] uppercase tracking-[0.22em] text-cream/60 sm:left-8 sm:top-7 sm:text-[10px] sm:tracking-[0.3em]"
      >
        Tanmay Rongre — Portfolio
      </p>
      <p
        data-corner-note
        className="absolute right-4 top-4 z-30 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-cream/60 sm:right-8 sm:top-7 sm:block"
      >
        MERN · GSAP · ©2026
      </p>

      {/* Name lockup — single line at all widths so dot sweep always matches */}
      <div
        data-name-lockup
        className="pointer-events-none absolute inset-x-0 top-1/2 z-[25] -translate-y-1/2 px-3 sm:px-4 will-change-transform"
      >
        <div className="-rotate-1">
          <div className="relative mx-auto w-fit">
            <div
              aria-hidden="true"
              data-name-ghost
              className={`text-stroke-cream font-display ${NAME_SIZE} select-none whitespace-nowrap uppercase leading-none tracking-tight opacity-35`}
            >
              {NAME}
            </div>
            <div
              data-name-reveal
              className="absolute inset-0 will-change-[clip-path]"
            >
              <h1
                data-name-text
                className={`font-display ${NAME_SIZE} select-none whitespace-nowrap uppercase leading-none tracking-tight text-cream`}
                style={{ textShadow: "0.045em 0.045em 0 #fdd82d" }}
              >
                {NAME}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* THE DOT — starts dead-centre */}
      <div
        data-dot
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-40 -ml-[9px] -mt-[9px] h-[18px] w-[18px] will-change-transform sm:-ml-[11px] sm:-mt-[11px] sm:h-[22px] sm:w-[22px]"
      >
        <span className="dot-pulse block h-full w-full rounded-full bg-paper shadow-[3px_3px_0_0_#fff6ef]" />
      </div>

      {/* Torn yellow paper sheet — rises in Phase 3 as the About Me canvas */}
      {/* Torn yellow paper sheet — rises in Phase 3 as the About Me canvas */}
      <div
        data-paper-sheet
        className="absolute inset-0 z-20 will-change-transform"
      >
        <div data-paper-bg className="absolute inset-0 bg-paper" />
        <div
          aria-hidden="true"
          className="halftone-dots absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="halftone-dots absolute inset-0 opacity-60 [mask-image:linear-gradient(to_top,black,transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="halftone-dots absolute bottom-0 right-0 h-72 w-72 opacity-70 [mask-image:radial-gradient(circle_at_bottom_right,black_35%,transparent_75%)] sm:h-96 sm:w-96"
        />

        {/* Upper yellow torn-paper edge — protrudes above the sheet against the black stage */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
          <TopTornPaperCut className="block h-[8vh] min-h-[56px] max-h-[125px] w-full md:h-[11vh] md:min-h-[80px]" />
        </div>
      </div>

      {/* Bottom cream torn-paper cut — compact on mobile, taller on desktop */}
      <div
        data-bottom-tear
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[28] will-change-transform"
      >
        <BottomTornPaperCut className="block h-[9vh] min-h-[64px] max-h-[185px] w-full md:h-[15vh] md:min-h-[100px]" />
      </div>

      {/* CENTERED ABOUT ME STAGE
          Mobile:  Portrait (top) → WHO? card (middle) → Statement (bottom)
          Desktop: WHO? card (left) · Portrait (centre) · Statement (right) */}
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-5 pb-[12vh] pt-[10vh] sm:px-8 md:py-0 lg:px-[5vw]">
        <div className="grid w-full max-w-7xl grid-cols-1 items-center gap-7 sm:gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-8 lg:gap-12">
          {/* WHO? card — 2nd on mobile, 1st (left) on desktop */}
          <div className="order-2 flex justify-center md:order-1 md:justify-start">
            <div
              data-who-card
              className={`pointer-events-auto relative w-full max-w-[260px] border-2 border-ink bg-cream p-3.5 text-ink shadow-hard will-change-transform sm:max-w-[300px] sm:p-5 md:w-72 md:max-w-none lg:w-80 lg:p-6 xl:w-[380px] xl:p-7 ${INFO.who.rotate}`}
            >
              {/* washi tape strip */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 bg-ink/15 md:-top-3.5 md:h-7 md:w-24"
              />
              <p className="font-display text-base uppercase tracking-wide sm:text-xl lg:text-2xl">
                {INFO.who.title}
              </p>
              <ul className="mt-2 space-y-1 font-mono text-[11px] font-bold uppercase leading-snug tracking-wide text-ink/75 sm:mt-3 sm:space-y-1.5 sm:text-xs lg:space-y-2 lg:text-sm">
                {INFO.who.lines.map((line) => (
                  <li key={line} className="whitespace-nowrap">+ {line}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Portrait sticker — 1st (hero focus) on mobile, 2nd (centre) on desktop */}
          <div className="order-1 flex justify-center md:order-2">
            <div
              data-portrait-sticker
              className="pointer-events-auto w-[min(44vw,190px)] will-change-transform sm:w-[min(42vw,230px)] md:w-[min(32vw,340px)] lg:w-[min(30vw,390px)]"
            >
              <PortraitSticker />
            </div>
          </div>

          {/* Editorial statement — 3rd (bottom) on mobile, 3rd (right) on desktop */}
          <div className="order-3 flex justify-center md:order-3 md:justify-end">
            <p
              data-statement
              className="pointer-events-auto max-w-[290px] text-center font-sans text-sm font-semibold leading-snug text-ink will-change-transform sm:max-w-xs sm:text-base md:text-left md:text-lg lg:max-w-sm lg:text-2xl"
            >
              {INFO.statement}
            </p>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-scroll-cue
        className="absolute bottom-6 left-1/2 z-40 -translate-x-1/2 sm:bottom-8"
      >
        <div className="flex flex-col items-center gap-1.5 text-cream/70 sm:gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] sm:text-[11px]">
            Scroll
          </span>
          <ChevronDown className="cue-bob h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
        </div>
      </div>
    </section>
  );
}