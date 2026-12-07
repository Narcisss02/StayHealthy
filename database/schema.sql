SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS stayhealthy
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE stayhealthy;

DROP TABLE IF EXISTS antrenamente;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE antrenamente (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  finalizat BOOLEAN NOT NULL DEFAULT FALSE,
  dificultate ENUM('usor', 'mediu', 'intens') NOT NULL DEFAULT 'mediu',
  progres TINYINT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_antrenamente_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_antrenamente_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_antrenamente_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES ('Forță'), ('Cardio'), ('Mobilitate');

-- Etapa 10: utilizator demo (autentificarea reală vine în Etapa 11)
INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@stayhealthy.local', 'not-set-until-s11');

INSERT INTO antrenamente (user_id, categorie_id, titlu, finalizat, dificultate, progres) VALUES
  (1, 1, 'Push Day (Piept & Umeri)', FALSE, 'intens', 40),
  (1, 2, 'Cardio HIIT 30 min', TRUE, 'mediu', 100),
  (1, 3, 'Stretching & Mobilitate', FALSE, 'usor', 0),
  (1, NULL, 'Antrenament fără categorie', FALSE, 'mediu', 0);
