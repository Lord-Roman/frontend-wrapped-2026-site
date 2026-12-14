<script setup lang="ts">
import { computed } from 'vue'
import DeckHeader from './components/DeckHeader.vue'
import SlideProgress from './components/SlideProgress.vue'
import SlideOverview from './components/SlideOverview.vue'
import SlideFrame from './components/SlideFrame.vue'
import DeckNavigation from './components/DeckNavigation.vue'
import { slides } from './slides'
import { usePresentation } from './composables/usePresentation'

const { index, overview, fullscreen, notice, go, toggleFullscreen, touchStart, touchEnd } = usePresentation(slides.length)
const slide = computed(() => slides[index.value])
</script>

<template>
  <main class="deck" :class="{ 'overview-open': overview }">
    <DeckHeader :overview="overview" :fullscreen="fullscreen" @home="go(0)" @toggle-overview="overview = !overview" @toggle-fullscreen="toggleFullscreen" />
    <SlideProgress :slides="slides" :index="index" @go="go" />
    <SlideOverview v-if="overview" :slides="slides" :index="index" @go="go" @close="overview = false" />
    <div v-else class="stage" @touchstart.passive="touchStart" @touchend.passive="touchEnd">
      <SlideFrame :key="slide.key" :slide="slide" :index="index">
        <component :is="slide.component" />
      </SlideFrame>
    </div>
    <DeckNavigation :index="index" :total="slides.length" @go="go" />
    <div v-if="notice" class="notice" role="status">{{ notice }}</div>
  </main>
</template>
