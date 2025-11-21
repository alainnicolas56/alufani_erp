# Script PowerShell pour transférer les fichiers vers NAS TERRANAS
# Utilisation: .\transfer-to-nas.ps1

param(
    [string]$NasIP = "192.168.50.199",
    [string]$NasPort = "22",
    [string]$NasUser = "admin",
    [string]$NasPath = "/share/Container/alufani-erp"
)

Write-Host "🚀 Transfert des fichiers vers NAS TERRANAS" -ForegroundColor Blue
Write-Host "================================================" -ForegroundColor Blue
Write-Host "📍 Destination: $NasUser@$NasIP`:$NasPort" -ForegroundColor Yellow
Write-Host "📁 Répertoire: $NasPath" -ForegroundColor Yellow
Write-Host ""

# Vérifier la connectivité
Write-Host "🔍 Vérification de la connectivité..." -ForegroundColor Yellow
$ping = Test-Connection -ComputerName $NasIP -Count 1 -Quiet
if ($ping) {
    Write-Host "✅ NAS accessible" -ForegroundColor Green
} else {
    Write-Host "❌ NAS non accessible à l'adresse $NasIP" -ForegroundColor Red
    exit 1
}

# Créer le répertoire de destination
Write-Host "📁 Création du répertoire de destination..." -ForegroundColor Yellow
$sshCmd = "ssh -p $NasPort $NasUser@$NasIP `"mkdir -p $NasPath`""
Invoke-Expression $sshCmd

# Liste des fichiers à transférer
$filesToTransfer = @(
    "Dockerfile",
    "docker-compose.yml",
    ".env.nas",
    "init-database.sh",
    "backup-script.sh",
    "deploy-nas.sh",
    "database-setup.sql",
    "mysql-config",
    "package.json",
    "package-lock.json",
    "next.config.ts",
    "tsconfig.json",
    "postcss.config.mjs",
    "components.json",
    "src",
    "public",
    "DEMARRAGE_RAPIDE_NAS.md",
    "INSTALLATION_NAS_TERRANAS.md"
)

Write-Host "📤 Transfert des fichiers du projet..." -ForegroundColor Yellow
Write-Host "Cela peut prendre quelques minutes selon la taille du projet..."

foreach ($item in $filesToTransfer) {
    if (Test-Path $item) {
        Write-Host "📦 Transfert: $item" -ForegroundColor Cyan
        $scpCmd = "scp -P $NasPort -r `"$item`" $NasUser@$NasIP`:$NasPath/"
        Invoke-Expression $scpCmd
    } else {
        Write-Host "⚠️  Fichier non trouvé: $item" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "🎉 Transfert terminé avec succès !" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Prochaines étapes:" -ForegroundColor Yellow
Write-Host "1. Connectez-vous au NAS: ssh -p $NasPort $NasUser@$NasIP"
Write-Host "2. Allez dans le répertoire: cd $NasPath"
Write-Host "3. Lancez l'installation: ./deploy-nas.sh"
Write-Host ""
Write-Host "================================================" -ForegroundColor Blue