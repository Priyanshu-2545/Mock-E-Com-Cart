import { useState, useEffect } from 'react';
import { ShoppingCart, Store } from 'lucide-react';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { CheckoutModal } from './components/CheckoutModal';
import { ReceiptModal } from './components/ReceiptModal';
import { api } from './lib/api';
import { Product, CartItem, Order, CheckoutData } from './lib/types';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [addingProductId, setAddingProductId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = async () => {
    try {
      setError(null);
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products. Please refresh the page.');
      console.error('Error loading products:', err);
    }
  };

  const loadCart = async () => {
    try {
      setError(null);
      const { items, total } = await api.getCart();
      setCartItems(items);
      setCartTotal(total);
    } catch (err) {
      setError('Failed to load cart.');
      console.error('Error loading cart:', err);
    }
  };

  const handleAddToCart = async (productId: string) => {
    try {
      setError(null);
      setAddingProductId(productId);
      await api.addToCart(productId, 1);
      await loadCart();
      setIsCartOpen(true);
    } catch (err) {
      setError('Failed to add item to cart.');
      console.error('Error adding to cart:', err);
    } finally {
      setAddingProductId(null);
    }
  };

  const handleUpdateQuantity = async (cartItemId: string, quantity: number) => {
    try {
      setError(null);
      setIsLoading(true);
      await api.updateCartItemQuantity(cartItemId, quantity);
      await loadCart();
    } catch (err) {
      setError('Failed to update quantity.');
      console.error('Error updating quantity:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveItem = async (cartItemId: string) => {
    try {
      setError(null);
      setIsLoading(true);
      await api.removeFromCart(cartItemId);
      await loadCart();
    } catch (err) {
      setError('Failed to remove item.');
      console.error('Error removing item:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutSubmit = async (data: CheckoutData) => {
    try {
      setError(null);
      setIsLoading(true);
      const order = await api.checkout(data);
      setCurrentOrder(order);
      setIsCheckoutOpen(false);
      setIsReceiptOpen(true);
      await loadCart();
    } catch (err) {
      setError('Failed to complete checkout.');
      console.error('Error during checkout:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReceiptClose = () => {
    setIsReceiptOpen(false);
    setCurrentOrder(null);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Vibe Commerce</h1>
                <p className="text-sm text-gray-600">Your Premium Tech Store</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="font-semibold">Cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex justify-between items-center">
            <span>{error}</span>
            <button
              onClick={() => setError(null)}
              className="text-red-600 hover:text-red-800 font-semibold"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
          <p className="text-gray-600">Discover our latest tech accessories and gadgets</p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                isAdding={addingProductId === product.id}
              />
            ))}
          </div>
        )}
      </main>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        total={cartTotal}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        isLoading={isLoading}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSubmit={handleCheckoutSubmit}
        isLoading={isLoading}
      />

      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={handleReceiptClose}
        order={currentOrder}
      />
    </div>
  );
}

export default App;
