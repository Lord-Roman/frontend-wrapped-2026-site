<script setup lang="ts">
import pipelines from '../assets/gitlab-pipelines.png'
</script>

<template>
  <h1 class="slide-title compact-title">Сборка стала <span class="lime">в 4 раза</span> быстрее</h1>
  <p class="lead">31 мин 18 с → 8 мин 6 с · Экономия <span class="lime">23 мин 12 с</span> на сборке</p>
  <img
    class="pipelines"
    :src="pipelines"
    alt="Четыре пайплайна GitLab. Время выполнения сверху вниз — 8 минут 6 секунд, 8 минут 54 секунды, 31 минута 18 секунд и 27 минут 59 секунд."
    width="1306"
    height="472"
  />
</template>

<style scoped>
.pipelines {
  display: block;
  width: 100%;
  height: auto;
  margin: auto;
  border-radius: 1cqw;
}
</style>
