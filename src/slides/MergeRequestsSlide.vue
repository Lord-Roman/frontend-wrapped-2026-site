<script setup lang="ts">
import { m, mrTop, mrTopSum } from '../data/metrics'
import { int, pct, barWidth } from '../utils/format'
</script>

<template>
  <h1 class="slide-title reveal">Ready to merge<span class="lime">.</span>
  </h1>
  <div class="mr-body">
    <div class="hero-panel reveal" style="--i:1">
      <div class="hero-number lime" v-count="m.merged">{{int(m.merged)}}</div>
      <div class="hero-label">Влитых Merge Requests</div>
      <div class="support-number"><b class="violet" v-count="m.created">{{int(m.created)}}</b><span>Созданных MR за период</span>
      </div>
    </div>
    <div class="ranking reveal" style="--i:2">
      <div class="eyebrow">TOP 4 / ВЛИТЫЕ MR</div>
      <div v-for="(r,i) in mrTop" :key="r.name" class="bar-row">
        <div class="bar-label"><span>{{r.name}}</span><b>{{int(r.value)}}</b>
        </div>
        <div class="bar-track"><span :class="r.color+'-bg'" :style="{width:barWidth(r.value, mrTop[0]?.value)}"></span>
        </div>
      </div>
      <div class="mini-insight"><b class="lime">{{pct(mrTopSum,m.merged)}}%</b><span>влитых MR — в этих четырёх репозиториях</span>
      </div>
    </div>
  </div>
  <footer class="slide-foot"><span>Слияния за отчётный период</span><span>Создание и слияние — отдельные события</span>
  </footer>
</template>
