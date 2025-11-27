# Script PowerShell per pubblicare su GitHub
# Esegui questo script dopo aver installato Git

Write-Host "=== Setup GitHub Repository ===" -ForegroundColor Cyan
Write-Host ""

# Verifica se Git è installato
try {
    $gitVersion = git --version
    Write-Host "Git trovato: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "ERRORE: Git non è installato!" -ForegroundColor Red
    Write-Host "Scarica Git da: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "Dopo l'installazione, riavvia il terminale e riesegui questo script." -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Inserisci il tuo username GitHub:" -ForegroundColor Yellow
$username = Read-Host

if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host "Username non valido!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Inizializzazione repository Git..." -ForegroundColor Cyan

# Inizializza Git se non già fatto
if (-not (Test-Path .git)) {
    git init
    Write-Host "Repository Git inizializzato" -ForegroundColor Green
} else {
    Write-Host "Repository Git già inizializzato" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Aggiunta file al repository..." -ForegroundColor Cyan
git add .

Write-Host ""
Write-Host "Creazione commit iniziale..." -ForegroundColor Cyan
git commit -m "Initial commit: Train Dashboard completo"

Write-Host ""
Write-Host "Collegamento al repository remoto..." -ForegroundColor Cyan
$remoteUrl = "https://github.com/$username/PROJECT-WORK.git"

# Rimuovi remote esistente se presente
git remote remove origin 2>$null

# Aggiungi nuovo remote
git remote add origin $remoteUrl

Write-Host ""
Write-Host "Configurazione branch principale..." -ForegroundColor Cyan
git branch -M main

Write-Host ""
Write-Host "=== Comandi completati! ===" -ForegroundColor Green
Write-Host ""
Write-Host "Ora esegui questo comando per caricare i file su GitHub:" -ForegroundColor Yellow
Write-Host "git push -u origin main" -ForegroundColor White
Write-Host ""
Write-Host "Se GitHub richiede autenticazione:" -ForegroundColor Yellow
Write-Host "1. Vai su https://github.com/settings/tokens" -ForegroundColor White
Write-Host "2. Crea un Personal Access Token (classic)" -ForegroundColor White
Write-Host "3. Usa il token come password quando richiesto" -ForegroundColor White
Write-Host ""


