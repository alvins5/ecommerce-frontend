<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6 pb-20">
    <div class="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-xl border border-gray-100 transform transition-all hover:-translate-y-1">
      
      <!-- Success Icon -->
      <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 class="text-3xl font-extrabold text-gray-900 mb-3">
        Pembayaran Berhasil!
      </h1>
      
      <p class="text-gray-500 mb-8 leading-relaxed">
        Terima kasih! Pembayaran Anda telah kami terima dan pesanan Anda sedang kami proses.
      </p>

      <div class="flex flex-col gap-3">
        <RouterLink 
          to="/orders" 
          class="w-full py-3.5 bg-[#1a73e8] hover:bg-blue-600 text-white font-bold rounded-xl transition-colors shadow-md text-[15px]"
        >
          Lihat Pesanan Saya
        </RouterLink>
        
        <RouterLink 
          to="/products" 
          class="w-full py-3.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-colors text-[15px]"
        >
          Lanjut Belanja
        </RouterLink>
      </div>
    </div>
  </div>
</template>
