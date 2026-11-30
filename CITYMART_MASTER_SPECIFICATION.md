# CITYMART — MASTER SPECIFICATION & ARCHITECTURE BLUEPRINT

> **Target**: Any AI Agent, Developer, or Designer building the **CityMart** mobile application.
> **Platforms**: React Native (iOS & Android) — Single Codebase.
> **Database**: Neon Serverless PostgreSQL.
> **Design Philosophy**: Apple iOS Human Interface Guidelines (clean, airy, cards, micro-interactions, squircle corners, glassmorphism accents, haptics).

---

## 1. PRODUCT OVERVIEW & VISION

**CityMart** is an all-in-one local commerce and community super-app connecting neighborhood shoppers, retail shopkeepers, supermarkets (DMart, BigBazaar, Reliance Smart, Easyday), B2B wholesale dealers, and local job seekers within any city.

### The Problem It Solves:
1. **Hyperlocal Discovery**: Shoppers do not know what discounts, deals, or items are available in nearby markets right now without physically going store-to-store.
2. **Merchant Enablement**: Neighborhood shopkeepers lack a frictionless, low-cost platform to post 'Today\'s Deal', offer local home delivery within a customizable radius (e.g. 1-10 km), manage staff attendance & advance salary, and buy bulk goods from city dealers without leaving their shop.
3. **Market Job Opportunities**: Local market jobs (cleaners, helpers, salesmen, cashiers) are posted on shop windows with paper notices.
4. **Scattered Services**: Finding reliable local plumbers, electricians, or doctors usually involves calling multiple contacts.

---

## 2. THE 4 USER PERSONAS & ACCESS MODEL

| Persona | Description | Login Requirement | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **1. Guest (Shopper / Public)** | Any citizen in the city looking for products, deals, jobs, or contacts. | **NO login required** to browse, search, view deals, or view directory. | • Auto-detect city & nearby markets<br>• Search broad category or exact product<br>• Filter by Big Stores vs Small Retailers<br>• View 'Today Deal' and 'Weekly Sale'<br>• Book for Pickup or Home Delivery (OTP required only at checkout)<br>• Search free city phonebook (Doctors, Plumbers, etc.) |
| **2. Business (Shopkeeper / Merchant)** | Local shop owners, boutique owners, supermarkets, or service sellers. | **Mobile OTP** + 15-Day Profile Completion Rule. | • Create Store Profile & upload shop/product photos<br>• Post 'Today Deal' & 'Weekly Sale'<br>• Configure delivery radius (km) & delivery charges<br>• View Store Analytics (Visitors, Calls, Bookings, Revenue)<br>• Manage Staff (Mini-HR: Attendance, Leaves, Salary, Advance cash)<br>• Buy Monetization add-ons (Top 10 listing, Hero Ads, Push blasts) |
| **3. Dealer (B2B Wholesaler)** | Wholesalers & bulk distributors supplying to city shops. | **Mobile OTP** + Business Verification. | • List wholesale products & bulk minimum order quantities (MOQ)<br>• Connect directly with verified shopkeepers<br>• Zero public retail leakage (only visible to Business users) |
| **4. Job Seeker (Market Labor / Staff)** | Workers looking for local market employment. | **Mobile OTP** at 1-click apply. | • View market job postings (Salesman, Cleaner, Helper, Billing)<br>• View salary, duty timing, and monthly salary payout date<br>• 1-tap quick application with phone number and experience |

### Strict Profile Completion Rule (Business Accounts):
- When a shopkeeper registers via Mobile OTP, a **15-Day grace countdown** begins.
- Required fields: Business Name, Category, Address, Delivery Settings, Contact Numbers, Photos.
- An in-app persistent banner displays: *'Profile X% complete — 12 days remaining before account deactivation'*.
- If uncompleted after 15 days, the store is archived/queued for deletion to maintain catalog quality.

---

## 3. CORE MODULES & USER FLOWS

### Module 1: Location & Hyperlocal Market Discovery
- **Auto-Detection**: On launch, the app asks for GPS permission and detects the current city/market area.
- **Manual City Picker**: Allows manual search across cities (e.g. Rohtak, Jaipur, Indore, Meerut, Delhi NCR, etc.).
- **Market Cards**: Displays major bazaars/mandis/shopping complexes in that city (e.g., 'Model Town Market', 'Main Cloth Market', 'Railway Road Bazaar').

### Module 2: Smart Search Engine (Dual-Search)
- **Category Query**: e.g., *'Men\'s Formal Shirts'*, *'Groceries'*, *'Bridal Lehengas'*.
- **Exact SKU / Product Query**: e.g., *'Bajaj Almond Drops Hair Oil 200ml'*, *'Fortune Sunlite Oil 1L'*.
- **Comparison Engine**: Returns all nearby stores stocking the item, highlighting best price deals, distance in kilometers, and store type (Big Store vs Small Shop).

### Module 3: Deals & Flash Sales Hub
- **Tabs**: [Today\'s Deals] | [Weekly Sales] | [Clearance Offers]
- **Deal Card Features**:
  - Store Name & distance badge (e.g., 1.2 km away)
  - Original MRP vs Discounted Deal Price (e.g., ₹240 ~~₹320~~ 25% OFF)
  - Delivery badge: Pickup Available or Home Delivery (3 km)
  - Countdown timer: Expires in 4 hrs 20 mins
- **Booking Flow**: User taps 'Book Deal' -> Selects 'Self Pickup' or 'Home Delivery' -> Enters Delivery Address (if delivery) -> Mobile OTP (if guest) -> Order Confirmed with Shopkeeper.

### Module 4: Delivery Radius & Cost Engine
- Shopkeepers can toggle delivery:
  - Delivery Enabled: [ON / OFF]
  - Max Distance: Slider (1 km to 15 km)
  - Delivery Charges: Fixed fee (e.g., ₹30)
  - Free Delivery Rule: Free for orders above ₹X or free for first-time customers.
- If a customer\'s location exceeds the store\'s radius, home delivery is automatically disabled with a note: *'Self-Pickup Only (Beyond 5 km delivery radius)'*.

### Module 5: Merchant Staff / HR-Lite Management
- Designed for small shopkeepers who struggle with register books:
  - **Employee Profiles**: Name, photo, role (helper, salesman, cleaner), phone, ID document photo (Aadhar/Voter ID).
  - **Daily Attendance Calendar**: One-tap toggles (Present / Absent / Half Day / Leave).
  - **Payroll & Advance Cash**: Record daily or monthly wage, record advance cash given, automatic monthly deduction calculation.

### Module 6: Market Job Board
- Job listings strictly tailored for retail market needs.
- Fields: Job Title, Role Category, Salary Amount, Duty Hours, Salary Date (e.g., 5th of every month), Qualifications.
- Fast 1-tap application for candidates.

### Module 7: B2B Dealer Wholesale Network
- Dedicated hub where wholesalers post catalog & minimum order quantities.
- Visible only when logged in with a **Business** account.
- Direct call/WhatsApp RFQ (Request for Quote).

### Module 8: City Yellow Pages / Phonebook (100% Free)
- Public community directory: Doctors, Electricians, Plumbers, Mechanics, Technicians, Emergency contacts, Labor.
- Anyone can submit their business or skill listing for free.
- One-tap phone call or WhatsApp message.

### Module 9: Monetization & Revenue Model
1. **Top 10 Listing Boost**: Shopkeepers pay a monthly fee to rank in the top 10 positions for their city/category.
2. **Sponsored Hero Banners**: Premium carousel banners on the home screen.
3. **Targeted City Broadcast Push**: Merchants pay to send an in-app deal notification to users in their city.
4. **Catalog Storage Upgrades**: Free quota of 10 photos; premium tiers for unlimited product photos.

---

## 4. DATABASE SCHEMA (NEON POSTGRESQL)

`sql
-- Users & Roles
CREATE TYPE user_role AS ENUM ('guest', 'business', 'dealer', 'job_seeker');
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'ready_for_pickup', 'out_for_delivery', 'delivered', 'cancelled');
CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'half_day', 'paid_leave');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone VARCHAR(15) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    role user_role DEFAULT 'guest',
    avatar_url TEXT,
    city_id UUID,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE cities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6),
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE markets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    area_name VARCHAR(150),
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6)
);

CREATE TABLE stores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    market_id UUID REFERENCES markets(id),
    name VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    store_type VARCHAR(50) NOT NULL, -- 'retail', 'dmart', 'big_bazaar', 'boutique', 'dealer'
    description TEXT,
    logo_url TEXT,
    banner_urls TEXT[],
    address TEXT NOT NULL,
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6),
    contact_phone VARCHAR(15),
    whatsapp_number VARCHAR(15),
    is_delivery_enabled BOOLEAN DEFAULT FALSE,
    max_delivery_radius_km DECIMAL(4,1) DEFAULT 5.0,
    delivery_fee DECIMAL(10,2) DEFAULT 0.0,
    free_delivery_threshold DECIMAL(10,2),
    is_profile_completed BOOLEAN DEFAULT FALSE,
    profile_deadline TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '15 days'),
    is_sponsored BOOLEAN DEFAULT FALSE,
    sponsored_rank INT DEFAULT 999,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE deals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    original_price DECIMAL(10,2) NOT NULL,
    discounted_price DECIMAL(10,2) NOT NULL,
    deal_type VARCHAR(50) DEFAULT 'today_deal', -- 'today_deal', 'weekly_sale', 'clearance'
    image_url TEXT,
    start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    end_date TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    store_id UUID REFERENCES stores(id),
    deal_id UUID REFERENCES deals(id),
    delivery_type VARCHAR(20) NOT NULL, -- 'pickup' or 'delivery'
    delivery_address TEXT,
    status order_status DEFAULT 'pending',
    total_amount DECIMAL(10,2) NOT NULL,
    delivery_fee DECIMAL(10,2) DEFAULT 0.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE staff_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
    full_name VARCHAR(100) NOT NULL,
    role_title VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    photo_url TEXT,
    id_proof_url TEXT,
    monthly_salary DECIMAL(10,2),
    daily_wage DECIMAL(10,2),
    joining_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE staff_attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID REFERENCES staff_members(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    status attendance_status DEFAULT 'present',
    advance_taken DECIMAL(10,2) DEFAULT 0.0,
    notes TEXT,
    UNIQUE(staff_id, date)
);

CREATE TABLE job_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    role_category VARCHAR(100) NOT NULL, -- 'salesman', 'cleaner', 'helper', 'billing'
    qualification VARCHAR(100),
    duty_hours VARCHAR(100),
    salary_amount DECIMAL(10,2) NOT NULL,
    salary_payout_date VARCHAR(50),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE job_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID REFERENCES job_posts(id) ON DELETE CASCADE,
    applicant_name VARCHAR(100) NOT NULL,
    applicant_phone VARCHAR(15) NOT NULL,
    experience_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE city_phonebook (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
    service_name VARCHAR(150) NOT NULL,
    contact_person VARCHAR(100),
    category VARCHAR(100) NOT NULL, -- 'doctor', 'plumber', 'electrician', 'mechanic', 'carpenter'
    phone_number VARCHAR(15) NOT NULL,
    whatsapp_number VARCHAR(15),
    address TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
`
