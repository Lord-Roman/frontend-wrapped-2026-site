<script setup lang="ts">
import { year, date } from '../data/metrics'

defineProps<{ overview: boolean; fullscreen: boolean }>()
const emit = defineEmits<{ home: []; toggleOverview: []; toggleFullscreen: [] }>()
</script>

<template>
  <header class="topbar">
    <button class="brand" @click="emit('home')" title="На первый слайд"><span class="brand-mark">&lt;/&gt;</span><span>FRONTEND<span class="brand-sub">WRAPPED / {{year}}</span></span>
    </button>
    <div class="top-actions">
      <span class="date-label">Данные на {{date}}</span>
      <button class="icon-btn" @click="emit('toggleOverview')" :aria-expanded="overview" aria-label="Все слайды" title="Все слайды (O)">
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
      </button>
      <button class="icon-btn" @click="emit('toggleFullscreen')" :aria-label="fullscreen?'Выйти из полноэкранного режима':'Полноэкранный режим'" title="Полноэкранный режим (F)">
        <svg v-if="!fullscreen" viewBox="0 0 24 24" fill="none">
          <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none">
          <path d="M3 8h5V3M21 8h-5V3M16 21v-5h5M8 21v-5H3"/>
        </svg>
      </button>
    </div>
  </header>
</template>
