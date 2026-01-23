# Mock Database Schema Context: Clothing Brand (Online & Offline)

This document defines the database schema for a fictional clothing brand "FashionForward" with both online (web/mobile) and offline (retail stores) operations. The schema is designed to support customer identity resolution, campaigns, sales, and inventory.

## Domain Overview
- **Business Type**: Omni-channel Clothing Retailer
- **Channels**: E-commerce Website, Mobile App (iOS/Android), Physical Retail Stores (POS)
- **Geography**: USA (Multiple states/locations)
- **Key Features**: Loyalty program, targeted marketing campaigns, unified inventory, payment processing.

## Table List Summary (52 Tables)

### 1. Customer Core & Identity
Centralized customer profiles merging online and offline identities.

- **`customers`**: Main record for a human customer. (UUID, CreatedAt, LeadSource)
- **`users`**: Authentication credentials for online accounts (1:1 or 1:0 with customers).
- **`customer_profiles`**: Extended demographics (DOB, Gender, Size Preferences).
- **`identity_map`**: Resolution table linking various keys (Email, Phone, DeviceID, CookieID) to a `customer_id`.
- **`customer_addresses`**: Shipping/Billing addresses.
- **`customer_phones`**: Verified and unverified phone numbers.
- **`customer_emails`**: Verified and unverified email addresses.
- **`social_accounts`**: Oauth links (Google, Facebook, Apple).

### 2. Retail & Physical Locations
Managing the brick-and-mortar footprint.

- **`retail_stores`**: Physical store locations, hours, and metadata.
- **`store_zones`**: Sections within a store (Men's, Women's, Clearance) for beacon analytics.
- **`employees`**: Store associates and corporate users.
- **`pos_terminals`**: Register devices in stores.
- **`pos_sessions`**: Cashier shifts/drawers (Open/Close amounts).
- **`store_traffic`**: Footfall data (from counters/cameras).

### 3. Products & Inventory
Catalog and stock management across all locations.

- **`products`**: Base product definitions (Name, Description, Base Price).
- **`categories`**: Taxonomy (Men, Women, Accessories, Summer, Winter).
- **`product_categories`**: Many-to-many link.
- **`collections`**: Marketing groupings (e.g., "Summer 2025 Drop").
- **`variants`**: Specific SKUs (Size, Color, Material).
- **`product_images`**: Media assets.
- **`inventory_levels`**: Stock count per Variant per Location (Store/Warehouse).
- **`warehouses`**: Fulfillment centers.
- **`suppliers`**: Manufacturing partners.
- **`inventory_transactions`**: Audit trail of stock movement (Restock, Sale, Shrinkage).

### 4. Orders & Sales (Omni-channel)
Unified transaction log.

- **`orders`**: Header for sales (Web, App, or POS).
- **`order_items`**: Line items for orders.
- **`carts`**: Active online shopping carts.
- **`cart_items`**: Items in carts.
- **`transactions`**: Payment capture attempts and successes.
- **`payment_methods`**: Tokenized cards (Stripe/Adyen tokens) for potential reuse.
- **`invoices`**: Generated bills for B2B or high-value orders.
- **`returns`**: RMA requests and processing.
- **`refunds`**: Money returned to customers.
- **`discounts`**: Applied discount codes per order.

### 5. Mobile App & Digital Behavior
Tracking digital footprint.

- **`mobile_devices`**: Installed app instances (Push Tokens, OS, Model).
- **`app_sessions`**: Usage sessions.
- **`screen_views`**: Analytics event stream.
- **`wishlists`**: Saved items.
- **`wishlist_items`**: Items within wishlists.
- **`search_history`**: Keywords searched by users.
- **`recently_viewed`**: Clickstream history for recommendation engine.

### 6. Marketing & Campaigns
Campaign management and engagement.

- **`campaigns`**: High-level marketing initiatives (e.g., "Black Friday 2025").
- **`segments`**: Defined audiences (SQL rules or static lists).
- **`segment_members`**: Customers currently in a segment.
- **`coupons`**: Discount codes (Generic or Unique).
- **`coupon_redemptions`**: Usage log to prevent abuse.
- **`email_campaigns`**: Specific email blasts.
- **`sms_campaigns`**: Text message blasts.
- **`push_notifications`**: App pushes.
- **`interaction_logs`**: Opens, Clicks, Conversions attribution.

### 7. Loyalty Program
Retention mechanics.

- **`loyalty_programs`**: Definitions of rules/tiers.
- **`loyalty_tiers`**: Levels (Bronze, Silver, Gold).
- **`loyalty_ledger`**: Point transactions (+Earn, -Burn).
- **`customer_rewards`**: Vouchers issued from points.

### 8. Meta & Reference
- **`tax_rates`**: Sales tax by Zip/State.
- **`geo_regions`**: States/Provinces.
- **`currencies`**: Supported currencies.

---

## Detailed Schema Definitions (Selected Key Tables)

### `customers`
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Primary Key |
| `created_at` | Timestamp | |
| `first_name` | VARCHAR | |
| `last_name` | VARCHAR | |
| `lifetime_value` | DECIMAL | Aggregated spend |
| `last_order_date` | DATE | |
| `primary_store_id` | UUID | Preferred physical store |

### `inventory_levels`
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | PK |
| `variant_id` | UUID | FK to variants |
| `location_id` | UUID | FK to retail_stores or warehouses |
| `quantity_on_hand` | INT | Physical count |
| `quantity_reserved` | INT | Locked in active carts/orders |
| `updated_at` | Timestamp | |

### `campaigns`
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | PK |
| `name` | VARCHAR | Internal name |
| `start_date` | TIMESTAMP | |
| `end_date` | TIMESTAMP | |
| `budget` | DECIMAL | |
| `status` | ENUM | Draft, Active, Completed |
| `channel` | ENUM | Email, SMS, Push, Social |

### `orders`
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | PK |
| `customer_id` | UUID | FK |
| `store_id` | UUID | Nullable (if online) |
| `channel` | ENUM | Web, App, POS |
| `status` | ENUM | Pending, Paid, Shipped, Delivered, Cancelled |
| `total_amount` | DECIMAL | |
| `tax_amount` | DECIMAL | |
| `shipping_address_id`| UUID | FK |

