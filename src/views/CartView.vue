<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCart } from '@/composable/useCart'
import { useFormatter } from '@/composable/useFormatter'
import CartItemBox from '@/components/cart/CartItemBox.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const { formatPrice } = useFormatter()

const {
  carts,
  loading,
  error,
  fetchCarts,
  updateQuantity,
  deleteFromCart,
  cartTotal
} = useCart()

onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  await fetchCarts()
})



onMounted(() => {
  fetchCarts()
})
</script>

<template>
  <div class="min-h-screen bg-[#f8f9fa] font-sans pb-16">
    <!-- Header/Nav could go here if not globally provided -->
    
    <main class="max-w-6xl mx-auto px-4 pt-10">
      <h1 class="text-3xl font-bold text-gray-900 mb-8 flex items-end gap-3">
        Your Cart 
        <span class="text-lg font-medium text-gray-500 mb-1">({{ carts.length }} items)</span>
      </h1>

      <div v-if="loading && carts.length === 0" class="flex justify-center items-center py-20 text-gray-500 animate-pulse">
        <svg class="animate-spin -ml-1 mr-3 h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Memuat keranjang...
      </div>

      <div v-else-if="error" class="text-center py-20 text-red-500 flex flex-col items-center gap-4">
        <p>{{ error }}</p>
        <button @click="fetchCarts" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="carts.length === 0" class="text-center py-24 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h2 class="text-2xl font-semibold text-gray-700 mb-2">Keranjang belanja kosong</h2>
        <p class="text-gray-500 mb-6">Sepertinya Anda belum menambahkan produk apapun.</p>
        <RouterLink to="/products" class="px-8 py-3 bg-[#1a73e8] hover:bg-blue-600 text-white font-medium rounded-xl transition-all shadow-sm hover:shadow">
          Mulai Belanja
        </RouterLink>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <!-- Cart Items -->
        <div class="lg:col-span-2 flex flex-col gap-4">
          <CartItemBox
            v-for="item in carts"
            :key="item.id"
            :item="item"
            :loading="loading"
            @update-quantity="updateQuantity"
            @delete="deleteFromCart"
          />
        </div>

        <!-- Order Summary -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-6">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
          
          <div class="space-y-4 mb-6">
            <div class="flex justify-between items-center text-gray-600">
              <span>Subtotal</span>
              <span class="font-medium text-gray-900">{{ formatPrice(cartTotal) }}</span>
            </div>
            <div class="flex justify-between items-center text-gray-600">
              <span>Shipping</span>
              <span class="font-medium text-green-600">Free</span>
            </div>
            <div class="flex justify-between items-center text-gray-600">
              <span>Estimated Tax</span>
              <span class="font-medium text-gray-900">Rp 0</span>
            </div>
          </div>

          <div class="h-px bg-gray-200 w-full mb-6" />

          <div class="flex justify-between items-center mb-8">
            <span class="text-lg font-bold text-gray-900">Total</span>
            <span class="text-2xl font-extrabold text-blue-700">{{ formatPrice(cartTotal) }}</span>
          </div>

          <RouterLink to="/checkout" class="w-full py-4 bg-[#1a73e8] hover:bg-blue-600 text-white font-bold rounded-xl transition-colors shadow flex items-center justify-center gap-2 text-lg">
            Proceed to Checkout
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </RouterLink>
        </div>
      </div>
    </main>
  </div>
</template>

