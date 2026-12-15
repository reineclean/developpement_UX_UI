import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import { Logger } from './utils/Logger.js';
import { connectDatabase } from './utils/database.js';
import { validateJwtConfig } from './auth/authService.js';
import authRoutes from './routes/authRoutes.js';
import teacherRoutes from './routes/teacherRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';
import messageRoutes from './routes/messageRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenue sur TMP API',
    version: config.version
  });
});

app.use('/teachers', teacherRoutes);
app.use('/subjects', subjectRoutes);
app.use('/messages', messageRoutes);
app.use('/auth', authRoutes);

app.get('/status', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/about', (req, res) => {
  res.json({
    application: config.appName,
    version: config.version,
    description: 'API REST de gestion des enseignants, matières et messages.'
  });
});

app.get('/api', (req, res) => {
  res.json({
    routes: [
      { method: 'GET', path: '/', description: 'Message de bienvenue' },
      { method: 'GET', path: '/teachers', description: 'Liste des enseignants (token requis)' },
      { method: 'GET', path: '/teachers/:id', description: 'Détail d’un enseignant (token requis)' },
      { method: 'POST', path: '/teachers', description: 'Créer un enseignant (ADMIN)' },
      { method: 'PUT', path: '/teachers/:id', description: 'Modifier un enseignant (ADMIN)' },
      { method: 'DELETE', path: '/teachers/:id', description: 'Supprimer un enseignant (ADMIN)' },
      { method: 'GET', path: '/subjects', description: 'Liste des matières (token requis)' },
      { method: 'GET', path: '/subjects/:id', description: 'Détail d’une matière (token requis)' },
      { method: 'POST', path: '/subjects', description: 'Créer une matière (ADMIN)' },
      { method: 'PUT', path: '/subjects/:id', description: 'Modifier une matière (ADMIN)' },
      { method: 'DELETE', path: '/subjects/:id', description: 'Supprimer une matière (ADMIN)' },
      { method: 'GET', path: '/messages', description: 'Liste des messages (token requis)' },
      { method: 'GET', path: '/messages/:id', description: 'Détail d’un message (token requis)' },
      { method: 'POST', path: '/messages', description: 'Créer un message (ADMIN)' },
      { method: 'PUT', path: '/messages/:id', description: 'Modifier un message (ADMIN)' },
      { method: 'DELETE', path: '/messages/:id', description: 'Supprimer un message (ADMIN)' },
      { method: 'POST', path: '/auth/login', description: 'Connexion de démonstration' },
      { method: 'GET', path: '/auth/status', description: 'Vérifier le JWT' },
      { method: 'POST', path: '/auth/logout', description: 'Déconnexion' },
      { method: 'GET', path: '/auth/profile', description: 'Profil de l’utilisateur connecté (token requis)' },
      { method: 'GET', path: '/status', description: 'État du serveur' },
      { method: 'GET', path: '/about', description: 'Informations sur l’API' }
    ]
  });
});

async function startServer() {
  try {
    validateJwtConfig();
    await connectDatabase();

    app.listen(config.port, () => {
      Logger.displayBanner();
      Logger.info(`Serveur démarré sur http://localhost:${config.port}`);
    });
  } catch (error) {
    Logger.error(`Démarrage impossible : ${error.message}`);
    process.exitCode = 1;
  }
}

startServer();
