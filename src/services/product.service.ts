import { api } from '@/services/api'
import type { Product, Brand, Category, ProductFilters } from '@/types/product'

export const productService = {
  // Products
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    const params: Record<string, any> = {}
    if (filters?.brand_id) params.brand_id = filters.brand_id
    if (filters?.category_id) params.category_id = filters.category_id
    if (filters?.search) params.search = filters.search
    const response = await api.get('/products', { params })
    return response.data
  },

  async getProductById(id: number): Promise<Product> {
    const response = await api.get(`/products/${id}`)
    return response.data
  },

  async createProduct(data: Partial<Product>): Promise<Product> {
    const response = await api.post('/products', data)
    return response.data
  },

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    const response = await api.put(`/products/${id}`, data)
    return response.data
  },

  async deleteProduct(id: number): Promise<void> {
    await api.delete(`/products/${id}`)
  },

  async getProductsByBrand(brandId: number): Promise<Product[]> {
    const response = await api.get(`/products/brand/${brandId}`)
    return response.data
  },

  // Brands
  async getBrands(): Promise<Brand[]> {
    const response = await api.get('/brands')
    return response.data
  },

  async getBrandById(id: number): Promise<Brand> {
    const response = await api.get(`/brands/${id}`)
    return response.data
  },

  // Categories
  async getCategories(): Promise<Category[]> {
    const response = await api.get('/categories')
    return response.data
  },

  async getCategoryById(id: number): Promise<Category> {
    const response = await api.get(`/categories/${id}`)
    return response.data
  },
}
