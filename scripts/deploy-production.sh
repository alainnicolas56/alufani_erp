#!/bin/bash

# ===============================================
# SCRIPT DE DÉPLOIEMENT PRODUCTION - ALUFANI ERP
# ===============================================

set -e

echo "🚀 Démarrage du déploiement en production..."

# Couleurs pour les logs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction de log
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

error() {
    echo -e "${RED}[ERREUR]${NC} $1"
    exit 1
}

success() {
    echo -e "${GREEN}[SUCCÈS]${NC} $1"
}

warning() {
    echo -e "${YELLOW}[ATTENTION]${NC} $1"
}

# 1. Vérifications préliminaires
log "🔍 Vérifications préliminaires..."

if [ ! -f ".env.local" ]; then
    error "Fichier .env.local manquant. Copiez .env.production.example vers .env.local et configurez-le."
fi

if [ ! -f "package.json" ]; then
    error "package.json non trouvé. Êtes-vous dans le bon répertoire ?"
fi

# 2. Vérification des variables d'environnement critiques
log "🔑 Vérification des variables d'environnement..."

if ! grep -q "CLERK_SECRET_KEY" .env.local || ! grep -q "DB_HOST" .env.local; then
    error "Variables d'environnement critiques manquantes dans .env.local"
fi

success "Variables d'environnement OK"

# 3. Installation des dépendances
log "📦 Installation des dépendances..."
npm ci --production=false

# 4. Lint et vérifications de code
log "🔍 Vérification du code..."
npm run lint

# 5. Build de production
log "🏗️ Build de production..."
npm run build

success "Build terminé avec succès"

# 6. Tests de santé (si disponibles)
log "🧪 Tests de santé de l'application..."

# Test de connexion à la base de données
if command -v node &> /dev/null; then
    cat > temp_db_test.js << 'EOF'
const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function testDB() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });
    
    await connection.execute('SELECT 1');
    await connection.end();
    console.log('✅ Connexion base de données OK');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur connexion base de données:', error.message);
    process.exit(1);
  }
}

testDB();
EOF

    if node temp_db_test.js; then
        success "Connexion base de données OK"
    else
        error "Impossible de se connecter à la base de données"
    fi
    
    rm temp_db_test.js
fi

# 7. Vérifications de sécurité
log "🔒 Vérifications de sécurité..."

# Vérifier qu'aucun secret n'est exposé
if grep -r "sk_test_\|pk_test_" --include="*.js" --include="*.ts" --include="*.json" . 2>/dev/null; then
    error "Clés de test détectées dans le code. Utilisez uniquement les clés de production."
fi

if grep -r "localhost\|127.0.0.1" --include="*.js" --include="*.ts" --exclude-dir=node_modules . 2>/dev/null; then
    warning "URLs localhost détectées. Vérifiez que c'est intentionnel."
fi

success "Vérifications de sécurité OK"

# 8. Résumé final
echo ""
echo "🎉 =============================================="
echo "   DÉPLOIEMENT PRÊT POUR LA PRODUCTION"
echo "=============================================="
echo ""
echo "✅ Code vérifié et build réussi"
echo "✅ Variables d'environnement configurées"
echo "✅ Base de données accessible"
echo "✅ Vérifications de sécurité passées"
echo ""
echo "📋 PROCHAINES ÉTAPES :"
echo "   1. Déployez sur Vercel/votre plateforme"
echo "   2. Configurez le nom de domaine"
echo "   3. Testez toutes les fonctionnalités"
echo "   4. Configurez la sauvegarde de la BDD"
echo ""
echo "🚀 Votre ERP Alufani est prêt !"
echo ""
