<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import seoImages from '../assets/krediska/seo-images.webp'
import blog from '../assets/krediska/blog.webp'
import article from '../assets/krediska/article.webp'
import reviews from '../assets/krediska/reviews.webp'
import authors from '../assets/krediska/authors.webp'

const cards = [
  { title: 'Генерация изображений для SEO', description: 'Настроил автоматическую генерацию иллюстраций для страниц займов.', image: seoImages, alt: 'Сгенерированная иллюстрация на странице займов' },
  { title: 'Блог «Кредиски»', description: 'Запустил блог с лентой публикаций и фильтром по категориям.', image: blog, alt: 'Категории и список публикаций' },
  { title: 'Страница статьи', description: 'Сделал шаблон статьи с обложкой, датой публикации и навигацией по блогу.', image: article, alt: 'Статья «Сервис онлайн-займов: принцип работы»' },
  { title: 'Отзывы клиентов', description: 'Собрал отзывы с разных площадок на одной странице.', image: reviews, alt: 'Карточки отзывов клиентов' },
  { title: 'Страница автора', description: 'Сделал страницу автора с биографией, рейтингом и списком статей.', image: authors, alt: 'Профиль Натальи Соболевой в блоге «Кредиски»' },
]

const angles = [-10, 10, -5, 5, 0]
const current = ref(0)

function cardStyle(index: number) {
  const layer = (index - current.value + cards.length - 1) % cards.length
  return { zIndex: layer, '--angle': angles[layer] + 'deg' }
}

const paused = ref(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

watchEffect(onCleanup => {
  if (paused.value) return
  const timer = window.setInterval(() => {
    current.value = (current.value + 1) % cards.length
  }, 3000)
  onCleanup(() => window.clearInterval(timer))
})

function selectCard(index: number) {
  paused.value = true
  current.value = index
}
</script>

<template>
  <div class="launch-layout">
    <div class="stack">
      <img
        v-for="(card, index) in cards"
        :key="card.image"
        :src="card.image"
        :alt="card.alt"
        :aria-hidden="index !== current"
        :class="{ active: index === current }"
        :style="cardStyle(index)"
        width="425"
        height="800"
      />
    </div>
    <div class="launch-heading">
      <h1 class="slide-title">Важные релизы<br /><span class="lime">этого года</span></h1>
      <p :key="current" class="achievement">{{ cards[current].description }}</p>
      <div class="controls" role="group" aria-label="Скриншоты релизов">
        <button
          v-for="(card, index) in cards"
          :key="card.image"
          class="marker"
          :aria-label="card.title"
          :aria-pressed="current === index"
          @click="selectCard(index)"
        ></button>
        <button
          class="playback"
          :aria-label="paused ? 'Продолжить показ' : 'Приостановить показ'"
          @click="paused = !paused"
        >
          <span :class="paused ? 'play' : 'pause'"></span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.launch-layout {
  flex: 1;
  display: grid;
  grid-template-columns: 41% 54%;
  gap: 5%;
  align-items: center;
}

.slide-title {
  font-size: 5.6cqw;
}

.achievement {
  margin: 2.4cqw 0;
  min-height: 4.05em;
  font-size: 2.25cqw;
  line-height: 1.35;
  color: #e2dcea;
  animation: caption 340ms ease-out;
}

.controls {
  display: flex;
  align-items: center;
}

.controls button {
  display: grid;
  place-items: center;
  width: clamp(24px, 2.8cqw, 42px);
  height: clamp(32px, 3cqw, 44px);
  background: transparent;
  border: 0;
  padding: 0;
  color: var(--lime);
}

.marker::before {
  content: '';
  width: 78%;
  height: 5px;
  border-radius: 6px;
  background: #574e6e;
}

.marker:hover::before {
  background: var(--violet);
}

.marker[aria-pressed='true']::before {
  background: var(--lime);
}

.controls .playback {
  width: clamp(32px, 3cqw, 44px);
  margin-left: 8px;
  background: #302941;
  border-radius: 50%;
}

.pause {
  width: 10px;
  height: 13px;
  border-inline: 3px solid;
}

.play {
  margin-left: 3px;
  border-block: 7px solid transparent;
  border-left: 11px solid;
}

.stack {
  display: grid;
  place-items: center;
  isolation: isolate;
}

.stack img {
  grid-area: 1 / 1;
  width: 23cqw;
  height: auto;
  border-radius: clamp(6px, 1cqw, 16px);
  box-shadow: 0 8px 26px #09071180;
  transform-origin: right bottom;
  transform: rotate(var(--angle));
  filter: brightness(.82);
}

.stack img.active {
  transform-origin: center;
  transform: none;
  filter: none;
  animation: deal 540ms cubic-bezier(.2, .8, .25, 1) backwards;
}

@keyframes deal {
  from {
    opacity: 0;
    transform: translate(-35%, -14%) rotate(-14deg) scale(1.08);
  }
  65% {
    opacity: 1;
    transform: translate(-1%, 0) rotate(-1deg);
  }
}

@keyframes caption {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@media (max-width: 760px) {
  .launch-layout {
    grid-template-columns: 100%;
    align-content: center;
    gap: 16px;
  }

  .launch-heading {
    display: contents;
  }

  .slide-title {
    order: -2;
    font-size: clamp(29px, 9cqw, 42px);
    text-align: center;
  }

  .achievement {
    order: -1;
    font-size: clamp(16px, 4.5cqw, 21px);
    margin: 0;
    min-height: 4.05em;
    text-align: center;
  }

  .stack img {
    width: min(60cqw, 22dvh);
  }

  .controls {
    justify-content: center;
  }

  .controls button, .controls .playback {
    width: 36px;
    height: 36px;
  }
}
</style>
