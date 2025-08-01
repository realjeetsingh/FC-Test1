-- Sample seed data for FashionCraft

-- Insert sample users (passwords are hashed for 'password123')
INSERT INTO users (username, email, password_hash, first_name, last_name, bio, reward_points) VALUES
('designer_sarah', 'sarah@example.com', '$2b$10$6xPdkH4OfF6wVrR8y4hKhOJF.JyGbwVs8Jkdx9LjHn2Gk5SxaS8L2', 'Sarah', 'Johnson', 'Fashion designer with 5 years of experience in sustainable fashion.', 1500),
('creative_mike', 'mike@example.com', '$2b$10$6xPdkH4OfF6wVrR8y4hKhOJF.JyGbwVs8Jkdx9LjHn2Gk5SxaS8L2', 'Mike', 'Chen', 'Digital artist exploring the intersection of technology and fashion.', 2300),
('fashionista_emma', 'emma@example.com', '$2b$10$6xPdkH4OfF6wVrR8y4hKhOJF.JyGbwVs8Jkdx9LjHn2Gk5SxaS8L2', 'Emma', 'Rodriguez', 'Fashion enthusiast and pattern maker.', 800);

-- Insert some sample designs
INSERT INTO designs (user_id, title, description, type, design_data, estimated_cost, is_template, is_public, price) VALUES
((SELECT id FROM users WHERE username = 'designer_sarah'), 'Casual Summer Dress', 'A light and breezy summer dress perfect for casual outings', 'template', '{"version":"5.2.4","objects":[]}', 45.99, true, true, 65.99),
((SELECT id FROM users WHERE username = 'creative_mike'), 'Modern Blazer', 'Contemporary blazer with clean lines and modern fit', 'template', '{"version":"5.2.4","objects":[]}', 89.99, true, true, 129.99),
((SELECT id FROM users WHERE username = 'fashionista_emma'), 'Bohemian Skirt', 'Flowy maxi skirt with bohemian patterns', 'custom', '{"version":"5.2.4","objects":[]}', 35.99, false, true, 55.99);
