<script setup lang="ts">
import { year } from '../data/metrics'
import { pad } from '../utils/format'
import type { EditorialContent } from '../types/presentation'

defineProps<{ slide: EditorialContent & { draft: boolean } }>()
</script>

<template>
  <h1 class="slide-title reveal">{{slide.title}}</h1>
  <p class="lead reveal" style="--i:1">{{slide.subtitle}}</p>
  <div v-if="!slide.draft" class="editorial-grid">
    <div v-for="(item,i) in slide.items.filter(x=>x.title?.trim())" :key="i" class="editorial-card reveal" :style="{'--i':i+2}"><span class="editorial-index">{{pad(i+1)}}</span>
      <h2>{{item.title}}</h2>
      <p>{{item.description}}</p>
    </div>
  </div>
  <div v-else class="editorial-grid">
    <div v-for="(prompt,i) in slide.prompts" :key="prompt" class="editorial-card placeholder reveal" :style="{'--i':i+2}"><span class="editorial-index">{{pad(i+1)}}</span>
      <h2>{{prompt}}</h2>
      <p>Добавить свой пример</p>
    </div>
  </div>
  <footer class="slide-foot"><span v-if="slide.draft" class="draft-label">ЧЕРНОВИК · Заполни src/data/content.json</span><span v-else>FRONTEND WRAPPED / {{year}}</span><span v-if="slide.key==='next'">NEXT / {{year+1}}</span>
  </footer>
</template>
