import { Play, Volume2, RotateCcw, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/gameData';
import { useState } from 'react';

interface WelcomeScreenProps {
  completedCount: number;
  totalTasks: number;
  onStart: () => void;
  onReset: () => void;
  onSpeakWelcome: () => void;
}

export function WelcomeScreen({
  completedCount,
  totalTasks,
  onStart,
  onReset,
  onSpeakWelcome,
}: WelcomeScreenProps) {
  const [imgError, setImgError] = useState(false);
  const hasProgress = completedCount > 0;

  return (
    <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-6xl bg-white rounded-3xl border border-[#DCE6F2] shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Hero Illustration */}
          <div className="lg:col-span-7 bg-[#EBF4FF] relative min-h-[280px] sm:min-h-[380px] lg:min-h-[500px] flex items-center justify-center">
            {!imgError ? (
              <img
                src={HERO_IMAGE_URL}
                alt="Güvenli Evim bahçesinde büyüteç tutan güler yüzlü Dedektif Panda ve sevimli aile evi"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-10 text-center gap-3 text-[#1D4ED8]">
                <ShieldCheck className="w-16 h-16" aria-hidden="true" />
                <span className="font-display text-2xl font-extrabold">Güvenli Evim</span>
              </div>
            )}
          </div>

          {/* Right Title & Action Column */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center gap-6">
            <div className="space-y-3">
              <p className="font-display text-lg sm:text-xl font-extrabold text-[#EA580C] tracking-wide">
                Güvenli Evim
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F172A] leading-tight">
                Küçük Dedektif, Büyük Görev!
              </h1>
              <p className="text-lg sm:text-xl text-[#475569] leading-relaxed font-semibold">
                Evdeki odaları birlikte gezelim, tehlikeli eşyaları bulalım ve tüm yıldızları toplayalım.
              </p>
            </div>

            {hasProgress && (
              <p className="text-base font-bold text-[#15803D] tabular-nums">
                Kaldığın yer hazır · {completedCount} / {totalTasks} görev tamamlandı
              </p>
            )}

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={onStart}
                className="w-full min-h-[68px] px-8 py-4 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-display text-2xl font-extrabold shadow-sm transition-transform duration-150 inline-flex items-center justify-center gap-3 whitespace-nowrap"
              >
                <Play className="w-7 h-7 fill-white shrink-0" aria-hidden="true" />
                <span>{hasProgress ? 'DEVAM ET' : 'BAŞLA'}</span>
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onSpeakWelcome}
                  className="flex-1 min-h-[54px] px-5 py-3 rounded-2xl bg-[#F4F8FC] hover:bg-[#E2EDF9] text-[#1E293B] border border-[#CBD5E1] font-bold text-base sm:text-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Volume2 className="w-5 h-5 text-[#2563EB] shrink-0" aria-hidden="true" />
                  <span>Sesli Dinle</span>
                </button>

                {hasProgress && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="min-h-[54px] px-5 py-3 rounded-2xl bg-white hover:bg-[#F8FAFC] text-[#475569] border border-[#CBD5E1] font-bold text-base transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Baştan Başla</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
