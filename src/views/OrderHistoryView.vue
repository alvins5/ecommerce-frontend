<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOrder } from '@/composable/useOrder'
import { useFormatter } from '@/composable/useFormatter'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const { orders, loading, error, fetchUserOrders, payOrder } = useOrder()
const { formatPrice, formatDate } = useFormatter()
const authStore = useAuthStore()



onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  await fetchUserOrders()
})

const handlePay = async (orderId: number) => {
  try {
    await payOrder(orderId)
  } catch (err) {
    console.error('Failed to initiate payment', err)
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f8f9fa] font-sans pb-16 pt-10">
    <div class="max-w-5xl mx-auto px-4">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Riwayat Pesanan</h1>
      
      <div v-if="loading && orders.length === 0" class="flex justify-center items-center py-20 text-gray-500 animate-pulse">
        <svg class="animate-spin -ml-1 mr-3 h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Memuat pesanan...
      </div>

      <div v-else-if="error" class="text-center py-20 text-red-500 flex flex-col items-center gap-4">
        <p>{{ error }}</p>
        <button @click="fetchUserOrders()" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="orders.length === 0" class="text-center py-24 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h2 class="text-2xl font-semibold text-gray-700 mb-2">Belum ada pesanan</h2>
        <p class="text-gray-500 mb-6">Anda belum pernah melakukan pemesanan sebelumnya.</p>
        <RouterLink to="/products" class="px-8 py-3 bg-[#1a73e8] hover:bg-blue-600 text-white font-medium rounded-xl transition-all shadow-sm">
          Mulai Belanja
        </RouterLink>
      </div>

      <div v-else class="space-y-6">
        <div v-for="order in orders" :key="order.id" class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-all hover:shadow-md">
          <div class="space-y-2 flex-1">
            <div class="flex items-center gap-3">
              <h3 class="font-bold text-lg text-gray-900">Order #{{ order.id }}</h3>
              <span 
                class="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
                :class="{
                  'bg-yellow-100 text-yellow-800': order.status === 'pending',
                  'bg-green-100 text-green-800': order.status === 'paid' || order.status === 'completed',
                  'bg-red-100 text-red-800': order.status === 'cancelled' || order.status === 'failed'
                }"
              >
                {{ order.status }}
              </span>
            </div>
            <p class="text-gray-500 text-sm">Tanggal: {{ formatDate(order.order_date || order.created_at || '') }}</p>
            <p class="text-gray-500 text-sm">Alamat: <span class="text-gray-800">{{ order.shipping_address }}</span></p>
          </div>

          <div class="flex flex-col md:items-end gap-3 w-full md:w-auto border-t md:border-0 pt-4 md:pt-0 border-gray-100">
            <div class="text-left md:text-right">
              <p class="text-sm text-gray-500 mb-1">Total Belanja</p>
              <p class="text-xl font-bold text-gray-900">{{ formatPrice(order.total_amount) }}</p>
            </div>
            <div class="flex gap-2 w-full md:w-auto">
              <RouterLink 
                :to="`/orders/${order.id}`"
                class="flex-1 md:flex-none text-center px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
              >
                Detail
              </RouterLink>
              
              <button 
                v-if="order.status === 'pending'"
                @click="handlePay(order.id)"
                class="flex-1 md:flex-none px-6 py-2 bg-[#1a73e8] hover:bg-blue-600 text-white font-medium rounded-lg transition-colors shadow-sm"
              >
                Bayar
              </button>
              <button
                v-else
                class="flex-1 md:flex-none px-6 py-2 bg-gray-100 text-gray-600 font-medium rounded-lg cursor-not-allowed"
                disabled
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
