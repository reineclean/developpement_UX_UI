# TMP Backend

API REST de gestion des enseignants, des matières et des messages. Le backend utilise Express, Mongoose et MongoDB. CORS est activé pour les tests du TP.

## Prérequis

- Node.js et npm
- MongoDB Community Server démarré localement
- Postman (recommandé pour tester les requêtes POST, PUT et DELETE)

MongoDB écoute par défaut sur le port `27017`. L'API Express utilise le port `3000`.

## Installation et démarrage

À la racine du projet :

```powershell
npm install
```

Crée un fichier `.env` à la racine du projet avec l'URI MongoDB :

```env
MONGODB_URI=mongodb://127.0.0.1:27017/tmp
JWT_SECRET=remplacer_par_une_cle_aleatoire_d_au_moins_32_caracteres
```

Pour générer une clé aléatoire sous PowerShell, exécute :

```powershell
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

Copie la valeur obtenue après `JWT_SECRET=` dans `.env`. Le secret doit contenir au moins 32 caractères. Le fichier `.env` est ignoré par Git : ne le committe jamais.

Démarrer l'API :

```powershell
npm start
```

Pour le mode développement avec redémarrage automatique :

```powershell
npm run dev
```

Le serveur vérifie d'abord `JWT_SECRET`, puis attend la connexion à MongoDB avant d'écouter sur le port `3000`. Un message de connexion réussie doit apparaître avant le message de démarrage. Si la clé manque/est trop courte, si MongoDB est indisponible ou si `MONGODB_URI` manque, le serveur ne démarre pas.

## Architecture actuelle

```text
Express
  ├── CORS
  ├── Routes et middlewares
  ├── Services / dépôts Mongoose
  └── MongoDB (base tmp)
        ├── teachers
        ├── subjects
        └── messages
```

Les documents utilisent un identifiant MongoDB `_id` de type ObjectId. Une matière référence un enseignant via `teacherId`. Un message peut référencer un enseignant et une matière via `teacherId` et `subjectId`.

Le projet contient encore le schéma, les migrations et la dépendance Prisma de l'ancienne version MySQL. Les routes actuelles utilisent Mongoose; ces éléments Prisma sont conservés pour le moment et ne sont pas utilisés par les opérations décrites ci-dessous.

## CORS

Le middleware `cors()` est activé globalement pour les besoins du TP. Cela autorise les requêtes cross-origin du navigateur, par exemple entre `http://localhost:5173` et `http://localhost:3000`.

Cette configuration est volontairement permissive pour le développement. En production, il faut restreindre les origines autorisées et déployer l'API en HTTPS.

## Routes disponibles

Toutes les routes utilisent le préfixe `http://localhost:3000`.

| Méthode | Route | Accès | Description |
|---|---|---|---|
| GET | `/` | Public | Message de bienvenue |
| GET | `/status` | Public | État du serveur |
| GET | `/about` | Public | Informations sur l'application |
| GET | `/api` | Public | Liste des routes |
| GET | `/teachers` | ADMIN, USER | Liste des enseignants; accepte `?bureau=B105` et `?sort=nom` |
| GET | `/teachers/:id` | ADMIN, USER | Lire un enseignant |
| POST | `/teachers` | ADMIN | Créer un enseignant |
| PUT | `/teachers/:id` | ADMIN | Modifier un enseignant |
| DELETE | `/teachers/:id` | ADMIN | Supprimer un enseignant |
| GET | `/subjects` | ADMIN, USER | Liste des matières |
| GET | `/subjects/:id` | ADMIN, USER | Lire une matière |
| POST | `/subjects` | ADMIN | Créer une matière |
| PUT | `/subjects/:id` | ADMIN | Modifier une matière |
| DELETE | `/subjects/:id` | ADMIN | Supprimer une matière |
| GET | `/messages` | ADMIN, USER | Liste des messages |
| GET | `/messages/:id` | ADMIN, USER | Lire un message |
| POST | `/messages` | ADMIN | Créer un message |
| PUT | `/messages/:id` | ADMIN | Modifier un message |
| DELETE | `/messages/:id` | ADMIN | Supprimer un message |
| POST | `/auth/login` | Public | Ouvrir une session de démonstration |
| GET | `/auth/status` | Public | Vérifier le token envoyé (facultatif) |
| GET | `/auth/profile` | ADMIN, USER | Lire le profil courant |
| POST | `/auth/logout` | ADMIN, USER | Révoquer le token courant |

Les routes de données nécessitent un Bearer token valide. Le rôle `USER` peut consulter; le rôle `ADMIN` peut consulter et modifier les données.

## Modèles de données

### Teacher (`teachers`)

Champs requis : `nom`, `prenom`, `email`. L'email est unique et validé. `bureau` est facultatif. Mongoose ajoute `createdAt` et `updatedAt`.

```json
{
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@tmp.fr",
  "bureau": "B105"
}
```

### Subject (`subjects`)

Champs requis : `code`, `title`, `hours` (entier supérieur à zéro) et `teacherId` (ObjectId d'un enseignant existant). `description` est facultatif. Le code est unique.

```json
{
  "code": "WEB301",
  "title": "JavaScript",
  "hours": 24,
  "teacherId": "COLLER_ICI_UN_OBJECTID_D_ENSEIGNANT",
  "description": "Introduction à JavaScript."
}
```

### Message (`messages`)

Champs requis : `title` et `content`. `teacherId` et `subjectId` sont facultatifs, mais s'ils sont fournis, ils doivent référencer des documents existants.

```json
{
  "title": "Maintenance",
  "content": "Maintenance prévue vendredi à partir de 18 h."
}
```

## Authentification JWT de démonstration

Comptes actuellement prévus pour le TP :

| Rôle | Email | Mot de passe |
|---|---|---|
| ADMIN | `admin@tmp.fr` | `secret` |
| USER | `user@tmp.fr` | `usersecret` |

### Connexion

Dans Postman, envoie :

```http
POST http://localhost:3000/auth/login
Content-Type: application/json
```

```json
{
  "email": "admin@tmp.fr",
  "password": "secret"
}
```

La réponse contient un JWT et le profil utilisateur. Le token contient l'identifiant de démonstration, l'email, le rôle et un identifiant unique; il expire après 15 minutes. Pour les routes protégées, configure Postman avec **Authorization → Bearer Token** et colle le token.

`GET /auth/status` répond avec l'état du token (sans token ou avec un token invalide, `authenticated` vaut `false`). `GET /auth/profile` renvoie l'identité et le rôle du token validé. `POST /auth/logout` révoque le token jusqu'à son expiration.

Sans token ou avec un token invalide/expiré, une route protégée renvoie `401`. Un utilisateur `USER` qui tente une écriture reçoit `403`.

### Limites de sécurité du TP

Cette authentification est une simulation et ne constitue pas un système de sécurité de production :

- les utilisateurs et mots de passe sont codés en dur;
- les mots de passe ne sont pas hachés;
- le JWT est signé avec une clé d'environnement et expire après 15 minutes;
- la liste des tokens révoqués à la déconnexion est conservée en mémoire et est perdue au redémarrage;
- les comptes ne sont pas stockés dans MongoDB;
- CORS autorise toutes les origines.

Ne déploie pas cette configuration telle quelle. Pour un vrai système, stocke les comptes dans la base, hache les mots de passe, protège le secret, adapte la révocation des tokens à plusieurs instances et définis une politique CORS restrictive.

## Tester le CRUD dans Postman

1. Démarre MongoDB et lance l'API avec `npm start`.
2. Fais `POST /auth/login` avec le compte ADMIN et copie le token.
3. Vérifie `GET /auth/profile` avec ce Bearer token.
4. Teste `GET /teachers` sans token : résultat attendu `401`, puis avec le token : résultat attendu `200`.
5. Crée un enseignant avec `POST /teachers` et le token ADMIN.
6. Copie son `_id`; crée une matière avec `POST /subjects` en utilisant cet `_id` dans `teacherId`.
7. Crée un message avec `POST /messages`. Les références `teacherId` et `subjectId` sont facultatives.
8. Connecte-toi comme USER et teste une lecture (`200`) puis une écriture (`403`).
9. Teste un token modifié ou expiré (`401`), puis `POST /auth/logout` et la réutilisation du token révoqué (`401`).
10. Vérifie les documents dans MongoDB Compass, base `tmp`, et teste les PUT/DELETE avec les `_id` MongoDB.

Pour les requêtes POST et PUT, sélectionne **Body → raw → JSON** dans Postman. Les identifiants dans les URL sont les `_id` MongoDB, et non les anciens identifiants numériques de MySQL.

## Codes HTTP courants

- `200` : lecture ou modification réussie
- `201` : document créé
- `400` : données invalides ou identifiant mal formé
- `401` : authentification manquante ou session invalide
- `403` : rôle non autorisé
- `404` : document introuvable
- `409` : email ou code déjà utilisé
- `500` : erreur serveur inattendue