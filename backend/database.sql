CREATE DATABASE antigaspi_db CHARACTER SET utf8mb4;
USE antigaspi_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('client','restaurant') NOT NULL DEFAULT 'client'
);

CREATE TABLE restaurants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  adresse VARCHAR(255),
  lat DOUBLE,
  lng DOUBLE
);

CREATE TABLE paniers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL,
  titre VARCHAR(100) NOT NULL,
  description VARCHAR(255),
  prix_original DECIMAL(8,2) NOT NULL,
  prix_reduit DECIMAL(8,2) NOT NULL,
  quantite INT NOT NULL,
  poids_kg DECIMAL(5,2) NOT NULL DEFAULT 1,
  heure_limite VARCHAR(5),
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  panier_id INT NULL,
  titre VARCHAR(100),
  quantite INT NOT NULL,
  total DECIMAL(8,2) NOT NULL,
  poids_kg DECIMAL(8,2) NOT NULL,
  economie DECIMAL(8,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (panier_id) REFERENCES paniers(id) ON DELETE SET NULL
);

-- Données de démo
INSERT INTO restaurants (nom, type, adresse, lat, lng) VALUES
('Boulangerie El Medina', 'Boulangerie', 'Médina, Sousse', 35.8256, 10.6369),
('Pâtisserie Les Délices', 'Pâtisserie', 'Khezama, Sousse', 35.8340, 10.5950),
('Restaurant Dar Zarrouk', 'Restaurant', 'Port El Kantaoui', 35.8930, 10.5950);

INSERT INTO paniers (restaurant_id, titre, description, prix_original, prix_reduit, quantite, poids_kg, heure_limite) VALUES
(1, 'Panier pain du soir', 'Baguettes et viennoiseries', 12, 4, 8, 1.5, '20:00'),
(2, 'Panier gâteaux', 'Assortiment de pâtisseries', 25, 8, 5, 1.2, '21:00'),
(3, 'Panier plat du jour', 'Plat + dessert', 18, 6, 4, 0.9, '22:00');
