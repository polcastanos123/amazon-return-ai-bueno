const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nano = require('nano')('http://admin:pol1@localhost:5984');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'your-secret-key'; // En producción, usar variable de entorno

app.use(cors());
app.use(express.json());

// Conectar a la base de datos CouchDB
const db = nano.db.use('amazon_returns_ai');

// Crear la base de datos si no existe
const createDatabase = async () => {
  try {
    await nano.db.create('amazon_returns_ai');
    console.log('Base de datos creada');
  } catch (error) {
    if (error.statusCode !== 412) { // 412 significa que ya existe
      console.error('Error creando base de datos:', error);
    }
  }
};

// Crear vistas si no existen
const createViews = async () => {
  try {
    const designDoc = {
      _id: '_design/views',
      views: {
        users: {
          map: function(doc) {
            if (doc.type === 'user') {
              emit(doc.email, doc);
            }
          }
        },
        returns: {
          map: function(doc) {
            if (doc.type === 'return') {
              emit(doc.createdBy, doc);
            }
          }
        }
      }
    };
    await db.insert(designDoc);
    console.log('Vistas creadas');
  } catch (error) {
    if (error.statusCode !== 409) { // 409 es conflicto, ya existe
      console.error('Error creando vistas:', error);
    }
  }
};

const initDB = async () => {
  await createDatabase();
  await createViews();
};

initDB();

// Middleware para verificar JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Registro
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // Verificar si el usuario ya existe
    const existing = await db.view('views', 'users', { key: email });
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Email ya registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userDoc = {
      _id: `user_${Date.now()}`,
      type: 'user',
      name,
      email,
      password: hashedPassword,
    };

    await db.insert(userDoc);
    res.status(201).json({ message: 'Usuario registrado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await db.view('views', 'users', { key: email });
    if (result.rows.length === 0) {
      return res.status(400).json({ message: 'Credenciales incorrectas' });
    }

    const user = result.rows[0].value;
    if (!(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: 'Credenciales incorrectas' });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Obtener devoluciones del usuario
app.get('/api/returns', authenticateToken, async (req, res) => {
  try {
    const result = await db.view('views', 'returns', { key: req.user.email });
    const returns = result.rows.map(row => {
      const doc = row.value;
      return { ...doc, id: doc._id };
    });
    res.json(returns);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Crear devolución
app.post('/api/returns', authenticateToken, async (req, res) => {
  const { orderId, productName, reason, priority } = req.body;
  try {
    const returnDoc = {
      _id: `return_${Date.now()}`,
      type: 'return',
      orderId,
      productName,
      reason,
      priority,
      status: 'pendiente',
      date: new Date().toLocaleDateString(),
      createdBy: req.user.email,
    };

    const response = await db.insert(returnDoc);
    returnDoc._rev = response.rev;
    return res.status(201).json({ ...returnDoc, id: returnDoc._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Cambiar estado de devolución
app.patch('/api/returns/:id', authenticateToken, async (req, res) => {
  try {
    const doc = await db.get(req.params.id);
    if (doc.createdBy !== req.user.email) return res.sendStatus(403);

    let nextStatus = 'pendiente';
    if (doc.status === 'pendiente') nextStatus = 'en revisión';
    else if (doc.status === 'en revisión') nextStatus = 'resuelta';
    else if (doc.status === 'resuelta') nextStatus = 'pendiente';

    doc.status = nextStatus;
    const response = await db.insert(doc);
    res.json({ ...doc, id: doc._id, _rev: response.rev });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});