-- Script de création de la base de données ALUFANI ERP
-- MySQL Version

-- Création de la base de données
CREATE DATABASE IF NOT EXISTS alufani_erp 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE alufani_erp;

-- Table des clients
CREATE TABLE IF NOT EXISTS clients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  prenom VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  telephone VARCHAR(50),
  adresse TEXT,
  ville VARCHAR(100),
  code_postal VARCHAR(20),
  pays VARCHAR(100) DEFAULT 'France',
  numero_tva VARCHAR(50),
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  date_modification DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  actif BOOLEAN DEFAULT TRUE,
  INDEX idx_email (email),
  INDEX idx_nom (nom),
  INDEX idx_actif (actif)
);

-- Table des articles/produits
CREATE TABLE IF NOT EXISTS articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  designation VARCHAR(255) NOT NULL,
  description TEXT,
  prix_unitaire DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  unite VARCHAR(50) DEFAULT 'unité',
  taux_tva DECIMAL(5,2) DEFAULT 20.00,
  code_article VARCHAR(100) UNIQUE,
  stock_quantite INT DEFAULT 0,
  stock_minimum INT DEFAULT 0,
  categorie VARCHAR(100),
  actif BOOLEAN DEFAULT TRUE,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  date_modification DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_code_article (code_article),
  INDEX idx_designation (designation),
  INDEX idx_categorie (categorie),
  INDEX idx_actif (actif)
);

-- Table des factures
CREATE TABLE IF NOT EXISTS factures (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero_facture VARCHAR(50) NOT NULL UNIQUE,
  client_id INT NOT NULL,
  date_facture DATE NOT NULL,
  date_echeance DATE,
  statut ENUM('brouillon', 'envoyee', 'payee', 'annulee') DEFAULT 'brouillon',
  sous_total DECIMAL(10,2) DEFAULT 0.00,
  montant_tva DECIMAL(10,2) DEFAULT 0.00,
  montant_total DECIMAL(10,2) DEFAULT 0.00,
  devise VARCHAR(3) DEFAULT 'EUR',
  notes TEXT,
  conditions_paiement TEXT,
  methode_paiement VARCHAR(100),
  reference_paiement VARCHAR(255),
  date_paiement DATETIME,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  date_modification DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE RESTRICT,
  INDEX idx_numero_facture (numero_facture),
  INDEX idx_client_id (client_id),
  INDEX idx_date_facture (date_facture),
  INDEX idx_statut (statut)
);

-- Table des lignes de facture
CREATE TABLE IF NOT EXISTS lignes_facture (
  id INT AUTO_INCREMENT PRIMARY KEY,
  facture_id INT NOT NULL,
  article_id INT,
  designation VARCHAR(255) NOT NULL,
  description TEXT,
  quantite DECIMAL(10,3) NOT NULL DEFAULT 1.000,
  prix_unitaire DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  montant_ligne DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  taux_tva DECIMAL(5,2) DEFAULT 20.00,
  montant_tva DECIMAL(10,2) DEFAULT 0.00,
  ordre_ligne INT DEFAULT 1,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (facture_id) REFERENCES factures(id) ON DELETE CASCADE,
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE SET NULL,
  INDEX idx_facture_id (facture_id),
  INDEX idx_article_id (article_id),
  INDEX idx_ordre_ligne (ordre_ligne)
);

-- Table des devis
CREATE TABLE IF NOT EXISTS devis (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero_devis VARCHAR(50) NOT NULL UNIQUE,
  client_id INT NOT NULL,
  date_devis DATE NOT NULL,
  date_validite DATE,
  statut ENUM('brouillon', 'envoye', 'accepte', 'refuse', 'expire') DEFAULT 'brouillon',
  sous_total DECIMAL(10,2) DEFAULT 0.00,
  montant_tva DECIMAL(10,2) DEFAULT 0.00,
  montant_total DECIMAL(10,2) DEFAULT 0.00,
  devise VARCHAR(3) DEFAULT 'EUR',
  notes TEXT,
  conditions TEXT,
  facture_id INT,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  date_modification DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE RESTRICT,
  FOREIGN KEY (facture_id) REFERENCES factures(id) ON DELETE SET NULL,
  INDEX idx_numero_devis (numero_devis),
  INDEX idx_client_id (client_id),
  INDEX idx_date_devis (date_devis),
  INDEX idx_statut (statut)
);

-- Table des lignes de devis
CREATE TABLE IF NOT EXISTS lignes_devis (
  id INT AUTO_INCREMENT PRIMARY KEY,
  devis_id INT NOT NULL,
  article_id INT,
  designation VARCHAR(255) NOT NULL,
  description TEXT,
  quantite DECIMAL(10,3) NOT NULL DEFAULT 1.000,
  prix_unitaire DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  montant_ligne DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  taux_tva DECIMAL(5,2) DEFAULT 20.00,
  montant_tva DECIMAL(10,2) DEFAULT 0.00,
  ordre_ligne INT DEFAULT 1,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (devis_id) REFERENCES devis(id) ON DELETE CASCADE,
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE SET NULL,
  INDEX idx_devis_id (devis_id),
  INDEX idx_article_id (article_id),
  INDEX idx_ordre_ligne (ordre_ligne)
);

-- Table des paiements
CREATE TABLE IF NOT EXISTS paiements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  facture_id INT NOT NULL,
  montant DECIMAL(10,2) NOT NULL,
  date_paiement DATETIME NOT NULL,
  methode_paiement VARCHAR(100) NOT NULL,
  reference_paiement VARCHAR(255),
  stripe_payment_intent_id VARCHAR(255),
  statut ENUM('en_attente', 'reussi', 'echec', 'rembourse') DEFAULT 'en_attente',
  notes TEXT,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (facture_id) REFERENCES factures(id) ON DELETE RESTRICT,
  INDEX idx_facture_id (facture_id),
  INDEX idx_date_paiement (date_paiement),
  INDEX idx_statut (statut),
  INDEX idx_stripe_payment_intent_id (stripe_payment_intent_id)
);

-- Insertion de données de test
INSERT INTO clients (nom, prenom, email, telephone, adresse, ville, code_postal, pays) VALUES
('Dupont', 'Jean', 'jean.dupont@email.com', '01 23 45 67 89', '123 Rue de la Paix', 'Paris', '75001', 'France'),
('Martin', 'Marie', 'marie.martin@email.com', '01 98 76 54 32', '456 Avenue des Champs', 'Lyon', '69001', 'France'),
('Société ABC', NULL, 'contact@abc.com', '02 11 22 33 44', '789 Boulevard de la République', 'Marseille', '13001', 'France');

INSERT INTO articles (designation, description, prix_unitaire, unite, taux_tva, code_article, categorie) VALUES
('Consultation', 'Consultation technique', 80.00, 'heure', 20.00, 'CONS-001', 'Services'),
('Formation', 'Formation utilisateur', 120.00, 'heure', 20.00, 'FORM-001', 'Services'),
('Installation', 'Installation logiciel', 150.00, 'unité', 20.00, 'INST-001', 'Services'),
('Maintenance', 'Maintenance mensuelle', 200.00, 'mois', 20.00, 'MAINT-001', 'Services');

-- Mise à jour des compteurs pour les numéros automatiques
-- Les numéros de facture et devis seront générés automatiquement par l'application
