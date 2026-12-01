export type PasswordKind = 'text' | 'code'

export interface QuestLevel {
  id: number
  title: string
  fileName: string
  password: string
  kind: PasswordKind
  clue: string
}

export const QUEST_STORAGE_KEY = 'quest-progress'

export const questLevels: QuestLevel[] = [
  {
    id: 1,
    title: 'ТАЙНИК №1',
    fileName: 'FILE_01.DAT',
    password: 'ПОЛЕТ',
    kind: 'text',
    clue: 'Следующее задание можно найти в ящике компьютерного стола. 🖥️ ',
  },
  {
    id: 2,
    title: 'ТАЙНИК №2',
    fileName: 'FILE_02.DAT',
    password: '000000',
    kind: 'code',
    clue: 'Следующее задание можно найти за контейнером с собачкиным кормом. 🐕',
  },
  {
    id: 3,
    title: 'ФИНАЛ',
    fileName: 'FILE_03.DAT',
    password: '120926',
    kind: 'code',
    clue: 'Дело закрыто. Получи свою награду в шкафу за травой 🛁',
  },
]

export function normalizePassword(value: string, kind: PasswordKind): string {
  const trimmed = value.trim()

  if (kind === 'code') {
    return trimmed.replace(/\D/g, '')
  }

  return trimmed
    .toUpperCase()
    .replace(/Ё/g, 'Е')
}

export function passwordsMatch(input: string, level: QuestLevel): boolean {
  return normalizePassword(input, level.kind) === normalizePassword(level.password, level.kind)
}
