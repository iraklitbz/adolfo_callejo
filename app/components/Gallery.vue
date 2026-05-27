<template>
  <div class="flex flex-wrap justify-between px-4">
    <div v-for="(col, i) in columns" :key="i" class="w-full md:w-[49.5%] lg:w-[32.8%]">
      <ul>
        <li v-for="item in col" :key="item.src" class="mb-1">
          <img :src="item.src" :alt="item.name" class="w-full" loading="lazy">
          <h2 class="text-center text-[13px] text-gray-800 py-1 pb-6">{{ item.name }}</h2>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ images: Array<{ src: string; name: string }> }>()

const columns = computed(() => {
  const cols: Array<{ src: string; name: string }>[] = [[], [], []]
  props.images.forEach((img, i) => cols[i % 3].push(img))
  return cols
})
</script>
