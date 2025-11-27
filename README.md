# Train Dashboard

Dashboard web professionale per il monitoraggio dei treni in tempo reale.

## 🚀 Funzionalità

### Per Utenti
- Ricerca treni tramite ID o percorso
- Visualizzazione posizione GPS in tempo reale
- Informazioni dettagliate sul treno (velocità, potenza, energia, progresso)

### Per Tecnici
- **Dashboard Real-time**: Monitoraggio in tempo reale con grafici aggiornati ogni 2 secondi
- **Dati Storici**: Analisi storica con filtri per data
- **Mappa GPS**: Tracciamento treno con animazione automatica

## 🛠️ Stack Tecnologico

- **React** + **TypeScript** + **Vite**
- **React Router** per il routing
- **Recharts** per i grafici
- **Leaflet** + **React-Leaflet** per le mappe
- **CSS Modules** per gli stili

## 📦 Installazione

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build
```

## 🔐 Credenziali di Accesso

### Tecnici
Accedi con uno dei seguenti codici:
- `TECH2024`
- `ADMIN2024`
- `SUPER2024`
- `TEC001`
- `TEC002`

### Utenti
Registrati tramite la pagina di registrazione per creare un account utente.

## 📁 Struttura del Progetto

```
src/
  components/
    Realtime/     # Componenti dashboard real-time
    History/      # Componenti dati storici
    Map/          # Componenti mappa GPS
    UI/           # Componenti UI riutilizzabili
  pages/          # Pagine dell'applicazione
  data/           # Dati mock JSON
  utils/           # Utility e hooks
  contexts/       # Context React (Auth)
```

## 🎨 Caratteristiche

- ✅ Design responsive e moderno
- ✅ Autenticazione con due tipi di utenti
- ✅ Grafici real-time aggiornati automaticamente
- ✅ Mappa GPS con animazione treno
- ✅ Filtri per dati storici
- ✅ Sistema di registrazione utenti

## 📝 Licenza

Questo progetto è stato creato per scopi didattici e dimostrativi.
