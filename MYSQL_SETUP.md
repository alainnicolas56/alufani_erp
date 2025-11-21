# Configuration MySQL pour ALUFANI ERP

## 🎯 Vue d'ensemble

Votre projet ERP ALUFANI a été configuré avec MySQL comme base de données. Firebase a été complètement supprimé et remplacé par une solution MySQL robuste et performante.

## 📋 Prérequis

### 1. Installation de MySQL Server

#### Windows:

1. Téléchargez MySQL Server depuis [mysql.com](https://dev.mysql.com/downloads/mysql/)
2. Installez avec les paramètres par défaut
3. Notez le mot de passe root que vous définissez

#### macOS (avec Homebrew):

```bash
brew install mysql
brew services start mysql
mysql_secure_installation
```

#### Linux (Ubuntu/Debian):

```bash
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
```

### 2. Création de la base de données

Connectez-vous à MySQL et créez la base de données :

```sql
mysql -u root -p
CREATE DATABASE alufani_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON alufani_erp.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## ⚙️ Configuration

### 1. Variables d'environnement

Modifiez le fichier `.env.local` avec vos paramètres MySQL :

```env
# Configuration MySQL
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_DATABASE=alufani_erp
MYSQL_USERNAME=root
MYSQL_PASSWORD=votre_mot_de_passe

# Configuration Stripe (conservée)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 2. Initialisation automatique

1. Démarrez votre application : `npm run dev`
2. Allez dans le dashboard > Administration MySQL
3. Cliquez sur "Initialiser la DB" pour créer toutes les tables

## 🏗️ Structure de la base de données

Le système crée automatiquement les tables suivantes :

- **clients** : Informations clients
- **articles** : Catalogue des produits/services
- **factures** : Factures principales
- **lignes_facture** : Détails des lignes de facture
- **devis** : Devis clients
- **lignes_devis** : Détails des lignes de devis
- **paiements** : Historique des paiements

## 🚀 Fonctionnalités disponibles

### ✅ Complètement opérationnel :

- Gestion des clients via API REST
- Gestion des articles/produits
- Création de factures avec calculs automatiques
- Génération PDF autonome
- Interface d'administration MySQL
- Intégration Stripe préservée

### 🔄 Améliorations par rapport à Firebase :

- **Performance** : Requêtes SQL optimisées
- **Fiabilité** : Base de données relationnelle
- **Contrôle** : Données hébergées localement
- **Coût** : Pas de frais de service cloud
- **Flexibilité** : Requêtes SQL complexes

## 📊 Monitoring

L'interface d'administration permet de :

- Vérifier l'état de la connexion
- Voir les statistiques des données
- Initialiser ou réparer la base de données
- Surveiller les performances

## 🛠️ Développement

### Services disponibles :

- `ClientService` : Gestion complète des clients
- `ArticleService` : Gestion des produits/services
- `FactureService` : Système de facturation complet

### API Routes :

- `GET/POST /api/clients` : CRUD clients
- `GET/POST /api/articles` : CRUD articles
- `GET/POST /api/factures` : CRUD factures
- `GET/POST /api/database` : Administration DB

## 🎉 Migration réussie !

Votre système ERP est maintenant alimenté par MySQL avec toutes les fonctionnalités de facturation et de gestion préservées. L'intégration Stripe continue de fonctionner parfaitement pour les paiements en ligne.

## 📞 Support

En cas de problème :

1. Vérifiez la page Administration MySQL dans le dashboard
2. Consultez les logs de l'application
3. Assurez-vous que MySQL est démarré et accessible
