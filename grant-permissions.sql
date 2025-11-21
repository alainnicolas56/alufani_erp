-- Script pour accorder les permissions à l'utilisateur root depuis n'importe quelle machine
-- À exécuter dans phpMyAdmin : http://192.168.50.199:8081/phpMyAdmin/

-- Créer l'utilisateur root avec accès depuis n'importe quelle IP (si il n'existe pas déjà)
CREATE USER IF NOT EXISTS 'root'@'%' IDENTIFIED BY 'AN64&FM68=lb99';

-- Accorder tous les privilèges sur la base de données alufani_erp
GRANT ALL PRIVILEGES ON alufani_erp.* TO 'root'@'%';

-- Accorder tous les privilèges depuis votre réseau local
GRANT ALL PRIVILEGES ON alufani_erp.* TO 'root'@'192.168.50.%';

-- Accorder tous les privilèges depuis votre machine spécifique
GRANT ALL PRIVILEGES ON alufani_erp.* TO 'root'@'alufani-spirit';

-- Appliquer les changements
FLUSH PRIVILEGES;

-- Vérifier les permissions
SHOW GRANTS FOR 'root'@'%';
