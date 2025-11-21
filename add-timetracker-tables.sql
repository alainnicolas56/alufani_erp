-- Script pour ajouter les tables du système de timetracker à ALUFANI ERP
-- À exécuter dans phpMyAdmin : http://192.168.50.199:8081/phpMyAdmin/

USE alufani_erp;

-- Table des projets clients
CREATE TABLE IF NOT EXISTS projets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    nom VARCHAR(255) NOT NULL,
    description TEXT,
    tarif_horaire DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    statut ENUM('actif', 'en_pause', 'termine', 'annule') DEFAULT 'actif',
    date_debut DATE,
    date_fin_prevue DATE,
    date_fin_reelle DATE,
    temps_estime_heures DECIMAL(10,2),
    temps_total_secondes INT DEFAULT 0,
    budget_max DECIMAL(10,2),
    notes TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    INDEX idx_client_id (client_id),
    INDEX idx_statut (statut),
    INDEX idx_date_debut (date_debut)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des tâches (optionnel, pour découper les projets)
CREATE TABLE IF NOT EXISTS taches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    projet_id INT NOT NULL,
    nom VARCHAR(255) NOT NULL,
    description TEXT,
    statut ENUM('a_faire', 'en_cours', 'termine') DEFAULT 'a_faire',
    priorite ENUM('basse', 'normale', 'haute', 'urgente') DEFAULT 'normale',
    temps_estime_heures DECIMAL(10,2),
    temps_total_secondes INT DEFAULT 0,
    date_echeance DATE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (projet_id) REFERENCES projets(id) ON DELETE CASCADE,
    INDEX idx_projet_id (projet_id),
    INDEX idx_statut (statut),
    INDEX idx_priorite (priorite)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des sessions de travail
CREATE TABLE IF NOT EXISTS sessions_travail (
    id INT AUTO_INCREMENT PRIMARY KEY,
    projet_id INT NOT NULL,
    tache_id INT,
    date_debut DATETIME NOT NULL,
    date_fin DATETIME,
    duree_secondes INT GENERATED ALWAYS AS (
        CASE 
            WHEN date_fin IS NOT NULL THEN TIMESTAMPDIFF(SECOND, date_debut, date_fin)
            ELSE 0
        END
    ) STORED,
    statut ENUM('en_cours', 'en_pause', 'terminee') DEFAULT 'en_cours',
    description TEXT,
    notes TEXT,
    facturee BOOLEAN DEFAULT FALSE,
    facture_id INT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (projet_id) REFERENCES projets(id) ON DELETE CASCADE,
    FOREIGN KEY (tache_id) REFERENCES taches(id) ON DELETE SET NULL,
    FOREIGN KEY (facture_id) REFERENCES factures(id) ON DELETE SET NULL,
    INDEX idx_projet_id (projet_id),
    INDEX idx_tache_id (tache_id),
    INDEX idx_statut (statut),
    INDEX idx_date_debut (date_debut),
    INDEX idx_facturee (facturee),
    INDEX idx_facture_id (facture_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des pauses dans les sessions
CREATE TABLE IF NOT EXISTS pauses_session (
    id INT AUTO_INCREMENT PRIMARY KEY,
    session_id INT NOT NULL,
    date_debut_pause DATETIME NOT NULL,
    date_fin_pause DATETIME,
    duree_secondes INT GENERATED ALWAYS AS (
        CASE 
            WHEN date_fin_pause IS NOT NULL THEN TIMESTAMPDIFF(SECOND, date_debut_pause, date_fin_pause)
            ELSE 0
        END
    ) STORED,
    raison VARCHAR(255),
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES sessions_travail(id) ON DELETE CASCADE,
    INDEX idx_session_id (session_id),
    INDEX idx_date_debut_pause (date_debut_pause)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insérer des données de test
INSERT INTO projets (client_id, nom, description, tarif_horaire, statut, date_debut) VALUES
(1, 'Refonte site web', 'Refonte complète du site e-commerce', 75.00, 'actif', '2025-11-01'),
(2, 'Application mobile', 'Développement application React Native', 85.00, 'actif', '2025-11-15'),
(3, 'Maintenance serveur', 'Support technique mensuel', 60.00, 'actif', '2025-11-01');

INSERT INTO taches (projet_id, nom, description, statut, priorite) VALUES
(1, 'Design maquettes', 'Création des maquettes UI/UX', 'termine', 'haute'),
(1, 'Développement frontend', 'Intégration HTML/CSS/JS', 'en_cours', 'haute'),
(1, 'Intégration backend', 'API REST et base de données', 'a_faire', 'normale'),
(2, 'Architecture', 'Setup projet React Native', 'termine', 'haute'),
(2, 'Authentification', 'Module de connexion utilisateur', 'en_cours', 'haute');

-- Afficher un résumé
SELECT 'Tables timetracker créées avec succès !' as Statut;
SELECT 'Projets' as Table_Name, COUNT(*) as Nombre FROM projets
UNION ALL
SELECT 'Tâches', COUNT(*) FROM taches
UNION ALL
SELECT 'Sessions', COUNT(*) FROM sessions_travail
UNION ALL
SELECT 'Pauses', COUNT(*) FROM pauses_session;
