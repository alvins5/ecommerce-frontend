export function useFormatter() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price)
  }

  const getImageUrl = (imageUrl?: string) => {
    if (!imageUrl) return ''
    if (imageUrl.startsWith('http')) return imageUrl
    const baseUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage'
    return `${baseUrl}/${imageUrl}`
  }

  const formatDate = (dateString?: string | null, includeTime: boolean = false) => {
    if (!dateString) return '-'
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }
    if (includeTime) {
      options.hour = '2-digit'
      options.minute = '2-digit'
    }
    return new Date(dateString).toLocaleDateString('id-ID', options)
  }

  return {
    formatPrice,
    getImageUrl,
    formatDate
  }
}
