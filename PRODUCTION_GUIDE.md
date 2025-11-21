# 🚀 GUIDE DE DÉPLOIEMENT EN PRODUCTION - ALUFANI ERP

## 📋 Checklist de Production

### ✅ 1. Configuration des Variables d'Environnement

```bash
# Copiez le fichier d'exemple
cp .env.production.example .env.local

# Éditez et remplissez toutes les variables
nano .env.local
```

**Variables critiques à configurer :**

- `CLERK_SECRET_KEY` - Clé secrète Clerk (live)
- `DB_HOST`, `DB_USER`, `DB_PASSWORD` - Base de données production
- `STRIPE_SECRET_KEY` - Clé Stripe live (si utilisé)
- `JWT_SECRET` - Clé de chiffrement forte

### ✅ 2. Base de Données Production

```sql
-- Créer la base de données
CREATE DATABASE alufani_erp_production
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Créer un utilisateur dédié
CREATE USER 'erp_user'@'%' IDENTIFIED BY 'mot_de_passe_securise';
GRANT SELECT, INSERT, UPDATE, DELETE ON alufani_erp_production.* TO 'erp_user'@'%';
FLUSH PRIVILEGES;
```

### ✅ 3. Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod

# Configurer les variables d'environnement sur Vercel
vercel env add CLERK_SECRET_KEY
vercel env add DB_HOST
# ... etc pour toutes les variables
```

### ✅ 4. Configuration DNS et Domaine

1. Configurez votre domaine personnalisé sur Vercel
2. Mettez à jour `NEXT_PUBLIC_APP_URL` avec votre domaine
3. Configurez les redirections HTTPS

### ✅ 5. Sécurité Production

- [ ] Toutes les API de développement désactivées ou protégées
- [ ] Headers de sécurité configurés (voir `next.config.ts`)
- [ ] Certificat SSL configuré
- [ ] CORS correctement configuré
- [ ] Pas de secrets exposés dans le code

### ✅ 6. Performance

- [ ] Images optimisées
- [ ] Bundle analysé et optimisé
- [ ] Cache configuré
- [ ] CDN activé (Vercel Edge Network)

### ✅ 7. Monitoring et Logs

```bash
# Configurer Sentry pour le monitoring d'erreurs
npm install @sentry/nextjs

# Ajouter analytics si nécessaire
# Google Analytics, Vercel Analytics, etc.
```

## 🔧 Commandes de Production

```bash
# Build local pour tester
npm run build
npm start

# Déploiement complet avec vérifications
chmod +x scripts/deploy-production.sh
./scripts/deploy-production.sh

# Vérifier le statut de l'application
curl -f https://votre-domaine.com/api/health || echo "API non accessible"
```

## 📊 Monitoring Post-Déploiement

### Vérifications immédiates :

1. ✅ Application accessible sur le domaine
2. ✅ Authentification Clerk fonctionne
3. ✅ Connexion base de données OK
4. ✅ Génération PDF fonctionne
5. ✅ Toutes les pages se chargent
6. ✅ Formulaires fonctionnent

### Surveillance continue :

- Logs d'erreur (Vercel Analytics)
- Performance (Core Web Vitals)
- Uptime monitoring
- Sauvegarde base de données

## 🛡️ Sécurité en Production

### API de Développement

Les routes `/api/dev/*` sont désactivées en production ou protégées.

### Variables sensibles

Aucune clé secrète dans le code source, tout dans les variables d'environnement.

### Base de données

- Connexions SSL uniquement
- Utilisateur avec privilèges minimaux
- Sauvegardes automatiques

## 📈 Optimisations Recommandées

1. **Cache Redis** : Pour les sessions et données fréquentes
2. **CDN Images** : Optimisation automatique des images
3. **Backup automatique** : Base de données et fichiers
4. **Monitoring** : Uptime, performance, erreurs

## 🆘 Dépannage

### Problèmes courants :

**Erreur 500 - Internal Server Error**

- Vérifiez les logs Vercel
- Validez les variables d'environnement
- Testez la connexion base de données

**PDF ne se génère pas**

- Vérifiez les permissions API
- Testez avec l'outil de calibrage
- Vérifiez les logs côté serveur

**Authentification échoue**

- Validez les clés Clerk live
- Vérifiez la configuration des domaines
- Testez en navigation privée

## 📞 Support

Pour tout problème en production :

1. Consultez les logs Vercel
2. Vérifiez le statut des services tiers (Clerk, DB)
3. Testez en local avec les mêmes variables d'environnement

---

🎉 **Félicitations ! Votre ERP Alufani est maintenant en production !**
