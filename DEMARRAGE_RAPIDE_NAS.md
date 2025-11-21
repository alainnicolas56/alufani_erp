# 🚀 DÉMARRAGE RAPIDE - ALUFANI ERP sur NAS TERRANAS

## 🎯 Installation en 5 minutes

### 1. Prérequis sur votre NAS TERRANAS

```bash
# Vérifiez que Docker est installé
docker --version
docker-compose --version

# Si Docker n'est pas installé, installez-le via le gestionnaire de packages du NAS
```

### 2. Transfert des fichiers

**Option A: Transfert automatique (Recommandé)**

```bash
# Utilisez le script automatique
chmod +x transfer-to-nas.sh
./transfer-to-nas.sh
```

**Option B: Transfert manuel**

```bash
# Depuis votre PC Windows, transférez tout le projet vers le NAS (port SSH 2222)
scp -P 2222 -r g:\ALUFANI_ERP\* ALUFANI@192.168.50.224:~/alufani-erp/
# Note: Utilisez -P (majuscule) pour le port avec scp
```

**Option C: PowerShell (Windows)**

```powershell
# Depuis PowerShell
.\transfer-to-nas.ps1
```

### 3. Installation automatique

```bash
# Connectez-vous en SSH à votre NAS (port 2222)
ssh -p 2222 ALUFANI@192.168.50.224

# Allez dans le répertoire du projet
cd ~/alufani-erp

# Rendez le script exécutable et lancez l'installation
chmod +x deploy-nas.sh
./deploy-nas.sh
```

### 4. Configuration des variables d'environnement

```bash
# Éditez le fichier .env avec vos vraies configurations
nano /volume1/docker/alufani-erp/.env

# Variables importantes à modifier :
# - MYSQL_ROOT_PASSWORD (mot de passe fort)
# - MYSQL_PASSWORD (mot de passe fort)
# - NEXTAUTH_URL (http://192.168.50.224:3000)
# - JWT_SECRET (clé forte de 32+ caractères)
# - Clés Clerk si vous utilisez l'authentification
```

### 5. Redémarrage final

```bash
cd /volume1/docker/alufani-erp
docker-compose restart
```

## 🌐 Accès à l'application

### Local (réseau domestique)

- **URL** : `http://192.168.50.224:3000`
- Votre NAS est accessible à cette adresse

### Externe (depuis Internet)

1. **Port forwarding** sur votre box :

   - Port externe : 8080 → Port interne : 3000
   - IP destination : adresse de votre NAS

2. **URL d'accès** : `http://VOTRE_IP_PUBLIQUE:8080`

## 🔧 Commandes utiles

```bash
# Aller dans le répertoire du projet
cd /volume1/docker/alufani-erp

# Voir l'état des services
docker-compose ps

# Voir les logs en temps réel
docker-compose logs -f

# Redémarrer l'application
docker-compose restart alufani-app

# Redémarrer MySQL
docker-compose restart mysql

# Arrêter tous les services
docker-compose down

# Démarrer tous les services
docker-compose up -d

# Sauvegarde manuelle de la base de données
docker-compose run backup

# Voir l'utilisation des ressources
docker stats
```

## 🛠️ Configuration post-installation

### 1. Authentification Clerk (Optionnel)

1. Créez un compte sur https://dashboard.clerk.dev/
2. Créez un nouveau projet
3. Récupérez vos clés API
4. Ajoutez-les dans le fichier `.env`
5. Redémarrez l'application

### 2. Paiements Stripe (Optionnel)

1. Créez un compte sur https://dashboard.stripe.com/
2. Récupérez vos clés API (mode test d'abord)
3. Ajoutez-les dans le fichier `.env`
4. Configurez les webhooks
5. Redémarrez l'application

## 🔍 Dépannage

### Problème de connexion SSH

```bash
# Si SSH refuse la connexion sur le port 22, essayez le port 2222
ssh -p 2222 ALUFANI@192.168.50.224

# Pour accepter la clé d'hôte lors de la première connexion
ssh -p 2222 -o StrictHostKeyChecking=no ALUFANI@192.168.50.224

# Vérifier que SSH est activé sur le NAS (interface web)
# Panneau de configuration → Services réseau → SSH
```

### Application inaccessible

```bash
# Vérifiez que les conteneurs fonctionnent
docker-compose ps

# Vérifiez les logs
docker-compose logs alufani-app

# Vérifiez la connectivité réseau
ping 192.168.1.100
telnet 192.168.1.100 3000
```

### Erreur de base de données

```bash
# Vérifiez les logs MySQL
docker-compose logs mysql

# Redémarrez MySQL
docker-compose restart mysql

# Vérifiez la connectivité MySQL
docker-compose exec mysql mysql -u erp_user -p alufani_erp
```

### Problème de mémoire

```bash
# Vérifiez l'utilisation des ressources
docker stats

# Si nécessaire, modifiez la configuration MySQL
nano mysql-config/my.cnf
# Réduisez innodb_buffer_pool_size à 128M
docker-compose restart mysql
```

## 📱 URLs importantes

- **Application** : http://192.168.50.224:3000
- **Base de données** : 192.168.50.224:3306
- **API de santé** : http://192.168.50.224:3000/api/health
- **SSH** : ssh -p 2222 ALUFANI@192.168.50.224
- **Logs** : /volume1/docker/alufani-erp/logs
- **Sauvegardes** : /volume1/docker/alufani-erp/backups

## 🎉 C'est terminé !

Votre application ALUFANI ERP est maintenant installée et accessible sur votre NAS TERRANAS. Vous pouvez commencer à l'utiliser pour gérer votre entreprise depuis n'importe quel appareil de votre réseau domestique (ou depuis Internet si vous avez configuré l'accès externe).

### Prochaines étapes recommandées :

1. 🔐 Configurez l'authentification Clerk
2. 💾 Planifiez des sauvegardes automatiques
3. 🛡️ Configurez HTTPS avec un reverse proxy
4. 📱 Testez l'accès depuis différents appareils
