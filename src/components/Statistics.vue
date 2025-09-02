<template>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
    <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
      <p class="text-sm text-gray-500">Productos</p>
      <p class="text-xl font-bold">{{ totalProducts }}</p>
    </div>
    <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
      <p class="text-sm text-gray-500">Categorías</p>
      <p class="text-xl font-bold">{{ uniqueCategories }}</p>
    </div>
    <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
      <p class="text-sm text-gray-500">Precio promedio</p>
      <p class="text-xl font-bold">{{ formattedAveragePrice }} USD</p>
    </div>
    <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
      <p class="text-sm text-gray-500">Tasa (pyDolarVenezuela)</p>
      <p class="text-xl font-bold">Bs. {{ formattedUsdToVes }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  totalProducts: number;
  uniqueCategories: number;
  averagePriceUSD: number;
  usdToVes: number;
}>();

const formattedAveragePrice = computed(() =>
  props.averagePriceUSD.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
);

const formattedUsdToVes = computed(() =>
  props.usdToVes.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
);
</script>
