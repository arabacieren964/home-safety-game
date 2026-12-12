import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  Search,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import type { ChoiceOption, RoomDefinition, SafetyTask } from '../data/gameData';
import { ChoiceIllustration, PandaDetectiveFace } from './ChoiceIllustration';

interface RoomPlayScreenProps {
  room: RoomDefinition;
  task: SafetyTask;
  completedTaskIds: string[];
  triedChoiceIds: string[];
  tryAgainMessage: string | null;
  showHint: boolean;
  onBackToRooms: () => void;
  onSelectChoice: (choice: ChoiceOption) => void;
  onRequestHint: () => void;
  onSpeakQuestion: () => void;
  onSpeakChoiceLabel: (label: string) => void;
}

export function RoomPlayScreen({
  room,
  task,
  completedTaskIds,
  triedChoiceIds,
  tryAgainMessage,
  showHint,
  onBackToRooms,
  onSelectChoice,
  onRequestHint,
  onSpeakQuestion,
  onSpeakChoiceLabel,
}: RoomPlayScreenProps) {
  const [imgError, setImgError] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Reset image error state when switching rooms
  useEffect(() => {
    setImgError(false);
    setHoveredId(null);
  }, [room.id, task.id]);

  // Keyboard shortcuts 1, 2, 3 for accessibility switches / keyboard users
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (event.key === '1' && task.choices[0]) {
        onSelectChoice(task.choices[0]);
      } else if (event.key === '2' && task.choices[1]) {
        onSelectChoice(task.choices[1]);
      } else if (event.key === '3' && task.choices[2]) {
        onSelectChoice(task.choices[2]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task.choices, onSelectChoice]);

  // Find previously solved hazard in this same room (e.g. Task 1 hazard while playing Task 2)
  const solvedOtherHazards = room.tasks
    .filter((t) => t.id !== task.id && completedTaskIds.includes(t.id))
    .map((t) => t.choices.find((c) => c.isHazard))
    .filter((c): c is ChoiceOption => Boolean(c));

  const currentHazard = task.choices.find((c) => c.isHazard);

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7 flex flex-col gap-5">
      {/* Calm Control Bar: Back, Room & Step, Listen & Hint */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBackToRooms}
            className="min-h-[48px] px-4 py-2 rounded-xl bg-white hover:bg-[#F1F5F9] text-[#1E293B] border border-[#CBD5E1] font-bold text-base inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Odalar</span>
          </button>

          <div className="flex items-center gap-2 text-base sm:text-lg font-extrabold text-[#334155] whitespace-nowrap">
            <span className="font-display text-[#0F172A]">{room.name}</span>
            <span aria-hidden="true" className="text-[#94A3B8]">
              ·
            </span>
            <span className="tabular-nums text-[#2563EB]">
              Görev {task.taskNumber} / {room.tasks.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onSpeakQuestion}
            className="min-h-[48px] px-4 py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE] font-bold text-base inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Soruyu Dinle</span>
          </button>

          <button
            type="button"
            onClick={onRequestHint}
            aria-pressed={showHint}
            className={`min-h-[48px] px-4 py-2 rounded-xl font-bold text-base inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 border ${
              showHint
                ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]'
                : 'bg-white hover:bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
            }`}
          >
            <Lightbulb className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>İpucu</span>
          </button>
        </div>
      </div>

      {/* Clear High-Contrast Question */}
      <div className="text-center space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-snug">
          {task.question}
        </h1>
        <p className="text-base text-[#475569] font-semibold">
          Resimdeki tehlikeli eşyaya dokunabilir veya aşağıdaki kartlardan seçebilirsin.
        </p>
      </div>

      {/* Gentle Try-Again or Hint Guidance Strip (Never covers the room!) */}
      {(tryAgainMessage || showHint) && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl px-5 py-3.5 flex items-center gap-4"
        >
          <PandaDetectiveFace mood="encourage" className="w-12 h-12 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-display text-sm sm:text-base font-extrabold text-[#B45309]">
              {tryAgainMessage ? 'Tekrar Deneyelim' : 'Dedektif İpucu'}
            </p>
            <p className="text-base sm:text-lg font-bold text-[#78350F] leading-snug">
              {tryAgainMessage || task.hintText}
            </p>
          </div>
          {tryAgainMessage && showHint && (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-sm font-extrabold text-[#B45309] shrink-0">
              <Search className="w-4 h-4" aria-hidden="true" />
              İpucu açık
            </span>
          )}
        </div>
      )}

      {/* Interactive 16:9 3D Room Stage */}
      <section
        aria-label={`${room.name} etkileşimli oda sahnesi`}
        className="w-full bg-white rounded-3xl border-2 border-[#DCE6F2] overflow-hidden shadow-sm"
      >
        <div className="relative w-full aspect-video bg-[#EBF4FF] select-none">
          {!imgError ? (
            <img
              src={room.imageUrl}
              alt={room.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover pointer-events-none"
              draggable={false}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#1D4ED8] p-8">
              <ShieldCheck className="w-16 h-16" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">{room.name}</p>
            </div>
          )}

          {/* Already-solved hazard shield from Task 1 (shown calmly during Task 2) */}
          {solvedOtherHazards.map((solvedHazard) => (
            <div
              key={solvedHazard.id}
              style={{
                left: `${solvedHazard.hotspot.centerX}%`,
                top: `${solvedHazard.hotspot.centerY}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 bg-[#16A34A]/95 text-white px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-md border-2 border-white"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Güvenli</span>
            </div>
          ))}

          {/* Interactive Hotspots for all 3 choices in the current task */}
          {task.choices.map((choice) => {
            const isTried = triedChoiceIds.includes(choice.id);
            const isHovered = hoveredId === choice.id;
            const isHintTarget = showHint && choice.isHazard;

            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => onSelectChoice(choice)}
                onMouseEnter={() => setHoveredId(choice.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === choice.id ? null : prev))}
                onFocus={() => setHoveredId(choice.id)}
                onBlur={() => setHoveredId((prev) => (prev === choice.id ? null : prev))}
                style={{
                  left: `${choice.hotspot.left}%`,
                  top: `${choice.hotspot.top}%`,
                  width: `${choice.hotspot.width}%`,
                  height: `${choice.hotspot.height}%`,
                }}
                aria-label={`${choice.label} eşyasını seç`}
                className={`absolute rounded-2xl transition-all duration-150 z-20 flex items-center justify-center ${
                  isHintTarget
                    ? 'border-4 border-[#F59E0B] bg-[#FDE047]/20 shadow-[0_0_0_6px_rgba(251,191,36,0.35)] animate-gentle-ring'
                    : isHovered
                      ? 'border-4 border-white bg-[#2563EB]/20 shadow-[0_0_0_4px_rgba(37,99,235,0.65)]'
                      : 'border-2 border-transparent hover:border-white/90'
                }`}
              >
                {/* Floating object label on hover/focus or hint */}
                {(isHovered || isHintTarget) && (
                  <span
                    className={`px-3 py-1 rounded-xl font-display text-sm sm:text-base font-extrabold shadow-md whitespace-nowrap border-2 ${
                      isHintTarget
                        ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]'
                        : isTried
                          ? 'bg-[#F0FDF4] text-[#15803D] border-[#86EFAC]'
                          : 'bg-white text-[#0F172A] border-[#2563EB]'
                    }`}
                  >
                    {isTried ? `${choice.label} · Güvenli` : choice.label}
                  </span>
                )}
              </button>
            );
          })}

          {/* Extra subtle magnifying glass badge when hint is active */}
          {showHint && currentHazard && (
            <div
              style={{
                left: `${currentHazard.hotspot.centerX}%`,
                top: `${Math.max(8, currentHazard.hotspot.top - 5)}%`,
              }}
              className="absolute -translate-x-1/2 pointer-events-none z-30 bg-[#D97706] text-white px-3 py-1 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-md"
              aria-hidden="true"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Buraya bak!</span>
            </div>
          )}
        </div>
      </section>

      {/* 3 Large Illustrated & Individually Speakable Choice Cards */}
      <section aria-label="Seçenek kartları" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {task.choices.map((choice) => {
          const isTried = triedChoiceIds.includes(choice.id);
          const isHovered = hoveredId === choice.id;
          const isHintHighlight = showHint && choice.isHazard;

          return (
            <div
              key={choice.id}
              onMouseEnter={() => setHoveredId(choice.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === choice.id ? null : prev))}
              className={`relative rounded-2xl border-2 transition-all duration-150 flex items-stretch ${
                isTried
                  ? 'bg-[#F8FAFC] border-[#CBD5E1] opacity-70'
                  : isHintHighlight
                    ? 'bg-[#FFFBEB] border-[#F59E0B] shadow-sm'
                    : isHovered
                      ? 'bg-[#EFF6FF] border-[#2563EB] shadow-sm -translate-y-0.5'
                      : 'bg-white border-[#DCE6F2] hover:border-[#2563EB]'
              }`}
            >
              {/* Main Large Selection Area */}
              <button
                type="button"
                onClick={() => onSelectChoice(choice)}
                className="flex-1 min-h-[92px] p-4 pr-2 flex items-center gap-4 text-left rounded-l-2xl"
                aria-label={`${choice.label} seçeneğini işaretle`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    isTried ? 'bg-[#E2E8F0]' : 'bg-[#F4F8FC]'
                  }`}
                >
                  <ChoiceIllustration icon={choice.icon} className="w-11 h-11" />
                </div>

                <div className="min-w-0 flex-1">
                  <span
                    className={`block font-display text-lg sm:text-xl font-extrabold leading-tight ${
                      isTried ? 'text-[#64748B]' : 'text-[#0F172A]'
                    }`}
                  >
                    {choice.label}
                  </span>
                  {isTried && (
                    <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-[#15803D]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Güvenli eşya
                    </span>
                  )}
                </div>
              </button>

              {/* Dedicated Audio Button for Non-Readers to Hear the Option Word */}
              <div className="flex items-center pr-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeakChoiceLabel(choice.label);
                  }}
                  aria-label={`${choice.label} seçeneğini sesli dinle`}
                  title={`${choice.label} seçeneğini sesli dinle`}
                  className="w-11 h-11 rounded-xl bg-[#F4F8FC] hover:bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center transition-colors shrink-0 border border-[#DCE6F2]"
                >
                  <Volume2 className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
