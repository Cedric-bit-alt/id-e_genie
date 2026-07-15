import { useEffect, useState } from 'react';

interface SplashScreenProps {
  /** Duration in ms before the splash starts fading out. */
  duration?: number;
  onFinished?: () => void;
}

/**
 * React-side splash screen. Takes over from the inline boot splash in
 * index.html so the transition into the app feels seamless and branded.
 */
export function SplashScreen({ duration = 1400, onFinished }: SplashScreenProps) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLeaving(true), duration);
    const t2 = window.setTimeout(() => {
      setGone(true);
      onFinished?.();
    }, duration + 450);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [duration, onFinished]);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-label="Chargement de IVOIR.PHARMA"
      className={`fixed inset-0 z-[9998] flex flex-col items-center justify-center gap-5 text-white text-center px-6 transition-all duration-500 ease-out ${
        leaving ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.12), transparent 60%),' +
          'radial-gradient(80% 60% at 50% 100%, rgba(0,0,0,0.25), transparent 60%),' +
          'linear-gradient(160deg, #2e7d32 0%, #0d631b 55%, #002204 100%)',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div
        className="w-[160px] h-[160px] rounded-[36px] flex items-center justify-center animate-splash-pop"
        style={{
          background: '#ffffff',
          boxShadow:
            '0 20px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.6)',
        }}
      >
        <img
          src="/logo.png"
          alt=""
          aria-hidden="true"
          className="w-[132px] h-[132px] object-contain animate-splash-float"
        />
      </div>

      <h1 className="mt-2 text-[28px] font-extrabold tracking-[0.04em]">
        IVOIR<span className="text-[#ffb68f]">.PHARMA</span>
      </h1>
      <p className="text-sm font-medium text-white/85 -mt-3">Votre santé, notre priorité</p>

      <div className="mt-2 inline-flex gap-1.5" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-white/80 animate-splash-bounce" />
        <span className="w-2 h-2 rounded-full bg-white/80 animate-splash-bounce [animation-delay:0.15s]" />
        <span className="w-2 h-2 rounded-full bg-white/80 animate-splash-bounce [animation-delay:0.3s]" />
      </div>

      <div className="absolute left-0 right-0 bottom-6 text-[11px] uppercase tracking-[0.08em] text-white/70">
        Fait en Côte d'Ivoire
      </div>
    </div>
  );
}
