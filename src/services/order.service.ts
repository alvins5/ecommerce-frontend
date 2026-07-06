import { api } from './api';
import type { Order, CheckoutPayload, PaymentResponse } from '@/types/order';

export const orderService = {
  async checkout(payload: CheckoutPayload): Promise<Order> {
    const response = await api.post('/orders', payload);
    return response.data.data || response.data;
  },

  async getUserOrders(userId: number): Promise<Order[]> {
    const response = await api.get(`/users/${userId}/orders`);
    return response.data.data || response.data;
  },

  async getOrder(id: number): Promise<Order> {
    const response = await api.get(`/orders/${id}`);
    return response.data.data || response.data;
  },

  async payOrder(id: number): Promise<PaymentResponse> {
    const response = await api.post(`/orders/${id}/pay`);
    return response.data.data || response.data;
  },

  async getAllOrders(): Promise<Order[]> {
    const response = await api.get('/orders');
    return response.data.data || response.data;
  },

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    const response = await api.put(`/orders/${id}`, { status });
    return response.data.data || response.data;
  },

  async deleteOrder(id: number): Promise<void> {
    await api.delete(`/orders/${id}`);
  }
};
