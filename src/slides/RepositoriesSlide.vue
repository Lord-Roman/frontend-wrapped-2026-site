<script setup lang="ts">
import { g, repoTotal, repoList, colors } from '../data/metrics'
import { int, short, barWidth } from '../utils/format'
</script>

<template>
  <h1 class="slide-title compact-title reveal">Именно столько проектов.<br>было за этот год<span class="lime">.</span>
  </h1>
  <div class="repos-body">
    <div class="repos-left">
      <div class="reveal" style="--i:1"><strong class="hero-number lime" v-count="g.activeRepositories">{{int(g.activeRepositories)}}</strong><span class="hero-label">Репозиториев</span>
      </div>
      <div class="repo-hero second reveal" style="--i:2"><strong class="violet" v-count="repoTotal">{{int(repoTotal)}}</strong><span>Коммитов с учётом всех репозиториев</span>
      </div>
    </div>
    <div class="ranking reveal" style="--i:2">
      <div class="eyebrow">TOP 5 / РЕПОЗИТОРИИ</div>
      <div v-for="(r,i) in repoList.slice(0,5)" :key="r.project" class="bar-row" :style="{'--i':i}">
        <div class="bar-label"><span>{{short(r.project)}}</span><b>{{int(r.commits)}}</b>
        </div>
        <div class="bar-track"><span :class="colors[i]+'-bg'" :style="{width:barWidth(r.commits, repoList[0]?.commits)}"></span>
        </div>
      </div>
    </div>
  </div>
  <footer class="slide-foot"><span>Мультибрендовая разработка</span><span>Коммиты в разрезе репозиториев</span>
  </footer>
</template>
