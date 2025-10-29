import { supabase } from './supabase';
import { Product, CartItem, CheckoutData, Order } from './types';

const getSessionId = (): string => {
  let sessionId = localStorage.getItem('session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('session_id', sessionId);
  }
  return sessionId;
};

export const api = {
  async getProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');

    if (error) throw error;
    return data || [];
  },

  async addToCart(productId: string, quantity: number = 1): Promise<void> {
    const sessionId = getSessionId();

    const { data: existing, error: fetchError } = await supabase
      .from('cart_items')
      .select('id, quantity')
      .eq('session_id', sessionId)
      .eq('product_id', productId)
      .maybeSingle();

    if (fetchError) throw fetchError;

    if (existing) {
      const { error: updateError } = await supabase
        .from('cart_items')
        .update({
          quantity: existing.quantity + quantity,
          updated_at: new Date().toISOString()
        })
        .eq('id', existing.id);

      if (updateError) throw updateError;
    } else {
      const { error: insertError } = await supabase
        .from('cart_items')
        .insert({
          session_id: sessionId,
          product_id: productId,
          quantity
        });

      if (insertError) throw insertError;
    }
  },

  async getCart(): Promise<{ items: CartItem[], total: number }> {
    const sessionId = getSessionId();

    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        product:products(*)
      `)
      .eq('session_id', sessionId);

    if (error) throw error;

    const items = (data || []) as CartItem[];
    const total = items.reduce((sum, item) => {
      const price = item.product?.price || 0;
      return sum + (price * item.quantity);
    }, 0);

    return { items, total };
  },

  async updateCartItemQuantity(cartItemId: string, quantity: number): Promise<void> {
    if (quantity <= 0) {
      await this.removeFromCart(cartItemId);
      return;
    }

    const { error } = await supabase
      .from('cart_items')
      .update({
        quantity,
        updated_at: new Date().toISOString()
      })
      .eq('id', cartItemId);

    if (error) throw error;
  },

  async removeFromCart(cartItemId: string): Promise<void> {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', cartItemId);

    if (error) throw error;
  },

  async checkout(checkoutData: CheckoutData): Promise<Order> {
    const sessionId = getSessionId();

    const { items, total } = await this.getCart();

    if (items.length === 0) {
      throw new Error('Cart is empty');
    }

    const orderItems = items.map(item => ({
      product_id: item.product_id,
      product_name: item.product?.name || '',
      price: item.product?.price || 0,
      quantity: item.quantity
    }));

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_name: checkoutData.customer_name,
        customer_email: checkoutData.customer_email,
        total_amount: total,
        order_items: orderItems,
        status: 'completed'
      })
      .select()
      .single();

    if (orderError) throw orderError;

    const { error: deleteError } = await supabase
      .from('cart_items')
      .delete()
      .eq('session_id', sessionId);

    if (deleteError) throw deleteError;

    return order;
  }
};
