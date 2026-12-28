const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await db.authenticate();
    res.json({ status: 'ok' });
  } catch (e) {
    res.status(500).json({ message: 'Database tidak terhubung' });
  }
});

module.exports = app;