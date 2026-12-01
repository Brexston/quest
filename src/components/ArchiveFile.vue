<script setup lang="ts">
import type { QuestLevel } from '../quest/quest.config'

defineProps<{
  level: QuestLevel
  state: 'locked' | 'active' | 'unlocked' | 'loading'
  loadProgress?: number
  statusLine?: string
}>()
</script>

<template>
  <article class="file" :class="`file--${state}`">
    <header class="file__header">
      <span class="file__marker">{{ state === 'locked' ? '▌' : '█' }}</span>
      <span class="file__title">{{ level.title }}</span>
      <span class="file__path">/ARCHIVE/{{ level.fileName }}</span>
    </header>

    <div v-if="state === 'locked'" class="file__body file__body--locked">
      <p class="file__seal">ДОСТУП ОГРАНИЧЕН</p>
      <p class="file__hint">ТРЕБУЕТСЯ ПРЕДЫДУЩИЙ УРОВЕНЬ</p>
    </div>

    <div v-else-if="state === 'loading'" class="file__body file__body--loading">
      <p class="file__status">{{ statusLine }}</p>
      <div class="file__bar">
        <div class="file__bar-fill" :style="{ width: `${loadProgress ?? 0}%` }" />
      </div>
      <p class="file__percent">{{ loadProgress ?? 0 }}%</p>
    </div>

    <div v-else-if="state === 'unlocked'" class="file__body file__body--unlocked">
      <p class="file__label">ДОКУМЕНТ ЗАГРУЖЕН</p>
      <p class="file__clue">{{ level.clue }}</p>
    </div>

    <div v-else class="file__body file__body--active">
      <slot />
    </div>
  </article>
</template>

<style scoped lang="scss">
.file {
  border: 1px solid rgba(255, 60, 60, 0.35);
  background: rgba(8, 8, 8, 0.85);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.02);
  padding: 1rem 1.1rem 1.15rem;
}

.file--locked {
  opacity: 0.48;
  border-color: rgba(255, 60, 60, 0.18);
}

.file--unlocked {
  border-color: rgba(255, 80, 80, 0.55);
  box-shadow:
    inset 0 0 0 1px rgba(255, 70, 70, 0.08),
    0 0 24px rgba(255, 40, 40, 0.08);
}

.file--loading,
.file--active {
  border-color: rgba(255, 70, 70, 0.7);
  box-shadow: 0 0 28px rgba(255, 40, 40, 0.12);
}

.file__header {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.65rem;
  align-items: baseline;
  margin-bottom: 0.9rem;
  color: #ff4d4d;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
}

.file__marker {
  color: #ff2e2e;
}

.file__title {
  font-weight: 600;
}

.file__path {
  color: rgba(255, 120, 120, 0.7);
  font-size: 0.7rem;
}

.file__body--locked {
  min-height: 4.5rem;
  display: grid;
  place-content: center;
  gap: 0.35rem;
  text-align: center;
}

.file__seal {
  margin: 0;
  color: #ff3b3b;
  letter-spacing: 0.18em;
  font-size: 0.85rem;
}

.file__hint {
  margin: 0;
  color: rgba(255, 255, 255, 0.35);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
}

.file__body--loading {
  display: grid;
  gap: 0.7rem;
}

.file__status {
  margin: 0;
  color: #ff7a7a;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
}

.file__bar {
  height: 0.45rem;
  border: 1px solid rgba(255, 70, 70, 0.45);
  background: rgba(255, 40, 40, 0.08);
  overflow: hidden;
}

.file__bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #7a0000, #ff2e2e);
  box-shadow: 0 0 12px rgba(255, 40, 40, 0.55);
  transition: width 40ms linear;
}

.file__percent {
  margin: 0;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.72rem;
}

.file__body--unlocked {
  display: grid;
  gap: 0.55rem;
}

.file__label {
  margin: 0;
  color: rgba(255, 90, 90, 0.75);
  font-size: 0.7rem;
  letter-spacing: 0.12em;
}

.file__clue {
  margin: 0;
  color: #f5f5f5;
  line-height: 1.55;
  font-size: 0.92rem;
  white-space: pre-wrap;
}

.file__body--active {
  display: grid;
  gap: 0.8rem;
}

@media (max-width: 640px) {
  .file__header {
    grid-template-columns: auto 1fr;
  }

  .file__path {
    grid-column: 2;
  }
}
</style>
