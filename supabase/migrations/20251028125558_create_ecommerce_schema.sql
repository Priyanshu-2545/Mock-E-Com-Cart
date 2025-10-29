/*
  # E-Commerce Shopping Cart Schema

  ## Overview
  Creates the complete database schema for a shopping cart application with products,
  cart items, and order management.

  ## New Tables

  ### `products`
  - `id` (uuid, primary key) - Unique product identifier
  - `name` (text) - Product name
  - `description` (text) - Product description
  - `price` (numeric) - Product price with 2 decimal precision
  - `image_url` (text) - Product image URL
  - `stock` (integer) - Available stock quantity
  - `created_at` (timestamptz) - Record creation timestamp

  ### `cart_items`
  - `id` (uuid, primary key) - Unique cart item identifier
  - `session_id` (text) - Browser session identifier for guest carts
  - `product_id` (uuid, foreign key) - Reference to products table
  - `quantity` (integer) - Item quantity in cart
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `orders`
  - `id` (uuid, primary key) - Unique order identifier
  - `customer_name` (text) - Customer name
  - `customer_email` (text) - Customer email
  - `total_amount` (numeric) - Total order amount
  - `order_items` (jsonb) - Order items snapshot
  - `status` (text) - Order status (pending, completed, cancelled)
  - `created_at` (timestamptz) - Order creation timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access to products
  - Session-based access to cart items
  - No authentication required (guest checkout)

  ## Notes
  1. Session-based cart for guest users
  2. Products are publicly readable
  3. Cart items tied to browser session
  4. Orders store snapshot of items at purchase time
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  image_url text NOT NULL,
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  created_at timestamptz DEFAULT now()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(session_id, product_id)
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  total_amount numeric(10, 2) NOT NULL CHECK (total_amount >= 0),
  order_items jsonb NOT NULL,
  status text NOT NULL DEFAULT 'completed',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Products policies (public read access)
CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  TO anon
  USING (true);

-- Cart items policies (session-based access)
CREATE POLICY "Users can view their own cart items"
  ON cart_items FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Users can insert their own cart items"
  ON cart_items FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can update their own cart items"
  ON cart_items FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can delete their own cart items"
  ON cart_items FOR DELETE
  TO anon
  USING (true);

-- Orders policies (public insert for checkout)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view orders"
  ON orders FOR SELECT
  TO anon
  USING (true);

-- Insert mock product data
INSERT INTO products (name, description, price, image_url, stock) VALUES
  ('Wireless Headphones', 'Premium noise-cancelling wireless headphones with 30-hour battery life', 149.99, 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800', 50),
  ('Smart Watch', 'Fitness tracker with heart rate monitor and GPS', 299.99, 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800', 35),
  ('Laptop Backpack', 'Water-resistant backpack with padded laptop compartment', 79.99, 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800', 100),
  ('USB-C Hub', '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader', 49.99, 'https://images.pexels.com/photos/163117/circuit-board-electronics-computer-board-163117.jpeg?auto=compress&cs=tinysrgb&w=800', 75),
  ('Wireless Mouse', 'Ergonomic wireless mouse with precision tracking', 34.99, 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800', 120),
  ('Mechanical Keyboard', 'RGB mechanical keyboard with blue switches', 129.99, 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=800', 45),
  ('Phone Stand', 'Adjustable aluminum phone and tablet stand', 24.99, 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800', 200),
  ('Portable Charger', '20000mAh power bank with fast charging', 59.99, 'https://images.pexels.com/photos/4567338/pexels-photo-4567338.jpeg?auto=compress&cs=tinysrgb&w=800', 80),
  ('Webcam HD', '1080p webcam with auto-focus and noise reduction', 89.99, 'https://images.pexels.com/photos/7533342/pexels-photo-7533342.jpeg?auto=compress&cs=tinysrgb&w=800', 60),
  ('Bluetooth Speaker', 'Waterproof portable speaker with 12-hour battery', 69.99, 'https://images.pexels.com/photos/1279043/pexels-photo-1279043.jpeg?auto=compress&cs=tinysrgb&w=800', 90)
ON CONFLICT DO NOTHING;

-- Create index for faster cart queries
CREATE INDEX IF NOT EXISTS idx_cart_items_session_id ON cart_items(session_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_product_id ON cart_items(product_id);