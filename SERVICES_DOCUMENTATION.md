# Module Services - ERP ALUFANI

## 📋 Vue d'ensemble

Le module Services permet à l'ERP ALUFANI de proposer et gérer des services de développement web pour les entreprises, sociétés et PME. Il comprend trois types de tarification et un système complet de gestion des commandes.

## 🎯 Types de Services

### 1. Services Ponctuels

- **Tarification** : À l'heure (75-95€/h selon la complexité)
- **Paiement** : Facturation après prestation
- **Usage** : Développements spécifiques, corrections, optimisations
- **Exemples** :
  - Développement React/Next.js
  - Intégrations API
  - Corrections de bugs
  - Configuration e-commerce

### 2. Services Mensuels

- **Tarification** : Au mois (890-1490€/mois)
- **Paiement** : Prélèvement mensuel
- **Usage** : Maintenance continue, support récurrent
- **Exemples** :
  - Maintenance de sites web
  - Gestion e-commerce
  - Support prioritaire
  - Évolutions mensuelles

### 3. Abonnements Annuels

- **Tarification** : À l'année (8900-15900€/an)
- **Paiement** : **Carte de crédit obligatoire** - Facturation mensuelle
- **Usage** : Partenariats long terme, projets complexes
- **Exemples** :
  - Développement de plateformes complètes
  - Écosystèmes mobiles
  - Support 24/7
  - Évolutions majeures continues

## 🛠️ Catégories de Services

### Développement Web

- **Ponctuel** : 75€/h - Développement à la demande
- **Mensuel** : 890€/mois - Maintenance mensuelle (⭐ Populaire)
- **Abonnement** : 8900€/an - Partenariat technique complet

### E-commerce

- **Ponctuel** : 85€/h - Configuration boutique
- **Mensuel** : 1290€/mois - Gestion e-commerce (⭐ Populaire)
- **Abonnement** : 12900€/an - Solution e-commerce Pro

### Applications Mobile

- **Ponctuel** : 95€/h - Développement mobile
- **Mensuel** : 1490€/mois - Maintenance mobile
- **Abonnement** : 15900€/an - Écosystème mobile complet

## 💳 Modalités de Paiement

### Services Ponctuels

- Facturation après prestation
- Délai de paiement : 30 jours
- Aucun engagement

### Services Mensuels

- Prélèvement mensuel automatique
- Facturation en début de mois
- Résiliation possible avec préavis de 30 jours

### Abonnements Annuels ⚠️

- **Carte de crédit OBLIGATOIRE**
- Paiement mensuel automatique (prix annuel ÷ 12)
- Engagement minimum 12 mois
- Résiliation avec préavis de 30 jours

## 🖥️ Interface Utilisateur

### Page Services (`/dashboard/services`)

- **Onglets par catégorie** : Développement, E-commerce, Mobile
- **Cartes de services** avec tarifs et fonctionnalités
- **Badges "Populaire"** pour les services recommandés
- **Modal de détails** avec informations complètes
- **Formulaire de commande** intégré

### Processus de Commande

1. **Sélection** du service souhaité
2. **Informations entreprise** (nom, contact, email, téléphone)
3. **Détails du projet** (description, urgence, date de début)
4. **Paiement** (carte obligatoire pour abonnements)
5. **Confirmation** et validation des conditions

## 🔧 Gestion Administrative

### Page de Gestion (`/dashboard/commandes-services`)

- **Accès** : Réservé aux administrateurs
- **Statistiques** : Commandes par statut en temps réel
- **Filtres** : Recherche et tri par statut
- **Actions** : Accepter, refuser, suivre les commandes

### Statuts des Commandes

- 🟡 **En attente** : Nouvelle commande à traiter
- 🔵 **Acceptée** : Commande validée, prête à démarrer
- 🟣 **En cours** : Service en cours de réalisation
- 🟢 **Terminée** : Service livré et finalisé
- 🔴 **Refusée** : Commande déclinée

## 📁 Structure des Fichiers

```
src/
├── app/dashboard/
│   ├── services/
│   │   └── page.tsx                    # Page principale services
│   └── commandes-services/
│       └── page.tsx                    # Gestion des commandes (admin)
├── components/services/
│   ├── ServicesOverview.tsx            # Composant principal des services
│   ├── ServiceOrderForm.tsx            # Formulaire de commande
│   └── ServiceOrdersManagement.tsx     # Gestion administrative
└── components/dashboard/
    └── AppSidebar.tsx                  # Navigation mise à jour
```

## 🚀 Fonctionnalités Principales

### Pour les Clients

- ✅ Consultation des services et tarifs
- ✅ Comparaison des offres par catégorie
- ✅ Processus de commande guidé
- ✅ Saisie sécurisée des informations de paiement
- ✅ Confirmation et suivi de commande

### Pour les Administrateurs

- ✅ Vue d'ensemble des commandes
- ✅ Statistiques en temps réel
- ✅ Gestion des statuts
- ✅ Accès aux détails complets
- ✅ Actions rapides (accepter/refuser)

## 🔒 Sécurité et Permissions

### Protection des Routes

- **Services publics** : Accessible à tous les utilisateurs connectés
- **Gestion des commandes** : Réservée aux administrateurs (`canManageSettings`)

### Données Sensibles

- Informations de carte de crédit stockées de manière sécurisée
- Données client protégées et conformes RGPD
- Accès restreint aux informations de paiement

## 📊 Métriques et Suivi

### Indicateurs Clés

- Nombre de commandes par statut
- Taux de conversion par type de service
- Chiffre d'affaires par catégorie
- Délai moyen de traitement

### Rapports

- Analyse des services les plus demandés
- Évolution du chiffre d'affaires
- Satisfaction client par type de service

## 🔮 Évolutions Futures

### Fonctionnalités Prévues

- [ ] Intégration avec un système de paiement réel (Stripe/PayPal)
- [ ] Notifications automatiques par email
- [ ] Système de devis personnalisés
- [ ] Calendrier de planification des services
- [ ] Évaluations et avis clients
- [ ] Tableau de bord client pour suivi des services

### Améliorations Techniques

- [ ] API REST pour intégrations externes
- [ ] Webhooks pour synchronisation paiements
- [ ] Système de facturation automatique
- [ ] Reporting avancé avec graphiques

---

**Version** : 1.0.0  
**Dernière mise à jour** : 18 août 2025  
**Développeur** : Alain NICOLAS (ALUFANI)
