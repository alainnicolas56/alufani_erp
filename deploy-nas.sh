#!/bin/bash

# Script de déploiement automatique pour ALUFANI ERP sur NAS TERRANAS
# Utilisation: ./deploy-nas.sh

set -e

# Couleurs pour l'affichage
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonctions d'affichage
print_header() {
    echo -e "${BLUE}================================================================${NC}"
    echo -e "${BLUE}🏠 DÉPLOIEMENT ALUFANI ERP SUR NAS TERRANAS${NC}"
    echo -e "${BLUE}================================================================${NC}"
}

print_step() {
    echo -e "\n${YELLOW}🔧 $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️ $1${NC}"
}

# Variables pour NAS QNAP
PROJECT_DIR="/share/Container/alufani-erp"
BACKUP_DIR="$PROJECT_DIR/backups"
LOGS_DIR="$PROJECT_DIR/logs"
UPLOADS_DIR="$PROJECT_DIR/uploads"

# Vérifications préliminaires
check_requirements() {
    print_step "Vérification des prérequis..."
    
    # Vérifier Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker n'est pas installé ou n'est pas dans le PATH"
        exit 1
    fi
    
    # Vérifier Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose n'est pas installé ou n'est pas dans le PATH"
        exit 1
    fi
    
    # Vérifier que Docker fonctionne
    if ! docker info &> /dev/null; then
        print_error "Docker n'est pas démarré ou accessible"
        exit 1
    fi
    
    print_success "Prérequis vérifiés"
}

# Création de la structure de répertoires
create_directories() {
    print_step "Création de la structure de répertoires..."
    
    mkdir -p "$PROJECT_DIR"
    mkdir -p "$BACKUP_DIR"
    mkdir -p "$LOGS_DIR"
    mkdir -p "$UPLOADS_DIR"
    mkdir -p "$PROJECT_DIR/mysql-config"
    
    print_success "Répertoires créés"
}

# Configuration de l'environnement
setup_environment() {
    print_step "Configuration de l'environnement..."
    
    # Copier le fichier d'environnement s'il n'existe pas
    if [ ! -f "$PROJECT_DIR/.env" ]; then
        if [ -f ".env.nas" ]; then
            cp .env.nas "$PROJECT_DIR/.env"
            print_warning "Fichier .env créé à partir du modèle"
            print_warning "IMPORTANT: Éditez $PROJECT_DIR/.env et configurez vos variables"
        else
            print_error "Fichier .env.nas introuvable"
            exit 1
        fi
    else
        print_success "Fichier .env existe déjà"
    fi
    
    # Rendre les scripts exécutables
    chmod +x init-database.sh
    chmod +x backup-script.sh
    
    print_success "Environnement configuré"
}

# Copie des fichiers
copy_files() {
    print_step "Copie des fichiers du projet..."
    
    # Copier tous les fichiers nécessaires
    cp -r . "$PROJECT_DIR/"
    
    # Exclure les fichiers non nécessaires
    rm -rf "$PROJECT_DIR/.git" 2>/dev/null || true
    rm -rf "$PROJECT_DIR/node_modules" 2>/dev/null || true
    rm -rf "$PROJECT_DIR/.next" 2>/dev/null || true
    
    print_success "Fichiers copiés"
}

# Construction et démarrage
deploy_application() {
    print_step "Construction et démarrage de l'application..."
    
    cd "$PROJECT_DIR"
    
    # Arrêter les conteneurs existants
    docker-compose down 2>/dev/null || true
    
    # Construire l'image
    print_step "Construction de l'image Docker..."
    docker-compose build --no-cache
    
    # Démarrer les services
    print_step "Démarrage des services..."
    docker-compose up -d
    
    print_success "Application déployée"
}

# Vérification du déploiement
verify_deployment() {
    print_step "Vérification du déploiement..."
    
    cd "$PROJECT_DIR"
    
    # Attendre que les services soient prêts
    echo "Attente du démarrage des services (30 secondes)..."
    sleep 30
    
    # Vérifier l'état des conteneurs
    if docker-compose ps | grep -q "Up"; then
        print_success "Conteneurs démarrés"
    else
        print_error "Problème avec le démarrage des conteneurs"
        docker-compose ps
        exit 1
    fi
    
    # Vérifier l'accès à l'application
    local_ip=$(ip route get 1 | awk '{print $7; exit}')
    app_url="http://$local_ip:3000"
    
    print_success "Déploiement vérifié"
    echo -e "\n${GREEN}🎉 Installation terminée avec succès !${NC}"
    echo -e "${GREEN}📱 Accès à l'application : $app_url${NC}"
    echo -e "${GREEN}🗄️ Base de données : $local_ip:3306${NC}"
}

# Affichage des informations finales
show_final_info() {
    local_ip=$(ip route get 1 | awk '{print $7; exit}')
    
    echo -e "\n${BLUE}================================================================${NC}"
    echo -e "${BLUE}📋 INFORMATIONS DE DÉPLOIEMENT${NC}"
    echo -e "${BLUE}================================================================${NC}"
    echo -e "${GREEN}🏠 URL de l'application:${NC} http://$local_ip:3000"
    echo -e "${GREEN}🗄️ Base de données MySQL:${NC} $local_ip:3306"
    echo -e "${GREEN}📁 Répertoire du projet:${NC} $PROJECT_DIR"
    echo -e "${GREEN}💾 Sauvegardes:${NC} $BACKUP_DIR"
    echo -e "${GREEN}📊 Logs:${NC} $LOGS_DIR"
    
    echo -e "\n${YELLOW}📝 ÉTAPES SUIVANTES:${NC}"
    echo -e "1. Éditez le fichier $PROJECT_DIR/.env avec vos vraies configurations"
    echo -e "2. Redémarrez l'application : cd $PROJECT_DIR && docker-compose restart"
    echo -e "3. Configurez Clerk et Stripe si nécessaire"
    echo -e "4. Testez l'accès depuis votre navigateur"
    
    echo -e "\n${YELLOW}🔧 COMMANDES UTILES:${NC}"
    echo -e "Logs en temps réel:     docker-compose logs -f"
    echo -e "Redémarrer:            docker-compose restart"
    echo -e "Arrêter:               docker-compose down"
    echo -e "Sauvegarde manuelle:   docker-compose run backup"
    
    echo -e "\n${BLUE}================================================================${NC}"
}

# Fonction principale
main() {
    print_header
    check_requirements
    create_directories
    setup_environment
    copy_files
    deploy_application
    verify_deployment
    show_final_info
}

# Gestion des erreurs
trap 'print_error "Erreur durant le déploiement à la ligne $LINENO"' ERR

# Exécution du script principal
main "$@"