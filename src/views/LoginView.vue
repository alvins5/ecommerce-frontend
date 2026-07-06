<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  email: '',
  password: ''
})

const errorMsg = ref('')

const handleLogin = async () => {
  try {
    errorMsg.value = ''
    await authStore.login(form.value)
    router.push('/')
  } catch (err: any) {
    errorMsg.value = err.message || 'Login failed. Please check your credentials.'
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#f5f6f8]">

    <main class="flex-1 flex items-center justify-center p-8">
      <div class="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <!-- Left Image -->
        <div class="flex justify-center md:justify-end pr-0 md:pr-12">
          <img src="@/assets/rack.png" alt="Network Switch Rack" class="max-w-full h-auto object-contain max-h-[600px]" />
        </div>

        <!-- Right Form -->
        <div class="max-w-md w-full mx-auto pl-0 md:pl-8">
          <h1 class="text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">Welcome Back!</h1>
          
          <form @submit.prevent="handleLogin" class="space-y-5">
            <div v-if="errorMsg" class="text-red-500 text-sm mb-4">{{ errorMsg }}</div>
            
            <div>
              <input 
                v-model="form.email" 
                type="text" 
                required 
                placeholder="Email" 
                class="text-black w-full px-4 py-3 bg-[#e4e5e7] border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors placeholder-gray-400 font-medium"
              >
            </div>
            
            <div>
              <input 
                v-model="form.password" 
                type="password" 
                required 
                placeholder="Password" 
                class="text-black w-full px-4 py-3 bg-[#e4e5e7] border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors placeholder-gray-400 font-medium"
              >
              <div class="mt-2 text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
                Forgot Password?
              </div>
            </div>

            <div class="pt-6 flex items-center space-x-6">
              <RouterLink to="/register" class="flex-1 py-3 px-4 border border-blue-500 text-blue-500 font-semibold rounded-lg text-center hover:bg-blue-50 transition-colors">
                SIGN UP
              </RouterLink>
              <button type="submit" class="flex-1 py-3 px-4 bg-[#1a73e8] hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors shadow-sm">
                LOGIN
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  </div>
</template>
