# Règles d'architecture Backend - TMP

- Stack : Node.js (ESM), Express, Prisma ORM, MySQL.
- Architecture en couches stricte : Routes -> Controllers -> Services -> Repositories -> Prisma.
- Les Controllers gèrent uniquement `req`, `res` et les codes HTTP (200, 201, 400, 404, 409, 500).
- Les Repositories encapsulent tous les appels à `prisma.<model>`.
- Ne jamais instancier `new PrismaClient()` dans chaque fichier ; importer le singleton depuis `src/utils/prisma.js`.
- Toujours gérer les erreurs Prisma connues (ex: code `P2025` pour enregistrement introuvable lors d'un update ou delete, `P2002` pour violation de contrainte `@unique`).