<script setup lang="ts">
import type { SlideDefinition } from '../types/presentation'

defineProps<{ slides: SlideDefinition[]; index: number }>()
const emit = defineEmits<{ go: [index: number] }>()
</script>

<template>
  <div class="progress" role="group" aria-label="Прогресс презентации">
    <button v-for="(s,i) in slides" :key="s.key" :class="{done:i<index, current:i===index}" :aria-current="i===index?'step':undefined" :aria-label="'Слайд '+(i+1)+': '+s.title" @click="emit('go', i)">
    </button>
  </div>
</template>
