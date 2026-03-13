-- =============================================
-- Marly Mock Database Schema
-- Domain: Omni-channel Clothing Retailer
-- Dialect: PostgreSQL
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- 1. CUSTOMER CORE & IDENTITY
-- =============================================

CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email VARCHAR(255) UNIQUE, -- Primary contact email
    phone VARCHAR(50),
    lead_source VARCHAR(50), -- 'Organic', 'Facebook_Ad', 'InStore'
    lifetime_value DECIMAL(12,2) DEFAULT 0.00,
    last_order_date DATE,
    primary_store_id UUID, -- References retail_stores(id)
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    username VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255),
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE customer_profiles (
    customer_id UUID PRIMARY KEY REFERENCES customers(id) ON DELETE CASCADE,
    birth_date DATE,
    gender VARCHAR(20),
    clothing_size_top VARCHAR(10), -- XS, S, M, L, XL
    clothing_size_bottom VARCHAR(10),
    shoe_size DECIMAL(4,1),
    preferred_color VARCHAR(50),
    marketing_opt_in BOOLEAN DEFAULT FALSE
);

CREATE TABLE identity_map (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    identity_type VARCHAR(50) NOT NULL, -- 'email', 'phone', 'cookie_id', 'device_id'
    identity_value VARCHAR(255) NOT NULL,
    confidence_score DECIMAL(3,2) DEFAULT 1.00, -- 1.0 = verified, 0.5 = probable
    last_seen_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(identity_type, identity_value)
);

CREATE TABLE customer_addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    address_type VARCHAR(20) DEFAULT 'shipping', -- 'billing', 'shipping'
    line1 VARCHAR(255),
    line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(20),
    country VARCHAR(100),
    is_default BOOLEAN DEFAULT FALSE
);

CREATE TABLE social_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    provider VARCHAR(50), -- 'google', 'facebook'
    provider_user_id VARCHAR(255),
    linked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 2. RETAIL & PHYSICAL LOCATIONS
-- =============================================

CREATE TABLE retail_stores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    store_code VARCHAR(50) UNIQUE,
    address_line1 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(20),
    phone_number VARCHAR(50),
    manager_name VARCHAR(100),
    opened_date DATE,
    square_footage INT,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE store_zones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID REFERENCES retail_stores(id),
    name VARCHAR(100), -- 'Mens Section', 'Checkout', 'Window Display'
    zone_code VARCHAR(50)
);

CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID REFERENCES retail_stores(id),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role VARCHAR(50), -- 'Associate', 'Manager', 'Cashier'
    email VARCHAR(255) UNIQUE,
    hire_date DATE
);

CREATE TABLE pos_terminals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID REFERENCES retail_stores(id),
    terminal_code VARCHAR(50) UNIQUE,
    ip_address VARCHAR(45),
    status VARCHAR(20) DEFAULT 'active'
);

CREATE TABLE pos_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    terminal_id UUID REFERENCES pos_terminals(id),
    employee_id UUID REFERENCES employees(id),
    opened_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    closed_at TIMESTAMP WITH TIME ZONE,
    opening_cash DECIMAL(10,2),
    closing_cash DECIMAL(10,2)
);

CREATE TABLE store_traffic (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID REFERENCES retail_stores(id),
    zone_id UUID REFERENCES store_zones(id),
    timestamp TIMESTAMP WITH TIME ZONE,
    count_in INT,
    count_out INT,
    dwell_time_avg_seconds INT
);

-- =============================================
-- 3. PRODUCTS & INVENTORY
-- =============================================

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100),
    parent_id UUID REFERENCES categories(id),
    slug VARCHAR(100) UNIQUE
);

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    base_price DECIMAL(10,2),
    sku_prefix VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE product_categories (
    product_id UUID REFERENCES products(id),
    category_id UUID REFERENCES categories(id),
    PRIMARY KEY (product_id, category_id)
);

CREATE TABLE variants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    sku VARCHAR(100) UNIQUE,
    size VARCHAR(20),
    color VARCHAR(50),
    material VARCHAR(50),
    price_override DECIMAL(10,2), -- If different from base
    barcode VARCHAR(100)
);

CREATE TABLE collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100),
    start_date DATE,
    end_date DATE,
    description TEXT
);

CREATE TABLE product_collections (
    collection_id UUID REFERENCES collections(id),
    product_id UUID REFERENCES products(id),
    PRIMARY KEY (collection_id, product_id)
);

CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100),
    contact_email VARCHAR(255),
    country VARCHAR(100)
);

CREATE TABLE warehouses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100),
    city VARCHAR(100),
    state VARCHAR(50)
);

CREATE TABLE inventory_levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    variant_id UUID REFERENCES variants(id),
    location_type VARCHAR(20), -- 'store', 'warehouse'
    location_id UUID, -- References retail_stores(id) or warehouses(id) NOT ENFORCED BY FK HERE
    quantity_on_hand INT DEFAULT 0,
    quantity_reserved INT DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(variant_id, location_type, location_id)
);

CREATE TABLE inventory_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    variant_id UUID REFERENCES variants(id),
    location_id UUID,
    transaction_type VARCHAR(50), -- 'sale', 'restock', 'return', 'adjustment'
    quantity_change INT,
    reference_id UUID, -- Order ID or Purchase Order ID
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 4. ORDERS & SALES
-- =============================================

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(50) UNIQUE,
    customer_id UUID REFERENCES customers(id),
    store_id UUID REFERENCES retail_stores(id), -- Null if online
    channel VARCHAR(20), -- 'web', 'app', 'pos'
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'paid', 'shipped', 'delivered', 'cancelled'
    currency VARCHAR(3) DEFAULT 'USD',
    subtotal_amount DECIMAL(12,2),
    tax_amount DECIMAL(12,2),
    shipping_amount DECIMAL(12,2),
    discount_amount DECIMAL(12,2),
    total_amount DECIMAL(12,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES variants(id),
    quantity INT,
    unit_price DECIMAL(10,2),
    total_line_amount DECIMAL(10,2)
);

CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    invoice_number VARCHAR(50) UNIQUE,
    issued_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    due_date DATE,
    pdf_url VARCHAR(500)
);

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    payment_method VARCHAR(50), -- 'credit_card', 'paypal', 'apple_pay', 'cash'
    amount DECIMAL(12,2),
    status VARCHAR(50), -- 'success', 'failed', 'pending'
    transaction_id VARCHAR(100), -- Gateway ID
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE returns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    customer_id UUID REFERENCES customers(id),
    status VARCHAR(50), -- 'requested', 'approved', 'received', 'refunded'
    reason VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE return_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    return_id UUID REFERENCES returns(id),
    order_item_id UUID REFERENCES order_items(id),
    quantity INT,
    condition VARCHAR(50) -- 'resellable', 'damaged'
);

CREATE TABLE carts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id), -- Nullable for guest
    session_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE cart_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cart_id UUID REFERENCES carts(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES variants(id),
    quantity INT,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 5. MOBILE APP & DIGITAL
-- =============================================

CREATE TABLE mobile_devices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id),
    device_token VARCHAR(500), -- FCM/APNS token
    os_type VARCHAR(20), -- 'iOS', 'Android'
    os_version VARCHAR(20),
    app_version VARCHAR(20),
    last_active TIMESTAMP WITH TIME ZONE
);

CREATE TABLE app_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id),
    device_id UUID REFERENCES mobile_devices(id),
    start_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    end_time TIMESTAMP WITH TIME ZONE,
    ip_address VARCHAR(45)
);

CREATE TABLE screen_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES app_sessions(id),
    screen_name VARCHAR(100),
    viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    duration_seconds INT
);

CREATE TABLE wishlists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id),
    name VARCHAR(100) DEFAULT 'My Wishlist',
    is_public BOOLEAN DEFAULT FALSE
);

CREATE TABLE wishlist_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    wishlist_id UUID REFERENCES wishlists(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE search_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id), -- Nullable
    search_term VARCHAR(255),
    result_count INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 6. MARKETING & CAMPAIGNS
-- =============================================

CREATE TABLE campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    budget DECIMAL(12,2),
    channel VARCHAR(50), -- 'email', 'sms', 'push'
    status VARCHAR(20) DEFAULT 'draft'
);

CREATE TABLE segments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100),
    criteria_json JSONB, -- Logic for segment
    updated_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE segment_members (
    segment_id UUID REFERENCES segments(id),
    customer_id UUID REFERENCES customers(id),
    added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY(segment_id, customer_id)
);

CREATE TABLE coupons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE,
    discount_type VARCHAR(20), -- 'percentage', 'fixed'
    discount_value DECIMAL(10,2),
    min_spend DECIMAL(10,2),
    max_uses INT,
    uses_count INT DEFAULT 0,
    campaign_id UUID REFERENCES campaigns(id),
    expires_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE coupon_redemptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    coupon_id UUID REFERENCES coupons(id),
    order_id UUID REFERENCES orders(id),
    customer_id UUID REFERENCES customers(id),
    redeemed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE campaign_interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campaign_id UUID REFERENCES campaigns(id),
    customer_id UUID REFERENCES customers(id),
    interaction_type VARCHAR(50), -- 'opened', 'clicked', 'converted'
    occurred_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 7. LOYALTY PROGRAM
-- =============================================

CREATE TABLE loyalty_programs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100),
    points_per_dollar DECIMAL(5,2) DEFAULT 1.0
);

CREATE TABLE loyalty_tiers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    program_id UUID REFERENCES loyalty_programs(id),
    name VARCHAR(50), -- 'Silver', 'Gold'
    min_points INT,
    perk_description TEXT
);

CREATE TABLE loyalty_ledger (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id),
    transaction_type VARCHAR(50), -- 'earn', 'redeem', 'expire'
    points INT,
    description VARCHAR(255),
    reference_id UUID, -- Order ID
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE customer_rewards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id),
    reward_name VARCHAR(100),
    status VARCHAR(20) DEFAULT 'available', -- 'available', 'used', 'expired'
    redeemed_at TIMESTAMP WITH TIME ZONE
);

-- =============================================
-- 8. REFERENCE & GEO
-- =============================================

CREATE TABLE geo_regions (
    code VARCHAR(10) PRIMARY KEY, -- 'US-NY'
    name VARCHAR(100),
    country_code VARCHAR(3)
);

CREATE TABLE tax_rates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    zip_code VARCHAR(20),
    state_code VARCHAR(10),
    rate DECIMAL(5,4) -- 0.0825 for 8.25%
);

CREATE TABLE currencies (
    code VARCHAR(3) PRIMARY KEY, -- 'USD'
    symbol VARCHAR(5),
    exchange_rate_to_usd DECIMAL(10,4)
);

-- Index creation for performance
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_inventory_variant ON inventory_levels(variant_id);
CREATE INDEX idx_events_customer ON screen_views(session_id);
