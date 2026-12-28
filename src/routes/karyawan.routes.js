const crud = require('../utils/crud');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { Karyawan } = require('../models');
const { pick } = require('../utils/fields');
const { fail } = require('../utils/http');
const { isPhone } = require('../utils/validate');

const admin = [auth, role('admin')];

module.exports = crud({
  model: Karyawan,
  search: ['nama', 'no_hp'],
  guard: { read: admin, create: admin, update: admin, remove: admin },
  prepare: (body, req, row) => {
    const data = pick(body, ['nama', 'no_hp', 'is_aktif'], ['nama'], row);
    if (data.no_hp && !/^08\d{8,11}$/.test(data.no_hp)) throw fail(400, 'No HP harus diawali 08, 10-13 digit');
    return data;
  },
});