-- Roxiler Store Rating Platform - PostgreSQL schema

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,          -- bcrypt hash
  address VARCHAR(400),
  role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN', 'NORMAL', 'STORE_OWNER')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stores (
  id SERIAL PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  email VARCHAR(255),
  address VARCHAR(400),
  owner_id INTEGER REFERENCES users(id) ON DELETE SET NULL, -- links to a STORE_OWNER user
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ratings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  store_id INTEGER NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE (user_id, store_id) -- one rating per user per store; "modify rating" = update this row
);

-- Demo accounts so the app is fully clickable the moment it's set up.
-- Passwords (bcrypt hashes below, 10 rounds):
--   admin@roxiler.com    / Admin@1234
--   owner1@example.com   / Owner@123
--   amit@example.com     / Amit@1234
INSERT INTO users (name, email, password, address, role) VALUES
  ('System Administrator Account', 'admin@roxiler.com',
   '$2a$10$EtY97yibAWuKenelJLB2NO.1yvSdSqN90aiwsJlc/LRtr7SwnfWgm',
   'Head Office, Pune', 'ADMIN'),
  ('Rohan Store Owner Account XX', 'owner1@example.com',
   '$2a$10$0dHFJV4mmo4d.j.GxBfdne5H9.EUBQiXwdVdZH6kHek./7DJ3WlIe',
   'FC Road, Pune', 'STORE_OWNER'),
  ('Amit Normal User Testing Name', 'amit@example.com',
   '$2a$10$AQshR2G87acoJZnBQvirNuqv4RD.ZXPmNSd4EnMBEAdVnCt/DXSVe',
   'Kothrud, Pune', 'NORMAL')
ON CONFLICT (email) DO NOTHING;

-- A demo store linked to the demo Store Owner, plus one sample rating
-- from the demo Normal User, so every dashboard has real data to show.
INSERT INTO stores (name, email, address, owner_id)
SELECT 'Pune Book Store', 'store1@example.com', 'JM Road, Pune', id
FROM users WHERE email = 'owner1@example.com'
ON CONFLICT DO NOTHING;

INSERT INTO ratings (user_id, store_id, rating)
SELECT u.id, s.id, 4
FROM users u, stores s
WHERE u.email = 'amit@example.com' AND s.name = 'Pune Book Store'
ON CONFLICT (user_id, store_id) DO NOTHING;
