import report from './wrapped-2026.json'
import rawContent from './content.json'
import type { EditorialContent } from '../types/presentation'
import { short } from '../utils/format'

export const content = { ...rawContent, closingSlides: rawContent.closingSlides as EditorialContent[] }
export const { year, gitlab: g, youtrack: y } = report
export const { commits: c, mergeRequests: m, tags: t } = g
export const authorName = content.authorName
export const date = new Intl.DateTimeFormat('ru-RU', { timeZone: report.timeZone || 'UTC' }).format(new Date(report.period.asOf))
export const colors = ['lime', 'violet', 'blue', 'peach', 'pink']
export const repoTotal = c.totalAcrossRepositories ?? c.total
export const activeDays = c.byDayAcrossRepositories ? Object.values(c.byDayAcrossRepositories).filter(n => n > 0).length : c.activeDays
export const repoList = [...g.repositories].sort((a, b) => (b.commits ?? 0) - (a.commits ?? 0))
export const issues = y.matched ?? y.resolved
export const issueQuery = (y.query ?? '').replace(/\bfor:\s*me\b/i, 'for: ' + (content.youtrackAssignee || 'me'))

const p: Record<string, number> = y.byPriority ?? {}
const priorityNames = ['Нормальный', 'Серьёзный', 'Срочный', 'Критический']
const priorityValues = [(p['Нормальный'] ?? 0) + (p.Normal ?? 0), (p['Серьезный'] ?? 0) + (p['Серьёзный'] ?? 0), p['Срочный'] ?? 0, p['Критический'] ?? 0]
const priorityColors = ['#bba6ff', '#83d5ff', '#ffac86', '#ff838d']
export const priorities = priorityNames.map((name, i) => ({ name, value: priorityValues[i], color: priorityColors[i] }))
const other = issues - priorityValues.reduce((a, b) => a + b, 0)
if (other > 0) priorities.push({ name: 'Другие / не указано', value: other, color: '#79758b' })
export const elevated = priorityValues.slice(1).reduce((a, b) => a + b, 0)
export const urgent = priorityValues[2] + priorityValues[3]
export const circumference = 2 * Math.PI * 76
let priorOffset = 0
export const segments = priorities.map(x => {
  const length = issues ? x.value / issues * circumference : 0
  const offset = priorOffset
  priorOffset += length
  return { ...x, length, offset }
})
export const tagTop = Object.entries(t.byProject ?? {}).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name, value], i) => ({ name: short(name).replace(/^landing-/, '').replace(/^./, s => s.toUpperCase()), value, color: colors[i] }))
export const mrTop = [...g.repositories].sort((a, b) => b.mergedMRs - a.mergedMRs).slice(0, 4).map((r, i) => ({ name: short(r.project).replace(/^landing-/, ''), value: r.mergedMRs, color: colors[i] }))
export const mrTopSum = mrTop.reduce((a, b) => a + b.value, 0)
export const stats: { value: number; label: string; color: string; wide?: boolean }[] = [
  { value: repoTotal, label: 'Коммитов', color: 'lime' },
  { value: issues, label: 'Решённых задач', color: 'violet' },
  { value: c.lines.additions + c.lines.deletions, label: 'Добавлений и удалений суммарно', color: 'blue', wide: true },
  { value: m.merged, label: 'Влитых MR', color: 'peach' },
  { value: t.totalCreatedByMe, label: 'Созданных тегов', color: 'pink' },
  { value: g.activeRepositories, label: 'Репозиториев', color: 'yellow' },
]
export const closing = content.closingSlides.map(s => ({ ...s, title: s.title.replace('{nextYear}', String(year + 1)), draft: !s.items.some(x => x.title?.trim()) }))
export function editorial(key: string) {
  const slide = closing.find(s => s.key === key)
  if (!slide) throw new Error(`Missing closing slide: ${key}`)
  return slide
}
