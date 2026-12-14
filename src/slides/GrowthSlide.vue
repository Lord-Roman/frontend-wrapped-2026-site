<script setup lang="ts">
import EditorialContent from '../components/EditorialContent.vue'
import { editorial } from '../data/metrics'

const slide = editorial('growth')
</script>

<template>
  <EditorialContent :slide="slide" />
</template>
