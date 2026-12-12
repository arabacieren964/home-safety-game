import { CheckCircle2, Home, RotateCcw, Star, Trophy, Volume2 } from 'lucide-react';
import { ROOMS, TOTAL_TASKS, TROPHY_IMAGE_URL } from '../data/gameData';
import { useState } from 'react';

interface VictoryScreenProps {
  onReplay: () => void;
  onGoRooms: () => void;
  onSpeakVictory: () => void;
}

export function VictoryScreen({
  onReplay,
  onGoRooms,
  onSpeakVictory,
}: VictoryScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-[#DCE6F2] shadow-sm p-6 sm:p-10 flex flex-col items-center text-center gap-6">
        <div className="space-y-2">
          <p className="font-display text-lg font-extrabold text-[#16A34A]">
            Tüm Ev Artık Çok Güvenli
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A]">
            Tebrikler Dedektif!
          </h1>
          <p className="text-lg sm:text-2xl font-bold text-[#475569]">
            Bütün güvenlik görevlerini başarıyla tamamladın!
          </p>
        </div>

        {/* 3D Golden Trophy Illustration */}
        <div className="w-56 h-56 sm:w-68 sm:h-68 rounded-3xl overflow-hidden bg-[#EBF4FF] border border-[#DCE6F2] flex items-center justify-center">
          {!imgError ? (
            <img
              src={TROPHY_IMAGE_URL}
              alt="Üzerinde mavi yıldız bulunan parlak altın dedektif kupası"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <Trophy className="w-24 h-24 text-[#F59E0B]" aria-hidden="true" />
          )}
        </div>

        {/* 8 Golden Stars Earned */}
        <div className="space-y-3 w-full max-w-xl">
          <div
            className="flex items-center justify-center gap-1.5 sm:gap-2"
            aria-label={`${TOTAL_TASKS} yıldızın tamamı kazanıldı`}
          >
            {Array.from({ length: TOTAL_TASKS }).map((_, idx) => (
              <Star
                key={idx}
                className="w-7 h-7 sm:w-8 sm:h-8 text-[#F59E0B] fill-[#F59E0B]"
                aria-hidden="true"
              />
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {ROOMS.map((room) => (
              <div
                key={room.id}
                className="px-3 py-2.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{room.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Primary Replay & Utility Actions */}
        <div className="w-full max-w-xl flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onReplay}
            className="w-full sm:flex-1 min-h-[64px] px-7 py-4 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.99] text-white font-display text-xl font-extrabold shadow-sm transition-transform duration-150 inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
          >
            <RotateCcw className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>Oyunu Yeniden Oyna</span>
          </button>

          <button
            type="button"
            onClick={onGoRooms}
            className="w-full sm:w-auto min-h-[64px] px-6 py-4 rounded-2xl bg-[#F4F8FC] hover:bg-[#E2EDF9] text-[#1E293B] border border-[#CBD5E1] font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Odalar</span>
          </button>

          <button
            type="button"
            onClick={onSpeakVictory}
            aria-label="Tebrik mesajını sesli dinle"
            className="w-full sm:w-auto min-h-[64px] px-5 py-4 rounded-2xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE] font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Dinle</span>
          </button>
        </div>
      </div>
    </main>
  );
}
