export interface Brand {
  id: number
  brand_name: string
  description?: string
}

export interface Category {
  id: number
  category_name: string
  description?: string
}

export interface Product {
  id: number
  product_name: string
  description: string
  price: number
  stock_quantity: number
  image_url: string
  category_id: number
  brand_id: number
  category: Category
  brand: Brand
}

export interface ProductFilters {
  brand_id?: number | null
  category_id?: number | null
  search?: string
}