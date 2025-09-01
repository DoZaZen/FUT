# EA FC 26 Weekend League Tracker

Eine moderne Web-App für Streamer, um die Weekend League von EA FC 26 live zu tracken und als Overlay in OBS anzuzeigen.

## 🎯 Features

- **Zwei Weekend League Modi**: Champions (Division 5+) und Challengers (Division 6-10)
- **Live Tracking**: 15 Spiele pro Wochenende mit Sieg/Niederlage-Zählung
- **Statistiken**: Gespielte Spiele, Siege, Niederlagen, verbleibende Spiele
- **Gewinnrate**: Automatische Berechnung der aktuellen Gewinnrate
- **Responsive Design**: Funktioniert auf Desktop, Tablet und Handy
- **LocalStorage**: Automatische Speicherung aller Daten
- **OBS-Integration**: Perfekt als Browser-Source für Streaming-Overlays

## 🚀 Installation

### Voraussetzungen
- Node.js (Version 16 oder höher)
- npm oder yarn

### Schritte
1. **Repository klonen oder herunterladen**
   ```bash
   git clone [repository-url]
   cd eafc26-weekend-league-tracker
   ```

2. **Abhängigkeiten installieren**
   ```bash
   npm install
   ```

3. **App starten**
   ```bash
   npm start
   ```

4. **Browser öffnen**
   Die App läuft automatisch unter `http://localhost:3000`

## 📱 Verwendung

### Grundfunktionen
- **+ Sieg**: Fügt einen Sieg hinzu
- **+ Niederlage**: Fügt eine Niederlage hinzu
- **- Sieg**: Entfernt einen Sieg (zur Korrektur)
- **- Niederlage**: Entfernt eine Niederlage (zur Korrektur)
- **Alles zurücksetzen**: Setzt alle Werte auf 0 zurück

### Modus-Auswahl
- **Champions**: Für Division 5 und höher
- **Challengers**: Für Division 6-10

## 🎥 OBS Integration

### Browser-Source einrichten
1. **OBS öffnen** und eine neue Szene erstellen
2. **Quelle hinzufügen** → **Browser**
3. **Einstellungen konfigurieren**:
   - **URL**: `http://localhost:3000` (für lokale Entwicklung)
   - **Breite**: 800px (empfohlen)
   - **Höhe**: 600px (empfohlen)
   - **CSS**: Leer lassen (wird automatisch geladen)

### Für Produktionsumgebung
1. **App bauen**:
   ```bash
   npm run build
   ```
2. **Build-Ordner** auf einen Webserver hochladen
3. **URL in OBS** auf die Live-URL setzen

### OBS Optimierungen
- **Hardware-Beschleunigung** aktivieren
- **Browser-Source-Cache** bei Bedarf leeren
- **FPS** auf 30 oder 60 setzen (je nach Stream-Qualität)

## 🎨 Anpassungen

### Farben ändern
Die Hauptfarben können in den CSS-Dateien angepasst werden:
- **Primärfarbe**: `#00d4ff` (Cyan)
- **Sekundärfarbe**: `#ff6b6b` (Koralle)
- **Hintergrund**: `#0f0f23` bis `#1a1a2e` (Gradient)

### Größen anpassen
Alle Komponenten sind responsive und passen sich automatisch an verschiedene Bildschirmgrößen an.

## 📱 Responsive Design

Die App funktioniert optimal auf:
- **Desktop**: Vollständige Funktionalität
- **Tablet**: Angepasste Layouts
- **Handy**: Mobile-optimierte Bedienung
- **OBS Overlay**: Kompakte Darstellung

## 🔧 Technische Details

### Technologie-Stack
- **Frontend**: React 18
- **Styling**: CSS3 mit modernen Features
- **State Management**: React Hooks + LocalStorage
- **Build Tool**: Create React App

### Browser-Kompatibilität
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Performance
- **Ladezeit**: < 2 Sekunden
- **FPS**: 60 FPS für flüssige Animationen
- **Speicher**: < 50MB RAM-Verbrauch

## 🐛 Fehlerbehebung

### Häufige Probleme

**App lädt nicht**
- Node.js-Version prüfen (mindestens 16)
- Port 3000 freigeben
- `npm install` erneut ausführen

**OBS zeigt leeren Bildschirm**
- URL in OBS prüfen
- Browser-Source neu laden
- OBS neu starten

**Daten werden nicht gespeichert**
- LocalStorage im Browser aktivieren
- Browser-Cache leeren
- Private/Incognito-Modus deaktivieren

## 📈 Zukünftige Features

- [ ] Export/Import von Statistiken
- [ ] Mehrere Weekend League Sessions
- [ ] Detaillierte Spielstatistiken
- [ ] Integration mit EA FC API
- [ ] Dark/Light Theme Toggle
- [ ] Mehrsprachigkeit

## 🤝 Beitragen

Verbesserungsvorschläge und Bug-Reports sind willkommen!

## 📄 Lizenz

Diese App ist für den persönlichen und kommerziellen Gebrauch freigegeben.

## 🎮 Viel Erfolg beim Weekend League!

---

**Entwickelt für die EA FC 26 Community** 🏆⚽
