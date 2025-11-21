#!/bin/bash

# Script de transfert des fichiers vers NAS TERRANAS
# Utilisation: ./transfer-to-nas.sh

set -e

# Configuration du NAS QNAP
NAS_IP="192.168.50.199"  # Adresse IP de votre NAS QNAP
NAS_PORT="22"            # Port SSH standard pour QNAP
NAS_USER="admin"         # Utilisateur administrateur par défaut QNAP
NAS_PATH="/share/Container/alufani-erp"  # Répertoire typique QNAP

# Couleurs pour l'affichage
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🚀 Transfert des fichiers vers NAS TERRANAS${NC}"
echo -e "${BLUE}================================================${NC}"
echo -e "📍 Destination: ${NAS_USER}@${NAS_IP}:${NAS_PORT}"
echo -e "📁 Répertoire: ${NAS_PATH}"
echo

# Vérifier la connectivité
echo -e "${YELLOW}🔍 Vérification de la connectivité...${NC}"
if ping -n 1 $NAS_IP > nul 2>&1; then
    echo -e "${GREEN}✅ NAS accessible${NC}"
else
    echo -e "❌ NAS non accessible à l'adresse $NAS_IP"
    exit 1
fi

# Créer le répertoire de destination sur le NAS
echo -e "${YELLOW}📁 Création du répertoire de destination...${NC}"
ssh -p $NAS_PORT $NAS_USER@$NAS_IP "mkdir -p $NAS_PATH"

# Transférer tous les fichiers du projet
echo -e "${YELLOW}📤 Transfert des fichiers du projet...${NC}"
echo "Cela peut prendre quelques minutes selon la taille du projet..."

# Liste des fichiers/dossiers à transférer
FILES_TO_TRANSFER=(
    "Dockerfile"
    "docker-compose.yml"
    ".env.nas"
    "init-database.sh"
    "backup-script.sh"
    "deploy-nas.sh"
    "database-setup.sql"
    "mysql-config/"
    "package.json"
    "package-lock.json"
    "next.config.ts"
    "tsconfig.json"
    "postcss.config.mjs"
    "components.json"
    "src/"
    "public/"
    "DEMARRAGE_RAPIDE_NAS.md"
    "INSTALLATION_NAS_TERRANAS.md"
)

# Transférer chaque fichier/dossier
for item in "${FILES_TO_TRANSFER[@]}"; do
    if [ -e "$item" ]; then
        echo "📦 Transfert: $item"
        scp -P $NAS_PORT -r "$item" $NAS_USER@$NAS_IP:$NAS_PATH/
    else
        echo "⚠️  Fichier non trouvé: $item"
    fi
done

echo
echo -e "${GREEN}🎉 Transfert terminé avec succès !${NC}"
echo
echo -e "${YELLOW}📝 Prochaines étapes:${NC}"
echo "1. Connectez-vous au NAS: ssh -p $NAS_PORT $NAS_USER@$NAS_IP"
echo "2. Allez dans le répertoire: cd $NAS_PATH"
echo "3. Lancez l'installation: ./deploy-nas.sh"
echo
echo -e "${BLUE}================================================${NC}"