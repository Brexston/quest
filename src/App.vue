<script setup lang="ts">
import ArchiveFile from './components/ArchiveFile.vue'
import PasswordTerminal from './components/PasswordTerminal.vue'
import { useQuest } from './quest/useQuest'

const {
  questLevels,
  unlockedCount,
  currentLevel,
  isComplete,
  isBusy,
  phase,
  password,
  loadProgress,
  statusLine,
  shakeToken,
  submitPassword,
  restart,
} = useQuest()

function fileState(index: number): 'locked' | 'active' | 'unlocked' | 'loading' {
  if (index < unlockedCount.value) {
    return 'unlocked'
  }

  if (index === unlockedCount.value) {
    if (phase.value === 'loading') {
      return 'loading'
    }

    return 'active'
  }

  return 'locked'
}
</script>

<template>
  <div class="archive">
    <div class="archive__scanlines" aria-hidden="true" />
    <div class="archive__vignette" aria-hidden="true" />

    <main class="archive__panel">
      <header class="archive__header">
        <p class="archive__eyebrow">CLASSIFIED // RESTRICTED ARCHIVE</p>
        <h1 class="archive__title">ЗАКРЫТЫЙ АРХИВ</h1>
        <p class="archive__meta">
          УРОВНИ: {{ unlockedCount }}/{{ questLevels.length }}
          <span class="archive__sep">|</span>
          СТАТУС: {{ isComplete ? 'РАСКРЫТ' : 'АКТИВЕН' }}
        </p>
      </header>

      <section class="archive__files">
        <ArchiveFile
          v-for="(level, index) in questLevels"
          :key="level.id"
          :level="level"
          :state="fileState(index)"
          :load-progress="loadProgress"
          :status-line="statusLine"
        >
          <PasswordTerminal
            v-if="currentLevel?.id === level.id"
            v-model="password"
            :kind="level.kind"
            :phase="phase"
            :status-line="statusLine"
            :shake-token="shakeToken"
            :disabled="isBusy"
            @submit="submitPassword"
          />
        </ArchiveFile>
      </section>

      <footer class="archive__footer">
        <p v-if="isComplete">ВСЕ ФАЙЛЫ РАСКРЫТЫ. СЛЕДУЙ УЛИКАМ.</p>
        <p v-else>ВВОДИ КЛЮЧ. ПОЛУЧАЙ УЛИКУ. ДВИГАЙСЯ ДАЛЬШЕ.</p>
        <button
          class="archive__restart"
          type="button"
          :disabled="isBusy || unlockedCount === 0"
          @click="restart"
        >
          НАЧАТЬ ЗАНОВО
        </button>
      </footer>
    </main>
  </div>
</template>

<style scoped lang="scss">
.archive {
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  color: #f2f2f2;
  background: #050505;
}

.archive__scanlines,
.archive__vignette {
  pointer-events: none;
  position: absolute;
  inset: 0;
}

.archive__scanlines {
  background-image: repeating-linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.028) 0,
    rgba(255, 255, 255, 0.028) 1px,
    transparent 1px,
    transparent 4px
  );
  opacity: 0.35;
  z-index: 1;
}

.archive__vignette {
  background:
    radial-gradient(ellipse at center, transparent 35%, rgba(0, 0, 0, 0.72) 100%),
    linear-gradient(180deg, rgba(80, 0, 0, 0.18), transparent 28%, transparent 72%, rgba(0, 0, 0, 0.45));
  z-index: 2;
}

.archive__panel {
  position: relative;
  z-index: 3;
  width: min(760px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 2rem 0 2.5rem;
  display: grid;
  gap: 1.4rem;
}

.archive__header {
  display: grid;
  gap: 0.45rem;
  border-bottom: 1px solid rgba(255, 60, 60, 0.35);
  padding-bottom: 1rem;
}

.archive__eyebrow {
  margin: 0;
  color: rgba(255, 90, 90, 0.75);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
}

.archive__title {
  margin: 0;
  color: #ff3b3b;
  font-size: clamp(1.5rem, 4vw, 2.2rem);
  letter-spacing: 0.14em;
  text-shadow: 0 0 18px rgba(255, 40, 40, 0.35);
}

.archive__meta {
  margin: 0;
  color: rgba(255, 255, 255, 0.45);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
}

.archive__sep {
  margin: 0 0.45rem;
  opacity: 0.5;
}

.archive__files {
  display: grid;
  gap: 1rem;
}

.archive__footer {
  display: grid;
  gap: 0.85rem;
  color: rgba(255, 255, 255, 0.38);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
}

.archive__footer p {
  margin: 0;
}

.archive__restart {
  justify-self: start;
  border: 1px solid rgba(255, 70, 70, 0.45);
  background: transparent;
  color: rgba(255, 180, 180, 0.7);
  font: inherit;
  letter-spacing: 0.12em;
  padding: 0.55rem 0.8rem;
  cursor: pointer;
}

.archive__restart:hover:not(:disabled) {
  border-color: rgba(255, 70, 70, 0.8);
  color: #ffd7d7;
}

.archive__restart:disabled {
  opacity: 0.35;
  cursor: default;
}
</style>
