import { ArrowRight, CheckCircle2, Star, Volume2 } from 'lucide-react';
import type { ChoiceOption, RoomDefinition, SafetyTask } from '../data/gameData';
import { ChoiceIllustration, PandaDetectiveFace } from './ChoiceIllustration';

interface SuccessFeedbackViewProps {
  room: RoomDefinition;
  task: SafetyTask;
  hazardChoice: ChoiceOption;
  nextButtonLabel: string;
  onContinue: () => void;
  onSpeakRule: () => void;
}

export function SuccessFeedbackView({
  room,
  task,
  hazardChoice,
  nextButtonLabel,
  onContinue,
  onSpeakRule,
}: SuccessFeedbackViewProps) {
  return (
    <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-3xl bg-[#16A34A] rounded-3xl p-6 sm:p-10 shadow-md text-white flex flex-col items-center text-center gap-6">
        {/* Cheering Panda Detective + Earned Star */}
        <div className="flex items-center justify-center gap-4">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white flex items-center justify-center shadow-sm">
            <PandaDetectiveFace mood="celebrate" className="w-20 h-20 sm:w-24 sm:h-24" />
          </div>
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/95 flex items-center justify-center shadow-sm">
            <Star className="w-11 h-11 sm:w-12 sm:h-12 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
          </div>
        </div>

        {/* Positive Celebration Headline */}
        <div className="space-y-1.5">
          <p className="text-base sm:text-lg font-extrabold text-[#DCFCE7]">
            {room.name} · Görev {task.taskNumber} / {room.tasks.length} Tamamlandı
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {task.successTitle}
          </h1>
        </div>

        {/* High-Contrast Safety Rule Card */}
        <div className="w-full bg-white rounded-2xl p-5 sm:p-6 text-[#0F172A] flex flex-col sm:flex-row items-center gap-4 text-left">
          <div className="w-16 h-16 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center shrink-0">
            <ChoiceIllustration icon={hazardChoice.icon} className="w-12 h-12" />
          </div>
          <div className="flex-1 space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#15803D]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Bulduğun Tehlike: {hazardChoice.label}</span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-[#1E293B] leading-relaxed">
              {task.safetyRule}
            </p>
          </div>
        </div>

        {/* Action Buttons: Replay Voice + Huge Orange Continue Arrow */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
          <button
            type="button"
            onClick={onSpeakRule}
            className="w-full sm:w-auto min-h-[60px] px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white border-2 border-white/60 font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Volume2 className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>Tekrar Dinle</span>
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="w-full sm:flex-1 max-w-sm min-h-[68px] px-8 py-4 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.99] text-white font-display text-2xl font-extrabold shadow-md border-2 border-white/30 transition-transform duration-150 inline-flex items-center justify-center gap-3 whitespace-nowrap"
          >
            <span>{nextButtonLabel}</span>
            <ArrowRight className="w-7 h-7 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
