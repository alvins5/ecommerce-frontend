<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { productService } from '@/services/product.service'
import type { Product } from '@/types/product'
import { useCart } from '@/composable/useCart'

const route = useRoute()
const router = useRouter()
const product = ref<Product | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const { addToCart, loading: cartLoading } = useCart()

const handleAddToCart = async () => {
  if (!product.value) return
  try {
    await addToCart(product.value.id, 1)
    router.push('/cart')
  } catch (e: any) {
    alert(e?.message || 'Gagal menambahkan ke keranjang')
  }
}

const getImageUrl = (imageUrl: string) => {
  if (!imageUrl) return 'https://placehold.co/600x400/f3f4f6/9ca3af?text=No+Image'
  if (imageUrl.startsWith('http')) return imageUrl
  const baseUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage'
  return `${baseUrl}/${imageUrl}`
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)

const imageError = (e: Event) => {
  const img = e.target as HTMLImageElement
  img.src = 'https://placehold.co/600x400/f3f4f6/9ca3af?text=No+Image'
}

onMounted(async () => {
  try {
    const id = Number(route.params.id)
    product.value = await productService.getProductById(id)
  } catch (err: any) {
    error.value = err?.response?.data?.message || 'Produk tidak ditemukan.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#f5f6f8] p-6">

    <!-- Breadcrumb -->
    <div class="flex items-center gap-1.5 mb-5 text-[13px] text-gray-500">
      <RouterLink to="/products" class="text-blue-600 font-medium hover:underline no-underline">
        Produk
      </RouterLink>
      <span class="text-gray-300">›</span>
      <span class="text-gray-700 font-medium">{{ product?.product_name ?? '...' }}</span>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto bg-white rounded-2xl overflow-hidden border border-gray-200 shadow animate-pulse">
      <div class="h-96 bg-gray-200" />
      <div class="p-9 flex flex-col gap-4">
        <div class="h-4 bg-gray-200 rounded-md w-[60%]" />
        <div class="h-4 bg-gray-200 rounded-md w-[40%]" />
        <div class="h-4 bg-gray-200 rounded-md w-[80%]" />
        <div class="h-4 bg-gray-200 rounded-md w-[50%]" />
        <div class="h-4 bg-gray-200 rounded-md w-[70%]" />
      </div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="flex flex-col items-center gap-3 py-20 text-center text-red-500 text-[15px]">
      <p>{{ error }}</p>
      <RouterLink to="/products" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[13px] font-semibold no-underline transition-colors">
        ← Kembali ke Produk
      </RouterLink>
    </div>

    <!-- Detail Content -->
    <div v-else-if="product" class="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-lg">

      <!-- Left: Image -->
      <div class="relative bg-gray-50 flex items-center justify-center p-10 min-h-[400px] border-b md:border-b-0 md:border-r border-gray-100">
        <span class="absolute top-4 left-4 bg-cyan-500 text-white text-[11px] font-bold tracking-widest px-2.5 py-1 rounded">
          NEW
        </span>
        <img
          :src="getImageUrl(product.image_url)"
          :alt="product.product_name"
          class="max-w-full max-h-[320px] object-contain transition-transform duration-300 hover:scale-105"
          @error="imageError"
        />
      </div>

      <!-- Right: Info -->
      <div class="p-9 flex flex-col gap-3.5">

        <!-- Badges -->
        <div class="flex gap-2 flex-wrap">
          <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
            {{ product.brand?.brand_name }}
          </span>
          <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-green-50 text-green-700">
            {{ product.category?.category_name }}
          </span>
        </div>

        <h1 class="text-2xl font-extrabold text-gray-900 leading-snug m-0">
          {{ product.product_name }}
        </h1>

        <p class="text-[22px] font-bold text-blue-700 m-0">
          {{ formatPrice(product.price) }}
        </p>

        <div class="h-px bg-gray-100" />

        <p class="text-[14px] text-gray-600 leading-relaxed m-0">
          {{ product.description }}
        </p>

        <!-- Stock -->
        <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3.5 py-2.5">
          <span class="text-[13px] text-gray-500 font-medium">Stok Tersedia</span>
          <span
            class="text-[13px] font-bold"
            :class="product.stock_quantity > 0 ? 'text-green-600' : 'text-red-600'"
          >
            {{ product.stock_quantity > 0 ? `${product.stock_quantity} unit` : 'Habis' }}
          </span>
        </div>

        <div class="h-px bg-gray-100" />

        <!-- Actions -->
        <div class="flex gap-3 flex-wrap mt-1">
          <button 
            @click="handleAddToCart"
            :disabled="cartLoading || product.stock_quantity < 1"
            class="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[14px] font-semibold border-0 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            {{ cartLoading ? 'Menambahkan...' : 'Tambah ke Keranjang' }}
          </button>
          <RouterLink
            to="/products"
            class="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-[14px] font-semibold no-underline transition-colors whitespace-nowrap"
          >
            ← Kembali
          </RouterLink>
        </div>
      </div>
    </div>

  </div>
</template>
