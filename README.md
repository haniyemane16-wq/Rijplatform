# Rijinstructeur Leerplatform

Een studiehulp voor rijinstructeurs die zich voorbereiden op het CBR-examen. Het platform biedt theorie per onderwerp, oefenvragen met directe feedback, een toets modus, en voortgangsregistratie.

## Functionaliteiten

- **6 onderwerpen**: Verkeersregels, Voertuigkennis, Gevaarherkenning, Lesgevende vaardigheden, Pedagogiek, Wetgeving
- **Theorie**: Per onderwerp twee uitgebreide theoriepagina's
- **Oefenmodus**: Meerkeuze vragen met directe feedback en uitleg
- **Toets modus**: Alle vragen door elkaar — ideaal als eindtoets
- **Resultaatpagina**: Score, foute antwoorden met correcte uitleg, en "Opnieuw proberen"
- **Voortgang**: Per onderwerp progressiebalk en totaaloverzicht
- **Reset voortgang**: Per onderwerp voortgang wissen

---

## Lokaal draaien

### Vereisten

- Node.js 18+
- Een Vercel Postgres database (zie hieronder)

### Stappen

1. **Repository clonen**

   ```bash
   git clone <repo-url>
   cd rijplatform
   ```

2. **Dependencies installeren**

   ```bash
   npm install
   ```

3. **Omgevingsvariabelen instellen**

   ```bash
   cp .env.local.example .env.local
   ```

   Vul de Vercel Postgres-verbindingsgegevens in (zie [Database instellen](#database-instellen) hieronder).
   Of gebruik de Vercel CLI om ze automatisch in te laden:

   ```bash
   npx vercel env pull .env.local
   ```

4. **Dev server starten**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

5. **Database vullen**

   Ga naar [http://localhost:3000/api/seed](http://localhost:3000/api/seed) om de tabellen aan te maken en alle data in te laden. Dit hoef je maar één keer te doen.

---

## Deployen op Vercel

### 1. Vercel Postgres database aanmaken

1. Ga naar [vercel.com](https://vercel.com) en log in.
2. Open je project (of maak een nieuw project aan via **Add New → Project**).
3. Ga naar het tabblad **Storage**.
4. Klik op **Create Database** en kies **Postgres**.
5. Geef de database een naam (bijv. `rijplatform-db`) en kies een regio dicht bij je gebruikers.
6. Klik op **Create**.

### 2. Omgevingsvariabelen koppelen

Na het aanmaken van de database voegt Vercel automatisch de volgende variabelen toe aan je project:

| Variabele | Beschrijving |
|---|---|
| `POSTGRES_URL` | Connectie-URL (met pooling) |
| `POSTGRES_PRISMA_URL` | Connectie-URL voor Prisma (met pgbouncer) |
| `POSTGRES_URL_NON_POOLING` | Directe connectie zonder pooling |
| `POSTGRES_USER` | Databasegebruiker |
| `POSTGRES_HOST` | Databasehost |
| `POSTGRES_PASSWORD` | Wachtwoord |
| `POSTGRES_DATABASE` | Databasenaam |

Controleer via **Settings → Environment Variables** in je Vercel-project.

### 3. Project deployen

#### Via GitHub (aanbevolen)

1. Push je code naar een GitHub-repository.
2. Ga op Vercel naar **Add New → Project** en importeer de repository.
3. Vercel detecteert automatisch Next.js als framework.
4. Klik op **Deploy**.

#### Via de Vercel CLI

```bash
npm i -g vercel
vercel
```

### 4. Database vullen na deployment

Open na de eerste deployment in je browser:

```
https://<jouw-vercel-url>/api/seed
```

Dit maakt de tabellen aan en vult de database met alle onderwerpen, theorie en vragen.

> **Let op:** De `/api/seed` route voegt alleen data toe als die nog niet bestaat (via `ON CONFLICT DO NOTHING`). Je kunt hem veilig meerdere keren aanroepen.

---

## Projectstructuur

```
rijplatform/
├── app/
│   ├── api/
│   │   ├── progress/
│   │   │   ├── route.ts              # POST: sla antwoord op
│   │   │   └── reset/route.ts        # DELETE: reset voortgang per onderwerp
│   │   ├── questions/[slug]/route.ts
│   │   └── seed/route.ts             # GET: database initialiseren
│   ├── oefenen/[slug]/
│   │   ├── page.tsx
│   │   └── PracticeClient.tsx        # Interactieve quiz
│   ├── theorie/[slug]/page.tsx
│   ├── toets/page.tsx                # Toets modus (alle vragen door elkaar)
│   ├── voortgang/page.tsx
│   ├── layout.tsx
│   └── page.tsx                      # Homepage
├── components/
│   └── ResetButton.tsx
├── lib/
│   ├── db.ts                         # SQL tabelstructuur
│   └── seed-data.ts                  # Alle onderwerpen, theorie en vragen
└── .env.local.example
```

---

## Tech stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Vercel Postgres** (`@vercel/postgres`)
