# 🏠 Installation ALUFANI ERP sur NAS TER```bash

# Depuis votre PC Windows (PowerShell ou WSL)

scp -P 2222 -r g:\ALUFANI_ERP/\* ALUFANI@192.168.50.224:/volume1/docker/alufani-erp/

````S

## 📋 Prérequis

### Configuration NAS TERRANAS

- Docker et Docker Compose installés sur votre NAS
- Accès SSH au NAS
- Au moins 2GB de RAM disponible
- Ports 3000 (application) et 3306 (MySQL) libres

### Paramètres réseau

- Adresse IP fixe de votre NAS (ex: 192.168.1.100)
- Port forwarding configuré si accès depuis l'extérieur
- Nom de domaine ou DynDNS (optionnel)

## 🚀 Étapes d'Installation

### 1. Connexion SSH au NAS

```bash
ssh ALUFANI@192.168.50.224 -p 2222
# Remplacez par l'IP de votre NAS et votre nom d'utilisateur
````

### 2. Création du répertoire de travail

```bash
# Créer le répertoire pour l'application
sudo mkdir -p /volume1/docker/alufani-erp
cd /volume1/docker/alufani-erp

# Créer les sous-répertoires
mkdir -p mysql-data logs app
```

### 3. Transfert des fichiers

Transférez tous les fichiers de votre projet vers le NAS :

```bash
# Depuis votre PC Windows (PowerShell ou WSL)
scp -r g:\ALUFANI_ERP/* admin@192.168.1.100:/volume1/docker/alufani-erp/app/
```

## 🐳 Configuration Docker

Les fichiers Docker seront créés automatiquement dans les étapes suivantes.

## 🔧 Configuration Réseau

### Accès local (réseau domestique)

- URL d'accès : `http://192.168.1.100:3000`
- Remplacez l'IP par celle de votre NAS

### Accès externe (Internet)

1. Configurez le port forwarding sur votre box :

   - Port externe : 8080 → Port interne : 3000
   - IP de destination : adresse de votre NAS

2. URL d'accès : `http://votre-ip-publique:8080`

### Avec nom de domaine

1. Configurez un DynDNS (ex: DuckDNS, No-IP)
2. URL d'accès : `http://votre-domaine.duckdns.org:8080`

## 🛡️ Sécurité

### Pare-feu NAS

- Autorisez uniquement les ports nécessaires (3000, 22 pour SSH)
- Limitez l'accès SSH aux IPs de confiance

### Mots de passe

- Changez les mots de passe par défaut dans les variables d'environnement
- Utilisez des mots de passe forts pour MySQL

### HTTPS (Recommandé)

Pour un accès sécurisé, configurez un reverse proxy avec SSL :

- Nginx Proxy Manager (disponible sur NAS)
- Let's Encrypt pour les certificats gratuits

## 📊 Monitoring

### Logs de l'application

```bash
# Voir les logs en temps réel
docker-compose logs -f alufani-app

# Logs MySQL
docker-compose logs -f mysql
```

### Ressources système

- Surveillez l'utilisation CPU/RAM via l'interface du NAS
- L'application consomme environ 200-500MB de RAM

## 🔄 Maintenance

### Mise à jour de l'application

```bash
cd /volume1/docker/alufani-erp
docker-compose down
# Transférez les nouveaux fichiers
docker-compose build --no-cache
docker-compose up -d
```

### Sauvegarde de la base de données

```bash
# Sauvegarde automatique quotidienne
docker exec mysql mysqldump -u erp_user -p alufani_erp > backup_$(date +%Y%m%d).sql
```

## 🆘 Dépannage

### Problèmes courants

1. **Port 3000 déjà utilisé**

   ```bash
   sudo netstat -tlnp | grep :3000
   sudo kill -9 <PID>
   ```

2. **Erreur de connexion MySQL**

   - Vérifiez les variables d'environnement
   - Redémarrez le conteneur MySQL

3. **Application inaccessible**
   - Vérifiez que Docker est démarré
   - Contrôlez les règles de pare-feu

### Commandes utiles

```bash
# Status des conteneurs
docker-compose ps

# Redémarrer l'application
docker-compose restart alufani-app

# Voir l'utilisation des ressources
docker stats
```

## 📞 Support

- Vérifiez les logs pour diagnostiquer les problèmes
- Assurez-vous que toutes les variables d'environnement sont correctement configurées
- Testez la connectivité réseau entre les conteneurs

---

**Important** : Cette installation est destinée à un usage personnel sur votre réseau domestique. Pour un usage professionnel ou un accès Internet large, des mesures de sécurité supplémentaires sont recommandées.
