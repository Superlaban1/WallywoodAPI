# Wallywood API

Dette API er bygget til Wallywood-projektet og kan bruges til at hente og sende data om brugere, plakater, genrer, kurvlinjer og bedømmelser.

Løsningen er bygget med Node.js, TypeScript, Express, SQLite og Prisma.

## Kom i gang

### 1. Klon repository

```bash
git clone https://github.com/Superlaban1/WallywoodAPI.git
cd WallywoodAPI
```

### 2. Opret `.env`

Opret en `.env`-fil i projektets rodmappe med følgende indstillinger:

```env
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET="indsæt-en-lang-tilfældig-hemmelig-nøgle"
PORT=3000
```

Upload ikke `.env` eller hemmelige værdier til GitHub.

### 3. Installer pakker

```bash
npm install
```

### 4. Generér Prisma Client og opret databasen

```bash
npm run prisma:generate
npm run prisma:migrate
```

Migrationen opretter modellerne og tabellerne i din SQLite-database.

### 5. Indlæs seed-data

```bash
npm run seed
```

Seed-scriptet indlæser JSON-filerne fra `prisma/data` og hasher brugernes passwords med bcrypt.

Bemærk: Seed-scriptet sletter eksisterende data, før det indsætter seed-data. Kør derfor ikke seed-scriptet, hvis du ønsker at bevare dine nuværende data.

### 6. Start API'et

```bash
npm run dev
```

API'et kører på `http://localhost:3000`.

### 7. Se data i Prisma Studio

```bash
npm run prisma:studio
```

Prisma Studio åbner en oversigt over modeller og data i browseren.