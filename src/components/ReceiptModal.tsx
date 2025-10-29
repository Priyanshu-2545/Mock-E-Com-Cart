import { Check } from 'lucide-react';
import { Order } from '../lib/types';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export const ReceiptModal = ({ isOpen, onClose, order }: ReceiptModalProps) => {
  if (!isOpen || !order) return null;

  const orderDate = new Date(order.created_at).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" />
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Order Confirmed!</h2>
            <p className="text-gray-600 mt-2">Thank you for your purchase</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Order ID:</span>
              <span className="font-mono text-sm">{order.id.slice(0, 8)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Date:</span>
              <span className="text-sm">{orderDate}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Customer:</span>
              <span className="text-sm">{order.customer_name}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Email:</span>
              <span className="text-sm">{order.customer_email}</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Order Items:</h3>
            <div className="space-y-2">
              {order.order_items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.product_name} x{item.quantity}
                  </span>
                  <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center mb-6 text-lg">
            <span className="font-semibold text-gray-700">Total Amount:</span>
            <span className="text-2xl font-bold text-green-600">${order.total_amount.toFixed(2)}</span>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
};
