<script setup lang="ts">
import { stats, date } from '../data/metrics'
import { int } from '../utils/format'
</script>

<template>
  <h1 class="slide-title reveal">Мой год в цифрах<span class="lime">.</span>
  </h1>
  <div class="stats-grid">
    <div v-for="(s,i) in stats" :key="s.label" class="metric reveal" :style="{'--i':i+1}"><span :class="['metric-value',s.color,{'metric-value-wide':s.wide}]" v-count="s.value">{{int(s.value)}}</span><span class="metric-label">{{s.label}}</span>
    </div>
  </div>
  <footer class="slide-foot"><span>GITLAB × YOUTRACK</span><span>01.01 — {{date}}</span>
  </footer>
</template>
