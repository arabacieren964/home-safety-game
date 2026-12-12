/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ROOMS,
  TOTAL_TASKS,
  type ChoiceOption,
  type RoomDefinition,
} from './data/gameData';
import {
  playHintSound,
  playSuccessSound,
  playTapSound,
  playTryAgainSound,
  playVictorySound,
  speakTurkish,
  stopSpeech,
} from './utils/audio';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { RoomSelectScreen } from './components/RoomSelectScreen';
import { RoomPlayScreen } from './components/RoomPlayScreen';
import { SuccessFeedbackView } from './components/SuccessFeedbackView';
import { VictoryScreen } from './components/VictoryScreen';

type GameScreen = 'WELCOME' | 'ROOM_SELECT' | 'PLAYING' | 'TASK_SUCCESS' | 'VICTORY';

const STORAGE_KEY_PROGRESS = 'guvenli_evim_completed_tasks_v1';
const STORAGE_KEY_SOUND = 'guvenli_evim_sound_enabled_v1';

function loadSavedTasks(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ROOMS.flatMap((r) => r.tasks.map((t) => t.id)));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

function loadSoundPref(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SOUND);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('WELCOME');
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() => loadSavedTasks());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundPref());
  const [activeRoomId, setActiveRoomId] = useState<RoomDefinition['id']>('salon');
  const [activeTaskIndex, setActiveTaskIndex] = useState<0 | 1>(0);

  // Per-task gentle scaffolding state
  const [triedChoiceIds, setTriedChoiceIds] = useState<string[]>([]);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [tryAgainMessage, setTryAgainMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const activeRoom = useMemo(
    () => ROOMS.find((r) => r.id === activeRoomId) ?? ROOMS[0],
    [activeRoomId]
  );
  const activeTask = activeRoom.tasks[activeTaskIndex];

  // Persist progress & audio setting cleanly in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(completedTaskIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedTaskIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_SOUND, String(soundEnabled));
    } catch {
      // Ignore storage quota errors
    }
    if (!soundEnabled) {
      stopSpeech();
    }
  }, [soundEnabled]);

  // Preload browser speech voices when available
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    return () => stopSpeech();
  }, []);

  const resetTaskInteraction = useCallback(() => {
    setTriedChoiceIds([]);
    setWrongAttempts(0);
    setTryAgainMessage(null);
    setShowHint(false);
  }, []);

  const speakWelcome = useCallback(() => {
    speakTurkish(
      'Güvenli Evim oyununa hoş geldin küçük dedektif! Başla düğmesine basarak odaları keşfedebilirsin.',
      soundEnabled
    );
  }, [soundEnabled]);

  const speakRoomSelect = useCallback(() => {
    speakTurkish(
      'Hangi odayı keşfetmek istersin? Bir oda seç ve güvenlik görevlerini tamamla!',
      soundEnabled
    );
  }, [soundEnabled]);

  const speakVictory = useCallback(() => {
    speakTurkish(
      'Tebrikler küçük dedektif! Bütün odalardaki güvenlik görevlerini başarıyla tamamladın ve altın kupayı kazandın!',
      soundEnabled
    );
  }, [soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playTapSound(true);
        speakTurkish('Sesli yönlendirme açıldı.', true);
      } else {
        stopSpeech();
      }
      return next;
    });
  }, []);

  const handleStartGame = useCallback(() => {
    playTapSound(soundEnabled);
    setScreen('ROOM_SELECT');
    speakTurkish(
      'Hangi odayı keşfetmek istersin? Bir oda seç ve güvenlik görevlerini tamamla!',
      soundEnabled
    );
  }, [soundEnabled]);

  const handleGoHome = useCallback(() => {
    stopSpeech();
    playTapSound(soundEnabled);
    resetTaskInteraction();
    setScreen('WELCOME');
  }, [soundEnabled, resetTaskInteraction]);

  const handleGoRooms = useCallback(() => {
    stopSpeech();
    playTapSound(soundEnabled);
    resetTaskInteraction();
    setScreen('ROOM_SELECT');
  }, [soundEnabled, resetTaskInteraction]);

  const handleSelectRoom = useCallback(
    (roomId: RoomDefinition['id']) => {
      const room = ROOMS.find((r) => r.id === roomId);
      if (!room) return;

      playTapSound(soundEnabled);
      resetTaskInteraction();
      setActiveRoomId(roomId);

      // Jump directly to first incomplete task in that room (or task 1 if replaying)
      const firstUnfinishedIdx = room.tasks.findIndex(
        (t) => !completedTaskIds.includes(t.id)
      );
      const nextIdx: 0 | 1 = firstUnfinishedIdx === 1 ? 1 : 0;
      setActiveTaskIndex(nextIdx);
      setScreen('PLAYING');

      const nextTask = room.tasks[nextIdx];
      speakTurkish(nextTask.spokenPrompt, soundEnabled);
    },
    [completedTaskIds, soundEnabled, resetTaskInteraction]
  );

  const handleSelectChoice = useCallback(
    (choice: ChoiceOption) => {
      if (choice.isHazard) {
        playSuccessSound(soundEnabled);
        setCompletedTaskIds((prev) =>
          prev.includes(activeTask.id) ? prev : [...prev, activeTask.id]
        );
        setScreen('TASK_SUCCESS');
        speakTurkish(`${activeTask.successTitle} ${activeTask.safetyRule}`, soundEnabled);
      } else {
        playTryAgainSound(soundEnabled);
        const nextWrongCount = wrongAttempts + 1;
        setWrongAttempts(nextWrongCount);
        setTriedChoiceIds((prev) =>
          prev.includes(choice.id) ? prev : [...prev, choice.id]
        );
        setTryAgainMessage(choice.safeFeedback);

        // Gentle scaffolding: automatically reveal detective visual hint after 2 wrong tries
        if (nextWrongCount >= 2 && !showHint) {
          setShowHint(true);
          speakTurkish(`${choice.safeFeedback} ${activeTask.hintText}`, soundEnabled);
        } else {
          speakTurkish(choice.safeFeedback, soundEnabled);
        }
      }
    },
    [activeTask, wrongAttempts, showHint, soundEnabled]
  );

  const handleRequestHint = useCallback(() => {
    playHintSound(soundEnabled);
    setShowHint(true);
    setTryAgainMessage(null);
    speakTurkish(activeTask.hintText, soundEnabled);
  }, [activeTask.hintText, soundEnabled]);

  const handleSpeakQuestion = useCallback(() => {
    speakTurkish(activeTask.spokenPrompt, soundEnabled);
  }, [activeTask.spokenPrompt, soundEnabled]);

  const handleSpeakChoiceLabel = useCallback(
    (label: string) => {
      playTapSound(soundEnabled);
      speakTurkish(label, soundEnabled);
    },
    [soundEnabled]
  );

  const handleContinueAfterSuccess = useCallback(() => {
    playTapSound(soundEnabled);
    resetTaskInteraction();

    const allDoneNow = completedTaskIds.length >= TOTAL_TASKS;

    // If Task 1 in this room just finished and Task 2 is next, continue seamlessly inside the same room
    if (activeTaskIndex === 0) {
      const nextTask = activeRoom.tasks[1];
      setActiveTaskIndex(1);
      setScreen('PLAYING');
      speakTurkish(nextTask.spokenPrompt, soundEnabled);
      return;
    }

    // If all 8 tasks across all 4 rooms are now completed, celebrate with the Golden Trophy!
    if (allDoneNow) {
      setScreen('VICTORY');
      playVictorySound(soundEnabled);
      speakTurkish(
        'Tebrikler küçük dedektif! Bütün odalardaki güvenlik görevlerini başarıyla tamamladın ve altın kupayı kazandın!',
        soundEnabled
      );
      return;
    }

    // Otherwise return cleanly to Room Selection to pick the next room
    setScreen('ROOM_SELECT');
    speakTurkish(
      'Harika gidiyorsun! Şimdi keşfetmek istediğin başka bir odayı seç.',
      soundEnabled
    );
  }, [activeRoom, activeTaskIndex, completedTaskIds.length, resetTaskInteraction, soundEnabled]);

  const handleReplayAll = useCallback(() => {
    stopSpeech();
    playTapSound(soundEnabled);
    setCompletedTaskIds([]);
    resetTaskInteraction();
    setActiveRoomId('salon');
    setActiveTaskIndex(0);
    setScreen('ROOM_SELECT');
    speakTurkish(
      'Yeni görev başlıyor! Hangi odayı keşfetmek istersin?',
      soundEnabled
    );
  }, [soundEnabled, resetTaskInteraction]);

  const handleViewTrophy = useCallback(() => {
    playVictorySound(soundEnabled);
    setScreen('VICTORY');
    speakVictory();
  }, [soundEnabled, speakVictory]);

  // Determine clear label for the Continue button on SuccessFeedbackView
  const nextButtonLabel = useMemo(() => {
    if (activeTaskIndex === 0) return 'Sıradaki Görev';
    if (completedTaskIds.length >= TOTAL_TASKS) return 'Ödülünü Al';
    return 'Diğer Odalar';
  }, [activeTaskIndex, completedTaskIds.length]);

  const activeHazardChoice =
    activeTask.choices.find((c) => c.isHazard) ?? activeTask.choices[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FC] text-[#1E293B]">
      <TopBar
        completedCount={completedTaskIds.length}
        totalTasks={TOTAL_TASKS}
        soundEnabled={soundEnabled}
        showRoomsNav={screen !== 'WELCOME' && screen !== 'ROOM_SELECT'}
        onGoHome={handleGoHome}
        onGoRooms={handleGoRooms}
        onToggleSound={handleToggleSound}
      />

      {screen === 'WELCOME' && (
        <WelcomeScreen
          completedCount={completedTaskIds.length}
          totalTasks={TOTAL_TASKS}
          onStart={handleStartGame}
          onReset={handleReplayAll}
          onSpeakWelcome={speakWelcome}
        />
      )}

      {screen === 'ROOM_SELECT' && (
        <RoomSelectScreen
          completedTaskIds={completedTaskIds}
          onSelectRoom={handleSelectRoom}
          onSpeakPrompt={speakRoomSelect}
          onViewTrophy={handleViewTrophy}
        />
      )}

      {screen === 'PLAYING' && (
        <RoomPlayScreen
          room={activeRoom}
          task={activeTask}
          completedTaskIds={completedTaskIds}
          triedChoiceIds={triedChoiceIds}
          tryAgainMessage={tryAgainMessage}
          showHint={showHint}
          onBackToRooms={handleGoRooms}
          onSelectChoice={handleSelectChoice}
          onRequestHint={handleRequestHint}
          onSpeakQuestion={handleSpeakQuestion}
          onSpeakChoiceLabel={handleSpeakChoiceLabel}
        />
      )}

      {screen === 'TASK_SUCCESS' && (
        <SuccessFeedbackView
          room={activeRoom}
          task={activeTask}
          hazardChoice={activeHazardChoice}
          nextButtonLabel={nextButtonLabel}
          onContinue={handleContinueAfterSuccess}
          onSpeakRule={() =>
            speakTurkish(`${activeTask.successTitle} ${activeTask.safetyRule}`, soundEnabled)
          }
        />
      )}

      {screen === 'VICTORY' && (
        <VictoryScreen
          onReplay={handleReplayAll}
          onGoRooms={handleGoRooms}
          onSpeakVictory={speakVictory}
        />
      )}
    </div>
  );
}
