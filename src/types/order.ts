export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  created_at?: string;
  updated_at?: string;
  product?: {
    id: number;
    product_name: string;
    image_url: string;
    price: number;
  };
}

export interface Order {
  id: number;
  user_id: number;
  order_date: string;
  status: string;
  total_amount: number;
  shipping_address: string;
  created_at?: string;
  updated_at?: string;
  items?: OrderItem[];
}

export interface CheckoutPayload {
  user_id?: number;
  order_date?: string;
  status?: string;
  total_amount: number;
  shipping_address: string;
}

export interface PaymentResponse {
  payment_url: string;
}
