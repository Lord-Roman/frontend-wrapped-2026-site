<script setup lang="ts">
import ranking from '../assets/site-quality-2026.jpg'

const results = [
  { place: 8, rise: 10, name: 'Zaymigo', growth: '+733,33%', color: 'var(--blue)' },
  { place: 9, rise: 16, name: 'Кредиска', growth: '+1 400%', color: 'var(--lime)' },
  { place: 10, rise: 9, name: 'Хурма Кредит', growth: '+1 211,11%', color: 'var(--peach)' },
]
</script>

<template>
  <div class="quality-layout">
    <div>
      <h1 class="slide-title">Рост индекса<br />качества сайта</h1>
      <dl>
        <div v-for="result in results" :key="result.place">
          <dt>
            {{ result.name }}
            <small>↑ {{ result.rise }} мест в рейтинге МФО</small>
          </dt>
          <dd :style="{ color: result.color }">{{ result.growth }}</dd>
        </div>
      </dl>
      <p class="search-growth">Сайты также поднялись в поисковой выдаче.</p>
    </div>
    <div class="quality-table">
      <img
        :src="ranking"
        width="592"
        height="702"
        alt="Топ-15 МФО по приросту ИКС за 2026 год. Zaymigo занимает 8-е место, Кредиска — 9-е, Хурма Кредит — 10-е."
      />
      <div class="highlights" aria-hidden="true">
        <div v-for="result in results" :key="result.place" :style="{ color: result.color }"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quality-layout {
  flex: 1;
  display: grid;
  grid-template-columns: 52% 39%;
  justify-content: space-between;
  align-items: center;
}

dl {
  margin: 3cqw 0 0;
}

dl > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--border);
  padding: 1.4cqw 0;
}

dt {
  font-size: 2.2cqw;
  font-weight: 700;
}

small {
  display: block;
  margin-top: .35em;
  font-size: .64em;
  font-weight: 500;
  color: #c6bed6;
}

.search-growth {
  margin: 1cqw 0 0;
  font-size: clamp(14px, 1.8cqw, 26px);
  line-height: 1.3;
}

dd {
  margin: 0;
  font-size: 4cqw;
  font-weight: 850;
  letter-spacing: -.05em;
  white-space: pre;
}

.quality-table {
  position: relative;
  overflow: hidden;
  border-radius: 1cqw;
}

img {
  display: block;
  width: 100%;
  height: auto;
}

.highlights {
  position: absolute;
  inset: 60.25% 1% 25.93%;
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  mix-blend-mode: multiply;
}

.highlights > div {
  background: color-mix(in srgb, currentColor 45%, transparent);
}

.highlights > div::after {
  content: '';
  display: block;
  margin-left: 69%;
  width: 16%;
  height: 100%;
  background: currentColor;
}

@media (max-width: 760px) {
  .quality-layout {
    grid-template-columns: 100%;
    gap: 20px;
  }

  dl > div {
    padding: 2cqw 0;
  }

  dt {
    font-size: 5cqw;
  }

  dd {
    font-size: 7cqw;
  }
}
</style>
