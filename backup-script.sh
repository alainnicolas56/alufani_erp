#!/bin/bash

# Script de sauvegarde automatique pour ALUFANI ERP
# Utilisable avec Docker Compose

set -e

# Configuration
BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="alufani_erp_backup_${DATE}.sql"
RETENTION_DAYS=7

# Variables d'environnement (définies dans docker-compose.yml)
MYSQL_HOST=${MYSQL_HOST:-mysql}
MYSQL_USER=${MYSQL_USER}
MYSQL_PASSWORD=${MYSQL_PASSWORD}
MYSQL_DATABASE=${MYSQL_DATABASE}

echo "🔄 Début de la sauvegarde de la base de données..."
echo "📅 Date: $(date)"
echo "🗄️ Base de données: $MYSQL_DATABASE"
echo "📁 Fichier de sauvegarde: $BACKUP_FILE"

# Créer le répertoire de sauvegarde s'il n'existe pas
mkdir -p "$BACKUP_DIR"

# Attendre que MySQL soit disponible
echo "⏳ Vérification de la disponibilité de MySQL..."
until mysql -h "$MYSQL_HOST" -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "SELECT 1" >/dev/null 2>&1; do
    echo "En attente de MySQL..."
    sleep 5
done

echo "✅ MySQL est disponible"

# Effectuer la sauvegarde
echo "💾 Création de la sauvegarde..."
mysqldump -h "$MYSQL_HOST" \
          -u "$MYSQL_USER" \
          -p"$MYSQL_PASSWORD" \
          --single-transaction \
          --routines \
          --triggers \
          --events \
          --hex-blob \
          --opt \
          "$MYSQL_DATABASE" > "$BACKUP_DIR/$BACKUP_FILE"

# Compresser la sauvegarde
echo "🗜️ Compression de la sauvegarde..."
gzip "$BACKUP_DIR/$BACKUP_FILE"
BACKUP_FILE="${BACKUP_FILE}.gz"

# Vérifier la sauvegarde
if [ -f "$BACKUP_DIR/$BACKUP_FILE" ]; then
    BACKUP_SIZE=$(du -h "$BACKUP_DIR/$BACKUP_FILE" | cut -f1)
    echo "✅ Sauvegarde créée avec succès!"
    echo "📏 Taille: $BACKUP_SIZE"
    echo "📍 Emplacement: $BACKUP_DIR/$BACKUP_FILE"
else
    echo "❌ Erreur: La sauvegarde n'a pas pu être créée"
    exit 1
fi

# Nettoyer les anciennes sauvegardes
echo "🧹 Nettoyage des anciennes sauvegardes (> $RETENTION_DAYS jours)..."
find "$BACKUP_DIR" -name "alufani_erp_backup_*.sql.gz" -mtime +$RETENTION_DAYS -delete
REMAINING=$(find "$BACKUP_DIR" -name "alufani_erp_backup_*.sql.gz" | wc -l)
echo "📊 Sauvegardes conservées: $REMAINING"

echo "🎉 Sauvegarde terminée avec succès!"
echo "=================================================================="

# Lister les sauvegardes disponibles
echo "📋 Sauvegardes disponibles:"
ls -lh "$BACKUP_DIR"/alufani_erp_backup_*.sql.gz 2>/dev/null || echo "Aucune sauvegarde trouvée"