-- CREATORPORT SUPABASE POSTGRESQL SCHEMA
-- Execute this script in your Supabase SQL Editor to initialize the database tables & RLS security rules.

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  bio TEXT DEFAULT '',
  category TEXT DEFAULT 'Creator',
  avatar_url TEXT DEFAULT '',
  whatsapp_number TEXT DEFAULT '',
  location TEXT DEFAULT '',
  website TEXT DEFAULT '',
  verified BOOLEAN DEFAULT FALSE,
  social_links JSONB DEFAULT '{}'::jsonb,
  theme JSONB DEFAULT '{
    "mode": "light",
    "primaryColor": "#2563EB",
    "accentColor": "#0D9488",
    "backgroundColor": "#FFFFFF",
    "textColor": "#0F172A",
    "buttonStyle": "soft",
    "fontFamily": "jakarta",
    "backgroundStyle": "solid"
  }'::jsonb,
  is_public BOOLEAN DEFAULT TRUE,
  search_indexable BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Links Table
CREATE TABLE IF NOT EXISTS public.links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  icon_name TEXT DEFAULT 'link',
  thumbnail_url TEXT DEFAULT '',
  enabled BOOLEAN DEFAULT TRUE,
  clicks_count INT DEFAULT 0,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  currency TEXT DEFAULT 'INR',
  product_type TEXT DEFAULT 'Ebook',
  category TEXT DEFAULT 'General',
  image_url TEXT DEFAULT '',
  file_url TEXT DEFAULT '',
  featured BOOLEAN DEFAULT FALSE,
  active BOOLEAN DEFAULT TRUE,
  views_count INT DEFAULT 0,
  buy_clicks_count INT DEFAULT 0,
  orders_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  product_price NUMERIC(10,2) NOT NULL,
  quantity INT DEFAULT 1,
  total_amount NUMERIC(10,2) NOT NULL,
  customer_name TEXT NOT NULL,
  customer_whatsapp TEXT NOT NULL,
  customer_email TEXT DEFAULT '',
  customer_note TEXT DEFAULT '',
  status TEXT DEFAULT 'New',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Customers Table
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT DEFAULT '',
  total_orders INT DEFAULT 1,
  total_spent NUMERIC(10,2) DEFAULT 0.00,
  last_order_date TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(profile_id, whatsapp)
);

-- 7. Analytics Events Table
CREATE TABLE IF NOT EXISTS public.analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  target_id TEXT DEFAULT '',
  target_name TEXT DEFAULT '',
  referrer TEXT DEFAULT '',
  device TEXT DEFAULT 'mobile',
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES for optimal search & query performance
CREATE INDEX IF NOT EXISTS idx_profiles_username ON public.profiles(username);
CREATE INDEX IF NOT EXISTS idx_links_profile_id ON public.links(profile_id);
CREATE INDEX IF NOT EXISTS idx_products_profile_id ON public.products(profile_id);
CREATE INDEX IF NOT EXISTS idx_orders_profile_id ON public.orders(profile_id);
CREATE INDEX IF NOT EXISTS idx_analytics_profile_id ON public.analytics_events(profile_id);

-- ROW LEVEL SECURITY (RLS) RULES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

-- Public profiles read policy
CREATE POLICY "Public profiles are readable by everyone"
  ON public.profiles FOR SELECT USING (is_public = TRUE);

-- Profile owner full access
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR ALL USING (auth.uid() = user_id);

-- Public items readable
CREATE POLICY "Links readable by anyone" ON public.links FOR SELECT USING (TRUE);
CREATE POLICY "Products readable by anyone" ON public.products FOR SELECT USING (TRUE);

-- Owner manage links & products
CREATE POLICY "Owner manage links" ON public.links FOR ALL USING (
  profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
);
CREATE POLICY "Owner manage products" ON public.products FOR ALL USING (
  profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
);

-- Anyone can place orders
CREATE POLICY "Anyone can insert orders" ON public.orders FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Owner manage orders" ON public.orders FOR ALL USING (
  profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
);

-- Storage buckets setup script:
-- In Supabase Dashboard -> Storage -> Create two buckets:
-- 1. 'public-avatars' (Public)
-- 2. 'product-media' (Public)
-- 3. 'private-downloads' (Private)
