<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '@/composable/useCart'
import { useCheckout } from '@/composable/useCheckout'
import { useFormatter } from '@/composable/useFormatter'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const { carts, cartTotal, fetchCarts } = useCart()
const { shippingAddress, errorMsg, orderLoading, handleCheckout } = useCheckout()
const { formatPrice, getImageUrl } = useFormatter()
const authStore = useAuthStore()

onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  
  // Ambil profil terbaru dan set alamat default
  const user = await authStore.fetchProfile()
  if (user && user.address) {
    shippingAddress.value = user.address
  }

  await fetchCarts()
  if (carts.value.length === 0) {
    router.push('/cart')
  }
})

const onSubmit = () => handleCheckout(cartTotal.value)
</script>

<template>
  <div class="min-h-screen bg-[#f8f9fa] font-sans pb-16 pt-10">
    <div class="max-w-4xl mx-auto px-4">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Form Section -->
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Informasi Pengiriman</h2>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Alamat Lengkap</label>
              <textarea 
                v-model="shippingAddress"
                rows="4"
                class="text-black w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                placeholder="Masukkan alamat lengkap pengiriman..."
              ></textarea>
              <p v-if="errorMsg" class="text-red-500 text-sm mt-2">{{ errorMsg }}</p>
            </div>
          </div>
        </div>

        <!-- Summary Section -->
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Ringkasan Pesanan</h2>
          
          <div class="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
            <div v-for="item in carts" :key="item.id" class="flex justify-between items-center pb-4 border-b border-gray-100 last:border-0">
              <div class="flex items-center gap-3">
                <img :src="getImageUrl(item.product?.image_url)" :alt="item.product?.product_name" class="w-12 h-12 object-cover rounded-md" v-if="item.product?.image_url" />
                <div class="w-12 h-12 bg-gray-200 rounded-md" v-else></div>
                <div>
                  <p class="font-medium text-gray-900 line-clamp-1 text-sm">{{ item.product?.product_name }}</p>
                  <p class="text-xs text-gray-500">{{ item.quantity }} x {{ formatPrice(item.product?.price || 0) }}</p>
                </div>
              </div>
              <span class="font-medium text-gray-900 text-sm">{{ formatPrice((item.product?.price || 0) * item.quantity) }}</span>
            </div>
          </div>

          <div class="h-px bg-gray-200 w-full mb-6" />

          <div class="flex justify-between items-center mb-8">
            <span class="text-lg font-bold text-gray-900">Total Pembayaran</span>
            <span class="text-2xl font-extrabold text-blue-700">{{ formatPrice(cartTotal) }}</span>
          </div>

          <button 
            @click="onSubmit" 
            :disabled="orderLoading"
            class="w-full py-4 bg-[#1a73e8] hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold rounded-xl transition-colors shadow flex items-center justify-center gap-2 text-lg"
          >
            <span v-if="orderLoading">Memproses...</span>
            <span v-else>Bayar Sekarang (Xendit)</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
