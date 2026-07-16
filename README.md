# Catalog Lemn — pornire locală

Acesta e primul pachet din proiect: catalog de produse (fără plată online încă —
vine la pasul următor). Urmează pașii de mai jos, în ordine, o singură dată.

## 1. Instalează Node.js

Descarcă și instalează versiunea LTS de aici: https://nodejs.org (buton mare, verde).
Verifică instalarea deschizând un terminal și scriind:
```
node -v
```

## 2. Creează o bază de date gratuită

Mergi pe https://neon.tech, fă-ți cont gratuit, creează un proiect nou.
Copiază link-ul de conexiune ("Connection string") care arată cam așa:
`postgresql://user:parola@host/baza`

## 3. Configurează proiectul

În folderul acestui proiect:
1. Copiază fișierul `.env.example` și redenumește copia în `.env`
2. Deschide `.env` și lipește link-ul de la Neon în locul celui de exemplu

## 4. Instalează și rulează

În terminal, în folderul proiectului:
```
npm install
npm run db:push
npm run db:seed
npm run dev
```

Apoi deschide în browser: http://localhost:3000

Ar trebui să vezi site-ul cu 3 produse de test, ca să confirmăm că totul
funcționează înainte să adăugăm plata online și panoul de admin.

## Ce urmează

- Checkout cu plată online prin card (Stripe)
- Panou de admin (`/admin`) ca să adaugi/editezi produse fără cod
- Publicarea pe internet (Vercel) folosind domeniul tău existent
