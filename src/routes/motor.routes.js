const crud = require('../utils/crud');
const auth = require('../middleware/auth');
const { Motor, User } = require('../models');
const { pick } = require('../utils/fields');
const { fail } = require('../utils/http');
const { isId } = require('../utils/validate');

module.exports = crud({
  model: Motor,
  search: ['plat', 'merk', 'tipe'],
  // customer cuma bisa lihat motornya sendiri
  scope: (req) => (req.user.role === 'admin' ? {} : { user_id: req.user.id }),
  guard: { read: [auth], create: [auth], update: [auth], remove: [auth] },
  prepare: async (body, req, row) => {
    const data = pick(body, ['plat', 'merk', 'tipe', 'warna'], ['plat'], row);
    if (data.plat) data.plat = String(data.plat).toUpperCase();
    if (!row) {
      const userId = req.user.role === 'admin' ? body.user_id : req.user.id;
      if (!isId(userId) || !(await User.findOne({ where: { id: userId, role: 'customer' } }))) {
        throw fail(400, 'user_id customer tidak valid');
      }
      data.user_id = userId;
    }
    return data;
  },
});