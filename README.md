# De Dilemmagenerator

Next.js (App Router + TypeScript) app die:
- een dilemma-input omzet naar een verhaal met Claude
- een fotorealistisch beeld genereert met DALL-E 3
- een unieke deel-link opslaat en toont

## 1) Installeren

```bash
npm install
cp .env.example .env
```

Vul daarna API keys in bij `.env`.

## 2) Database starten

```bash
npm run db:migrate
```

## 3) Voorbeeldkaarten uploaden

Start de app en open:

`/voorbeelden`

Upload daar 1 JSON-bestand met meerdere kaarten. De eerste kaart wordt automatisch de cover op de landingspagina.

## 4) App draaien

```bash
npm run dev
```

Open `http://localhost:3000`.
