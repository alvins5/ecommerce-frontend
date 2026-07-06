<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '@/components/product/ProductCard.vue'
import { useProduct } from '@/composable/useProduct'
import { useFormatter } from '@/composable/useFormatter'
import carousel1 from '@/assets/carousel1.png'
import carousel2 from '@/assets/carousel2.png'
const router = useRouter()
// ── Carousel ────────────────────────────────────────────
const slides = [
  { id: 1, img: carousel1, alt: 'Promo Spesial 1' },
  { id: 2, img: carousel2, alt: 'Promo Spesial 2' },
]
const current = ref(0)
let autoTimer: ReturnType<typeof setInterval>
const prev = () => { current.value = (current.value - 1 + slides.length) % slides.length }
const next = () => { current.value = (current.value + 1) % slides.length }
const goTo = (i: number) => { current.value = i }
const startAuto = () => { 
  if (autoTimer) clearInterval(autoTimer);
  autoTimer = setInterval(next, 3000); 
}
const stopAuto  = () => {
  if (autoTimer) clearInterval(autoTimer);
}
onMounted(() => startAuto())
onUnmounted(() => stopAuto())
// ── Brands & Products ────────────────────────────────────
const {
  products,
  brands,
  loading,
  error,
  selectedBrandId,
  fetchProducts,
  fetchBrands,
  fetchCategories,
  selectBrand,
} = useProduct()
const { formatPrice, getImageUrl } = useFormatter()
const brandIcons: Record<string, string> = {
  RUIJIE: '🔴', MIKROTIK: '⚙️', HUAWEI: '📡', KAMBIUM: '📶',
  UBIQUITI: '🔵', ZTE: '📟', CISCO: '🌐', HPE: '💚', DLINK: '🔗', TPLINK: '📘',
}
const getBrandIcon = (name: string) =>
  brandIcons[name.toUpperCase()] ?? '🏷️'
const handleBrandFilter = (id: number | null) => {
  selectBrand(id)
  // scroll to product section
  document.getElementById('product-section')?.scrollIntoView({ behavior: 'smooth' })
}
const goToProducts = () => router.push('/products')
onMounted(async () => {
  await Promise.all([fetchBrands(), fetchCategories()])
  await fetchProducts()
})
</script>
<template>
  <main class="min-h-screen bg-[#f0f2f5] pt-4">
    <!-- ── Banner Carousel ─────────────────────────────── -->
    <section
      class="relative mx-4 overflow-hidden select-none rounded-xl shadow-sm"
      @mouseenter="stopAuto"
      @mouseleave="startAuto"
    >
      <!-- Slides -->
      <div
        class="flex transition-transform duration-500 ease-in-out"
        :style="{ transform: `translateX(-${current * 100}%)` }"
      >
        <div
          v-for="slide in slides"
          :key="slide.id"
          class="w-full flex-shrink-0"
        >
          <img
            :src="slide.img"
            :alt="slide.alt"
            class="w-full h-auto object-contain"
          />
        </div>
      </div>
      <!-- Prev / Next -->
      <button
        @click="prev"
        class="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center border-0 cursor-pointer transition-colors backdrop-blur-sm"
        aria-label="Previous"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <button
        @click="next"
        class="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center border-0 cursor-pointer transition-colors backdrop-blur-sm"
        aria-label="Next"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
        </svg>
      </button>
      <!-- Dots -->
      <div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        <button
          v-for="(_, i) in slides"
          :key="i"
          @click="goTo(i)"
          class="w-2 h-2 rounded-full border-0 cursor-pointer transition-all duration-300"
          :class="current === i ? 'bg-white w-5' : 'bg-white/50'"
          :aria-label="`Go to slide ${i + 1}`"
        />
      </div>
    </section>
    <!-- ── Brand Section ───────────────────────────────── -->
    <section class="bg-white mx-4 mt-4 rounded-xl shadow-sm overflow-hidden">
      <!-- Header -->
      <div class="bg-gray-100 px-5 py-2.5 border-b border-gray-200">
        <h2 class="text-[13px] font-extrabold text-blue-600 tracking-wider uppercase m-0">
          Brand
        </h2>
      </div>
      <!-- Brand Chips -->
      <div class="px-4 py-3 flex flex-wrap gap-2">
        <!-- All -->
        <button
          @click="handleBrandFilter(null)"
          class="px-4 py-1.5 rounded-full text-[12px] font-bold border transition-all duration-150 cursor-pointer"
          :class="selectedBrandId === null
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600'"
        >
          Semua
        </button>
        <button
          v-for="brand in brands"
          :key="brand.id"
          @click="handleBrandFilter(brand.id)"
          class="px-4 py-1.5 rounded-full text-[12px] font-bold border transition-all duration-150 cursor-pointer whitespace-nowrap"
          :class="selectedBrandId === brand.id
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:text-blue-600'"
        >
          {{ brand.brand_name.toUpperCase() }}
        </button>
      </div>
    </section>
    <!-- ── Product Section ─────────────────────────────── -->
    <section id="product-section" class="bg-white mx-4 mt-4 mb-6 rounded-xl shadow-sm overflow-hidden">
      <!-- Header -->
      <div class="bg-gray-100 px-5 py-2.5 border-b border-gray-200 flex items-center justify-between">
        <h2 class="text-[13px] font-extrabold text-blue-600 tracking-wider uppercase m-0">
          Product
        </h2>
        <button
          @click="goToProducts"
          class="text-[12px] font-semibold text-blue-600 hover:text-blue-800 hover:underline border-0 bg-transparent cursor-pointer transition-colors"
        >
          Lihat Semua →
        </button>
      </div>
      <!-- Loading Skeleton -->
      <div v-if="loading" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 p-4">
        <div v-for="n in 12" :key="n" class="bg-gray-50 rounded-xl overflow-hidden animate-pulse border border-gray-100">
          <div class="h-32 bg-gray-200" />
          <div class="p-2.5 flex flex-col gap-2">
            <div class="h-3 bg-gray-200 rounded w-[70%]" />
            <div class="h-3 bg-gray-200 rounded w-[50%]" />
          </div>
        </div>
      </div>
      <!-- Error -->
      <div v-else-if="error" class="flex flex-col items-center gap-3 py-16 text-center text-red-400 text-sm">
        <p>{{ error }}</p>
        <button @click="fetchProducts" class="px-4 py-2 bg-blue-600 text-white rounded-lg text-[13px] font-semibold border-0 cursor-pointer hover:bg-blue-700 transition-colors">
          Coba Lagi
        </button>
      </div>
      <!-- Empty -->
      <div v-else-if="products.length === 0" class="flex flex-col items-center gap-3 py-16 text-center text-gray-400 text-sm">
        <p>Tidak ada produk.</p>
      </div>
      <!-- Grid -->
      <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 p-4">
        <ProductCard
          v-for="product in products.slice(0, 12)"
          :key="product.id"
          :product="product"
          :get-image-url="getImageUrl"
          :format-price="formatPrice"
        />
      </div>
      <!-- View All footer -->
      <div v-if="products.length > 12" class="border-t border-gray-100 px-5 py-3 text-center">
        <button
          @click="goToProducts"
          class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[13px] font-semibold border-0 cursor-pointer transition-colors"
        >
          Lihat Semua {{ products.length }} Produk →
        </button>
      </div>
    </section>
  </main>
</template>
