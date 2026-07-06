import type { Product } from './product'

export interface CartItem {
  id: number
  user_id: number
  product_id: number
  quantity: number
  user?: {
    id: number
    name: string
  }
  product?: Product
}
