-- =============================================
-- Marly Mock Database SEED DATA
-- =============================================

-- Clean up existing data (Cascade will handle children)
TRUNCATE TABLE customers, retail_stores, products, campaigns, loyalty_programs CASCADE;

-- 1. REFERENCE DATA
INSERT INTO currencies (code, symbol, exchange_rate_to_usd) VALUES 
('USD', '$', 1.00),
('EUR', '€', 1.08),
('GBP', '£', 1.25);

INSERT INTO geo_regions (code, name, country_code) VALUES
('US-NY', 'New York', 'US'),
('US-CA', 'California', 'US'),
('US-TX', 'Texas', 'US');

-- 2. RETAIL STORES
INSERT INTO retail_stores (name, store_code, city, state, is_active) VALUES
('FashionForward NYC Flagship', 'NYC001', 'New York', 'NY', TRUE),
('FashionForward LA Mall', 'LA001', 'Los Angeles', 'CA', TRUE),
('FashionForward Austin', 'TX001', 'Austin', 'TX', TRUE);

-- 3. PRODUCTS & CATEGORIES
INSERT INTO categories (name, slug) VALUES 
('Men', 'men'), 
('Women', 'women'), 
('Accessories', 'accessories');

WITH cat_men AS (SELECT id FROM categories WHERE slug = 'men'), 
     cat_women AS (SELECT id FROM categories WHERE slug = 'women')
INSERT INTO products (name, description, base_price, sku_prefix) VALUES
('Classic Denim Jacket', 'Timeless denim jacket.', 89.99, 'JKT-DEN'),
('Summer Floral Dress', 'Lightweight cotton dress.', 120.00, 'DRS-FLO'),
('Graphic T-Shirt', 'Organic cotton tee.', 29.99, 'TEE-GRA');

-- 4. CUSTOMERS
INSERT INTO customers (first_name, last_name, email, lead_source) VALUES
('Alice', 'Smith', 'alice@example.com', 'Organic'),
('Bob', 'Jones', 'bob@example.com', 'Facebook_Ad');

-- 5. CAMPAIGNS & LOYALTY
INSERT INTO campaigns (name, channel, status, budget) VALUES
('Summer Sale 2026', 'email', 'active', 5000.00);

INSERT INTO loyalty_programs (name) VALUES ('Marly Rewards');

-- End of Seed
