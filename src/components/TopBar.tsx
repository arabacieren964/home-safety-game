import { Home, Star, Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  completedCount: number;
  totalTasks: number;
  soundEnabled: boolean;
  showRoomsNav: boolean;
  onGoHome: () => void;
  onGoRooms: () => void;
  onToggleSound: () => void;
}

export function TopBar({
  completedCount,
  totalTasks,
  soundEnabled,
  showRoomsNav,
  onGoHome,
  onGoRooms,
  onToggleSound,
}: TopBarProps) {
  return (
    <header className="w-full bg-white border-b border-[#DCE6F2] sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#EA580C] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0"
          aria-label="Güvenli Evim ana sayfasına dön"
        >
          Güvenli Evim
        </button>

        {/* Zone 2: Calm Navigation & Progress */}
        <nav className="flex items-center gap-5 sm:gap-7 text-sm sm:text-base font-bold text-[#334155]">
          {showRoomsNav && (
            <button
              type="button"
              onClick={onGoRooms}
              className="inline-flex items-center gap-1.5 text-[#334155] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 py-1.5"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Odalar</span>
            </button>
          )}
          <div
            className="inline-flex items-center gap-1.5 text-[#1E293B] whitespace-nowrap shrink-0 tabular-nums"
            aria-label={`Tamamlanan görev sayısı: ${totalTasks} görevden ${completedCount} tanesi tamamlandı`}
          >
            <Star className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
            <span>
              {completedCount} / {totalTasks}
            </span>
          </div>
        </nav>

        {/* Zone 3: Single Primary Utility Control — Voice Toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 border ${
              soundEnabled
                ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE] hover:bg-[#DBEAFE]'
                : 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-5 h-5 shrink-0" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Ses Açık' : 'Ses Kapalı'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
