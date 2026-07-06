<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Product } from '@/types/product'

const props = defineProps<{
  product: Product
  getImageUrl: (url: string) => string
  formatPrice: (price: number) => string
}>()

const imageError = (e: Event) => {
  const img = e.target as HTMLImageElement
  img.src = 'https://placehold.co/300x220/f3f4f6/9ca3af?text=No+Image'
}
</script>

<template>
  <div class="relative bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:shadow-lg hover:-translate-y-1">

    <!-- Image -->
    <div class="bg-gray-50 flex items-center justify-center h-40 overflow-hidden border-b border-gray-100">
      <img
        :src="getImageUrl(product.image_url)"
        :alt="product.product_name"
        class="w-full h-full object-contain p-3 transition-transform duration-300 hover:scale-105"
        @error="imageError"
      />
    </div>

    <!-- Info -->
    <div class="p-3 flex flex-col gap-1.5 flex-1 justify-between">

      <!-- Name + Price -->
      <div class="flex justify-between items-start gap-2">
        <span class="text-[13px] font-bold text-gray-900 leading-snug flex-1 line-clamp-2">
          {{ product.product_name }}
        </span>
        <span class="text-[13px] font-bold text-gray-900 whitespace-nowrap">
          {{ formatPrice(product.price) }}
        </span>
      </div>

      <!-- Description -->
      <p class="text-[11px] text-gray-500 leading-relaxed line-clamp-2 m-0">
        {{ product.description }}
      </p>

      <!-- Tags + Stock -->
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
          {{ product.brand?.brand_name ?? '—' }}
        </span>
        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-50 text-green-700">
          {{ product.category?.category_name ?? '—' }}
        </span>
      </div>

      <!-- Detail Link -->
      <div class="flex items-center gap-1.5 flex-wrap">
        <RouterLink
          :to="`/products/${product.id}`"
          class="mt-1 text-[12px] font-semibold text-blue-600 hover:text-blue-800 hover:underline no-underline transition-colors"
        >
          Lihat Detail →
        </RouterLink>
        <span class="text-[10px] text-gray-400 ml-auto">
          Stok: {{ product.stock_quantity }}
        </span>
      </div>
    </div>
  </div>
</template>
