import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Asterisk, ChevronDown } from "lucide-react";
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

/* ======================================================================
   METHODOLOGY — PHASE 5 EDIT ME! ★
   Five tactile steps on an inverted-U (∩) arc around THE PROCESS badge.
   `pos` = wrapper position (centred via -translate-x/y-1/2 on the <li>);
   the inner <article data-step-card> is what GSAP scales/rotates.
   ====================================================================== */
const METHOD_STEPS = [
  {
    num: 1,
    title: "DEFINE",
    body: "UNDERSTAND THE PROBLEM, USER CONTEXT, AND SYSTEM SCOPE.",
    pos: "left-[18%] top-[60%] md:left-[12%] md:top-[58%]",
  },
  {
    num: 2,
    title: "DESIGN",
    body: "PLAN THE ARCHITECTURE, COMPONENT HIERARCHY, AND DATA FLOW.",
    pos: "left-[34%] top-[46%] md:left-[29%] md:top-[41%]",
  },
  {
    num: 3,
    title: "BUILD",
    body: "TRANSLATE BLUEPRINTS INTO ROBUST, HIGH-PERFORMANCE CODE.",
    pos: "left-1/2 top-[32%] md:top-[31%]",
  },
  {
    num: 4,
    title: "REVIEW",
    body: "AUDIT LOGIC, TEST EDGE CASES, BENCHMARK SPEED, AND POLISH UX.",
    pos: "left-[66%] top-[46%] md:left-[71%] md:top-[41%]",
  },
  {
    num: 5,
    title: "LAUNCH",
    body: "DEPLOY TO PRODUCTION, CONNECT DOMAINS, AND MONITOR PERFORMANCE.",
    pos: "left-[82%] top-[60%] md:left-[88%] md:top-[58%]",
  },
];
const STEP_TILTS = [-3, 2, -1.5, 2.5, -2.5];
// Stepped zigzag ribbon linking the card centres (viewBox 1000×600 space).
const TRAIL_PATH =
  "M120 348 L205 272 L248 288 L340 208 L435 196 L500 180 L565 196 L660 208 L752 288 L795 272 L880 348";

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

/**
 * THE PROCESS medallion — the portrait's paper-curl morph target.
 * Irregular paper-cut disc, dashed stamp ring, halftone texture and
 * circular display typography. Rendered at scale 0 until Phase 5 unfolds it.
 */
function ProcessBadge() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-square w-[min(46vw,180px)] md:w-[min(30vw,320px)]"
    >
      {/* Irregular paper-cut disc with thick sticker border */}
      <div
        className="absolute inset-0 border-[3px] border-ink bg-paper shadow-hard-lg"
        style={{ borderRadius: "48% 52% 51% 49% / 49% 48% 52% 51%" }}
      />
      {/* Halftone stamp texture */}
      <div
        className="halftone-dots absolute inset-[3%] opacity-50"
        style={{ borderRadius: "48% 52% 51% 49% / 49% 48% 52% 51%" }}
      />
      {/* Dashed stencil ring */}
      <div className="absolute inset-[7%] rounded-full border-2 border-dashed border-ink/60" />
      {/* Curved stamp typography */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <defs>
          <path
            id="process-badge-ring"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
            fill="none"
          />
        </defs>
        <text
          fontSize="11"
          letterSpacing="2"
          fill="#030202"
          fontWeight={700}
          className="font-mono uppercase"
        >
          <textPath href="#process-badge-ring" textLength="458" lengthAdjust="spacingAndGlyphs">
            THE PROCESS • DEFINE • DESIGN • BUILD • REVIEW • LAUNCH •
          </textPath>
        </text>
      </svg>
      {/* Centre stamp */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-ink">
        <Asterisk
          className="h-6 w-6 animate-spin [animation-duration:14s] md:h-9 md:w-9"
          strokeWidth={2.5}
        />
        <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.35em] md:text-xs">
          The
        </p>
        <p
          className="font-display text-[clamp(1.5rem,7vw,3.4rem)] uppercase leading-none"
          style={{ textShadow: "0.05em 0.05em 0 #FFF6EF" }}
        >
          PROCESS
        </p>
        <p className="mt-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-ink/70 md:text-[11px]">
          Define → Launch
        </p>
      </div>
      {/* Washi tape */}
      <div
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-cream/70 shadow-hard-sm md:h-7 md:w-28"
      />
    </div>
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
        const scrollCueEnd = root.querySelector("[data-scroll-cue-end]");
        const cornerNotes = root.querySelectorAll("[data-corner-note]");
        const paperSheet = root.querySelector("[data-paper-sheet]");
        const aboutStage = root.querySelector("[data-about-stage]");
        const methodStage = root.querySelector("[data-method-stage]");
        const methodHeader = root.querySelectorAll("[data-method-header-item]");
        const processBadge = root.querySelector("[data-process-badge]");
        const trailGhost = root.querySelector("[data-trail-ghost]");
        const trailDraw = root.querySelector("[data-trail-draw]");
        const stepCards = root.querySelectorAll("[data-step-card]");
        const stepChips = root.querySelectorAll("[data-step-chip]");
        const paperBg = root.querySelector("[data-paper-bg]");
        const bottomTear = root.querySelector("[data-bottom-tear]");
        const bottomTearFill = root.querySelector("[data-bottom-tear-fill]");
        const portraitSticker = root.querySelector("[data-portrait-sticker]");
        const whoCard = root.querySelector("[data-who-card]");
        const statement = root.querySelector("[data-statement]");

        const measureTravel = () =>
          Math.max(0, (nameText?.offsetWidth ?? 0) / 2 - 4);
        let travel = measureTravel();

        // Reduced motion: skip the choreography, land on the finished
        // Methodology frame (the end state of the pinned timeline).
        if (reduceMotion) {
          gsap.set(nameLockup, { opacity: 0, y: -80 });
          gsap.set([dot, scrollCue, ...cornerNotes], { opacity: 0 });
          gsap.set(scrollCueEnd, { opacity: 1 });
          gsap.set(paperSheet, { yPercent: 0 });
          gsap.set(paperBg, { backgroundColor: "#FFF6EF" });
          gsap.set(bottomTear, { yPercent: 0 });
          gsap.set(bottomTearFill, { fill: "#FDD82D" });
          gsap.set([whoCard, statement, portraitSticker], { opacity: 0 });
          gsap.set(methodStage, { autoAlpha: 1 });
          gsap.set(methodHeader, { opacity: 1, y: 0 });
          gsap.set(processBadge, { opacity: 1, scale: 1 });
          gsap.set(trailGhost, { opacity: 0.55 });
          if (trailDraw) {
            const len = trailDraw.getTotalLength();
            gsap.set(trailDraw, { strokeDasharray: len, strokeDashoffset: 0 });
          }
          gsap.set(stepCards, { opacity: 1, scale: 1 });
          gsap.set(stepChips, { backgroundColor: "#FDD82D", color: "#030202" });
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
        // Phase 5 initial states — Methodology layer stays hidden until then.
        gsap.set(methodStage, { autoAlpha: 0 });
        gsap.set(methodHeader, { opacity: 0, y: isMobile ? 18 : 26 });
        gsap.set(processBadge, {
          opacity: 0,
          scale: 0,
          rotation: -16,
          transformOrigin: "50% 50%",
          willChange: "transform,opacity",
        });
        if (trailDraw) {
          const len = trailDraw.getTotalLength();
          gsap.set(trailDraw, {
            strokeDasharray: len,
            strokeDashoffset: len,
            opacity: 1,
          });
        }
        gsap.set(trailGhost, { opacity: 0 });
        gsap.set(stepCards, {
          opacity: 0,
          scale: 0.62,
          y: 26,
          transformOrigin: "50% 50%",
          willChange: "transform,opacity",
        });
        // Preserve each card's hand-placed tilt through the GSAP transforms.
        stepCards.forEach((card, i) => {
          gsap.set(card, { rotation: STEP_TILTS[i] });
        });
        gsap.set(stepChips, { backgroundColor: "rgba(3,2,2,0)", color: "#FFF6EF" });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            // Runway now spans Phases 1–5; still snappier on touch.
            end: () => `+=${window.innerHeight * (isMobile ? 6.4 : 7.6)}`,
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

        // PHASE 5 — About → Methodology, still pinned. (Sub-acts below:)
        // 5a colour swap + About exit · 5b paper-curl → medallion ·
        // 5c header reveal · 5d stepped trail + sequential step reveals.
        // 5a — simultaneous colour inversion (sheet ↔ bottom cut) + exits.
        tl.to(paperBg, { backgroundColor: "#FFF6EF", duration: 1.15, ease: "power2.inOut" }, 6.0)
          .to(bottomTearFill, { fill: "#FDD82D", duration: 1.15, ease: "power2.inOut" }, 6.0)
          .to(whoCard, {
            x: isMobile ? 0 : -46, y: 56, scale: 0.86, rotation: -5,
            opacity: 0, duration: 0.95, ease: "power2.in",
          }, 6.0)
          .to(statement, {
            x: isMobile ? 0 : 46, y: 56, scale: 0.86, rotation: 4,
            opacity: 0, duration: 0.95, ease: "power2.in",
          }, 6.08)
          .to(aboutStage, { autoAlpha: 0, duration: 0.01 }, 7.0);
        // 5b — paper-curl morph: portrait folds down into the seam, badge unfolds.
        gsap.set(portraitSticker, { transformPerspective: 900, transformOrigin: "50% 100%" });
        tl.to(portraitSticker, {
          scaleY: 0.22, scaleX: 0.72, rotationX: 58, rotation: -10, y: 64,
          opacity: 0, duration: 0.8, ease: "power2.in",
        }, 6.05)
          .to(processBadge, {
            opacity: 1, scale: 1, rotation: 0, rotationX: 0, scaleY: 1,
            duration: 0.85, ease: "back.out(1.5)",
          }, 6.8);
        // 5c — Methodology header surfaces above the sheet.
        tl.to(methodStage, { autoAlpha: 1, duration: 0.01 }, 6.55)
          .to(methodHeader, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12 }, 6.55)
          .to(trailGhost, { opacity: 0.55, duration: 0.6, ease: "power1.out" }, 6.7);

        // 5d — progressive left → right reveal: each segment draws the trail
        // forward as its card scales up, settles, and its chip lights yellow.
        const trailLen = trailDraw ? trailDraw.getTotalLength() : 0;
        const stepStarts = [7.0, 8.0, 9.0, 10.0, 11.0];
        stepCards.forEach((card, i) => {
          const t = stepStarts[i];
          tl.to(
            trailDraw,
            {
              strokeDashoffset: trailLen * (1 - (i + 1) / 5),
              duration: 0.85,
              ease: "power2.inOut",
            },
            t,
          )
            .to(card, {
              opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "back.out(1.7)",
            }, t + 0.15)
            .to(stepChips[i], {
              backgroundColor: "#FDD82D", color: "#030202",
              duration: 0.35, ease: "power1.out",
            }, t + 0.45);
        });
        // Settle hold (11.85 → 12.55) — full Methodology frame before unpin.
        tl.to(scrollCueEnd, { opacity: 1, y: -6, duration: 0.4, ease: "power1.out" }, 11.9);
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
      <div
        data-about-stage
        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-5 pb-[12vh] pt-[10vh] sm:px-8 md:py-0 lg:px-[5vw]"
      >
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

      {/* ============ PHASE 5 — METHODOLOGY STAGE (revealed ~6.55s) ============ */}
      <div
        data-method-stage
        aria-label="Methodology"
        className="absolute inset-0 z-30 opacity-0"
      >
        {/* Header — tag / display heading / italic subtitle */}
        {/* Halftone stamp texture over the cream canvas */}
        <div
          aria-hidden="true"
          className="halftone-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(circle_at_50%_45%,transparent_35%,black_85%)]"
        />

        {/* Header — tag / display heading / italic subtitle */}
        <div className="absolute inset-x-0 top-0 z-10 px-5 pt-[11vh] text-center sm:px-8 md:pt-[9vh] lg:px-[5vw]">
          <p
            data-method-header-item
            className="inline-block border-2 border-ink bg-cream px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-ink shadow-hard-sm sm:text-xs"
          >
            [ 03 / METHODOLOGY ]
          </p>
          <h2
            data-method-header-item
            className="mt-4 font-display text-[clamp(1.55rem,6.2vw,4.6rem)] uppercase leading-[1.05] tracking-tight text-ink"
            style={{ textShadow: "0.045em 0.045em 0 #FDD82D" }}
          >
            AI-assisted builds.{" "}
            <span className="font-sans font-bold italic tracking-normal">
              Hands-on coding.
            </span>
          </h2>
          <p
            data-method-header-item
            className="mx-auto mt-2.5 max-w-xl font-sans text-[13px] font-medium italic text-ink/70 sm:text-base"
          >
            *A disciplined architectural loop from concept definition to
            production launch.*
          </p>
        </div>

        {/* Step rail + trail + badge — positions are % of the stage box */}
        <div className="absolute inset-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              data-trail-ghost
              d={TRAIL_PATH}
              fill="none"
              stroke="#030202"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              shapeRendering="crispEdges"
              opacity="0"
            />
            <path
              data-trail-draw
              d={TRAIL_PATH}
              fill="none"
              stroke="#FDD82D"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              shapeRendering="crispEdges"
            />
          </svg>

          {/* Central THE PROCESS medallion */}
          <div className="absolute left-1/2 top-[66%] z-[5] -translate-x-1/2 -translate-y-1/2 md:top-[64%]">
            <div data-process-badge className="will-change-transform">
              <ProcessBadge />
            </div>
          </div>

          {/* Five step cards on the inverted-U arc */}
          <ol className="absolute inset-0 list-none">
            {METHOD_STEPS.map((step, i) => (
              <li
                key={step.title}
                className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 ${step.pos}`}
              >
                <article
                  data-step-card
                  className="w-[min(34vw,150px)] border-2 border-ink bg-cream p-2.5 text-ink shadow-hard will-change-transform sm:w-[min(30vw,180px)] sm:p-3.5 md:w-44 md:p-4 lg:w-52"
                  style={{ transform: `rotate(${STEP_TILTS[i]}deg)` }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 bg-ink/15 sm:w-14"
                    style={{ transform: `translateX(-50%) rotate(${STEP_TILTS[i] * -1.2}deg)` }}
                  />
                  <div className="flex items-center gap-2">
                    <span
                      data-step-chip
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink font-mono text-[11px] font-bold text-cream sm:h-7 sm:w-7 sm:text-xs"
                    >
                      {step.num}
                    </span>
                    <h3 className="font-display text-[13px] uppercase leading-none tracking-wide sm:text-base lg:text-lg">
                      {step.num} · {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 font-mono text-[8.5px] font-bold uppercase leading-snug tracking-wide text-ink/75 sm:mt-2 sm:text-[10px] lg:text-[11px]">
                    {step.body}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-scroll-cue
        data-scroll-cue-start
        className="absolute bottom-6 left-1/2 z-40 -translate-x-1/2 opacity-0 sm:bottom-8"
      >
        <div className="flex flex-col items-center gap-1.5 text-cream/70 sm:gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] sm:text-[11px]">
            Scroll
          </span>
          <ChevronDown className="cue-bob h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
        </div>
      </div>

      {/* Phase 5 exit cue — visible only on the settled Methodology frame */}
      <div
        data-scroll-cue-end
        className="pointer-events-none absolute bottom-5 left-1/2 z-40 -translate-x-1/2 opacity-0 sm:bottom-7"
      >
        <div className="flex flex-col items-center gap-1.5 text-ink/70 sm:gap-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.35em] sm:text-[11px]">
            Keep scrolling
          </span>
          <ChevronDown className="cue-bob h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
        </div>
      </div>
    </section>
  );
}