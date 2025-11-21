# Integration Stripe - Guide de Configuration

## Vue d'ensemble

Cette intégration Stripe permet de gérer les paiements pour trois types de services :

- **Ponctuel** : Paiement unique immédiat
- **Mensuel** : Abonnement mensuel avec paiement récurrent
- **Abonnement** : Abonnement annuel avec paiement mensuel automatique

## Configuration Stripe

### 1. Création du compte Stripe

1. Allez sur [https://dashboard.stripe.com/](https://dashboard.stripe.com/)
2. Créez un compte ou connectez-vous
3. Activez le mode test pour le développement

### 2. Récupération des clés API

1. Dans le dashboard Stripe, allez dans **Développeurs > Clés API**
2. Copiez votre clé publique (pk*test*...) et secrète (sk*test*...)
3. Ajoutez-les dans votre fichier `.env.local` :

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_publique
STRIPE_SECRET_KEY=sk_test_votre_cle_secrete
```

### 3. Configuration des webhooks

1. Dans le dashboard Stripe, allez dans **Développeurs > Webhooks**
2. Cliquez sur **Ajouter un endpoint**
3. URL de l'endpoint : `https://votre-domaine.com/api/stripe/webhook`
4. Sélectionnez les événements suivants :

   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`

5. Copiez le secret de signature et ajoutez-le dans `.env.local` :

```bash
STRIPE_WEBHOOK_SECRET=whsec_votre_secret_webhook
```

### 4. Création des produits et prix

Dans le dashboard Stripe, créez des produits pour chaque service :

#### Services Ponctuels

- Création de produits avec prix fixe
- Mode de facturation : `one_time`

#### Services Mensuels

- Création de produits avec abonnement
- Mode de facturation : `recurring`
- Intervalle : `month`

#### Services Annuels

- Création de produits avec abonnement
- Mode de facturation : `recurring`
- Intervalle : `year`

## Architecture de l'intégration

### Composants créés

#### 1. Configuration Stripe (`src/lib/stripe.ts`)

- Configuration du client Stripe
- Fonctions utilitaires pour les paiements
- Formatage des montants et devises

#### 2. Composant de paiement (`src/components/payment/StripePayment.tsx`)

- Interface utilisateur sécurisée
- Gestion des trois types de paiement
- Notifications automatiques avec toast
- Indicateurs de sécurité et de progression

#### 3. Provider Stripe (`src/components/providers/StripeProvider.tsx`)

- Wrapper pour Stripe Elements
- Configuration globale des notifications
- Gestion du contexte Stripe

#### 4. APIs de paiement

##### Session de paiement (`src/app/api/stripe/create-session/route.ts`)

- Création de sessions Checkout pour paiements uniques
- Gestion des paiements ponctuels et mensuels
- Redirection automatique vers pages de succès/échec

##### Abonnements (`src/app/api/stripe/create-subscription/route.ts`)

- Création d'abonnements annuels
- Gestion des clients Stripe
- Configuration des prélèvements automatiques

##### Récupération de session (`src/app/api/stripe/session/[sessionId]/route.ts`)

- Récupération des détails de paiement
- Vérification du statut de paiement
- Informations client et métadonnées

##### Webhooks (`src/app/api/stripe/webhook/route.ts`)

- Écoute des événements Stripe
- Notifications automatiques par email
- Mise à jour des statuts en base de données
- Gestion des échecs de paiement

#### 5. Pages de retour

##### Page de succès (`src/app/payment/success/page.tsx`)

- Confirmation de paiement
- Récapitulatif de la commande
- Prochaines étapes
- Actions utilisateur

##### Page d'annulation (`src/app/payment/cancel/page.tsx`)

- Gestion des paiements annulés
- Solutions aux problèmes courants
- Possibilité de réessayer
- Support client

### Flux de paiement

#### 1. Services Ponctuels

```
Utilisateur → Formulaire → StripePayment → create-session → Checkout → success/cancel
```

#### 2. Services Mensuels

```
Utilisateur → Formulaire → StripePayment → create-session → Checkout → success/cancel
                                                        ↓
                                                    Abonnement automatique
```

#### 3. Services Annuels

```
Utilisateur → Formulaire → StripePayment → create-subscription → Checkout → success/cancel
                                                              ↓
                                                    Prélèvement mensuel automatique
```

## Sécurité

### Mesures de sécurité implémentées

1. **Validation des webhooks** : Vérification des signatures Stripe
2. **Clés d'environnement** : Séparation des clés publiques/privées
3. **HTTPS obligatoire** : Communication chiffrée avec Stripe
4. **Gestion d'erreurs** : Capture et logging des erreurs
5. **Validation côté serveur** : Double vérification des paiements

### Bonnes pratiques

1. **Ne jamais exposer les clés secrètes** côté client
2. **Toujours vérifier les webhooks** avec les signatures
3. **Logger les transactions** pour audit et debug
4. **Tester en mode sandbox** avant la production
5. **Surveiller les échecs de paiement** et les tentatives frauduleuses

## Notifications automatiques

### Types de notifications implémentées

#### 1. Notifications utilisateur (Toast)

- ✅ Paiement en cours
- ✅ Paiement réussi
- ❌ Paiement échoué
- ⚠️ Paiement annulé
- 💡 Instructions et conseils

#### 2. Emails automatiques (via webhooks)

- **Confirmation de paiement** : Envoyé après paiement réussi
- **Échec de paiement** : Notifie les tentatives échouées
- **Renouvellement d'abonnement** : Confirmation des prélèvements
- **Annulation d'abonnement** : Information de fin de service

#### 3. Notifications internes

- **Nouvelles commandes** : Alertes équipe commerciale
- **Échecs de paiement** : Alertes équipe support
- **Problèmes techniques** : Notifications développeurs

## Tests

### Tests recommandés

#### 1. Tests de paiement

```bash
# Cartes de test Stripe
4242424242424242  # Visa - Succès
4000000000000002  # Visa - Échec générique
4000000000009995  # Visa - Fonds insuffisants
4000000000000069  # Visa - Carte expirée
```

#### 2. Tests d'abonnement

- Création d'abonnement
- Renouvellement automatique
- Annulation d'abonnement
- Modification d'abonnement

#### 3. Tests de webhook

- Simulation d'événements Stripe
- Vérification des notifications
- Test de résilience aux pannes

## Déploiement

### Variables d'environnement production

```bash
# Production Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# URLs de retour
NEXT_PUBLIC_BASE_URL=https://votre-domaine.com
```

### Configuration du webhook en production

1. Ajoutez l'URL de production : `https://votre-domaine.com/api/stripe/webhook`
2. Activez le mode live dans Stripe
3. Testez les paiements avec de vraies cartes en mode test
4. Surveillez les logs de webhook

## Support et maintenance

### Monitoring recommandé

1. **Logs de paiement** : Surveillance des transactions
2. **Taux de succès** : Métrique des paiements réussis
3. **Temps de réponse** : Performance des APIs
4. **Erreurs webhook** : Détection des problèmes

### Contact et support

- **Documentation Stripe** : [https://stripe.com/docs](https://stripe.com/docs)
- **Support technique** : support@alufani.com
- **Dashboard Stripe** : Surveillance en temps réel des paiements

---

_Cette intégration a été développée pour ALUFANI ERP avec les meilleures pratiques de sécurité et d'expérience utilisateur._
