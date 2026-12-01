import { computed, onMounted, ref } from 'vue'
import {
  QUEST_STORAGE_KEY,
  passwordsMatch,
  questLevels,
  type QuestLevel,
} from './quest.config'

export type QuestPhase =
  | 'idle'
  | 'checking'
  | 'denied'
  | 'granted'
  | 'loading'
  | 'revealed'

const CHECK_MS = 1100
const DENIED_MS = 1400
const GRANTED_MS = 1200
const LOAD_MS = 1800

function readStoredProgress(): number {
  const raw = localStorage.getItem(QUEST_STORAGE_KEY)
  const value = Number(raw)

  if (!Number.isInteger(value) || value < 0) {
    return 0
  }

  return Math.min(value, questLevels.length)
}

function writeStoredProgress(value: number): void {
  localStorage.setItem(QUEST_STORAGE_KEY, String(value))
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export function useQuest() {
  const unlockedCount = ref(0)
  const phase = ref<QuestPhase>('idle')
  const password = ref('')
  const loadProgress = ref(0)
  const statusLine = ref('ОЖИДАНИЕ ВВОДА')
  const shakeToken = ref(0)

  const currentLevel = computed<QuestLevel | null>(() => {
    return questLevels[unlockedCount.value] ?? null
  })

  const isComplete = computed(() => unlockedCount.value >= questLevels.length)
  const isBusy = computed(() => phase.value !== 'idle' && phase.value !== 'denied')

  function applyResetQuery(): void {
    const params = new URLSearchParams(window.location.search)

    if (params.get('reset') === '1') {
      localStorage.removeItem(QUEST_STORAGE_KEY)
      unlockedCount.value = 0
      params.delete('reset')
      const next = params.toString()
      const url = `${window.location.pathname}${next ? `?${next}` : ''}${window.location.hash}`
      window.history.replaceState({}, '', url)
    }
  }

  function bootstrap(): void {
    applyResetQuery()
    unlockedCount.value = readStoredProgress()
    phase.value = 'idle'
    password.value = ''
    loadProgress.value = 0
    statusLine.value = isComplete.value ? 'АРХИВ РАСКРЫТ' : 'ОЖИДАНИЕ ВВОДА'
  }

  function restart(): void {
    if (isBusy.value) {
      return
    }

    localStorage.removeItem(QUEST_STORAGE_KEY)
    unlockedCount.value = 0
    phase.value = 'idle'
    password.value = ''
    loadProgress.value = 0
    statusLine.value = 'ОЖИДАНИЕ ВВОДА'
  }

  async function animateLoadBar(): Promise<void> {
    loadProgress.value = 0
    const startedAt = performance.now()

    await new Promise<void>((resolve) => {
      const tick = (now: number) => {
        const ratio = Math.min(1, (now - startedAt) / LOAD_MS)
        loadProgress.value = Math.round(ratio * 100)

        if (ratio < 1) {
          window.requestAnimationFrame(tick)
          return
        }

        resolve()
      }

      window.requestAnimationFrame(tick)
    })
  }

  async function submitPassword(): Promise<void> {
    const level = currentLevel.value

    if (!level || phase.value !== 'idle') {
      return
    }

    phase.value = 'checking'
    statusLine.value = 'СВЕРКА ДОПУСКА...'
    await sleep(CHECK_MS)

    if (!passwordsMatch(password.value, level)) {
      phase.value = 'denied'
      statusLine.value = 'ДОСТУП ЗАПРЕЩЁН'
      shakeToken.value += 1
      await sleep(DENIED_MS)
      phase.value = 'idle'
      statusLine.value = 'ОЖИДАНИЕ ВВОДА'
      return
    }

    phase.value = 'granted'
    statusLine.value = 'ДОСТУП РАЗРЕШЁН'
    await sleep(GRANTED_MS)

    phase.value = 'loading'
    statusLine.value = `READING /ARCHIVE/${level.fileName}`
    await animateLoadBar()

    phase.value = 'revealed'
    unlockedCount.value += 1
    writeStoredProgress(unlockedCount.value)
    password.value = ''
    loadProgress.value = 0

    await sleep(600)

    phase.value = 'idle'
    statusLine.value = isComplete.value ? 'АРХИВ РАСКРЫТ' : 'ОЖИДАНИЕ ВВОДА'
  }

  onMounted(() => {
    bootstrap()
  })

  return {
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
  }
}
