import os
import random
import uuid
from datetime import datetime, timedelta
import psycopg2
from faker import Faker
import json

# Configuration
NUM_USERS = 5000
DB_HOST = "localhost"
DB_NAME = "marly_mock"
DB_USER = "postgres"
DB_PASS = "password"
DB_PORT = "5432"

# Initialize Faker
fake = Faker(['en_US'])

# Helper Ranges
SIZES_TOP = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
SIZES_BOTTOM = ['28', '30', '32', '34', '36', '38']
SHOES = [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0]
COLORS = ['Black', 'Navy', 'White', 'Beige', 'Red', 'Olive']
OS_TYPES = ['iOS', 'Android']
GENDERS = ['Male', 'Female', 'Non-binary']

def connect_db():
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            database=DB_NAME,
            user=DB_USER,
            password=DB_PASS,
            port=DB_PORT
        )
        return conn
    except Exception as e:
        print(f"Error connecting to DB: {e}")
        return None

def get_store_ids(cur):
    cur.execute("SELECT id, state FROM retail_stores")
    return cur.fetchall() # List of (id, state)

def generate_users(conn):
    cur = conn.cursor()
    stores = get_store_ids(cur)
    
    print(f"Generating {NUM_USERS} users...")
    
    for i in range(NUM_USERS):
        if i % 100 == 0:
            print(f"Progress: {i}/{NUM_USERS}")

        # 1. Basic Customer
        gender = random.choice(GENDERS)
        first_name = fake.first_name_male() if gender == 'Male' else fake.first_name_female()
        last_name = fake.last_name()
        email = f"{first_name.lower()}.{last_name.lower()}.{random.randint(1000,99999)}@example.com"
        phone = fake.phone_number()
        lead = random.choice(['Organic', 'Google_Ad', 'Facebook_Ad', 'Referral', 'InStore'])
        
        # Assign a primary store (bias towards local if possible, but random for now)
        primary_store = random.choice(stores)[0] if stores else None
        
        cur.execute("""
            INSERT INTO customers (first_name, last_name, email, phone, lead_source, primary_store_id)
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING id
        """, (first_name, last_name, email, phone, lead, primary_store))
        customer_id = cur.fetchone()[0]

        # 2. Profile
        dob = fake.date_of_birth(minimum_age=18, maximum_age=70)
        cur.execute("""
            INSERT INTO customer_profiles (customer_id, birth_date, gender, clothing_size_top, clothing_size_bottom, shoe_size, preferred_color)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (customer_id, dob, gender, random.choice(SIZES_TOP), random.choice(SIZES_BOTTOM), random.choice(SHOES), random.choice(COLORS)))

        # 3. Address (Make it somewhat realistic regarding State)
        # 80% chance of having an address
        if random.random() < 0.8:
            state_abbr = fake.state_abbr()
            cur.execute("""
                INSERT INTO customer_addresses (customer_id, line1, line2, city, state, zip_code, country)
                VALUES (%s, %s, %s, %s, %s, %s, 'US')
            """, (customer_id, fake.street_address(), fake.secondary_address(), fake.city(), state_abbr, fake.zipcode()))

        # 4. Mobile Device (50% chance)
        if random.random() < 0.5:
            os_type = random.choice(OS_TYPES)
            cur.execute("""
                INSERT INTO mobile_devices (customer_id, os_type, os_version, last_active)
                VALUES (%s, %s, %s, NOW())
            """, (customer_id, os_type, '15.0', ))

        # 5. Orders (Generate 0 to 5 past orders)
        num_orders = random.choices([0, 1, 2, 3, 5, 10], weights=[20, 30, 20, 15, 10, 5])[0]
        
        for _ in range(num_orders):
            # 60% offline, 40% online
            channel = 'pos' if random.random() < 0.6 else random.choice(['web', 'app'])
            store_id = primary_store if channel == 'pos' else None
            status = 'delivered'
            total = round(random.uniform(50, 500), 2)
            
            cur.execute("""
                INSERT INTO orders (customer_id, store_id, channel, status, total_amount, created_at)
                VALUES (%s, %s, %s, %s, %s, %s - INTERVAL '%s days')
            """, (customer_id, store_id, channel, status, total, datetime.now(), random.randint(1, 365)))
            
    conn.commit()
    cur.close()
    print("User generation complete.")

if __name__ == "__main__":
    conn = connect_db()
    if conn:
        generate_users(conn)
        conn.close()
    else:
        print("Could not connect to database. Make sure it is running.")
