<script setup lang="ts">
import { editorial } from '../data/metrics'
import blog from '../assets/krediska/blog.webp'
import pipelines from '../assets/gitlab-pipelines.png'
import ranking from '../assets/site-quality-2026.jpg'

const slide = editorial('achievements')
const screenshots = [blog, pipelines, ranking]
</script>

<template>
  <h1 class="slide-title reveal">{{ slide.title }}</h1>
  <p class="lead reveal" style="--i: 1">{{ slide.subtitle }}</p>
  <div class="achievements">
    <section v-for="(item, index) in slide.items" :key="item.title" class="reveal" :style="{ '--i': index + 2 }">
      <h2>{{ item.title }}</h2>
      <p>{{ item.description }}</p>
      <img :src="screenshots[index]" alt="" />
    </section>
  </div>
</template>

<style scoped>
.achievements {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  flex: 1;
  gap: 1.5cqw;
}

section {
  position: relative;
  overflow: hidden;
  padding: 2.2cqw;
  border-radius: 1.8cqw;
  background: var(--lime);
  color: #171322;
}

section:nth-child(2) {
  background: var(--violet);
}

section:nth-child(3) {
  background: var(--peach);
}

h2 {
  margin: 0;
  font-size: 5.3cqw;
  line-height: 1;
  letter-spacing: -.06em;
}

section p {
  margin: 1.4cqw 0 0;
  font-size: 1.55cqw;
  line-height: 1.35;
  font-weight: 500;
}

img {
  position: absolute;
  top: 62%;
  left: 7%;
  width: 86%;
  height: 46%;
  object-fit: cover;
  object-position: center 22%;
  border-radius: 1cqw;
  box-shadow: 0 6px 24px #15102240;
  transform: rotate(-4deg);
}

section:nth-child(2) img {
  object-position: left top;
  transform: rotate(4deg);
}

section:nth-child(3) img {
  object-position: center 72%;
}

@media (max-width: 760px) {
  .achievements {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  section {
    padding: 14px 28% 14px 14px;
    border-radius: 16px;
  }

  h2 {
    font-size: 31px;
  }

  section p {
    font-size: 14px;
  }

  img {
    top: 12%;
    left: 76%;
    height: 90%;
    width: 52%;
    border-radius: 8px;
    object-position: left center;
  }
}
</style>
