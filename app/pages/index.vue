<template>
  <Gallery v-if="data" :images="data" />
</template>

<script setup lang="ts">
const { data } = await useGallery('editorial')
</script>
