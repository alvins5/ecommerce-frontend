<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  email: '',
  name: '',
  password: '',
  password_confirmation: ''
})

const errorMsg = ref('')

const handleRegister = async () => {
  if (form.value.password !== form.value.password_confirmation) {
    errorMsg.value = 'Passwords do not match'
    return
  }
  
  try {
    errorMsg.value = ''
    await authStore.register({
      email: form.value.email,
      name: form.value.name,
      password: form.value.password
    })
    router.push('/')
  } catch (err: any) {
    errorMsg.value = err.message || 'Registration failed. Please check your details.'
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#f5f6f8]">

    <main class="flex-1 flex items-center justify-center p-8">
      <div class="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center flex-col-reverse md:flex-row">
        <!-- Left Form -->
        <div class="max-w-md w-full mx-auto pr-0 md:pr-8">
          <h1 class="text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">Welcome</h1>
          
          <form @submit.prevent="handleRegister" class="space-y-5">
            <div v-if="errorMsg" class="text-red-500 text-sm mb-4">{{ errorMsg }}</div>
            
            <div>
              <input 
                v-model="form.email" 
                type="email" 
                required 
                placeholder="Email" 
                class="text-black w-full px-4 py-3 bg-[#e4e5e7] border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors placeholder-gray-400 font-medium"
              >
            </div>

            <div>
              <input 
                v-model="form.name" 
                type="text" 
                required 
                placeholder="Username" 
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
            </div>

            <div>
              <input 
                v-model="form.password_confirmation" 
                type="password" 
                required 
                placeholder="Re-Type Password" 
                class="text-black w-full px-4 py-3 bg-[#e4e5e7] border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors placeholder-gray-400 font-medium"
              >
            </div>

            <div class="pt-6 flex items-center space-x-6">
              <RouterLink to="/login" class="flex-1 py-3 px-4 border border-blue-500 text-blue-500 font-semibold rounded-lg text-center hover:bg-blue-50 transition-colors">
                LOGIN
              </RouterLink>
              <button type="submit" class="flex-1 py-3 px-4 bg-[#1a73e8] hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors shadow-sm">
                SIGN UP
              </button>
            </div>
          </form>
        </div>

        <!-- Right Image -->
        <div class="flex justify-center md:justify-start pl-0 md:pl-12">
          <img src="@/assets/rack.png" alt="Network Switch Rack" class="max-w-full h-auto object-contain max-h-[600px]" />
        </div>
      </div>
    </main>
  </div>
</template>
