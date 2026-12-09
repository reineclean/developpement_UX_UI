import { Teacher } from './models/Teacher.js';
import { TeacherService } from './services/TeacherService.js';
import {Logger} from './utils/Logger.js';
import teacherRoutes from './routes/teacherRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import { config } from './config.js';

Logger.displayBanner();
Logger.info("TMP Backend")
import express from 'express';
const app = express();
/*const manager = new TeacherService();
manager.create(new Teacher(1, 'Dupont', 'Jean', 'jean.dupont@example.com','Room01'));
manager.create(new Teacher(2, 'Durant','marie','marie@durent.example.com','Room02'));
manager.create(new Teacher(3, 'Martin','Pierre','pierre.martin@example.com','Room03'));
manager.create(new Teacher(4, 'Bernard','Lucie','lucie.bernard@example.com','Room04'));


console.log('Enseignants :', manager.findAll());
console.log('Enseignant avec l\'id 2 :', manager.findById(2));
console.log(manager.count());*/

// Route racine : /
app.get('/', (req, res) => {
  res.json({
    message: "Bienvenue sur TMP API",
    version: config.version
  });
});
// Branchement des routes /teachers et /teachers/:id
app.use(express.json());
app.use('/teachers', teacherRoutes);
app.use('/subjects', subjectRoutes);
app.use('/messages', messageRoutes);


// Fonctionnalité 3 : /status
app.get('/status', (req, res) => {
  res.json({ status: "OK" });
});
// Fonctionnalité 4 : /about
app.get('/about', (req, res) => {
  res.json({
    application: config.appName,
    version: config.version,
    description: "API REST de gestion des enseignants, matières et messages."
  });
});
// Fonctionnalité 5 : /api (documentation des routes disponibles)
app.get('/api', (req, res) => {
  res.json({
    routes: [
      { method: 'GET', path: '/', description: 'Message de bienvenue' },
      { method: 'GET', path: '/teachers', description: 'Liste des enseignants (filtre ?bureau=...)' },
      { method: 'GET', path: '/teachers/:id', description: 'Détail d\'un enseignant par ID' },
      { method: 'GET', path: '/subjects', description: 'Liste des matières' },
      { method: 'GET', path: '/messages', description: 'Liste des messages' },
      { method: 'GET', path: '/status', description: 'État de santé du serveur' },
      { method: 'GET', path: '/about', description: 'Informations sur l\'API' }
    ]
  });
});
app.listen(config.port, () => {
  Logger.displayBanner();
  Logger.info(`Serveur démarré sur http://localhost:${config.port}`);
});