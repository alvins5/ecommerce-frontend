tolong buatkan page product dari dokumentasi api ini ## 📦 Brands - Manajemen Brand

### 1. Daftar Semua Brand
**GET** `/brands`

**Response:**
```json
[
  {
    "id": 1,
    "brand_name": "Nike",
    "description": "Brand olahraga terkemuka"
  },
  {
    "id": 2,
    "brand_name": "Adidas",
    "description": "Brand sportswear internasional"
  }
]
```

### 2. Buat Brand Baru
**POST** `/brands`

**Request Body:**
```json
{
  "brand_name": "Nike",
  "description": "Brand olahraga terkemuka"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "brand_name": "Nike",
  "description": "Brand olahraga terkemuka"
}
```

### 3. Detail Brand
**GET** `/brands/{id}`

**Response:**
```json
{
  "id": 1,
  "brand_name": "Nike",
  "description": "Brand olahraga terkemuka",
  "products": [
    {
      "id": 1,
      "product_name": "Nike Air Max",
      "price": 1500000
    }
  ]
}
```

### 4. Update Brand
**PUT** `/brands/{id}`

**Request Body:**
```json
{
  "brand_name": "Nike Updated",
  "description": "Updated description"
}
```

**Response:** `200 OK`

### 5. Hapus Brand
**DELETE** `/brands/{id}`

**Response:** `200 OK`
```json
{
  "message": "Brand deleted successfully"
}
```

---

## 🏷️ Categories - Manajemen Kategori

### 1. Daftar Semua Kategori
**GET** `/categories`

**Response:**
```json
[
  {
    "id": 1,
    "category_name": "Electronics",
    "description": "Elektronik dan gadget",
    "products": []
  }
]
```

### 2. Buat Kategori
**POST** `/categories`

**Request Body:**
```json
{
  "category_name": "Electronics",
  "description": "Elektronik dan gadget"
}
```

**Response:** `201 Created`

### 3. Detail Kategori
**GET** `/categories/{id}`

**Response:**
```json
{
  "id": 1,
  "category_name": "Electronics",
  "description": "Elektronik dan gadget",
  "products": [
    {
      "id": 1,
      "product_name": "iPhone 15",
      "price": 12000000
    }
  ]
}
```

### 4. Produk dalam Kategori
**GET** `/categories/{id}/products`

**Response:**
```json
[
  {
    "id": 1,
    "product_name": "iPhone 15",
    "price": 12000000,
    "stock_quantity": 50
  }
]
```

### 5. Update Kategori
**PUT** `/categories/{id}`

**Request Body:**
```json
{
  "category_name": "Updated Category",
  "description": "Updated description"
}
```

### 6. Hapus Kategori
**DELETE** `/categories/{id}`

---

## 🛍️ Products - Manajemen Produk

### 1. Daftar Semua Produk
**GET** `/products`

**Response:**
```json
[
  {
    "id": 1,
    "product_name": "iPhone 15",
    "description": "Smartphone flagship Apple",
    "price": 12000000,
    "stock_quantity": 50,
    "image_url": "iphone15.jpg",
    "category_id": 1,
    "brand_id": 1,
    "category": {
      "id": 1,
      "category_name": "Electronics"
    },
    "brand": {
      "id": 1,
      "brand_name": "Apple"
    }
  }
]
```

### 2. Buat Produk
**POST** `/products`

**Request Body:**
```json
{
  "product_name": "iPhone 15",
  "description": "Smartphone flagship Apple",
  "price": 12000000,
  "category_id": 1,
  "brand_id": 1,
  "image_url": "iphone15.jpg",
  "stock_quantity": 50
}
```

**Validation:**
- `product_name`: required, string, max 255
- `description`: required, string
- `price`: required, numeric, min 0
- `category_id`: required, exists in categories
- `brand_id`: required, exists in brands
- `image_url`: required, string
- `stock_quantity`: required, integer, min 0

### 3. Detail Produk
**GET** `/products/{id}`

**Response:**
```json
{
  "id": 1,
  "product_name": "iPhone 15",
  "description": "Smartphone flagship Apple",
  "price": 12000000,
  "stock_quantity": 50,
  "image_url": "iphone15.jpg",
  "category": { ... },
  "brand": { ... }
}
```

### 4. Update Produk
**PUT** `/products/{id}`

**Request Body:**
```json
{
  "product_name": "iPhone 15 Pro",
  "price": 13000000,
  "stock_quantity": 45
}
```

### 5. Produk per Brand
**GET** `/products/brand/{brandId}`

**Response:**
```json
[
  {
    "id": 1,
    "product_name": "iPhone 15",
    "price": 12000000
  },
  {
    "id": 2,
    "product_name": "iPhone 15 Pro",
    "price": 13000000
  }
]
```

### 6. Hapus Produk
**DELETE** `/products/{id}`

---


dengan design page product seperti ini

untuk brand dan category itu jadikan sebuah filter yang akan muncul drop down

/api/products mendukung filter (query parameter) untuk brand_id dan category_id.

Dari sisi frontend, Anda bisa memanggil API tersebut dengan cara berikut:

Semua produk: /api/products
Filter berdasarkan Brand: /api/products?brand_id=1
Filter berdasarkan Category: /api/products?category_id=2
Filter keduanya sekaligus: /api/products?brand_id=1&category_id=2