# 🏢 ALUFANI ERP - Système de Gestion d'Entreprise

> **Statut : PRÊT POUR LA PRODUCTION** ✅

Un système ERP moderne et complet avec génération de PDF pour factures préimprimées, gestion des clients, produits, commandes et bien plus.

## 🌟 Fonctionnalités Principales

### 📊 **Gestion Complète**

- 👥 **Clients** : Création, modification, suivi
- 📦 **Produits** : Inventaire, catalogue, prix
- 🛒 **Commandes** : Processus complet de commande
- 🧾 **Factures** : Génération PDF overlay pour factures préimprimées

### 🎨 **Interface Moderne**

- 🎨 **Thèmes harmonisés** : Corporate blue #142B6F par défaut
- 📱 **Responsive design** : Optimisé mobile et desktop
- 🌓 **Mode sombre/clair** : Changement de thème fluide
- 🎯 **UX optimisée** : Interface intuitive et professionnelle

### 🔒 **Sécurité & Performance**

- 🔐 **Authentification Clerk** : SSO et gestion utilisateurs
- 🛡️ **Headers de sécurité** : Protection CSRF, XSS, etc.
- ⚡ **Next.js 15** : Performance optimale avec Turbopack
- 📈 **Optimisations production** : Cache, compression, CDN

## 🚀 Déploiement Rapide

### Prérequis

- Node.js 18+
- Base de données MySQL/MariaDB
- Compte Clerk (authentification)

### Installation

```bash
# 1. Cloner le projet
git clone [votre-repo]
cd ALUFANI_ERP

# 2. Installer les dépendances
npm install

# 3. Configuration
cp .env.production.example .env.local
# Éditez .env.local avec vos variables

# 4. Base de données
# Exécutez database-setup.sql sur votre serveur MySQL

# 5. Développement local
npm run dev

# 6. Production
npm run deploy:check  # Vérifications complètes
npm run build         # Build production
```

## 📋 Configuration Production

### Variables d'environnement essentielles :

```env
# Authentification
CLERK_SECRET_KEY=sk_live_xxxxx
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_xxxxx

# Base de données
DB_HOST=votre-serveur.com
DB_USER=erp_user
DB_PASSWORD=mot_de_passe_securise
DB_NAME=alufani_erp_production

# Application
NEXT_PUBLIC_APP_URL=https://votre-domaine.com
NODE_ENV=production
```

## 📄 Système PDF Unique

### Génération Overlay pour Factures Préimprimées

- 🎯 **Calibrage précis** : Outil de mesure intégré
- 🎨 **Design professionnel** : Tableaux colorés, alignement parfait
- ⚙️ **Configuration flexible** : Positions ajustables facilement
- 🔧 **Outils de développement** : Tests et prévisualisation

### Utilisation :

1. **Calibrage** : `/dashboard/factures/calibrage`
2. **Configuration** : Ajustez `src/lib/pdf/factureConfig.ts`
3. **Génération** : PDF automatique depuis les factures

## 🏗️ Architecture Technique

```
├── 🎨 Frontend (Next.js 15 + TypeScript)
│   ├── App Router + RSC
│   ├── Tailwind CSS + shadcn/ui
│   └── Thèmes dynamiques
├── 🔧 Backend (API Routes)
│   ├── APIs RESTful sécurisées
│   ├── Génération PDF serveur
│   └── Gestion base de données
├── 🗄️ Base de données (MySQL)
│   ├── Schéma optimisé
│   ├── Relations cohérentes
│   └── Migrations incluses
└── 🔐 Sécurité (Clerk + Middleware)
    ├── Authentification SSO
    ├── Gestion des rôles
    └── Protection API
```

## 📊 Performance & Monitoring

### Optimisations incluses :

- ⚡ **Bundle optimization** : Tree-shaking, code splitting
- 🖼️ **Images optimisées** : WebP, AVIF, lazy loading
- 📦 **Compression** : Gzip, headers optimisés
- 🚀 **CDN Ready** : Vercel Edge Network compatible

### Monitoring recommandé :

- 📈 **Vercel Analytics** : Performance et usage
- 🐛 **Sentry** : Monitoring d'erreurs
- 📊 **Core Web Vitals** : Métriques utilisateur

## 🛠️ Scripts Disponibles

```bash
npm run dev              # Développement avec Turbopack
npm run build            # Build production
npm run start            # Serveur production
npm run lint             # Vérification du code
npm run deploy:check     # Checklist complète déploiement
npm run build:analyze    # Analyse du bundle
```

## 🆘 Support & Maintenance

### Dépannage commun :

- 🔍 **Logs Vercel** : Dashboard Vercel > Functions
- 🗄️ **Base de données** : Vérifiez connexions et permissions
- 🔑 **Variables d'env** : Validez toutes les clés secrètes

### Documentation complète :

- 📖 **[Guide Production](./PRODUCTION_GUIDE.md)** : Déploiement détaillé
- 🎨 **[Documentation Couleurs](./COULEURS_DOCUMENTATION.md)** : Système de thèmes
- ⚙️ **[Guide Développeur](./DEVELOPER_GUIDE.md)** : Architecture technique

## 🎯 Roadmap

### ✅ Terminé

- [x] Interface complète ERP
- [x] Système PDF overlay unique
- [x] Authentification et sécurité
- [x] Optimisations production
- [x] Documentation complète

### 🚀 Prochaines étapes (optionnel)

- [ ] Module comptabilité avancée
- [ ] Intégration CRM
- [ ] Application mobile
- [ ] API publique

## 📄 License

MIT License - Voir [LICENSE](./LICENSE) pour les détails.

---

## 🎉 Prêt pour la Production !

Votre ERP Alufani est **100% fonctionnel** et optimisé pour un déploiement en production immédiat.

**Déployez maintenant :**

```bash
vercel --prod
```

**Développé avec ❤️ pour Alufani**
