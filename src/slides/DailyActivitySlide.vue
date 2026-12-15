<script setup lang="ts">
import { repoTotal, activeDays } from '../data/metrics'
import { int, decimal } from '../utils/format'
</script>

<template>
  <div class="activity-art" aria-hidden="true">
    <svg viewBox="0 0 400 180" fill="none">
      <path d="M0 126h34l18-25 16 25h34l26-60 25 60h34l28-90 28 90h33l19-43 22 43h83"/>
      <path d="M0 150h400" class="baseline"/>
    </svg>
  </div>
  <h1 class="slide-title reveal">Работа каждый день<span class="lime">.</span>
  </h1>
  <div class="activity-main reveal" style="--i:1">
    <div class="activity-number lime">{{decimal(repoTotal/Math.max(activeDays,1))}}</div>
    <div class="hero-label">Коммита<br>за активный день</div>
  </div>
  <div class="activity-summary reveal" style="--i:2">
    <div><b class="violet" v-count="activeDays">{{int(activeDays)}}</b><span>Дня с коммитами</span>
    </div>
    <div><b class="blue" v-count="repoTotal">{{int(repoTotal)}}</b><span>Коммитов</span>
    </div>
  </div>
  <footer class="slide-foot"><span>Учитываются только дни с коммитами</span><span>По всем репозиториям</span>
  </footer>
</template>
