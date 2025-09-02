<template>
  <div
    class="card bg-white dark:bg-gray-800 p-4 rounded shadow transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
  >
    <div v-if="loading" class="animate-pulse space-y-2">
      <div class="w-full h-48 bg-gray-300 dark:bg-gray-700 rounded"></div>
      <div class="h-6 bg-gray-300 dark:bg-gray-700 rounded"></div>
      <div class="h-4 w-1/2 bg-gray-300 dark:bg-gray-700 rounded"></div>
      <div class="h-5 w-1/3 bg-gray-300 dark:bg-gray-700 rounded"></div>
    </div>

    <div v-else>
      <img
        :src="product.image"
        :alt="product.title"
        class="w-full h-48 object-contain mb-2 transition-transform duration-300 hover:scale-110"
        loading="lazy"
      />
      <h2
        class="font-semibold text-lg mb-1 text-gray-800 dark:text-gray-200 transition-colors duration-300 hover:text-indigo-500"
      >
        {{ product.title }}
      </h2>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">{{ categoryES }}</p>

      <div class="text-gray-800 dark:text-gray-200 font-medium">
        <p>{{ formatUSD(product.price) }} USD</p>
        <p class="text-yellow-500">
          <span>{{ vesPrice }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineProps } from "vue";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const props = defineProps<{
  product: Product;
  usdToVes: number;
  loading?: boolean;
}>();

const formatUSD = (price: number) =>
  price.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const vesPrice = computed(() => {
  if (!props.usdToVes || props.usdToVes === 0) return "Cargando...";
  return (props.product.price * props.usdToVes).toLocaleString("es-VE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + " Bs";
});

const categoryMap: Record<string, string> = {
  electronics: "Electrónica",
  jewelery: "Joyería",
  "men's clothing": "Ropa de hombre",
  "women's clothing": "Ropa de mujer",
};

const categoryES = computed(() => categoryMap[props.product.category] || props.product.category);
</script>
