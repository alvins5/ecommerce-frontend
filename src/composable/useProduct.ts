import { ref, computed } from 'vue'
import { productService } from '@/services/product.service'
import type { Product, Brand, Category, ProductFilters } from '@/types/product'

export function useProduct() {
  const products = ref<Product[]>([])
  const brands = ref<Brand[]>([])
  const categories = ref<Category[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const selectedBrandId = ref<number | null>(null)
  const selectedCategoryId = ref<number | null>(null)
  const searchQuery = ref<string>('')

  const selectedBrandName = computed(() => {
    if (!selectedBrandId.value) return 'Brand'
    return brands.value.find((b) => b.id === selectedBrandId.value)?.brand_name ?? 'Brand'
  })

  const selectedCategoryName = computed(() => {
    if (!selectedCategoryId.value) return 'Category'
    return (
      categories.value.find((c) => c.id === selectedCategoryId.value)?.category_name ?? 'Category'
    )
  })

  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    try {
      const filters: ProductFilters = {
        brand_id: selectedBrandId.value,
        category_id: selectedCategoryId.value,
        search: searchQuery.value || undefined,
      }
      products.value = await productService.getProducts(filters)
    } catch (err: any) {
      error.value = err?.response?.data?.message || 'Failed to load products.'
    } finally {
      loading.value = false
    }
  }

  const fetchBrands = async () => {
    try {
      brands.value = await productService.getBrands()
    } catch {
      // silently fail — filter just won't be populated
    }
  }

  const fetchCategories = async () => {
    try {
      categories.value = await productService.getCategories()
    } catch {
      // silently fail
    }
  }

  const selectBrand = (id: number | null) => {
    selectedBrandId.value = id
    fetchProducts()
  }

  const selectCategory = (id: number | null) => {
    selectedCategoryId.value = id
    fetchProducts()
  }

  const clearFilters = () => {
    selectedBrandId.value = null
    selectedCategoryId.value = null
    searchQuery.value = ''
    fetchProducts()
  }



  return {
    products,
    brands,
    categories,
    loading,
    error,
    selectedBrandId,
    selectedCategoryId,
    selectedBrandName,
    selectedCategoryName,
    searchQuery,
    fetchProducts,
    fetchBrands,
    fetchCategories,
    selectBrand,
    selectCategory,
    clearFilters,
  }
}
