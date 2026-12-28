const crud = require('../utils/crud');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { Pesanan, Motor, Layanan, Karyawan } = require('../models');
const { pick } = require('../utils/fields');
const { fail } = require('../utils/http');
const { isId, isDate, today } = require('../utils/validate');

const create = async (body, req) => {
  const { motor_id, layanan_id, catatan } = body;
  const tanggal = body.tanggal || today();
  if (!isId(motor_id) || !isId(layanan_id)) throw fail(400, 'motor_id dan layanan_id wajib diisi');
  if (!isDate(tanggal) || tanggal < today()) throw fail(400, 'Tanggal tidak valid atau sudah lewat');
  const motor = await Motor.findByPk(motor_id);
  if (!motor || (req.user.role !== 'admin' && motor.user_id !== req.user.id)) throw fail(404, 'Motor tidak ditemukan');
  const layanan = await Layanan.findOne({ where: { id: layanan_id, is_aktif: true } });
  if (!layanan) throw fail(404, 'Layanan tidak ditemukan atau tidak aktif');
  const terakhir = (await Pesanan.max('nomor_antrian', { where: { tanggal } })) || 0;
  return {
    user_id: motor.user_id, motor_id, layanan_id, tanggal, catatan,
    nomor_antrian: terakhir + 1, total_harga: layanan.harga,
  };
};

const update = async (body, req, row) => {
  if (req.user.role !== 'admin') {
    if (row.status !== 'menunggu') throw fail(409, 'Pesanan sudah diproses');
    const data = pick(body, ['catatan', 'status'], [], row);
    if (data.status !== undefined && data.status !== 'batal') throw fail(403, 'Customer hanya bisa membatalkan');
    return data;
  }
  const data = pick(body, ['status', 'karyawan_id', 'status_bayar', 'catatan'], [], row);
  if (data.status !== undefined && !['menunggu', 'dicuci', 'selesai', 'batal'].includes(data.status)) throw fail(400, 'Status tidak valid');
  if (data.status_bayar !== undefined && !['belum', 'lunas'].includes(data.status_bayar)) throw fail(400, 'status_bayar tidak valid');
  if (data.karyawan_id != null && (!isId(data.karyawan_id) || !(await Karyawan.findOne({ where: { id: data.karyawan_id, is_aktif: true } })))) {
    throw fail(400, 'Karyawan tidak ditemukan atau tidak aktif');
  }
  if (data.status_bayar !== undefined && data.status_bayar !== row.status_bayar) {
    data.tanggal_bayar = data.status_bayar === 'lunas' ? new Date() : null;
  }
  return data;
};

module.exports = crud({
  model: Pesanan,
  search: ['catatan'],
  scope: (req) => (req.user.role === 'admin' ? {} : { user_id: req.user.id }),
  guard: { read: [auth], create: [auth], update: [auth], remove: [auth, role('admin')] },
  prepare: (body, req, row) => (row ? update(body, req, row) : create(body, req)),
});