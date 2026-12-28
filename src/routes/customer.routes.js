const bcrypt = require('bcrypt');
const crud = require('../utils/crud');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { User } = require('../models');
const { pick } = require('../utils/fields');
const { fail } = require('../utils/http');
const { isEmail, isPhone } = require('../utils/validate');

const admin = [auth, role('admin')];

module.exports = crud({
  model: User,
  search: ['nama', 'email', 'no_hp'],
  scope: () => ({ role: 'customer' }),
  hide: ['password_hash'],
  guard: { read: admin, create: admin, update: admin, remove: admin },
  prepare: async (body, req, row) => {
    const data = pick(body, ['nama', 'email', 'no_hp', 'alamat'], ['nama', 'email'], row);
    if (data.email !== undefined && !isEmail(data.email)) throw fail(400, 'Format email tidak valid');
    if (data.no_hp && !isPhone(data.no_hp)) throw fail(400, 'No HP hanya boleh berisi angka');
    const { password } = body;
    if (!row || password !== undefined) {
      if (typeof password !== 'string' || password.length < 6) throw fail(400, 'Password minimal 6 karakter');
      data.password_hash = await bcrypt.hash(password, 10);
    }
    if (!row) data.role = 'customer';
    return data;
  },
});