<script setup lang="ts">
import { authorName, year, date } from '../data/metrics'
</script>

<template>
  <div class="cover-art" aria-hidden="true">
    <div class="orbit orbit-a">
    </div>
    <div class="orbit orbit-b">
    </div>
    <div class="orbit orbit-c">
    </div>
    <div class="cover-code">&lt; / &gt;</div>
    <div class="orbit-dot">
    </div>
  </div>
  <div class="cover-body">
    <div v-if="authorName" class="cover-author reveal">{{authorName}}</div>
    <div class="hero-kicker reveal">FRONTEND WRAPPED</div>
    <div class="cover-year reveal" style="--i:1">{{year}}</div>
    <h1 class="reveal" style="--i:2">Код за один год<span class="lime">.</span>
    </h1>
    <p class="lead reveal" style="--i:3">Один год. Множество проектов. Тысячи изменений.</p>
  </div>
  <footer class="slide-foot"><span>GITLAB × YOUTRACK</span><span>Данные на {{date}}</span>
  </footer>
</template>
