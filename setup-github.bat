@echo off
echo === Setup GitHub Repository ===
echo.

REM Verifica se Git e installato
git --version >nul 2>&1
if errorlevel 1 (
    echo ERRORE: Git non e installato!
    echo Scarica Git da: https://git-scm.com/download/win
    echo Dopo l'installazione, riavvia il terminale e riesegui questo script.
    pause
    exit /b 1
)

echo Git trovato!
echo.
echo Inserisci il tuo username GitHub:
set /p username=

if "%username%"=="" (
    echo Username non valido!
    pause
    exit /b 1
)

echo.
echo Inizializzazione repository Git...
if not exist .git (
    git init
    echo Repository Git inizializzato
) else (
    echo Repository Git gia inizializzato
)

echo.
echo Aggiunta file al repository...
git add .

echo.
echo Creazione commit iniziale...
git commit -m "Initial commit: Train Dashboard completo"

echo.
echo Collegamento al repository remoto...
git remote remove origin 2>nul
git remote add origin https://github.com/%username%/PROJECT-WORK.git

echo.
echo Configurazione branch principale...
git branch -M main

echo.
echo === Comandi completati! ===
echo.
echo Ora esegui questo comando per caricare i file su GitHub:
echo git push -u origin main
echo.
echo Se GitHub richiede autenticazione:
echo 1. Vai su https://github.com/settings/tokens
echo 2. Crea un Personal Access Token (classic)
echo 3. Usa il token come password quando richiesto
echo.
pause


