import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { renderNoiseCover, type CoverCategory } from "../lib/noiseCover";

type NoiseCoverProps = {
  title: string;
  label?: string;
  category?: CoverCategory;
  variant?: number;
  className?: string;
  children?: ReactNode;
};

export default function NoiseCover({
  title,
  label = title,
  category = "research",
  variant = 1,
  className = "",
  children,
}: NoiseCoverProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderNoiseCover(canvas, title, category, variant);
  }, [category, title, variant]);

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !hostRef.current) return;
    const rect = hostRef.current.getBoundingClientRect();
    hostRef.current.style.setProperty("--cover-pointer-x", `${event.clientX - rect.left}px`);
    hostRef.current.style.setProperty("--cover-pointer-y", `${event.clientY - rect.top}px`);
    hostRef.current.style.setProperty("--cover-pointer-visible", "1");
  };

  const clearPointer = () => {
    hostRef.current?.style.setProperty("--cover-pointer-visible", "0");
  };

  return (
    <div
      ref={hostRef}
      className={`noise-cover ${className}`.trim()}
      data-label={label}
      onPointerMove={trackPointer}
      onPointerLeave={clearPointer}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} />
      <span>{label}</span>
      <i className="noise-cover-pointer" />
      {children}
    </div>
  );
}
