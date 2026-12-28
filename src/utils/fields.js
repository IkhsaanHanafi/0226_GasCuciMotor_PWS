const { fail } = require('./http');
const { str } = require('./validate');

// ambil hanya field yang diizinkan, cek yang wajib
exports.pick = (body, allowed, required, row) => {
  const data = {};
  allowed.forEach((k) => {
    if (body[k] !== undefined) data[k] = typeof body[k] === 'string' ? str(body[k]) : body[k];
  });
  required.forEach((k) => {
    const kosong = data[k] === '' || data[k] === null;
    if (kosong || (!row && data[k] === undefined)) throw fail(400, `${k} wajib diisi`);
  });
  return data;
};