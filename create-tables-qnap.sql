-- Script de création des tables pour ALUFANI ERP
-- À exécuter dans phpMyAdmin : http://192.168.50.199:8081/phpMyAdmin/
-- Assurez-vous que la base de données 'alufani_erp' est sélectionnée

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
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_nom (nom),
    INDEX idx_email (email),
    INDEX idx_actif (actif)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des articles/produits
CREATE TABLE IF NOT EXISTS articles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    designation VARCHAR(255) NOT NULL,
    description TEXT,
    prix_unitaire DECIMAL(10,2) NOT NULL DEFAULT 0,
    unite VARCHAR(50) DEFAULT 'unité',
    taux_tva DECIMAL(5,2) DEFAULT 20.00,
    code_article VARCHAR(100) UNIQUE,
    stock_quantite INT DEFAULT 0,
    stock_minimum INT DEFAULT 0,
    categorie VARCHAR(100),
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_designation (designation),
    INDEX idx_code_article (code_article),
    INDEX idx_categorie (categorie),
    INDEX idx_actif (actif)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des factures
CREATE TABLE IF NOT EXISTS factures (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero_facture VARCHAR(100) NOT NULL UNIQUE,
    client_id INT NOT NULL,
    date_facture DATE NOT NULL,
    date_echeance DATE,
    statut ENUM('brouillon', 'envoyee', 'payee', 'annulee') DEFAULT 'brouillon',
    sous_total DECIMAL(10,2) DEFAULT 0,
    montant_tva DECIMAL(10,2) DEFAULT 0,
    montant_total DECIMAL(10,2) DEFAULT 0,
    devise VARCHAR(10) DEFAULT 'EUR',
    notes TEXT,
    conditions_paiement TEXT,
    methode_paiement VARCHAR(100),
    reference_paiement VARCHAR(255),
    date_paiement DATE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    INDEX idx_numero_facture (numero_facture),
    INDEX idx_client_id (client_id),
    INDEX idx_statut (statut),
    INDEX idx_date_facture (date_facture)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des commandes
CREATE TABLE IF NOT EXISTS commandes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero_commande VARCHAR(100) NOT NULL UNIQUE,
    client_id INT NOT NULL,
    date_commande DATE NOT NULL,
    date_livraison_prevue DATE,
    statut ENUM('brouillon', 'confirmee', 'en_preparation', 'expediee', 'livree', 'annulee') DEFAULT 'brouillon',
    sous_total DECIMAL(10,2) DEFAULT 0,
    montant_tva DECIMAL(10,2) DEFAULT 0,
    montant_total DECIMAL(10,2) DEFAULT 0,
    devise VARCHAR(10) DEFAULT 'EUR',
    notes TEXT,
    adresse_livraison TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    INDEX idx_numero_commande (numero_commande),
    INDEX idx_client_id (client_id),
    INDEX idx_statut (statut),
    INDEX idx_date_commande (date_commande)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des lignes de facture
CREATE TABLE IF NOT EXISTS lignes_facture (
    id INT AUTO_INCREMENT PRIMARY KEY,
    facture_id INT NOT NULL,
    article_id INT,
    designation VARCHAR(255) NOT NULL,
    description TEXT,
    quantite DECIMAL(10,3) DEFAULT 1,
    prix_unitaire DECIMAL(10,2) NOT NULL,
    taux_tva DECIMAL(5,2) DEFAULT 20.00,
    montant_ht DECIMAL(10,2) GENERATED ALWAYS AS (quantite * prix_unitaire) STORED,
    montant_tva DECIMAL(10,2) GENERATED ALWAYS AS (montant_ht * taux_tva / 100) STORED,
    montant_ttc DECIMAL(10,2) GENERATED ALWAYS AS (montant_ht + montant_tva) STORED,
    FOREIGN KEY (facture_id) REFERENCES factures(id) ON DELETE CASCADE,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE SET NULL,
    INDEX idx_facture_id (facture_id),
    INDEX idx_article_id (article_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des lignes de commande
CREATE TABLE IF NOT EXISTS lignes_commande (
    id INT AUTO_INCREMENT PRIMARY KEY,
    commande_id INT NOT NULL,
    article_id INT,
    designation VARCHAR(255) NOT NULL,
    description TEXT,
    quantite DECIMAL(10,3) DEFAULT 1,
    prix_unitaire DECIMAL(10,2) NOT NULL,
    taux_tva DECIMAL(5,2) DEFAULT 20.00,
    montant_ht DECIMAL(10,2) GENERATED ALWAYS AS (quantite * prix_unitaire) STORED,
    montant_tva DECIMAL(10,2) GENERATED ALWAYS AS (montant_ht * taux_tva / 100) STORED,
    montant_ttc DECIMAL(10,2) GENERATED ALWAYS AS (montant_ht + montant_tva) STORED,
    FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE CASCADE,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE SET NULL,
    INDEX idx_commande_id (commande_id),
    INDEX idx_article_id (article_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insérer quelques données de test
INSERT INTO clients (nom, prenom, email, telephone, ville, actif) VALUES
('Dupont', 'Jean', 'jean.dupont@example.com', '+33 1 23 45 67 89', 'Paris', TRUE),
('Martin', 'Marie', 'marie.martin@example.com', '+33 2 34 56 78 90', 'Lyon', TRUE),
('Bernard', 'Pierre', 'p.bernard@example.com', '+33 3 45 67 89 01', 'Marseille', FALSE);

INSERT INTO articles (designation, description, prix_unitaire, taux_tva, stock_quantite, categorie, actif) VALUES
('Ordinateur portable', 'PC portable 15 pouces', 899.00, 20.00, 10, 'Informatique', TRUE),
('Souris sans fil', 'Souris optique Bluetooth', 29.99, 20.00, 50, 'Accessoires', TRUE),
('Clavier mécanique', 'Clavier gaming RGB', 129.00, 20.00, 25, 'Accessoires', TRUE);

-- Afficher un résumé
SELECT 'Tables créées avec succès !' as Statut;
SELECT 'Clients' as Table_Name, COUNT(*) as Nombre FROM clients
UNION ALL
SELECT 'Articles', COUNT(*) FROM articles
UNION ALL
SELECT 'Commandes', COUNT(*) FROM commandes
UNION ALL
SELECT 'Factures', COUNT(*) FROM factures;
