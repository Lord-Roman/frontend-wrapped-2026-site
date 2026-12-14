<script setup lang="ts">
import type { SlideDefinition } from '../types/presentation'
import { pad } from '../utils/format'

defineProps<{ slides: SlideDefinition[]; index: number }>()
const emit = defineEmits<{ go: [index: number]; close: [] }>()
</script>

<template>
  <section class="overview" aria-label="Оглавление">
    <div class="overview-heading">
      <div>
        <div class="eyebrow">SLIDE INDEX</div>
        <h2>Все слайды</h2>
      </div>
      <button class="icon-btn" @click="emit('close')" aria-label="Закрыть">✕</button>
    </div>
    <div class="overview-grid">
      <button v-for="(s,i) in slides" :key="s.key" @click="emit('go', i)" :class="{selected:i===index}"><span class="eyebrow">{{pad(i+1)}} / {{s.eyebrow}}</span><strong>{{s.title}}</strong><span v-if="s.draft" class="draft-label">Черновик</span>
      </button>
    </div>
  </section>
</template>
