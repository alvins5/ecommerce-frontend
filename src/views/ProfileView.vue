<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useFormatter } from '@/composable/useFormatter'

const router = useRouter()
const authStore = useAuthStore()
const { formatDate } = useFormatter()

const loading = ref(true)
const profile = ref<any>(null)

const isEditing = ref(false)
const saving = ref(false)
const errorMsg = ref('')

const editForm = ref({
  name: '',
  email: '',
  phone: '',
  address: ''
})



onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  
  const user = await authStore.fetchProfile()
  if (user) {
    profile.value = user
  }
  loading.value = false
})

const startEdit = () => {
  editForm.value = {
    name: profile.value.name,
    email: profile.value.email,
    phone: profile.value.phone || '',
    address: profile.value.address || ''
  }
  isEditing.value = true
  errorMsg.value = ''
}

const cancelEdit = () => {
  isEditing.value = false
}

const saveProfile = async () => {
  saving.value = true
  errorMsg.value = ''
  try {
    const res = await authStore.updateProfile(editForm.value)
    if (res && res.user) {
      profile.value = res.user
    }
    isEditing.value = false
  } catch (err: any) {
    if (err.errors) {
      errorMsg.value = Object.values(err.errors).flat().join(', ')
    } else {
      errorMsg.value = err.message || 'Gagal menyimpan profil.'
    }
  } finally {
    saving.value = false
  }
}

const handleLogout = async () => {
  if (confirm('Apakah Anda yakin ingin keluar?')) {
    await authStore.logout()
    router.push('/login')
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f8f9fa] font-sans py-12">
    <div class="max-w-3xl mx-auto px-4">
      
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">Profil Pengguna</h1>
        <button v-if="!loading && profile && !isEditing" @click="startEdit" class="px-4 py-2 bg-blue-50 text-blue-600 font-semibold rounded-xl text-sm transition-colors hover:bg-blue-100">
          Edit Profil
        </button>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-20 text-gray-500 animate-pulse">
        <svg class="animate-spin -ml-1 mr-3 h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Memuat data profil...
      </div>

      <div v-else-if="profile" class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        
        <!-- Header -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
          <div class="flex items-center gap-6 relative z-10">
            <div class="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl font-bold uppercase shadow-inner border border-white/30">
              {{ profile.name?.charAt(0) || 'U' }}
            </div>
            <div>
              <h2 class="text-2xl font-bold mb-1">{{ profile.name }}</h2>
              <p class="text-blue-100 opacity-90">{{ profile.email }}</p>
              <div class="mt-3 inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold tracking-wider uppercase border border-white/20">
                {{ profile.role || 'Customer' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Body -->
        <div class="p-8">
          
          <div v-if="errorMsg" class="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm">
            {{ errorMsg }}
          </div>

          <form v-if="isEditing" @submit.prevent="saveProfile">
            <h3 class="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">Edit Informasi Pribadi</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-1">
                <label class="text-sm font-medium text-gray-700">Nama Lengkap</label>
                <input v-model="editForm.name" type="text" class="text-black w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required>
              </div>
              
              <div class="space-y-1">
                <label class="text-sm font-medium text-gray-700">Email</label>
                <input v-model="editForm.email" type="email" class="text-black w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required>
              </div>

              <div class="space-y-1">
                <label class="text-sm font-medium text-gray-700">Nomor Telepon</label>
                <input v-model="editForm.phone" type="text" class="text-black w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
              </div>

              <div class="space-y-1 md:col-span-2">
                <label class="text-sm font-medium text-gray-700">Alamat Lengkap</label>
                <textarea v-model="editForm.address" rows="3" class="text-black w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"></textarea>
              </div>
            </div>

            <div class="mt-10 flex gap-4 pt-6 border-t border-gray-100">
              <button type="button" @click="cancelEdit" class="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition-colors border border-gray-200" :disabled="saving">
                Batal
              </button>
              <button type="submit" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors flex items-center justify-center min-w-[120px]" :disabled="saving">
                <span v-if="saving">Menyimpan...</span>
                <span v-else>Simpan Perubahan</span>
              </button>
            </div>
          </form>

          <div v-else>
            <h3 class="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">Informasi Pribadi</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div class="space-y-1">
                <p class="text-sm font-medium text-gray-500">Nomor Telepon</p>
                <p class="text-base font-medium text-gray-900">{{ profile.phone || '-' }}</p>
              </div>
              
              <div class="space-y-1">
                <p class="text-sm font-medium text-gray-500">Bergabung Sejak</p>
                <p class="text-base font-medium text-gray-900">{{ formatDate(profile.created_at) }}</p>
              </div>

              <div class="space-y-1 md:col-span-2">
                <p class="text-sm font-medium text-gray-500">Alamat Lengkap</p>
                <p class="text-base font-medium text-gray-900 p-4 bg-gray-50 rounded-xl mt-2 leading-relaxed border border-gray-100">
                  {{ profile.address || 'Belum ada alamat yang diisi.' }}
                </p>
              </div>

            </div>

            <div class="mt-10 flex gap-4 pt-6 border-t border-gray-100">
              <button 
                @click="handleLogout"
                class="px-6 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-xl text-sm transition-colors border border-red-100"
              >
                Keluar Akun
              </button>
              <RouterLink 
                to="/orders"
                class="px-6 py-2.5 bg-gray-900 hover:bg-black text-white font-semibold rounded-xl text-sm transition-colors"
              >
                Riwayat Pesanan
              </RouterLink>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>
</template>
