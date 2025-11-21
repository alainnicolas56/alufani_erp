# 🚀 INSTALLATION ALUFANI ERP sur NAS QNAP

## 📋 Prérequis QNAP

### 1. **Container Station activé**

- Allez dans **App Center** → Installez **Container Station**
- Container Station inclut Docker et Docker Compose

### 2. **SSH activé**

- **Panneau de contrôle** → **Telnet / SSH**
- Cochez "Activer le service SSH"
- Port : 22 (par défaut)

### 3. **Informations nécessaires**

- **Adresse IP du NAS** : (ex: 192.168.1.100)
- **Utilisateur admin** : admin
- **Mot de passe admin** : votre mot de passe QNAP

## 🎯 Installation rapide

### **Étape 1: Vérifiez l'adresse IP de votre QNAP**

```bash
# Depuis votre PC, testez la connectivité
ping [IP_DE_VOTRE_QNAP]
```

### **Étape 2: Connectez-vous en SSH**

```bash
ssh admin@[IP_DE_VOTRE_QNAP]
```

### **Étape 3: Vérifiez Docker**

```bash
# Sur le QNAP, vérifiez que Container Station est installé
docker --version
docker-compose --version
```

### **Étape 4: Créez le répertoire de projet**

```bash
# Sur le QNAP
mkdir -p /share/Container/alufani-erp
cd /share/Container/alufani-erp
```

### **Étape 5: Transférez les fichiers depuis votre PC**

```bash
# Modifiez d'abord l'IP dans transfer-to-nas.sh
# Puis lancez le transfert
./transfer-to-nas.sh
```

## 🔧 Configuration spécifique QNAP

### **Répertoires QNAP typiques :**

- **Applications** : `/share/Container/`
- **Données** : `/share/[NOM_DU_VOLUME]/`
- **Docker** : Géré par Container Station

### **Ports par défaut :**

- **SSH** : 22
- **Interface web** : 8080 ou 443
- **Application ERP** : 3000

### **Permissions :**

- L'utilisateur `admin` a accès au répertoire `/share/Container/`
- Container Station gère automatiquement les permissions Docker

## 🌐 Accès après installation

- **Application** : `http://[IP_QNAP]:3000`
- **Container Station** : Interface web QNAP → Container Station
- **SSH** : `ssh admin@[IP_QNAP]`

## 📝 Différences avec TerraNAS

| Aspect          | QNAP                | TerraNAS              |
| --------------- | ------------------- | --------------------- |
| **SSH Port**    | 22                  | 2222                  |
| **Docker**      | Container Station   | Installation manuelle |
| **Répertoire**  | `/share/Container/` | `/volume1/docker/`    |
| **Interface**   | QTS                 | TOS                   |
| **Utilisateur** | admin               | ALUFANI/admin         |

---

**Quelle est l'adresse IP de votre NAS QNAP ?**
Je mettrai à jour automatiquement tous les scripts avec la bonne adresse.
