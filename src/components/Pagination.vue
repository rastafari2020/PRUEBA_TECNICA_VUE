<template>
  <div class="flex justify-center space-x-2 mt-4">
    <button
      v-for="page in totalPages"
      :key="page"
      @click="$emit('update:page', page)"
      :class="[
        'px-3 py-1 border rounded',
        page === currentPage ? 'bg-blue-500 text-white' : 'bg-white text-black dark:bg-gray-700 dark:text-white'
      ]"
    >
      {{ page }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps<{
  currentPage: number
  totalPages: number
}>()
</script>
