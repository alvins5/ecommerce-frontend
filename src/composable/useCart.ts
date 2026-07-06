import { ref, computed } from 'vue'
import { cartService } from '@/services/cart.service'
import type { CartItem } from '@/types/cart'
import { useAuthStore } from '@/stores/auth'
import { api } from '@/services/api'
import { useRouter } from 'vue-router'

export function useCart() {
  const router = useRouter()
  const carts = ref<CartItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const authStore = useAuthStore()

  const fetchCarts = async () => {
    loading.value = true
    error.value = null
    try {
      let currentUserId = authStore.user?.id
      if (!currentUserId && authStore.token) {
        const { data } = await api.get('/profile')
        authStore.user = data.user
        currentUserId = data.user.id
      }
      const data = await cartService.getCarts()
      carts.value = data.filter((c: CartItem) => c.user_id === currentUserId)
    } catch (err: any) {
      error.value = err?.response?.data?.message || 'Gagal memuat keranjang'
    } finally {
      loading.value = false
    }
  }

  const addToCart = async (productId: number, quantity: number = 1) => {
    loading.value = true
    error.value = null
    try {
      let currentUserId = authStore.user?.id
      if (!currentUserId && authStore.token) {
        const { data } = await api.get('/profile')
        authStore.user = data.user
        currentUserId = data.user.id
      }
      if (!currentUserId) {
        router.push('/login')
        return
      }

      const existing = carts.value.find((c: CartItem) => c.product_id === productId)
      if (existing) {
        await updateQuantity(existing.id, existing.quantity + quantity)
      } else {
        const data = await cartService.addToCart(currentUserId, productId, quantity)
        // ensure product details are attached if missing (sometimes api response lacks it initially)
        carts.value.push(data)
      }
    } catch (err: any) {
      error.value = err?.response?.data?.message || err.message || 'Gagal menambahkan ke keranjang'
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateQuantity = async (cartId: number, quantity: number) => {
    if (quantity < 1) return
    loading.value = true
    error.value = null
    try {
      const data = await cartService.updateQuantity(cartId, quantity)
      const index = carts.value.findIndex((c: CartItem) => c.id === cartId)
      if (index !== -1) {
        // preserve product object if data from put response doesn't have it
        carts.value[index] = { ...carts.value[index], ...data }
      }
    } catch (err: any) {
      error.value = err?.response?.data?.message || 'Gagal mengubah jumlah'
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteFromCart = async (cartId: number) => {
    loading.value = true
    error.value = null
    try {
      await cartService.deleteFromCart(cartId)
      carts.value = carts.value.filter((c: CartItem) => c.id !== cartId)
    } catch (err: any) {
      error.value = err?.response?.data?.message || 'Gagal menghapus item'
      throw err
    } finally {
      loading.value = false
    }
  }

  const cartTotal = computed(() => {
    return carts.value.reduce((total, item) => {
      return total + ((item.product?.price || 0) * item.quantity)
    }, 0)
  })

  return {
    carts,
    loading,
    error,
    fetchCarts,
    addToCart,
    updateQuantity,
    deleteFromCart,
    cartTotal
  }
}
