-- Seed Data for MARLY Testing

-- 1. Insert Users
INSERT INTO public.users (name, email, country, plan) VALUES
('Alice Johnson', 'alice@example.com', 'USA', 'pro'),
('Bob Smith', 'bob@example.com', 'UK', 'free'),
('Charlie Brown', 'charlie@example.com', 'Canada', 'enterprise'),
('Diana Prince', 'diana@example.com', 'USA', 'pro'),
('Evan Wright', 'evan@example.com', 'Australia', 'free'),
('Fiona Green', 'fiona@example.com', 'Germany', 'enterprise'),
('George Hill', 'george@test.com', 'USA', 'free'),
('Hannah Montana', 'hannah@test.com', 'USA', 'pro'),
('Ian Malcolm', 'ian@jurassic.com', 'Costa Rica', 'enterprise'),
('Jack Sparrow', 'jack@blackpearl.com', 'Caribbean', 'free');

-- 2. Insert Products
INSERT INTO public.products (name, category, price, stock) VALUES
('Laptop Pro X', 'Electronics', 1299.99, 50),
('Wireless Mouse', 'Accessories', 29.99, 200),
('Mechanical Keyboard', 'Accessories', 89.99, 75),
('Gaming Monitor 27"', 'Electronics', 349.99, 30),
('USB-C Hub', 'Accessories', 49.99, 100),
('Ergonomic Chair', 'Furniture', 299.00, 20),
('Standing Desk', 'Furniture', 450.00, 15);

-- 3. Insert Orders (Mocking recent transactions)
INSERT INTO public.orders (user_id, total_amount, status, created_at) VALUES
(1, 1329.98, 'shipped', NOW() - INTERVAL '2 days'),
(2, 29.99, 'paid', NOW() - INTERVAL '1 day'),
(3, 4000.00, 'processing', NOW() - INTERVAL '3 hours'),
(1, 49.99, 'paid', NOW() - INTERVAL '5 hours'),
(4, 349.99, 'delivered', NOW() - INTERVAL '7 days'),
(6, 450.00, 'cancelled', NOW() - INTERVAL '1 hour');
