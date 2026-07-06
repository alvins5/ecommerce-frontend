<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { CartItem } from '@/types/cart'

const props = defineProps<{
  item: CartItem
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'update-quantity', cartId: number, quantity: number): void
  (e: 'delete', cartId: number): void
}>()

// Local editable quantity — syncs from prop but allows free typing
const localQuantity = ref(props.item.quantity)

const maxStock = computed(() => props.item.product?.stock_quantity ?? Infinity)
const isAtMaxStock = computed(() => props.item.quantity >= maxStock.value)

watch(() => props.item.quantity, (newVal) => {
  localQuantity.value = newVal
})

const getImageUrl = (imageUrl?: string) => {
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

const commitQuantity = () => {
  let qty = Number(localQuantity.value)
  if (isNaN(qty) || qty < 1) qty = 1
  if (qty > maxStock.value) qty = maxStock.value
  localQuantity.value = qty
  if (qty !== props.item.quantity) {
    emit('update-quantity', props.item.id, qty)
  }
}

const decrement = () => {
  if (props.item.quantity <= 1 || props.loading) return
  emit('update-quantity', props.item.id, props.item.quantity - 1)
}

const increment = () => {
  if (props.loading || isAtMaxStock.value) return
  emit('update-quantity', props.item.id, props.item.quantity + 1)
}
</script>

<template>
  <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 transition-all hover:shadow-md">
    <!-- Image -->
    <div class="w-full sm:w-32 h-32 flex-shrink-0 bg-gray-50 rounded-xl flex items-center justify-center p-2 border border-gray-50">
      <img
        :src="getImageUrl(item.product?.image_url)"
        :alt="item.product?.product_name"
        class="max-w-full max-h-full object-contain"
        @error="imageError"
      />
    </div>

    <!-- Details -->
    <div class="flex-1 flex flex-col justify-between">
      <div class="flex justify-between items-start gap-4">
        <div>
          <h3 class="text-lg font-bold text-gray-900 leading-tight mb-1">
            {{ item.product?.product_name || 'Produk Tidak Diketahui' }}
          </h3>
          <p class="text-sm text-gray-500 mb-2">
            Brand: {{ item.product?.brand?.brand_name || '-' }}
          </p>
        </div>
        <div class="text-right">
          <p class="text-xl font-bold text-gray-900 whitespace-nowrap">
            {{ formatPrice(item.product?.price || 0) }}
          </p>
        </div>
      </div>

      <!-- Controls -->
      <div class="flex items-center justify-between mt-4 sm:mt-0">
        <div>
          <div class="flex items-center bg-gray-50 rounded-lg border border-gray-200">
            <button
              @click="decrement"
              :disabled="item.quantity <= 1 || loading"
              class="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-gray-100 rounded-l-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/></svg>
            </button>
            <input
              v-model.number="localQuantity"
              type="number"
              min="1"
              :max="maxStock"
              @blur="commitQuantity"
              @keydown.enter="($event.target as HTMLInputElement).blur()"
              :disabled="loading"
              class="w-14 h-10 text-center text-sm font-semibold text-gray-800 bg-white border-x border-gray-200 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button
              @click="increment"
              :disabled="loading || isAtMaxStock"
              class="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-gray-100 rounded-r-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
          <p v-if="item.product?.stock_quantity != null" class="text-xs mt-1.5" :class="isAtMaxStock ? 'text-amber-600 font-medium' : 'text-gray-400'">
            Stok: {{ item.product.stock_quantity }}
            <span v-if="isAtMaxStock"> — Maks. tercapai</span>
          </p>
        </div>

        <button
          @click="emit('delete', item.id)"
          :disabled="loading"
          class="flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg transition disabled:opacity-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          Remove
        </button>
      </div>
    </div>
  </div>
</template>
