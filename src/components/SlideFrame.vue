<script setup lang="ts">
import { year } from '../data/metrics'
import { pad } from '../utils/format'
import type { SlideDefinition } from '../types/presentation'

defineProps<{ slide: SlideDefinition; index: number }>()
</script>

<template>
  <article class="slide" :class="'slide-' + slide.key" :aria-label="slide.title">
    <header class="slide-head"><span class="eyebrow">{{ pad(index + 1) }} / {{ slide.eyebrow }}</span><span class="slide-year">{{ year }} <span class="small-cross">✳</span></span>
    </header>
    <slot />
  </article>
</template>
