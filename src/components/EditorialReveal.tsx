import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EDITORIAL_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.9,
};

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  isRtl?: boolean;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  x = 0,
  isRtl = false,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const directedX = isRtl ? -x : x;

  return (
    <motion.div
      initial={{ opacity: 0, y, x: directedX }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.54, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ArchitecturalHairlineProps {
  isRtl?: boolean;
  className?: string;
  tone?: 'paper' | 'dark' | 'signal';
  delay?: number;
}

export function ArchitecturalHairline({
  isRtl = false,
  className = '',
  tone = 'paper',
  delay = 0,
}: ArchitecturalHairlineProps) {
  const prefersReduced = useReducedMotion();

  const colorClass =
    tone === 'signal'
      ? 'bg-[#FF4D1C]'
      : tone === 'dark'
        ? 'bg-[rgba(245,242,235,0.12)]'
        : 'bg-[rgba(17,16,15,0.10)] dark:bg-[rgba(245,242,235,0.12)]';

  if (prefersReduced) {
    return <div aria-hidden="true" className={`h-[1px] w-full ${colorClass} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: isRtl ? 'right center' : 'left center' }}
      className={`h-[1px] w-full ${colorClass} ${className}`}
    />
  );
}

interface OdometerNumberProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function OdometerNumber({ value, suffix = '', className = '' }: OdometerNumberProps) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const from = prevValueRef.current;
    prevValueRef.current = value;

    if (prefersReduced || from === value) {
      setDisplay(value);
      return;
    }

    const controls = animate(from, value, {
      duration: 0.44,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value, prefersReduced]);

  return (
    <span dir="ltr" className={`inline-block tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}

interface PaperSheenSurfaceProps {
  children: ReactNode;
  className?: string;
  radius?: number;
}

export function PaperSheenSurface({
  children,
  className = '',
  radius = 320,
}: PaperSheenSurfaceProps) {
  const prefersReduced = useReducedMotion();
  const pointerX = useMotionValue(-999);
  const pointerY = useMotionValue(-999);
  const sheenOpacity = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${pointerX}px ${pointerY}px, rgba(245, 242, 235, 0.065), transparent 72%)`;

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
    sheenOpacity.set(1);
  };

  const handleMouseLeave = () => {
    sheenOpacity.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background, opacity: sheenOpacity }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
