<script setup lang="ts">
import { issues, urgent, priorities, segments, circumference, elevated, issueQuery, content } from '../data/metrics'
import { int, pct } from '../utils/format'

import { makeYouTrackUrl } from '../utils/youtrack'

const queryHref = makeYouTrackUrl(content.youtrackUrl, issueQuery)
</script>

<template>
  <h1 class="slide-title reveal">Mission completed<span class="lime">.</span>
  </h1>
  <div class="issues-body">
    <div class="hero-panel reveal" style="--i:1">
      <div class="hero-number lime" v-count="issues">{{int(issues)}}</div>
      <div class="hero-label">Решённых задач</div>
      <div class="support-number"><b class="peach" v-count="urgent">{{int(urgent)}}</b><span>Срочных и критических задач</span>
      </div>
    </div>
    <div class="priority-panel reveal" style="--i:2">
      <div class="eyebrow">ПРИОРИТЕТЫ ЗАДАЧ</div>
      <div class="donut-layout">
        <svg viewBox="0 0 200 200" class="donut" role="img" :aria-label="pct(elevated,issues)+' процентов повышенного приоритета'">
          <circle cx="100" cy="100" r="76" fill="none" stroke="#292637" stroke-width="24"/>
          <circle v-for="s in segments.filter(x=>x.length>0)" :key="s.name" cx="100" cy="100" r="76" fill="none" :stroke="s.color" stroke-width="24" :stroke-dasharray="Math.max(0,s.length-3)+' '+(circumference-Math.max(0,s.length-3))" :stroke-dashoffset="-s.offset" transform="rotate(-90 100 100)"/><text x="100" y="102" class="donut-value">{{pct(elevated,issues)}}%</text><text x="100" y="119" class="donut-caption">задач с</text><text x="100" y="130" class="donut-caption">высоким приоритетом</text>
        </svg>
        <div class="legend">
          <div v-for="p in priorities" :key="p.name"><span class="legend-dot" :style="{background:p.color}"></span><span>{{p.name}}</span><b>{{int(p.value)}}</b>
          </div>
        </div>
      </div>
    </div>
  </div>
  <footer class="slide-foot query-foot"><span class="query-label">YOUTRACK QUERY</span><a class="query-link" :href="queryHref" target="_blank" rel="noopener noreferrer" title="Открыть задачи в YouTrack"><span>{{issueQuery}}</span><span class="query-arrow" aria-hidden="true">↗</span></a>
  </footer>
</template>
