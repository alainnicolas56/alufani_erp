#!/bin/bash

# Script d'initialisation MySQL pour NAS TERRANAS
# Création de la base de données et de l'utilisateur pour ALUFANI ERP

set -e

echo "🚀 Initialisation de la base de données ALUFANI ERP..."

# Variables de configuration
DB_NAME=${MYSQL_DATABASE:-alufani_erp}
DB_USER=${MYSQL_USER:-erp_user}
DB_PASSWORD=${MYSQL_PASSWORD:-}
DB_ROOT_PASSWORD=${MYSQL_ROOT_PASSWORD:-}

if [ -z "$DB_PASSWORD" ] || [ -z "$DB_ROOT_PASSWORD" ]; then
    echo "❌ Erreur: Les mots de passe doivent être définis dans les variables d'environnement"
    exit 1
fi

echo "📊 Création de la base de données: $DB_NAME"

# Attendre que MySQL soit prêt
echo "⏳ Attente du démarrage de MySQL..."
until mysql -h mysql -u root -p"$DB_ROOT_PASSWORD" -e "SELECT 1" >/dev/null 2>&1; do
    echo "MySQL n'est pas encore prêt - attente..."
    sleep 2
done

echo "✅ MySQL est prêt!"

# Créer la base de données et l'utilisateur
mysql -h mysql -u root -p"$DB_ROOT_PASSWORD" <<-EOSQL
    -- Créer la base de données
    CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` 
    CHARACTER SET utf8mb4 
    COLLATE utf8mb4_unicode_ci;
    
    -- Créer l'utilisateur
    CREATE USER IF NOT EXISTS '$DB_USER'@'%' IDENTIFIED BY '$DB_PASSWORD';
    
    -- Accorder les privilèges
    GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP 
    ON \`$DB_NAME\`.* TO '$DB_USER'@'%';
    
    -- Rafraîchir les privilèges
    FLUSH PRIVILEGES;
    
    -- Afficher les bases de données
    SHOW DATABASES;
EOSQL

echo "✅ Base de données créée avec succès!"

# Exécuter le script de création des tables
echo "📋 Création des tables..."
mysql -h mysql -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < /docker-entrypoint-initdb.d/database-setup.sql

echo "🎉 Initialisation terminée avec succès!"
echo "📊 Base de données: $DB_NAME"
echo "👤 Utilisateur: $DB_USER"
echo "🔗 Host: mysql (dans le réseau Docker)"
echo "📡 Port: 3306"