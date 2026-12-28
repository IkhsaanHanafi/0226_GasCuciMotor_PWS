const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Gas Cuci Motor API berjalan. Buka /api-docs untuk dokumentasi Swagger.'
  });
});

app.get('/health', async (req, res) => {
  try {
    await db.authenticate();
    res.json({ status: 'ok' });
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ message: 'Database tidak terhubung' });
  }
});
app.get('/openapi.json', (req, res) => res.json(require('./docs/openapi')));
app.get('/api-docs', (req, res) => res.send(require('./docs/ui')));

app.use('/auth', require('./routes/auth.routes'));
app.use('/layanan', require('./routes/layanan.routes'));
app.use('/karyawan', require('./routes/karyawan.routes'));
app.use('/customers', require('./routes/customer.routes'));
app.use('/motor', require('./routes/motor.routes'));
app.use('/pesanan', require('./routes/pesanan.routes'));

app.use((req, res) => res.status(404).json({ message: 'Endpoint tidak ditemukan' }));
app.use(errorHandler);

module.exports = app;
