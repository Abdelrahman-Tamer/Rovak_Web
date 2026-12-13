import { useEffect, useRef } from 'react';

interface VoiceWaveSvgProps {
  active: boolean;
  /** Incrementing signal triggered when user picks a new editorial cue to create a live speech surge */
  surgeKey?: string | number;
}

const SAMPLE_POINTS = 28;
const VIEW_WIDTH = 420;
const MID_Y = 50;

function buildSmoothCurve(
  phase: number,
  amp: number,
  freq1: number,
  freq2: number,
  shift: number,
): { path: string; peakX: number; peakY: number; troughX: number; troughY: number } {
  const pts: { x: number; y: number }[] = [];
  let peakX = VIEW_WIDTH * 0.6;
  let peakY = MID_Y;
  let troughX = VIEW_WIDTH * 0.42;
  let troughY = MID_Y;

  for (let i = 0; i <= SAMPLE_POINTS; i++) {
    const t = i / SAMPLE_POINTS;
    const x = t * VIEW_WIDTH;
    // Bell-shaped envelope so wave gracefully tapers at both edges
    const envelope = Math.pow(Math.sin(t * Math.PI), 1.55);
    const wave =
      Math.sin(t * Math.PI * freq1 - phase + shift) * 0.65 +
      Math.sin(t * Math.PI * freq2 + phase * 1.35 + shift * 1.4) * 0.35;
    const y = MID_Y + wave * amp * envelope;
    pts.push({ x, y });

    if (y < peakY) {
      peakY = y;
      peakX = x;
    }
    if (y > troughY) {
      troughY = y;
      troughX = x;
    }
  }

  // Catmull-Rom to cubic Bezier conversion for silky continuous ink ribbons
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return { path: d, peakX, peakY, troughX, troughY };
}

export function VoiceWaveSvg({ active, surgeKey }: VoiceWaveSvgProps) {
  const orangeLineRef = useRef<SVGPathElement | null>(null);
  const orangeFillRef = useRef<SVGPathElement | null>(null);
  const inkLineRef = useRef<SVGPathElement | null>(null);
  const ghostLineRef = useRef<SVGPathElement | null>(null);
  const orangeDotRef = useRef<SVGCircleElement | null>(null);
  const inkDotRef = useRef<SVGCircleElement | null>(null);

  const activeRef = useRef(active);
  const energyRef = useRef(active ? 1 : 0.2);
  const surgeBoostRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
    if (active) {
      surgeBoostRef.current = 0.55;
    }
  }, [active]);

  useEffect(() => {
    if (surgeKey !== undefined && activeRef.current) {
      surgeBoostRef.current = 1.0;
    }
  }, [surgeKey]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastTime = performance.now();
    let phase = 1.1;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isRunning = activeRef.current;
      // Smoothly lerp wave energy & decay speech surge bursts
      const targetEnergy = isRunning ? 1 : 0.16;
      energyRef.current += (targetEnergy - energyRef.current) * Math.min(1, dt * 6.5);
      surgeBoostRef.current = Math.max(0, surgeBoostRef.current - dt * 0.82);

      // Organic voice cadence (breathing syllables)
      const cadence = isRunning
        ? 0.72 + 0.28 * Math.sin(phase * 0.75) + 0.16 * Math.sin(phase * 1.9 + 0.6)
        : 0.62;

      const ampScale = energyRef.current * cadence + surgeBoostRef.current * 0.52;
      const ampOrange = Math.min(43, 35 * ampScale);
      const ampInk = Math.min(36, 26 * ampScale);
      const ampGhost = Math.min(28, 18 * ampScale);

      const orange = buildSmoothCurve(phase, ampOrange, 3.2, 5.4, 0);
      const ink = buildSmoothCurve(phase * 0.84, ampInk, 2.6, 4.3, 1.85);
      const ghost = buildSmoothCurve(phase * 0.66, ampGhost, 2.2, 3.7, 3.4);

      if (orangeLineRef.current) {
        orangeLineRef.current.setAttribute('d', orange.path);
      }
      if (orangeFillRef.current) {
        orangeFillRef.current.setAttribute(
          'd',
          `${orange.path} L ${VIEW_WIDTH} ${MID_Y} L 0 ${MID_Y} Z`,
        );
      }
      if (inkLineRef.current) {
        inkLineRef.current.setAttribute('d', ink.path);
      }
      if (ghostLineRef.current) {
        ghostLineRef.current.setAttribute('d', ghost.path);
      }
      if (orangeDotRef.current) {
        orangeDotRef.current.setAttribute('cx', orange.peakX.toFixed(1));
        orangeDotRef.current.setAttribute('cy', Math.max(6, orange.peakY - 7).toFixed(1));
        orangeDotRef.current.setAttribute('opacity', isRunning ? '0.85' : '0.3');
      }
      if (inkDotRef.current) {
        inkDotRef.current.setAttribute('cx', orange.troughX.toFixed(1));
        inkDotRef.current.setAttribute('cy', Math.min(94, orange.troughY + 7).toFixed(1));
        inkDotRef.current.setAttribute('opacity', isRunning ? '0.65' : '0.25');
      }

      if (!reducedMotion.matches) {
        phase += dt * (isRunning ? 2.85 + surgeBoostRef.current * 1.6 : 0.45);
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div className="w-full py-1.5 overflow-hidden" aria-hidden="true">
      <svg
        data-testid="voice-wave-svg"
        viewBox="0 0 420 100"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-[88px] block"
      >
        <path
          ref={orangeFillRef}
          d="M 0 50 C 70 36, 125 80, 190 52 C 255 18, 315 62, 420 50 L 420 50 L 0 50 Z"
          fill="#FF4D1C"
          fillOpacity="0.14"
        />
        <path
          ref={ghostLineRef}
          d="M 0 50 C 70 58, 130 34, 190 52 C 250 64, 320 40, 420 50"
          className="stroke-[#11100F]/16 dark:stroke-[#F5F2EB]/20"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          ref={inkLineRef}
          d="M 0 50 C 75 60, 135 26, 195 46 C 260 68, 320 38, 420 50"
          className="stroke-[#11100F] dark:stroke-[#F5F2EB]"
          strokeWidth="1.95"
          strokeLinecap="round"
        />
        <path
          ref={orangeLineRef}
          d="M 0 50 C 70 36, 125 80, 190 52 C 255 18, 315 62, 420 50"
          stroke="#FF4D1C"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <circle
          ref={orangeDotRef}
          cx="260"
          cy="18"
          r="2.4"
          fill="#FF4D1C"
          opacity="0.85"
        />
        <circle
          ref={inkDotRef}
          cx="188"
          cy="82"
          r="2"
          className="fill-[#57534E] dark:fill-[#A8A29E]"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}
