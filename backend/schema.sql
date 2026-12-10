CREATE DATABASE IF NOT EXISTS gramseva_db;
USE gramseva_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(150) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'professional', 'coordinator', 'shop', 'admin') NOT NULL DEFAULT 'customer',
  village_id VARCHAR(20) DEFAULT 'v1',
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS villages (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  name_te VARCHAR(100),
  district VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  pin_code VARCHAR(10) NOT NULL,
  cluster_id VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS service_categories (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  name_te VARCHAR(120),
  icon VARCHAR(40),
  description TEXT
);

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id VARCHAR(40) NOT NULL,
  name VARCHAR(150) NOT NULL,
  name_te VARCHAR(150),
  base_price INT NOT NULL,
  estimated_duration VARCHAR(50),
  requires_certification BOOLEAN DEFAULT FALSE,
  is_popular BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES service_categories(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookings (
  id VARCHAR(30) PRIMARY KEY,
  customer_id INT,
  customer_name VARCHAR(120) NOT NULL,
  professional_id INT,
  service_id INT,
  service_name VARCHAR(150) NOT NULL,
  village_id VARCHAR(20) NOT NULL,
  address TEXT NOT NULL,
  route_status VARCHAR(40) DEFAULT 'Accessible',
  accessibility_note TEXT,
  scheduled_date DATE NOT NULL,
  scheduled_slot VARCHAR(50) NOT NULL,
  status VARCHAR(40) DEFAULT 'Searching',
  total_amount INT NOT NULL,
  payment_method VARCHAR(20) NOT NULL,
  payment_status VARCHAR(20) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_bookings_village (village_id),
  INDEX idx_bookings_status (status)
);

CREATE TABLE IF NOT EXISTS complaints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ticket_number VARCHAR(30) NOT NULL UNIQUE,
  booking_id VARCHAR(30),
  customer_name VARCHAR(120) NOT NULL,
  issue_type VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('Open', 'In Review', 'Resolved') DEFAULT 'Open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS path_accessibility_reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  village_id VARCHAR(20) NOT NULL,
  landmark VARCHAR(150) NOT NULL,
  nearest_meeting_point VARCHAR(150),
  route_status VARCHAR(40) NOT NULL,
  description TEXT NOT NULL,
  reported_by VARCHAR(100) NOT NULL,
  confirmed_count INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
