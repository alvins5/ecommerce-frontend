<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useOrder } from '@/composable/useOrder'
import { useFormatter } from '@/composable/useFormatter'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const { currentOrder, loading, error, fetchOrderById, updateStatus, payOrder } = useOrder()
const { formatPrice, formatDate, getImageUrl } = useFormatter()
const authStore = useAuthStore()

const isCancelling = ref(false)
const isPaying = ref(false)



onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  const id = Number(route.params.id)
  if (id) {
    await fetchOrderById(id)
  }
})

const handleCancel = async () => {
  if (!currentOrder.value) return
  if (!confirm('Apakah Anda yakin ingin membatalkan pesanan ini?')) return
  
  isCancelling.value = true
  try {
    await updateStatus(currentOrder.value.id, 'cancelled')
  } catch (e: any) {
    alert(e.message || 'Gagal membatalkan pesanan')
  } finally {
    isCancelling.value = false
  }
}

const handlePay = async () => {
  if (!currentOrder.value) return
  isPaying.value = true
  try {
    await payOrder(currentOrder.value.id)
  } catch (err) {
    console.error('Failed to initiate payment', err)
  } finally {
    isPaying.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f8f9fa] font-sans pb-16 pt-10">
    <div class="max-w-4xl mx-auto px-4">
      
      <div class="flex items-center gap-3 mb-8">
        <button @click="router.push('/orders')" class="p-2 bg-white rounded-lg shadow-sm border border-gray-100 text-gray-500 hover:text-gray-900 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 class="text-3xl font-bold text-gray-900">Detail Pesanan</h1>
      </div>

      <div v-if="loading && !currentOrder" class="flex justify-center items-center py-20 text-gray-500 animate-pulse">
        <svg class="animate-spin -ml-1 mr-3 h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Memuat Detail Pesanan...
      </div>

      <div v-else-if="error" class="bg-red-50 border border-red-200 text-red-600 p-6 rounded-xl text-center">
        <p class="font-medium mb-4">{{ error }}</p>
        <button @click="fetchOrderById(Number(route.params.id))" class="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="currentOrder" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <!-- Main Content -->
        <div class="md:col-span-2 space-y-6">
          <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div class="flex justify-between items-start mb-6 pb-6 border-b border-gray-100">
              <div>
                <h2 class="text-lg font-bold text-gray-900 mb-1">Order #{{ currentOrder.id }}</h2>
                <p class="text-sm text-gray-500">{{ formatDate(currentOrder.order_date || currentOrder.created_at || '', true) }}</p>
              </div>
              <span 
                class="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block"
                :class="{
                  'bg-yellow-100 text-yellow-800': currentOrder.status === 'pending',
                  'bg-green-100 text-green-800': currentOrder.status === 'paid' || currentOrder.status === 'delivered',
                  'bg-blue-100 text-blue-800': currentOrder.status === 'shipped',
                  'bg-red-100 text-red-800': currentOrder.status === 'cancelled' || currentOrder.status === 'failed'
                }"
              >
                {{ currentOrder.status }}
              </span>
            </div>

            <h3 class="text-base font-bold text-gray-900 mb-4">Item Pesanan</h3>
            <div class="space-y-4">
              <div v-for="item in currentOrder.items" :key="item.id" class="flex gap-4 items-center p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div class="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img :src="getImageUrl(item.product?.image_url)" :alt="item.product?.product_name" class="w-full h-full object-cover" />
                </div>
                <div class="flex-1">
                  <h4 class="font-bold text-sm text-gray-900">{{ item.product?.product_name || 'Produk' }}</h4>
                  <p class="text-xs text-gray-500 mt-0.5">{{ formatPrice(item.price || item.product?.price || 0) }} x {{ item.quantity }}</p>
                </div>
                <div class="text-right font-bold text-sm text-gray-900">
                  {{ formatPrice((item.price || item.product?.price || 0) * item.quantity) }}
                </div>
              </div>
            </div>

            <div class="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
              <span class="text-gray-600 font-medium">Total Pembayaran</span>
              <span class="text-2xl font-extrabold text-blue-600">{{ formatPrice(currentOrder.total_amount) }}</span>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 class="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Alamat Pengiriman</h3>
            <p class="font-medium text-gray-900 leading-relaxed text-sm">{{ currentOrder.shipping_address }}</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <h3 class="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Aksi</h3>
            
            <button 
              v-if="currentOrder.status === 'pending'"
              @click="handlePay"
              :disabled="isPaying"
              class="w-full py-2.5 bg-[#1a73e8] hover:bg-blue-600 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm disabled:opacity-50"
            >
              {{ isPaying ? 'Memproses...' : 'Bayar Sekarang' }}
            </button>
            
            <button 
              v-if="currentOrder.status === 'pending'"
              @click="handleCancel"
              :disabled="isCancelling"
              class="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-lg text-sm transition-colors border border-red-100 disabled:opacity-50"
            >
              {{ isCancelling ? 'Membatalkan...' : 'Batalkan Pesanan' }}
            </button>

            <p v-if="currentOrder.status !== 'pending'" class="text-sm text-gray-500 text-center">
              Pesanan ini sudah {{ currentOrder.status }} dan tidak dapat diubah.
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
