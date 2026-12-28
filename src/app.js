const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await db.authenticate();
    res.json({ status: 'ok' });
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ message: 'Database tidak terhubung' });
  }
});

app.use('/auth', require('./routes/auth.routes'));

app.use((req, res) => res.status(404).json({ message: 'Endpoint tidak ditemukan' }));
app.use(errorHandler);

module.exports = app;