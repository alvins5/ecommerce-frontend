import { ref } from 'vue'
import { orderService } from '@/services/order.service'
import type { Order, CheckoutPayload } from '@/types/order'
import { useAuthStore } from '@/stores/auth'
import { api } from '@/services/api'

export function useOrder() {
  const orders = ref<Order[]>([])
  const currentOrder = ref<Order | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const authStore = useAuthStore()

  const checkout = async (payload: CheckoutPayload) => {
    loading.value = true
    error.value = null
    try {
      let currentUserId = authStore.user?.id
      if (!currentUserId && authStore.token) {
        const { data } = await api.get('/profile')
        authStore.user = data.user
        currentUserId = data.user.id
      }
      
      // Ensure user_id is passed if not already present
      if (!payload.user_id && currentUserId) {
        payload.user_id = currentUserId
      }
      const order = await orderService.checkout(payload)
      currentOrder.value = order
      return order
    } catch (err: any) {
      error.value = err.message || 'Gagal melakukan checkout'
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchUserOrders = async (userId?: number) => {
    loading.value = true
    error.value = null
    try {
      let uid = userId || authStore.user?.id
      if (!uid && authStore.token) {
        const { data } = await api.get('/profile')
        authStore.user = data.user
        uid = data.user.id
      }
      
      if (!uid) {
        throw new Error('User ID tidak ditemukan')
      }
      const data = await orderService.getUserOrders(uid)
      orders.value = data
    } catch (err: any) {
      error.value = err.message || 'Gagal mengambil data pesanan'
    } finally {
      loading.value = false
    }
  }

  const payOrder = async (orderId: number) => {
    loading.value = true
    error.value = null
    try {
      const response = await orderService.payOrder(orderId)
      if (response && response.payment_url) {
        window.location.href = response.payment_url
      }
    } catch (err: any) {
      error.value = err.message || 'Gagal melakukan pembayaran'
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchAllOrders = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await orderService.getAllOrders()
      orders.value = data
    } catch (err: any) {
      error.value = err.message || 'Gagal mengambil semua pesanan'
    } finally {
      loading.value = false
    }
  }

  const fetchOrderById = async (id: number) => {
    loading.value = true
    error.value = null
    try {
      const order = await orderService.getOrder(id)
      currentOrder.value = order
      return order
    } catch (err: any) {
      error.value = err.message || 'Gagal mengambil detail pesanan'
    } finally {
      loading.value = false
    }
  }

  const updateStatus = async (id: number, status: string) => {
    loading.value = true
    error.value = null
    try {
      const updatedOrder = await orderService.updateOrderStatus(id, status)
      // Update locally if it's in the list
      const orderToUpdate = orders.value.find(o => o.id === id)
      if (orderToUpdate) {
        orderToUpdate.status = status
      }
      if (currentOrder.value?.id === id) {
        currentOrder.value.status = status
      }
      return updatedOrder
    } catch (err: any) {
      error.value = err.message || 'Gagal mengubah status pesanan'
      throw err
    } finally {
      loading.value = false
    }
  }

  const removeOrder = async (id: number) => {
    loading.value = true
    error.value = null
    try {
      await orderService.deleteOrder(id)
      orders.value = orders.value.filter(o => o.id !== id)
    } catch (err: any) {
      error.value = err.message || 'Gagal menghapus pesanan'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    orders,
    currentOrder,
    loading,
    error,
    checkout,
    fetchUserOrders,
    payOrder,
    fetchAllOrders,
    fetchOrderById,
    updateStatus,
    removeOrder
  }
}
