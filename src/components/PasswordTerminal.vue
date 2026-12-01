<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type { PasswordKind } from '../quest/quest.config'
import type { QuestPhase } from '../quest/useQuest'

const props = defineProps<{
  modelValue: string
  kind: PasswordKind
  phase: QuestPhase
  statusLine: string
  shakeToken: number
  disabled: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: []
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const shake = ref(false)

const placeholder = computed(() => {
  return props.kind === 'code' ? '******' : 'ВВЕДИТЕ ПАРОЛЬ'
})

const inputMode = computed(() => {
  return props.kind === 'code' ? 'numeric' : 'text'
})

watch(
  () => props.shakeToken,
  async () => {
    shake.value = false
    await nextTick()
    shake.value = true
    window.setTimeout(() => {
      shake.value = false
    }, 450)
  },
)

watch(
  () => props.phase,
  async (phase) => {
    if (phase === 'idle') {
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function onSubmit(): void {
  if (props.disabled || !props.modelValue.trim()) {
    return
  }

  emit('submit')
}
</script>

<template>
  <form class="terminal" :class="{ 'terminal--shake': shake }" @submit.prevent="onSubmit">
    <label class="terminal__label" for="archive-password">КЛЮЧ ДОСТУПА</label>

    <div class="terminal__row">
      <span class="terminal__prompt">&gt;</span>
      <input
        id="archive-password"
        ref="inputRef"
        class="terminal__input"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :inputmode="inputMode"
        :maxlength="kind === 'code' ? 6 : 32"
        autocomplete="off"
        autocapitalize="characters"
        spellcheck="false"
        @input="onInput"
      />
      <button class="terminal__button" type="submit" :disabled="disabled || !modelValue.trim()">
        ПРОВЕРИТЬ
      </button>
    </div>

    <p class="terminal__status" :class="`terminal__status--${phase}`">
      {{ statusLine }}
    </p>
  </form>
</template>

<style scoped lang="scss">
.terminal {
  display: grid;
  gap: 0.7rem;
}

.terminal--shake {
  animation: terminal-shake 0.42s ease;
}

.terminal__label {
  color: rgba(255, 90, 90, 0.8);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
}

.terminal__row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.55rem;
  align-items: center;
}

.terminal__prompt {
  color: #ff3b3b;
}

.terminal__input {
  width: 100%;
  min-width: 0;
  border: 1px solid rgba(255, 70, 70, 0.45);
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font: inherit;
  letter-spacing: 0.12em;
  padding: 0.7rem 0.8rem;
  outline: none;
  text-transform: uppercase;
}

.terminal__input::placeholder {
  color: rgba(255, 255, 255, 0.28);
  letter-spacing: 0.14em;
  text-transform: none;
}

.terminal__input:focus {
  border-color: #ff4040;
  box-shadow: 0 0 0 1px rgba(255, 60, 60, 0.35);
}

.terminal__input:disabled {
  opacity: 0.65;
}

.terminal__button {
  border: 1px solid rgba(255, 70, 70, 0.7);
  background: rgba(120, 0, 0, 0.55);
  color: #ffd7d7;
  font: inherit;
  letter-spacing: 0.1em;
  padding: 0.7rem 0.9rem;
  cursor: pointer;
}

.terminal__button:hover:not(:disabled) {
  background: rgba(160, 0, 0, 0.7);
}

.terminal__button:disabled {
  opacity: 0.45;
  cursor: default;
}

.terminal__status {
  margin: 0;
  min-height: 1.2em;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
}

.terminal__status--checking,
.terminal__status--loading {
  color: #ff9a9a;
}

.terminal__status--granted {
  color: #ff4d4d;
  text-shadow: 0 0 10px rgba(255, 40, 40, 0.45);
}

.terminal__status--denied {
  color: #ff2a2a;
}

@keyframes terminal-shake {
  0%,
  100% {
    transform: translateX(0);
  }

  20% {
    transform: translateX(-6px);
  }

  40% {
    transform: translateX(6px);
  }

  60% {
    transform: translateX(-4px);
  }

  80% {
    transform: translateX(4px);
  }
}

@media (max-width: 640px) {
  .terminal__row {
    grid-template-columns: auto 1fr;
  }

  .terminal__button {
    grid-column: 1 / -1;
  }
}
</style>
