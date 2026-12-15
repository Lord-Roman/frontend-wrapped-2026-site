import CoverSlide from './CoverSlide.vue'
import RepositoriesSlide from './RepositoriesSlide.vue'
import MergeRequestsSlide from './MergeRequestsSlide.vue'
import TagsSlide from './TagsSlide.vue'
import YouTrackSlide from './YouTrackSlide.vue'
import DailyActivitySlide from './DailyActivitySlide.vue'
import CodeChangesSlide from './CodeChangesSlide.vue'
import SummarySlide from './SummarySlide.vue'
import AchievementsSlide from './AchievementsSlide.vue'
import GrowthSlide from './GrowthSlide.vue'
import NextYearSlide from './NextYearSlide.vue'
import { editorial } from '../data/metrics'
import type { SlideDefinition } from '../types/presentation'

// Порядок показа: переставляй элементы, чтобы менять порядок слайдов.
export const slides: SlideDefinition[] = [
  { key: 'cover', eyebrow: 'PERSONAL YEAR IN REVIEW', title: 'Frontend Wrapped', component: CoverSlide },
  { key: 'repos', eyebrow: 'MULTIBRAND DEVELOPMENT', title: 'Один разработчик. Множество проектов.', component: RepositoriesSlide },
  // { key: 'mrs', eyebrow: 'MERGE REQUESTS', title: 'Ready to merge', component: MergeRequestsSlide },
  { key: 'tags', eyebrow: 'TAG ACTIVITY', title: 'Не всё проходит через MR', component: TagsSlide },
  { key: 'issues', eyebrow: 'YOUTRACK', title: 'Mission completed', component: YouTrackSlide },
  { key: 'activity', eyebrow: 'DAILY ACTIVITY', title: 'В среднем за день', component: DailyActivitySlide },
  { key: 'lines', eyebrow: 'THE CODE YOU LEFT BEHIND', title: 'Между строк', component: CodeChangesSlide },
  { key: 'numbers', eyebrow: 'THE NUMBERS', title: 'Мой год в цифрах', component: SummarySlide },
  { ...editorial('achievements'), component: AchievementsSlide },
  { ...editorial('growth'), component: GrowthSlide },
  { ...editorial('next'), component: NextYearSlide },
]
