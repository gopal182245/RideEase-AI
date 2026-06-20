-- RideEase AI — MySQL schema
DROP DATABASE IF EXISTS rideease;
CREATE DATABASE rideease CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rideease;

CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone         VARCHAR(32),
  role          ENUM('user','admin') NOT NULL DEFAULT 'user',
  avatar_url    VARCHAR(255),
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_role (role)
) ENGINE=InnoDB;

CREATE TABLE bikes (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  name            VARCHAR(150) NOT NULL,
  brand           VARCHAR(80)  NOT NULL,
  type            ENUM('bike','ebike','scooter') NOT NULL DEFAULT 'bike',
  category        VARCHAR(60)  NOT NULL DEFAULT 'city',
  price_per_hour  DECIMAL(10,2) NOT NULL,
  price_per_day   DECIMAL(10,2) NOT NULL,
  description     TEXT,
  image_url       VARCHAR(500),
  is_available    TINYINT(1) NOT NULL DEFAULT 1,
  rating          DECIMAL(2,1) NOT NULL DEFAULT 4.5,
  location        VARCHAR(120) NOT NULL DEFAULT 'Bengaluru',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_bikes_type (type),
  INDEX idx_bikes_avail (is_available),
  INDEX idx_bikes_location (location)
) ENGINE=InnoDB;

CREATE TABLE bookings (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT NOT NULL,
  bike_id      INT NOT NULL,
  start_date   DATETIME NOT NULL,
  end_date     DATETIME NOT NULL,
  hours        INT NOT NULL,
  total_cost   DECIMAL(10,2) NOT NULL,
  status       ENUM('active','completed','cancelled') NOT NULL DEFAULT 'active',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_bookings_bike FOREIGN KEY (bike_id) REFERENCES bikes(id) ON DELETE CASCADE,
  INDEX idx_bookings_user (user_id),
  INDEX idx_bookings_bike (bike_id),
  INDEX idx_bookings_status (status),
  INDEX idx_bookings_created (created_at)
) ENGINE=InnoDB;

CREATE TABLE payments (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  booking_id  INT NOT NULL,
  user_id     INT NOT NULL,
  amount      DECIMAL(10,2) NOT NULL,
  method      VARCHAR(30) NOT NULL DEFAULT 'mock_card',
  status      ENUM('pending','paid','refunded','failed') NOT NULL DEFAULT 'paid',
  txn_ref     VARCHAR(64) NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_payments_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
  INDEX idx_payments_status (status)
) ENGINE=InnoDB;
