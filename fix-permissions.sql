-- Script simplifié pour phpMyAdmin
-- IMPORTANT : Exécutez ces commandes UNE PAR UNE dans phpMyAdmin

-- 1. D'abord, vérifiez si l'utilisateur existe
SELECT User, Host FROM mysql.user WHERE User = 'root';

-- 2. Si vous voyez 'root'@'localhost' seulement, créez l'accès distant :
CREATE USER 'root'@'%' IDENTIFIED BY 'AN64&FM68=lb99';

-- 3. Accordez tous les privilèges sur alufani_erp
GRANT ALL PRIVILEGES ON `alufani_erp`.* TO 'root'@'%' WITH GRANT OPTION;

-- 4. Appliquez les changements
FLUSH PRIVILEGES;
