# Guida per pubblicare su GitHub

## Prerequisiti

1. **Installa Git** (se non già installato):
   - Scarica da: https://git-scm.com/download/win
   - Segui l'installazione guidata
   - Riavvia il terminale dopo l'installazione

2. **Crea un account GitHub** (se non ce l'hai):
   - Vai su: https://github.com
   - Clicca su "Sign up" e crea un account

## Passaggi per pubblicare su GitHub

### 1. Crea un nuovo repository su GitHub

1. Vai su https://github.com
2. Clicca sul pulsante **"+"** in alto a destra → **"New repository"**
3. Compila i campi:
   - **Repository name**: `train-dashboard` (o un nome a tua scelta)
   - **Description**: "Dashboard web per il monitoraggio dei treni"
   - **Visibility**: Scegli **Public** o **Private**
   - **NON** spuntare "Add a README file" (lo abbiamo già)
   - **NON** aggiungere .gitignore o licenza
4. Clicca su **"Create repository"**

### 2. Inizializza Git nel progetto

Apri il terminale nella cartella del progetto e esegui:

```bash
# Inizializza il repository Git
git init

# Aggiungi tutti i file
git add .

# Crea il primo commit
git commit -m "Initial commit: Train Dashboard completo"
```

### 3. Collega il repository locale a GitHub

GitHub ti mostrerà i comandi dopo aver creato il repository. Dovrai eseguire:

```bash
# Sostituisci USERNAME con il tuo username GitHub
git remote add origin https://github.com/USERNAME/train-dashboard.git

# Verifica che il remote sia stato aggiunto
git remote -v
```

### 4. Pubblica il codice su GitHub

```bash
# Rinomina il branch principale (se necessario)
git branch -M main

# Carica il codice su GitHub
git push -u origin main
```

### 5. Verifica

Vai sul tuo repository GitHub e dovresti vedere tutti i file del progetto!

## Comandi Git utili per il futuro

```bash
# Controlla lo stato dei file
git status

# Aggiungi file modificati
git add .

# Crea un commit
git commit -m "Descrizione delle modifiche"

# Carica le modifiche su GitHub
git push

# Scarica le modifiche da GitHub
git pull
```

## Note Importanti

- **NON** committare file sensibili (password, chiavi API, ecc.)
- Il file `.gitignore` è già configurato per escludere `node_modules` e altri file non necessari
- Ricorda di fare commit regolari quando fai modifiche importanti

## Risoluzione Problemi

### Se Git non è riconosciuto:
- Riavvia il terminale dopo l'installazione di Git
- Verifica che Git sia nel PATH di sistema

### Se hai errori di autenticazione:
- GitHub ora richiede un Personal Access Token invece della password
- Crea un token su: https://github.com/settings/tokens
- Usa il token come password quando richiesto

### Se vuoi aggiornare il repository:
```bash
git add .
git commit -m "Descrizione aggiornamenti"
git push
```


