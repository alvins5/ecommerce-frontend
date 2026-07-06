import { api } from './api'
import type { CartItem } from '@/types/cart'

export const cartService = {
  async getCarts(): Promise<CartItem[]> {
    const { data } = await api.get('/carts')
    return data
  },

  async addToCart(userId: number, productId: number, quantity: number = 1): Promise<CartItem> {
    const { data } = await api.post('/carts', {
      user_id: userId,
      product_id: productId,
      quantity
    })
    return data
  },

  async updateQuantity(id: number, quantity: number): Promise<CartItem> {
    const { data } = await api.put(`/carts/${id}`, { quantity })
    return data
  },

  async deleteFromCart(id: number): Promise<void> {
    await api.delete(`/carts/${id}`)
  }
}
