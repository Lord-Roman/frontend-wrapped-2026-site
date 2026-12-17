import CoverSlide from './CoverSlide.vue'
import RepositoriesSlide from './RepositoriesSlide.vue'
import MergeRequestsSlide from './MergeRequestsSlide.vue'
import TagsSlide from './TagsSlide.vue'
import YouTrackSlide from './YouTrackSlide.vue'
import DailyActivitySlide from './DailyActivitySlide.vue'
import CodeChangesSlide from './CodeChangesSlide.vue'
import SummarySlide from './SummarySlide.vue'
import KrediskaLaunchesSlide from './KrediskaLaunchesSlide.vue'
import BrandsSlide from './BrandsSlide.vue'
import ArchitectureSlide from './ArchitectureSlide.vue'
import SiteQualitySlide from './SiteQualitySlide.vue'
import AchievementsSlide from './AchievementsSlide.vue'
import GrowthSlide from './GrowthSlide.vue'
import NextYearSlide from './NextYearSlide.vue'
import { editorial, year } from '../data/metrics'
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
  { key: 'krediska-launches', eyebrow: 'Главные достижения', title: 'Важные релизы', component: KrediskaLaunchesSlide },
  { key: 'brands', eyebrow: 'Мои релизы', title: 'Всё это я сделал для четырёх брендов', component: BrandsSlide },
  { key: 'architecture', eyebrow: 'GitLab CI/CD', title: 'Сборка стала в 4 раза быстрее', component: ArchitectureSlide },
  { key: 'site-quality', eyebrow: 'Динамика ИКС', title: 'Рост индекса качества сайта', component: SiteQualitySlide },
  { ...editorial('achievements'), component: AchievementsSlide },
  { ...editorial('growth'), component: GrowthSlide },
  { key: 'next', eyebrow: 'Frontend Wrapped', title: `Продолжаем работать и ждём ${year + 1}`, component: NextYearSlide },
]
