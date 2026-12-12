import { CheckCircle2, Star, Trophy, Volume2, ArrowRight, ShieldCheck } from 'lucide-react';
import { ROOMS, type RoomDefinition } from '../data/gameData';
import { useState } from 'react';

interface RoomSelectScreenProps {
  completedTaskIds: string[];
  onSelectRoom: (roomId: RoomDefinition['id']) => void;
  onSpeakPrompt: () => void;
  onViewTrophy: () => void;
}

export function RoomSelectScreen({
  completedTaskIds,
  onSelectRoom,
  onSpeakPrompt,
  onViewTrophy,
}: RoomSelectScreenProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const allComplete = ROOMS.every((room) =>
    room.tasks.every((task) => completedTaskIds.includes(task.id))
  );

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
      {/* Screen Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A]">
            Hangi Odayı Keşfetmek İstersin?
          </h1>
          <p className="text-lg sm:text-xl text-[#475569] font-semibold">
            Bir oda seç ve güvenlik görevlerini tamamla.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSpeakPrompt}
            className="min-h-[52px] px-5 py-3 rounded-2xl bg-white hover:bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-bold text-base sm:text-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Sesli Dinle</span>
          </button>

          {allComplete && (
            <button
              type="button"
              onClick={onViewTrophy}
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-extrabold text-base sm:text-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Trophy className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Ödül Kupamı Gör</span>
            </button>
          )}
        </div>
      </div>

      {/* 2x2 Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ROOMS.map((room) => {
          const roomDoneCount = room.tasks.filter((t) =>
            completedTaskIds.includes(t.id)
          ).length;
          const isRoomDone = roomDoneCount === room.tasks.length;
          const isImgBroken = failedImages[room.id];

          return (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelectRoom(room.id)}
              className={`group text-left bg-white rounded-3xl border-2 transition-all duration-150 overflow-hidden flex flex-col hover:-translate-y-0.5 active:scale-[0.995] ${
                isRoomDone
                  ? 'border-[#86EFAC] hover:border-[#16A34A]'
                  : 'border-[#DCE6F2] hover:border-[#2563EB]'
              }`}
              aria-label={`${room.name} odasına gir. ${room.tasks.length} görevden ${roomDoneCount} tanesi tamamlandı.`}
            >
              {/* Room 3D Illustration Preview */}
              <div className="w-full aspect-video bg-[#EBF4FF] relative overflow-hidden">
                {!isImgBroken ? (
                  <img
                    src={room.imageUrl}
                    alt={room.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [room.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#1D4ED8]">
                    <ShieldCheck className="w-12 h-12" aria-hidden="true" />
                    <span className="font-display text-xl font-bold">{room.name}</span>
                  </div>
                )}

                {isRoomDone && (
                  <div className="absolute top-3 right-3 bg-[#16A34A] text-white px-3.5 py-1.5 rounded-xl font-bold text-sm inline-flex items-center gap-1.5 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Tamamlandı</span>
                  </div>
                )}
              </div>

              {/* Room Title & Clear Star Progress */}
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-extrabold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {room.name}
                  </h2>
                  <div className="flex items-center gap-2 text-base font-bold text-[#475569] tabular-nums">
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      {room.tasks.map((t) => {
                        const solved = completedTaskIds.includes(t.id);
                        return (
                          <Star
                            key={t.id}
                            className={`w-5 h-5 ${
                              solved
                                ? 'text-[#F59E0B] fill-[#F59E0B]'
                                : 'text-[#CBD5E1] fill-[#F1F5F9]'
                            }`}
                          />
                        );
                      })}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {roomDoneCount} / {room.tasks.length} Görev
                    </span>
                  </div>
                </div>

                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                    isRoomDone
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                  }`}
                  aria-hidden="true"
                >
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
