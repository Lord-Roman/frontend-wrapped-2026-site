<script setup lang="ts">
import { pad } from '../utils/format'

defineProps<{ index: number; total: number }>()
const emit = defineEmits<{ go: [index: number] }>()
</script>

<template>
  <footer class="navigation">
    <div class="nav-info"><span class="page-number">{{pad(index+1)}} <span>/ {{pad(total)}}</span></span><span class="key-hint">← → для переключения · F — полный экран</span>
    </div>
    <div class="nav-buttons">
      <button class="nav-btn back" :disabled="index===0" @click="emit('go', index - 1)" aria-label="Предыдущий слайд">←</button>
      <button class="nav-btn next" @click="emit('go', index === total - 1 ? 0 : index + 1)" :aria-label="index===total-1?'В начало':'Следующий слайд'"><span>{{index===total-1?'В начало':'Далее'}}</span><span>{{index===total-1?'↺':'→'}}</span>
      </button>
    </div>
  </footer>
</template>
