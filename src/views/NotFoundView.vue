<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6 pb-20">
    <div class="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-xl border border-gray-100 transform transition-all hover:-translate-y-1">
      
      <!-- 404 Icon -->
      <div class="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>

      <h1 class="text-3xl font-extrabold text-gray-900 mb-3">
        404 Not Found
      </h1>
      
      <p class="text-gray-500 mb-8 leading-relaxed">
        Maaf, halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
      </p>

      <div class="flex flex-col gap-3">
        <RouterLink 
          to="/" 
          class="w-full py-3.5 bg-[#1a73e8] hover:bg-blue-600 text-white font-bold rounded-xl transition-colors shadow-md text-[15px]"
        >
          Kembali ke Beranda
        </RouterLink>
      </div>
    </div>
  </div>
</template>
