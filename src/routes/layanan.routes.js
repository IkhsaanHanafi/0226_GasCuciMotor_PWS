const crud = require('../utils/crud');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { Layanan } = require('../models');
const { pick } = require('../utils/fields');
const { fail } = require('../utils/http');
const { isPosInt } = require('../utils/validate');

const admin = [auth, role('admin')];

module.exports = crud({
  model: Layanan,
  search: ['nama', 'deskripsi'],
  guard: { read: [auth], create: admin, update: admin, remove: admin },
  prepare: (body, req, row) => {
    const data = pick(body, ['nama', 'deskripsi', 'harga', 'durasi_menit', 'is_aktif'], ['nama', 'harga', 'durasi_menit'], row);
    ['harga', 'durasi_menit'].forEach((k) => {
      if (data[k] !== undefined && !isPosInt(data[k])) throw fail(400, `${k} harus angka lebih dari 0`);
    });
    return data;
  },
});