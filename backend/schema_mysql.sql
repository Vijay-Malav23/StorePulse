-- StorePulse Store Rating Platform - MySQL Schema

CREATE DATABASE IF NOT EXISTS storepulse_db;
USE storepulse_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  address VARCHAR(400),
  role ENUM('ADMIN', 'NORMAL', 'STORE_OWNER') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  email VARCHAR(255),
  address VARCHAR(400),
  owner_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  store_id INT NOT NULL,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_store (user_id, store_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

-- Demo accounts (bcrypt password hashes):
--   admin@storepulse.com    / Admin@1234
--   owner1@example.com      / Owner@123
--   amit@example.com        / Amit@1234
INSERT IGNORE INTO users (name, email, password, address, role) VALUES
  ('System Administrator Account', 'admin@storepulse.com',
   '$2a$10$EtY97yibAWuKenelJLB2NO.1yvSdSqN90aiwsJlc/LRtr7SwnfWgm',
   'Head Office, Pune', 'ADMIN'),
  ('Rohan Store Owner Account XX', 'owner1@example.com',
   '$2a$10$0dHFJV4mmo4d.j.GxBfdne5H9.EUBQiXwdVdZH6kHek./7DJ3WlIe',
   'FC Road, Pune', 'STORE_OWNER'),
  ('Amit Normal User Testing Name', 'amit@example.com',
   '$2a$10$AQshR2G87acoJZnBQvirNuqv4RD.ZXPmNSd4EnMBEAdVnCt/DXSVe',
   'Kothrud, Pune', 'NORMAL');

-- Demo store linked to Store Owner, plus sample rating
INSERT IGNORE INTO stores (name, email, address, owner_id)
SELECT 'Pune Book Store', 'store1@example.com', 'JM Road, Pune', id
FROM users WHERE email = 'owner1@example.com';

INSERT IGNORE INTO ratings (user_id, store_id, rating)
SELECT u.id, s.id, 4
FROM users u, stores s
WHERE u.email = 'amit@example.com' AND s.name = 'Pune Book Store';
