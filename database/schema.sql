-- FashionCraft Database Schema
-- PostgreSQL Database Setup

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url TEXT,
    bio TEXT,
    website_url TEXT,
    location VARCHAR(255),
    phone VARCHAR(20),
    date_of_birth DATE,
    gender VARCHAR(20),
    reward_points INTEGER DEFAULT 0,
    total_earnings DECIMAL(10,2) DEFAULT 0.00,
    is_verified BOOLEAN DEFAULT FALSE,
    is_premium BOOLEAN DEFAULT FALSE,
    role VARCHAR(20) DEFAULT 'user',
    status VARCHAR(20) DEFAULT 'active',
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User addresses
CREATE TABLE user_addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(20) DEFAULT 'shipping', -- shipping, billing
    is_default BOOLEAN DEFAULT FALSE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    company VARCHAR(255),
    address_line1 VARCHAR(255) NOT NULL,
    address_line2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories for materials and products
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id),
    image_url TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Materials library
CREATE TABLE materials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id),
    type VARCHAR(50) NOT NULL, -- fabric, thread, button, zipper, etc.
    color VARCHAR(50),
    pattern VARCHAR(100),
    texture VARCHAR(100),
    weight DECIMAL(5,2), -- in grams per square meter
    composition TEXT, -- cotton 100%, polyester 80% cotton 20%, etc.
    care_instructions TEXT,
    price_per_unit DECIMAL(8,2) NOT NULL,
    unit VARCHAR(20) DEFAULT 'yard', -- yard, meter, piece, etc.
    stock_quantity INTEGER DEFAULT 0,
    image_url TEXT,
    thumbnail_url TEXT,
    fabric_swatch_url TEXT,
    sustainability_rating INTEGER, -- 1-10 scale
    supplier_info JSONB,
    properties JSONB, -- stretch, breathability, etc.
    is_premium BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Design templates and user designs
CREATE TABLE designs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id),
    type VARCHAR(50) NOT NULL, -- template, custom, collaborative
    design_data JSONB NOT NULL, -- Fabric.js JSON data
    preview_image_url TEXT,
    thumbnail_url TEXT,
    materials_used JSONB, -- array of material IDs and quantities
    estimated_cost DECIMAL(10,2),
    difficulty_level INTEGER DEFAULT 1, -- 1-5 scale
    completion_time INTEGER, -- in minutes
    size_chart JSONB,
    measurements_required JSONB,
    tags TEXT[], -- array of tags for search
    is_template BOOLEAN DEFAULT FALSE,
    is_public BOOLEAN DEFAULT TRUE,
    is_sellable BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    price DECIMAL(10,2),
    license_type VARCHAR(50) DEFAULT 'standard', -- standard, premium, exclusive
    views_count INTEGER DEFAULT 0,
    likes_count INTEGER DEFAULT 0,
    forks_count INTEGER DEFAULT 0,
    downloads_count INTEGER DEFAULT 0,
    rating_average DECIMAL(3,2) DEFAULT 0.00,
    rating_count INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'draft', -- draft, published, archived
    published_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Design components (for modular design system)
CREATE TABLE design_components (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL, -- sleeve, collar, pocket, button, etc.
    category VARCHAR(100),
    component_data JSONB NOT NULL,
    preview_image_url TEXT,
    is_public BOOLEAN DEFAULT TRUE,
    tags TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Design likes
CREATE TABLE design_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, design_id)
);

-- Design forks (when someone remixes a design)
CREATE TABLE design_forks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    original_design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
    forked_design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Design ratings and reviews
CREATE TABLE design_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    images JSONB, -- array of image URLs
    is_verified_purchase BOOLEAN DEFAULT FALSE,
    helpful_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(design_id, user_id)
);

-- Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, production, shipped, delivered, cancelled
    total_amount DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    shipping_amount DECIMAL(10,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'USD',
    payment_status VARCHAR(50) DEFAULT 'pending',
    payment_method VARCHAR(50),
    payment_id VARCHAR(255),
    shipping_address JSONB NOT NULL,
    billing_address JSONB NOT NULL,
    notes TEXT,
    tracking_number VARCHAR(255),
    shipped_at TIMESTAMP,
    delivered_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    design_id UUID REFERENCES designs(id),
    item_type VARCHAR(50) NOT NULL, -- design, material, component
    name VARCHAR(255) NOT NULL,
    description TEXT,
    quantity INTEGER NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    customization_data JSONB, -- size, color, material selections
    production_notes TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reward transactions
CREATE TABLE reward_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- earned, spent, bonus, referral
    amount INTEGER NOT NULL, -- can be negative for spending
    description TEXT NOT NULL,
    reference_id UUID, -- could reference order, design, etc.
    reference_type VARCHAR(50), -- order, design_sale, referral, etc.
    balance_after INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User follows (for community features)
CREATE TABLE user_follows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
    following_id UUID REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(follower_id, following_id)
);

-- Design collections
CREATE TABLE collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    is_public BOOLEAN DEFAULT TRUE,
    cover_image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Collection items
CREATE TABLE collection_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    collection_id UUID REFERENCES collections(id) ON DELETE CASCADE,
    design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(collection_id, design_id)
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- like, follow, order, comment, etc.
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB, -- additional data for the notification
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_designs_user_id ON designs(user_id);
CREATE INDEX idx_designs_category_id ON designs(category_id);
CREATE INDEX idx_designs_status ON designs(status);
CREATE INDEX idx_designs_is_public ON designs(is_public);
CREATE INDEX idx_designs_created_at ON designs(created_at DESC);
CREATE INDEX idx_materials_category_id ON materials(category_id);
CREATE INDEX idx_materials_type ON materials(type);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_design_likes_design_id ON design_likes(design_id);
CREATE INDEX idx_design_likes_user_id ON design_likes(user_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

-- Insert some sample categories
INSERT INTO categories (name, slug, description) VALUES
('Tops', 'tops', 'Shirts, blouses, t-shirts, and other upper body garments'),
('Bottoms', 'bottoms', 'Pants, jeans, skirts, shorts, and other lower body garments'),
('Dresses', 'dresses', 'One-piece garments and dress styles'),
('Outerwear', 'outerwear', 'Jackets, coats, blazers, and outdoor clothing'),
('Accessories', 'accessories', 'Bags, scarves, hats, jewelry, and other fashion accessories'),
('Footwear', 'footwear', 'Shoes, boots, sandals, and other footwear'),
('Fabrics', 'fabrics', 'Base materials for clothing construction'),
('Trims', 'trims', 'Buttons, zippers, ribbons, and decorative elements');

-- Insert some sample materials
INSERT INTO materials (name, description, type, color, price_per_unit, image_url) VALUES
('Cotton Canvas', 'Heavy-duty cotton fabric perfect for structured garments', 'fabric', 'Natural', 12.99, '/images/materials/cotton-canvas.jpg'),
('Silk Charmeuse', 'Luxurious silk with a glossy finish', 'fabric', 'Ivory', 45.99, '/images/materials/silk-charmeuse.jpg'),
('Denim', 'Classic blue denim fabric', 'fabric', 'Blue', 18.99, '/images/materials/denim.jpg'),
('Lace Trim', 'Delicate floral lace for decoration', 'trim', 'White', 8.99, '/images/materials/lace-trim.jpg'),
('Metal Buttons', 'Set of 6 silver metal buttons', 'button', 'Silver', 5.99, '/images/materials/metal-buttons.jpg'),
('YKK Zipper', 'High-quality invisible zipper', 'zipper', 'Black', 3.99, '/images/materials/ykk-zipper.jpg');
