<script setup lang="ts">
import CoverArt from '../components/CoverArt.vue'
import { authorName, year } from '../data/metrics'
</script>

<template>
  <CoverArt />
  <div class="cover-body">
    <div v-if="authorName" class="cover-author reveal">{{ authorName }}</div>
    <h1>
      <span class="reveal">Продолжаем работать</span>
      <span class="violet reveal" style="--i: 1">и ждём</span>
      <span class="cover-year reveal" style="--i: 2">{{ year + 1 }}</span>
    </h1>
  </div>
</template>

<style scoped>
h1 span {
  display: block;
}

.cover-year {
  margin-top: 2.4cqw;
  color: var(--lime);
}

@media (max-width: 760px) {
  .cover-body h1 {
    font-size: 8cqw;
  }

  .cover-year {
    margin-top: 6cqw;
    font-size: 34cqw;
  }
}
</style>
