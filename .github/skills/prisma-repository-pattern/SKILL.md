---
name: prisma-repository-pattern
description: Implémente ou refactorise une entité backend Express/Prisma selon le Pattern Repository en couches strictes.
---

# Procédure d'implémentation Repository Pattern

1. Vérifier que le modèle existe dans `prisma/schema.prisma`.
2. Utiliser exclusivement le singleton `prisma` importé depuis `src/utils/prisma.js`.
3. Créer ou mettre à jour le Repository dans `src/repositories/<Entity>Repository.js` avec les méthodes : `findAll()`, `findById(id)`, `create(data)`, `update(id, data)`, `delete(id)`.
4. Créer ou mettre à jour le Service dans `src/services/<Entity>Service.js` pour la validation métier et la levée d'erreurs HTTP explicites (400, 404, 409).
5. Garder les Routes/Controllers dans `src/routes/` légers avec `try/catch`.