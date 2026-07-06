<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '@/components/product/ProductCard.vue'
import { useProduct } from '@/composable/useProduct'
import { useFormatter } from '@/composable/useFormatter'

const route = useRoute()
const router = useRouter()
const {
  products,
  brands,
  categories,
  loading,
  error,
  selectedBrandId,
  selectedCategoryId,
  selectedBrandName,
  selectedCategoryName,
  searchQuery,
  fetchProducts,
  fetchBrands,
  fetchCategories,
  selectBrand,
  selectCategory,
  clearFilters,
} = useProduct()

const { formatPrice, getImageUrl } = useFormatter()

const brandOpen = ref(false)
const categoryOpen = ref(false)

const toggleBrand = () => {
  brandOpen.value = !brandOpen.value
  categoryOpen.value = false
}
const toggleCategory = () => {
  categoryOpen.value = !categoryOpen.value
  brandOpen.value = false
}

const chooseBrand = (id: number | null) => {
  selectBrand(id)
  brandOpen.value = false
}
const chooseCategory = (id: number | null) => {
  selectCategory(id)
  categoryOpen.value = false
}

const isFiltered = () => selectedBrandId.value !== null || selectedCategoryId.value !== null || !!searchQuery.value

const handleClearFilters = () => {
  clearFilters()
  if (route.query.search) {
    router.replace({ path: '/products', query: {} })
  }
}

onMounted(async () => {
  if (route.query.search) {
    searchQuery.value = route.query.search as string
  }
  await Promise.all([fetchBrands(), fetchCategories()])
  await fetchProducts()
})

watch(
  () => route.query.search,
  (newSearch) => {
    searchQuery.value = (newSearch as string) || ''
    fetchProducts()
  }
)
</script>

<template>
  <div class="min-h-screen bg-[#f5f6f8]">

    <!-- ── Filter Bar ───────────────────────────────────── -->
    <div class="bg-white border-b border-gray-200 px-6 py-2.5 sticky top-0 z-[100]">
      <div class="flex items-center gap-2.5 flex-wrap">

        <!-- Brand Dropdown -->
        <div class="relative">
          <button
            id="brand-filter-btn"
            @click="toggleBrand"
            class="flex items-center gap-1.5 px-3.5 py-1.5 bg-white border-[1.5px] rounded-lg text-[13px] font-semibold cursor-pointer transition-all duration-150 whitespace-nowrap"
            :class="selectedBrandId ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-600'"
          >
            <span>{{ selectedBrandName }}</span>
            <svg
              class="transition-transform duration-200 w-4 h-4"
              :class="brandOpen ? 'rotate-180' : ''"
              xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
            >
              <path fill-rule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clip-rule="evenodd"/>
            </svg>
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 -translate-y-1.5"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1.5"
          >
            <div v-if="brandOpen" id="brand-dropdown" class="absolute top-[calc(100%+6px)] left-0 bg-white border border-gray-200 rounded-xl shadow-xl min-w-[180px] z-[200] overflow-hidden p-1">
              <button
                class="w-full text-left px-3.5 py-2 text-[13px] rounded-lg transition-colors duration-150 cursor-pointer border-0"
                :class="selectedBrandId === null ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'"
                @click="chooseBrand(null)"
              >
                Semua Brand
              </button>
              <button
                v-for="brand in brands"
                :key="brand.id"
                class="w-full text-left px-3.5 py-2 text-[13px] rounded-lg transition-colors duration-150 cursor-pointer border-0"
                :class="selectedBrandId === brand.id ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'"
                @click="chooseBrand(brand.id)"
              >
                {{ brand.brand_name }}
              </button>
            </div>
          </Transition>
        </div>

        <!-- Category Dropdown -->
        <div class="relative">
          <button
            id="category-filter-btn"
            @click="toggleCategory"
            class="flex items-center gap-1.5 px-3.5 py-1.5 bg-white border-[1.5px] rounded-lg text-[13px] font-semibold cursor-pointer transition-all duration-150 whitespace-nowrap"
            :class="selectedCategoryId ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-600'"
          >
            <span>{{ selectedCategoryName }}</span>
            <svg
              class="transition-transform duration-200 w-4 h-4"
              :class="categoryOpen ? 'rotate-180' : ''"
              xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
            >
              <path fill-rule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clip-rule="evenodd"/>
            </svg>
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 -translate-y-1.5"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1.5"
          >
            <div v-if="categoryOpen" id="category-dropdown" class="absolute top-[calc(100%+6px)] left-0 bg-white border border-gray-200 rounded-xl shadow-xl min-w-[180px] z-[200] overflow-hidden p-1">
              <button
                class="w-full text-left px-3.5 py-2 text-[13px] rounded-lg transition-colors duration-150 cursor-pointer border-0"
                :class="selectedCategoryId === null ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'"
                @click="chooseCategory(null)"
              >
                Semua Kategori
              </button>
              <button
                v-for="cat in categories"
                :key="cat.id"
                class="w-full text-left px-3.5 py-2 text-[13px] rounded-lg transition-colors duration-150 cursor-pointer border-0"
                :class="selectedCategoryId === cat.id ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'"
                @click="chooseCategory(cat.id)"
              >
                {{ cat.category_name }}
              </button>
            </div>
          </Transition>
        </div>

        <!-- Clear Filter -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-95"
        >
          <button
            v-if="isFiltered()"
            @click="handleClearFilters"
            class="px-3.5 py-1.5 bg-red-50 border-[1.5px] border-red-300 text-red-600 rounded-lg text-[12px] font-semibold cursor-pointer hover:bg-red-100 transition-colors duration-150 whitespace-nowrap"
          >
            × Reset Filter
          </button>
        </Transition>

        <!-- Result Count -->
        <span v-if="!loading" class="ml-auto text-[12px] text-gray-400 font-medium">
          <span v-if="searchQuery" class="mr-2 text-gray-700">Hasil untuk "<span class="font-bold">{{ searchQuery }}</span>" &middot;</span>
          {{ products.length }} produk ditemukan
        </span>
      </div>
    </div>

    <!-- ── Error ───────────────────────────────────────── -->
    <div v-if="error" class="flex flex-col items-center gap-3 py-20 px-6 text-center text-red-500 text-[15px]">
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M12 8v4m0 4h.01" stroke-width="2"/>
      </svg>
      <p>{{ error }}</p>
      <button @click="fetchProducts" class="mt-1 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[13px] font-semibold transition-colors cursor-pointer border-0">
        Coba Lagi
      </button>
    </div>

    <!-- ── Loading ───────────────────────────── -->
    <div v-else-if="loading" class="flex justify-center items-center py-32 text-gray-500 animate-pulse w-full">
      <svg class="animate-spin -ml-1 mr-3 h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Memuat produk...
    </div>

    <!-- ── Empty State ─────────────────────────────────── -->
    <div v-else-if="products.length === 0" class="flex flex-col items-center gap-3 py-20 px-6 text-center text-gray-400 text-[15px]">
      <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.3">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
      <p>Tidak ada produk ditemukan</p>
      <button @click="handleClearFilters" class="mt-1 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[13px] font-semibold transition-colors cursor-pointer border-0">
        Tampilkan Semua
      </button>
    </div>

    <!-- ── Product Grid ────────────────────────────────── -->
    <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 p-[18px_24px]">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        :get-image-url="getImageUrl"
        :format-price="formatPrice"
      />
    </div>

    <!-- Overlay to close dropdowns -->
    <div
      v-if="brandOpen || categoryOpen"
      class="fixed inset-0 z-[90]"
      @click="brandOpen = false; categoryOpen = false"
    />
  </div>
</template>
