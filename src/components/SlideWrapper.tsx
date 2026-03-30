import { type ReactNode } from "react";

interface SlideWrapperProps {
  children: ReactNode;
  slideNumber: number;
  totalSlides: number;
  subtitle: string;
}

export function SlideWrapper({ children, slideNumber, totalSlides, subtitle }: SlideWrapperProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 py-10 sm:px-10 md:px-20">
      {/* Subtle gradient overlay for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-black/10" />

      {/* Slide number badge - larger for projector */}
      <div className="absolute top-5 left-5 sm:top-8 sm:left-8 flex items-center gap-3 glass rounded-full px-4 py-2">
        <span className="text-sm sm:text-lg font-mono text-white/60 font-bold">{String(slideNumber).padStart(2, "0")}/{String(totalSlides).padStart(2, "0")}</span>
        <span className="text-sm sm:text-lg text-white/40">•</span>
        <span className="text-sm sm:text-lg text-white/60 uppercase tracking-widest font-semibold">{subtitle}</span>
      </div>

      {/* Content */}
      <div className="z-10 flex w-full max-w-5xl flex-1 flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}
