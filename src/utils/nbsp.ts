const NBSP = '\u00A0'

const HANGING_WORDS = [
  'без',
  'будто',
  'вне',
  'через',
  'для',
  'изо',
  'либо',
  'над',
  'обо',
  'ото',
  'под',
  'при',
  'про',
  'во',
  'из',
  'ко',
  'на',
  'не',
  'ни',
  'но',
  'об',
  'от',
  'по',
  'со',
  'до',
  'за',
  'в',
  'к',
  'о',
  'с',
  'у',
  'и',
  'а',
  'ли',
  'же',
  'бы',
  'то',
  'как',
  'что',
  'это',
  'все',
  'всё',
  'ещё',
  'еще',
  'или',
  'так',
  'уже',
]

export function nbsp(text: string): string {
  let result = text
  const words = [...HANGING_WORDS].sort((a, b) => b.length - a.length)

  for (const word of words) {
    const pattern = new RegExp(
      `(^|[\\s(«"—–\\[\\{])(${word})\\s+(?=[\\p{L}«"0-9])`,
      'giu',
    )
    result = result.replace(pattern, `$1$2${NBSP}`)
  }

  return result
}

export function nbspDeep<T>(value: T): T {
  if (typeof value === 'string') {
    return nbsp(value) as T
  }

  if (Array.isArray(value)) {
    return value.map((item) => nbspDeep(item)) as T
  }

  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, val]) => [key, nbspDeep(val)]),
    ) as T
  }

  return value
}
