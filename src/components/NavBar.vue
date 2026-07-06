<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const sidebarOpen = ref(false)
const navSearchQuery = ref('')

const handleSearch = () => {
  if (navSearchQuery.value.trim()) {
    router.push({ path: '/products', query: { ...route.query, search: navSearchQuery.value } })
  } else {
    if (route.path === '/products') {
      const currentQuery = { ...route.query }
      delete currentQuery.search
      router.push({ path: '/products', query: currentQuery })
    } else {
      router.push({ path: '/products' })
    }
  }
}

const handleLogout = async () => {
  sidebarOpen.value = false
  await authStore.logout()
  router.push('/login')
}
const navLinks = [
  { to: '/', label: 'Beranda', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { to: '/products', label: 'Produk', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { to: '/cart', label: 'Keranjang', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z' },
  { to: '/orders', label: 'Pesanan', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
  { to: '/about', label: 'Tentang', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
]
</script>
<template>  <!-- ── Navbar ───────────────────────────────────────────── -->
  <header class="bg-white border-b border-gray-200 py-3 px-6 flex items-center justify-between shadow-sm sticky top-0 z-[200]">
    <!-- Left: Hamburger & Logo -->
      <div class="flex items-center gap-4">
      <button
        id="hamburger-btn"
        @click="sidebarOpen = true"
        class="text-gray-600 hover:text-black transition-colors cursor-pointer p-0.5 border-0 bg-transparent"
        aria-label="Open menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
       <RouterLink to="/" class="flex items-center text-xl font-black tracking-tight text-black no-underline">
        VINSA<span class="text-blue-500">.ME</span>
       </RouterLink>
    </div>

    <!-- Middle: Search Bar -->
    <div class="hidden md:flex flex-1 max-w-2xl mx-8 relative">
      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        v-model="navSearchQuery"
        @keyup.enter="handleSearch"
        type="text"
        class="text-black block w-full pl-10 pr-3 py-2 border border-transparent rounded-full bg-gray-100 text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:border-gray-300 transition-colors"
        placeholder="Looking for something special?"
      />
    </div>
    <!-- Right: Icons -->
    <div class="flex items-center gap-6">
      <RouterLink to="/cart" class="text-gray-700 hover:text-black transition-colors" title="Keranjang">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </RouterLink>

      <RouterLink :to="authStore.isAuthenticated ? '/profile' : '/login'" class="text-gray-700 hover:text-black transition-colors" title="Profil">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </RouterLink>
    </div>
      </header>
  <!-- ── Sidebar Overlay ─────────────────────────────────── -->
  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-200"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-black/50 z-[300] backdrop-blur-sm"
      @click="sidebarOpen = false"
    />
  </Transition>
  <!-- ── Sidebar Drawer ──────────────────────────────────── -->
  <Transition
    enter-active-class="transition-transform duration-300 ease-out"
    enter-from-class="-translate-x-full"
    enter-to-class="translate-x-0"
    leave-active-class="transition-transform duration-200 ease-in"
    leave-from-class="translate-x-0"
    leave-to-class="-translate-x-full"
  >
    <aside
      v-if="sidebarOpen"
      id="sidebar-drawer"
      class="fixed top-0 left-0 h-full w-72 bg-white z-[400] shadow-2xl flex flex-col"
    >
      <!-- Sidebar Header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <RouterLink to="/" @click="sidebarOpen = false" class="text-xl font-black tracking-tight text-black no-underline">
          VINSA<span class="text-blue-500">.ME</span>
        </RouterLink>
        <button
          @click="sidebarOpen = false"
          class="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded-lg hover:bg-gray-100 border-0 bg-transparent cursor-pointer"
          aria-label="Close menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <!-- Nav Links -->
      <nav class="flex-1 overflow-y-auto py-4 px-3">
        <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Menu</p>
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          @click="sidebarOpen = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-150 no-underline mb-0.5"
          active-class="bg-blue-50 text-blue-600"
          exact-active-class="bg-blue-50 text-blue-600"
        >
          <svg class="w-5 h-5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" :d="link.icon" />
          </svg>
          {{ link.label }}
        </RouterLink>
      </nav>
      <!-- Sidebar Footer -->
      <div class="border-t border-gray-100 px-4 py-4">
        <RouterLink
          :to="authStore.isAuthenticated ? '/profile' : '/login'"
          @click="sidebarOpen = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-blue-600 hover:bg-blue-50 transition-colors no-underline"
        >
          <svg v-if="authStore.isAuthenticated" class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <svg v-else class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          {{ authStore.isAuthenticated ? 'Profil' : 'Login' }}
        </RouterLink>
      </div>
    </aside>
  </Transition>
</template>