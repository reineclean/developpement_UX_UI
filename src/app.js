import express from 'express';
import { config } from './config.js';
import { Logger } from './utils/Logger.js';
import { connectDatabase } from './utils/database.js';
import teacherRoutes from './routes/teacherRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';
import messageRoutes from './routes/messageRoutes.js';

const app = express();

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
      { method: 'GET', path: '/teachers', description: 'Liste des enseignants' },
      { method: 'GET', path: '/teachers/:id', description: 'Détail d’un enseignant' },
      { method: 'POST', path: '/teachers', description: 'Créer un enseignant' },
      { method: 'PUT', path: '/teachers/:id', description: 'Modifier un enseignant' },
      { method: 'DELETE', path: '/teachers/:id', description: 'Supprimer un enseignant' },
      { method: 'GET', path: '/subjects', description: 'Liste des matières' },
      { method: 'GET', path: '/messages', description: 'Liste des messages' },
      { method: 'GET', path: '/status', description: 'État du serveur' },
      { method: 'GET', path: '/about', description: 'Informations sur l’API' }
    ]
  });
});

async function startServer() {
  try {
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
