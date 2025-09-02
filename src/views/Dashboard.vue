<template>
  <div class="p-6 min-h-screen bg-gray-100 dark:bg-gray-900">
    <Statistics
      :totalProducts="totalFilteredProducts"
      :uniqueCategories="uniqueCategories"
      :averagePriceUSD="averageFilteredPriceUSD"
      :usdToVes="usdToVes"
    />

    <div class="mb-4 flex flex-wrap gap-4 items-center justify-center">
      <select
        v-model="selectedCategory"
        class="border p-2 rounded text-black dark:text-white bg-white dark:bg-gray-700"
      >
        <option value="">Todas las categorías</option>
        <option
          v-for="cat in categoriesES"
          :key="cat.value"
          :value="cat.value"
        >
          {{ cat.label }}
        </option>
      </select>
      <input
        v-model.number="priceRange[1]"
        type="number"
        placeholder="Precio máximo (USD)"
        class="border p-2 rounded text-black dark:text-white bg-white dark:bg-gray-700"
      />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <ProductCard
        v-for="p in paginatedProducts"
        :key="p.id"
        :product="p"
        :usdToVes="usdToVes"
        :loading="loadingProducts || loadingUsd"
      />
    </div>

    <Pagination
      :currentPage="currentPage"
      :totalPages="Math.ceil(filteredProducts.length / perPage)"
      @update:page="currentPage = $event"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useProducts } from "../composables/useProducts";
import ProductCard from "../components/ProductCard.vue";
import Pagination from "../components/Pagination.vue";
import Statistics from "../components/Statistics.vue";

const {
  categories,
  filteredProducts,
  paginatedProducts,
  selectedCategory,
  priceRange,
  currentPage,
  perPage,
  usdToVes,
  loadingProducts,
  loadingUsd,
} = useProducts();

const totalFilteredProducts = computed(() => filteredProducts.value.length);
const averageFilteredPriceUSD = computed(() =>
  filteredProducts.value.length
    ? filteredProducts.value.reduce((a, b) => a + b.price, 0) / filteredProducts.value.length
    : 0
);
const uniqueCategories = computed(() => categories.value.length);

const categoryMap: Record<string, string> = {
  electronics: "Electrónica",
  jewelery: "Joyería",
  "men's clothing": "Ropa de hombre",
  "women's clothing": "Ropa de mujer",
};

const categoriesES = computed(() =>
  categories.value.map(cat => ({ value: cat, label: categoryMap[cat] || cat }))
);
</script>
