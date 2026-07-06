import { ref } from 'vue'
import { useOrder } from '@/composable/useOrder'
import type { CartItem } from '@/types/cart'

export function useCheckout() {
  const shippingAddress = ref('')
  const errorMsg = ref('')
  const { checkout, payOrder, loading: orderLoading } = useOrder()

  const handleCheckout = async (cartTotal: number) => {
    if (!shippingAddress.value.trim()) {
      errorMsg.value = 'Alamat pengiriman wajib diisi'
      return
    }
    
    errorMsg.value = ''
    
    try {
      const today = new Date().toISOString().split('T')[0]
      
      // Create order
      const order = await checkout({
        order_date: today,
        status: 'pending',
        total_amount: cartTotal,
        shipping_address: shippingAddress.value,
      })
      
      // Trigger payment via Xendit
      if (order && order.id) {
        await payOrder(order.id)
      }
    } catch (err: any) {
      errorMsg.value = err.message || 'Gagal membuat pesanan'
    }
  }

  return {
    shippingAddress,
    errorMsg,
    orderLoading,
    handleCheckout
  }
}
