import { ref, computed, onMounted, watch } from "vue";
import axios from "axios";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export function useProducts() {
  const products = ref<Product[]>([]);
  const categories = ref<string[]>([]);
  const selectedCategory = ref<string>("");
  const priceRange = ref<[number, number]>([0, 10000]);
  const currentPage = ref(1);
  const perPage = ref(5);

  const usdToVes = ref<number>(0);
  const loadingProducts = ref(true);
  const loadingUsd = ref(true);

  const fetchProducts = async () => {
    loadingProducts.value = true;
    try {
      const { data } = await axios.get<Product[]>("https://fakestoreapi.com/products");
      products.value = data;
      categories.value = Array.from(new Set(data.map(p => p.category)));
    } catch (err) {
      console.error("Error al cargar productos:", err);
    } finally {
      loadingProducts.value = false;
    }
  };

  // api de dolarapi.com // la de pyDolarVenezuela esta eliminada y no funciona
  const fetchUsdToVes = async () => {
    loadingUsd.value = true;
    try {
      const { data } = await axios.get("https://ve.dolarapi.com/v1/dolares/oficial");
      usdToVes.value = Number(data.promedio) || 0;
    } catch (err) {
      console.warn("No se pudo obtener la tasa:", err);
      usdToVes.value = 0;
    } finally {
      loadingUsd.value = false;
    }
  };

  const filteredProducts = computed(() =>
    products.value.filter(p => {
      const inCategory = selectedCategory.value ? p.category === selectedCategory.value : true;
      const inPriceRange = p.price >= priceRange.value[0] && p.price <= priceRange.value[1];
      return inCategory && inPriceRange;
    })
  );

  const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * perPage.value;
    return filteredProducts.value.slice(start, start + perPage.value);
  });

  watch([selectedCategory, priceRange], () => {
    currentPage.value = 1;
  });

  onMounted(() => {
    fetchProducts();
    fetchUsdToVes();
  });

  return {
    products,
    categories,
    selectedCategory,
    priceRange,
    currentPage,
    perPage,
    usdToVes,
    filteredProducts,
    paginatedProducts,
    loadingProducts,
    loadingUsd,
  };
}
