import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('therianwild.db');

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL,
    theriotype TEXT,
    bio TEXT,
    avatar TEXT,
    location TEXT
  );

  CREATE TABLE IF NOT EXISTS packs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    leader_id TEXT,
    FOREIGN KEY(leader_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS pack_members (
    pack_id TEXT,
    user_id TEXT,
    PRIMARY KEY(pack_id, user_id),
    FOREIGN KEY(pack_id) REFERENCES packs(id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    location TEXT,
    date TEXT,
    creator_id TEXT,
    pack_id TEXT,
    FOREIGN KEY(creator_id) REFERENCES users(id),
    FOREIGN KEY(pack_id) REFERENCES packs(id)
  );

  CREATE TABLE IF NOT EXISTS event_attendees (
    event_id TEXT,
    user_id TEXT,
    PRIMARY KEY(event_id, user_id),
    FOREIGN KEY(event_id) REFERENCES events(id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// Seed Initial Data
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };
if (userCount.count === 0) {
  const seedUsers = [
    ['user-1', 'LunaWolf', 'Lobo Gris (Canis lupus)', 'Espíritu libre del bosque. Siento la llamada de la luna cada noche y encuentro paz corriendo entre los árboles. Mi manada es mi familia.', 'https://i.pravatar.cc/150?u=luna', 'Barcelona, España'],
    ['user-2', 'ShadowFeline', 'Pantera Negra (Panthera pardus)', 'Sigiloso y observador. Me muevo entre las sombras con gracia. La noche es mi aliada y la oscuridad mi refugio. Protejo a los míos en silencio.', 'https://i.pravatar.cc/150?u=shadow', 'Valencia, España'],
    ['user-3', 'SkyEagle', 'Águila Real (Aquila chrysaetos)', 'Siempre mirando desde arriba. Mis ojos ven lo que otros no pueden. El viento bajo mis alas me da libertad absoluta.', 'https://i.pravatar.cc/150?u=sky', 'Sevilla, España'],
    ['user-4', 'NightHowler', 'Lobo Ártico (Canis lupus arctos)', 'Nacido en el frío, forjado por la tormenta. Mi aullido resuena en las montañas nevadas. La resistencia es mi don.', 'https://i.pravatar.cc/150?u=nighthowl', 'Andorra la Vella, Andorra'],
    ['user-5', 'MysticFox', 'Zorro Rojo (Vulpes vulpes)', 'Astuto y curioso por naturaleza. Encuentro magia en los pequeños detalles del bosque. Mi cola es mi orgullo y mi ingenio mi mejor arma.', 'https://i.pravatar.cc/150?u=fox', 'Madrid, España'],
    ['user-6', 'ThunderBear', 'Oso Pardo (Ursus arctos)', 'Fuerte como la montaña, tranquilo como el río. Duermo en invierno y despierto con la primavera. La miel es mi debilidad.', 'https://i.pravatar.cc/150?u=bear', 'Asturias, España'],
    ['user-7', 'WildRaven', 'Cuervo (Corvus corax)', 'Inteligente y misterioso. Vuelo entre los mundos y guardo los secretos del bosque antiguo. Mi graznido anuncia los cambios.', 'https://i.pravatar.cc/150?u=raven', 'Toledo, España'],
    ['user-8', 'SwiftDeer', 'Ciervo Rojo (Cervus elaphus)', 'Elegante y veloz. Corro por los prados al amanecer. Mi cornamenta es corona de la naturaleza. La gracia es mi esencia.', 'https://i.pravatar.cc/150?u=deer', 'Burgos, España'],
    ['user-9', 'OceanDolphin', 'Delfín Común (Delphinus delphis)', 'Juguetón y social. El mar es mi hogar y las olas mi alegría. Nado junto a mi pod y la comunicación es mi fortaleza.', 'https://i.pravatar.cc/150?u=dolphin', 'Cádiz, España'],
    ['user-10', 'EmberLynx', 'Lince Ibérico (Lynx pardinus)', 'Solitario pero leal. Mis ojos dorados ven a través de la maleza. Soy el guardián silencioso del bosque mediterráneo.', 'https://i.pravatar.cc/150?u=lynx', 'Doñana, España'],
  ];
  const insertUser = db.prepare('INSERT INTO users (id, username, theriotype, bio, avatar, location) VALUES (?, ?, ?, ?, ?, ?)');
  seedUsers.forEach(u => insertUser.run(...u));

  const seedPacks = [
    ['pack-1', 'Manada del Roble', 'Una manada unida por el respeto a la naturaleza y el apoyo mutuo.', 'user-1'],
    ['pack-2', 'Garras Nocturnas', 'Para aquellos que encuentran su fuerza en la oscuridad.', 'user-2']
  ];
  const insertPack = db.prepare('INSERT INTO packs (id, name, description, leader_id) VALUES (?, ?, ?, ?)');
  seedPacks.forEach(p => {
    insertPack.run(...p);
    db.prepare('INSERT INTO pack_members (pack_id, user_id) VALUES (?, ?)').run(p[0], p[3]);
  });

  // Add extra members to each pack
  const pack1Members = ['user-3', 'user-4', 'user-5', 'user-6', 'user-8'];
  const pack2Members = ['user-3', 'user-7', 'user-9', 'user-10', 'user-5'];
  const insertMember = db.prepare('INSERT OR IGNORE INTO pack_members (pack_id, user_id) VALUES (?, ?)');
  pack1Members.forEach(uid => insertMember.run('pack-1', uid));
  pack2Members.forEach(uid => insertMember.run('pack-2', uid));

  const seedEvents = [
    ['event-1', 'Encuentro en el Bosque', 'Reunión para conectar con la naturaleza y compartir experiencias.', 'Sierra de Guadarrama', '2026-03-15T10:00:00Z', 'user-1', 'pack-1'],
    ['event-2', 'Aullido a la Luna Llena', 'Evento nocturno para celebrar la luna llena.', 'Parque Natural', '2026-03-25T21:00:00Z', 'user-2', 'pack-2']
  ];
  const insertEvent = db.prepare('INSERT INTO events (id, title, description, location, date, creator_id, pack_id) VALUES (?, ?, ?, ?, ?, ?, ?)');
  seedEvents.forEach(e => {
    insertEvent.run(...e);
    db.prepare('INSERT INTO event_attendees (event_id, user_id) VALUES (?, ?)').run(e[0], e[5]);
  });
}

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  app.use(express.json());

  // API Routes
  app.get('/api/users', (req, res) => {
    const users = db.prepare('SELECT * FROM users').all();
    res.json(users);
  });

  app.post('/api/users', (req, res) => {
    const { id, username, theriotype, bio, avatar, location } = req.body;
    db.prepare('INSERT OR REPLACE INTO users (id, username, theriotype, bio, avatar, location) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, username, theriotype, bio, avatar, location);
    res.json({ success: true });
  });

  app.get('/api/packs', (req, res) => {
    const packs = db.prepare(`
      SELECT p.*, u.username as leader_name, 
      (SELECT COUNT(*) FROM pack_members WHERE pack_id = p.id) as member_count
      FROM packs p
      JOIN users u ON p.leader_id = u.id
    `).all();
    res.json(packs);
  });

  app.post('/api/packs', (req, res) => {
    const { id, name, description, leader_id } = req.body;
    db.prepare('INSERT INTO packs (id, name, description, leader_id) VALUES (?, ?, ?, ?)')
      .run(id, name, description, leader_id);
    db.prepare('INSERT INTO pack_members (pack_id, user_id) VALUES (?, ?)')
      .run(id, leader_id);
    res.json({ success: true });
  });

  app.get('/api/packs/:id/members', (req, res) => {
    const packId = req.params.id;
    const pack = db.prepare('SELECT leader_id FROM packs WHERE id = ?').get(packId) as { leader_id: string } | undefined;
    if (!pack) {
      res.status(404).json({ error: 'Pack not found' });
      return;
    }
    const members = db.prepare(`
      SELECT u.* FROM users u
      JOIN pack_members pm ON pm.user_id = u.id
      WHERE pm.pack_id = ?
    `).all(packId) as Array<{ id: string; username: string; theriotype: string; bio: string; avatar: string; location: string }>;
    const result = members.map(m => ({
      ...m,
      role: m.id === pack.leader_id ? 'leader' : 'member'
    }));
    res.json(result);
  });

  app.post('/api/packs/join', (req, res) => {
    const { pack_id, user_id } = req.body;
    try {
      db.prepare('INSERT INTO pack_members (pack_id, user_id) VALUES (?, ?)')
        .run(pack_id, user_id);
      res.json({ success: true });
    } catch (e) {
      res.status(400).json({ error: 'Already a member' });
    }
  });

  app.get('/api/events', (req, res) => {
    const events = db.prepare(`
      SELECT e.*, u.username as creator_name, p.name as pack_name,
      (SELECT COUNT(*) FROM event_attendees WHERE event_id = e.id) as attendee_count
      FROM events e
      JOIN users u ON e.creator_id = u.id
      LEFT JOIN packs p ON e.pack_id = p.id
    `).all();
    res.json(events);
  });

  app.post('/api/events', (req, res) => {
    const { id, title, description, location, date, creator_id, pack_id } = req.body;
    db.prepare('INSERT INTO events (id, title, description, location, date, creator_id, pack_id) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(id, title, description, location, date, creator_id, pack_id);
    db.prepare('INSERT INTO event_attendees (event_id, user_id) VALUES (?, ?)')
      .run(id, creator_id);
    res.json({ success: true });
  });

  app.post('/api/events/join', (req, res) => {
    const { event_id, user_id } = req.body;
    try {
      db.prepare('INSERT INTO event_attendees (event_id, user_id) VALUES (?, ?)')
        .run(event_id, user_id);
      res.json({ success: true });
    } catch (e) {
      res.status(400).json({ error: 'Already attending' });
    }
  });

  // WebSocket logic
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-pack', (packId) => {
      socket.join(`pack:${packId}`);
    });

    socket.on('send-message', (data) => {
      // Broadcast to pack room
      io.to(`pack:${data.packId}`).emit('new-message', data);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = process.env.PORT || 3001;
  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
