<script setup lang="ts">
import { t, tagTop } from '../data/metrics'
import { int } from '../utils/format'
</script>

<template>
  <h1 class="slide-title reveal">Релизы это наше всё<span class="lime">.</span>
  </h1>
  <div class="tags-body">
    <div class="hero-panel reveal" style="--i:1">
      <div class="tag-art" aria-hidden="true">
        <svg viewBox="0 0 160 160" fill="none">
          <path d="M20 24h68l52 52-64 64-56-56V24Z"/>
          <circle cx="49" cy="52" r="9"/>
          <path d="M97 13l52 52"/>
        </svg>
      </div>
      <div class="hero-number lime" v-count="t.totalCreatedByMe">{{int(t.totalCreatedByMe)}}</div>
      <div>
        <div class="hero-label">Созданных тегов</div>
        <div class="hero-label">И выпущенных релизов</div>
      </div>
      <div class="metric-label">В {{Object.keys(t.byProject??{}).length}} репозиториях</div>
    </div>
    <div class="tag-grid">
      <div v-for="(r,i) in tagTop" :key="r.name" class="metric reveal" :style="{'--i':i+2}"><span :class="['metric-value',r.color]" v-count="r.value">{{int(r.value)}}</span><span class="metric-label">{{r.name}}</span>
      </div>
    </div>
  </div>
  <footer class="slide-foot"><span>Git-теги · личная активность</span>
  </footer>
</template>
