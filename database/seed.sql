USE findbabynames;

-- Admin user (password: Admin@123)
INSERT INTO users (email, password_hash, name, phone, role) VALUES
('admin@findbabynames.online', '$2b$12$7kOBaUmOxzzCHfQ.KKzw/OYnbZMuiF9hOQF8YnAwIF/F1ss2TBVJu', 'Admin', '+919876543210', 'admin');

-- Packages
INSERT INTO packages (slug, name, description, price_paise, features, is_popular, sort_order) VALUES
('discover', 'Discover', 'Perfect for parents who want to explore a wide range of beautiful names.', 59900, 
 '["2000+ curated baby names", "Meaning & origin for each name", "Filter by starting letter", "Gender-specific collections", "PDF name list delivered in 24 hours"]', 
 FALSE, 1),
('personalize', 'Personalize', 'Our most popular package with curated recommendations tailored to your family.', 149900,
 '["40 hand-picked names for your baby", "Parent name combination analysis", "Numerology compatibility", "Rashi (zodiac) alignment", "Detailed meaning & significance", "Delivered in 48 hours"]',
 TRUE, 2),
('complete', 'Complete', 'The ultimate naming experience with full Vedic guidance and expert consultation.', 299900,
 '["Everything in Personalize", "Full Kundali (birth chart) analysis", "30-minute expert consultation", "3 revision rounds", "Rare & unique name suggestions", "Lifetime name change guidance", "Delivered in 72 hours"]',
 FALSE, 3);

-- Add-ons
INSERT INTO addons (slug, name, description, price_paise, sort_order) VALUES
('rare-names', 'Rare Name Collection', 'Exclusive collection of 50 rare and unique names not found in standard lists.', 49900, 1),
('nicknames', 'Nickname Suggestions', '10 creative nickname options for your top 5 favorite names.', 29900, 2),
('kundali', 'Personalized Kundali', 'Detailed birth chart analysis with planetary positions and naming guidance.', 99900, 3),
('audio-story', 'Audio Name Story', 'Beautiful audio narration of your chosen name''s meaning and significance.', 39900, 4);
