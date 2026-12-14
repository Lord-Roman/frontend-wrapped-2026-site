<script setup lang="ts">
import { c } from '../data/metrics'
import { int, pct } from '../utils/format'
</script>

<template>
  <h1 class="slide-title reveal">Между строк<span class="lime">.</span>
  </h1>
  <div class="lines-body">
    <div class="line-fig reveal" style="--i:1"><span class="eyebrow">01 / ADDITIONS</span><span class="line-number lime">+<span v-count="c.lines.additions">{{int(c.lines.additions)}}</span></span><span class="metric-label">Добавлено строк</span>
    </div>
    <div class="line-fig reveal" style="--i:2"><span class="eyebrow">02 / DELETIONS</span><span class="line-number red">−<span v-count="c.lines.deletions">{{int(c.lines.deletions)}}</span></span><span class="metric-label">Удалено строк</span>
    </div>
  </div>
  <div class="lines-summary reveal" style="--i:3">
    <div class="line-strip"><span :style="{width:pct(c.lines.additions,c.lines.additions+c.lines.deletions)+'%'}"></span><span></span>
    </div>
    <div class="split-summary">
      <div><strong class="violet" v-count="c.lines.additions+c.lines.deletions">{{int(c.lines.additions+c.lines.deletions)}}</strong><span>Добавлений и удалений суммарно</span>
      </div>
      <p>Иногда лучший код — удалённый код.</p>
    </div>
  </div>
  <footer class="slide-foot"><span>Без merge-коммитов и повторяющихся SHA</span>
  </footer>
</template>
