# Instructions pour installation manuelle sur QNAP

## 📁 Étape 1: Créer le dossier sur QNAP

1. Ouvrez http://192.168.50.199 dans votre navigateur
2. Connectez-vous avec vos identifiants QNAP
3. Ouvrez "File Station"
4. Naviguez vers /Container ou créez un dossier "alufani-erp"

## 📤 Étape 2: Uploader les fichiers

Uploadez ces fichiers essentiels via File Station :

- Dockerfile
- docker-compose.yml
- .env.nas (renommez en .env)
- database-setup.sql
- init-database.sh
- backup-script.sh
- mysql-config/ (tout le dossier)
- src/ (tout le dossier)
- public/ (tout le dossier)
- package.json
- next.config.ts
- tsconfig.json

## 🐳 Étape 3: Container Station

1. Ouvrez "Container Station" depuis l'interface QNAP
2. Allez dans "Applications"
3. Cliquez sur "Créer" → "Créer une application"
4. Choisissez le dossier où vous avez uploadé les fichiers
5. Container Station détectera automatiquement docker-compose.yml

## ⚙️ Étape 4: Configuration

Avant de lancer, éditez le fichier .env dans File Station :

- NEXTAUTH_URL=http://192.168.50.199:3000
- Changez tous les mots de passe
- Ajoutez vos clés Clerk si nécessaire

## 🚀 Étape 5: Lancement

Dans Container Station, cliquez sur "Démarrer" pour lancer l'application.

Votre ERP sera accessible sur : http://192.168.50.199:3000
