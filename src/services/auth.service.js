const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const repo = require('../repositories/auth.repository');
const { fail } = require('../utils/http');
const { isEmail, isPhone, isName, str } = require('../utils/validate');

const REFRESH_DAYS = 7;
const signAccess = (u) => jwt.sign({ id: u.id, role: u.role }, process.env.JWT_SECRET, { expiresIn: '15m' });

exports.register = async (body) => {
  const nama = str(body.nama);
  const email = str(body.email).toLowerCase();
  const { no_hp, alamat, password } = body;

  if (!nama || !email || !password) throw fail(400, 'Nama, email, dan password wajib diisi');
  if (!isName(nama)) throw fail(400, 'Nama minimal 2 karakter, tanpa angka atau simbol aneh');
  if (email.length > 100 || !isEmail(email)) throw fail(400, 'Format email tidak valid');
  if (no_hp && !isPhone(no_hp)) throw fail(400, 'No HP harus diawali 08, 10-13 digit');
  if (alamat && typeof alamat !== 'string') throw fail(400, 'Alamat harus teks');
  if (typeof password !== 'string' || password.length < 6 || Buffer.byteLength(password) > 72)
    throw fail(400, 'Password minimal 6, maksimal 72 karakter');
  if (await repo.findByEmail(email)) throw fail(409, 'Email sudah terdaftar');

  const password_hash = await bcrypt.hash(password, 10);
  const u = await repo.createUser({ nama, email, no_hp: no_hp || null, alamat: alamat || null, password_hash, role: 'customer' });
  return { id: u.id, nama, email, role: 'customer' };
};

exports.login = async (body) => {
  const email = str(body.email).toLowerCase();
  const { password } = body;

  if (!email || !password) throw fail(400, 'Email dan password wajib diisi');
  const u = await repo.findByEmail(email);
  if (!u || !(await bcrypt.compare(String(password), u.password_hash))) throw fail(401, 'Email atau password salah');
  const refreshToken = jwt.sign({ id: u.id, jti: `${Date.now()}-${Math.random()}` }, process.env.JWT_REFRESH_SECRET, { expiresIn: REFRESH_DAYS + 'd' });
  await repo.saveToken(u.id, refreshToken, REFRESH_DAYS);
  return { accessToken: signAccess(u), refreshToken, user: { id: u.id, nama: u.nama, email: u.email, role: u.role } };
};

exports.refresh = async ({ refreshToken }) => {
  if (!refreshToken) throw fail(400, 'Refresh token wajib diisi');
  let payload;
  try {
    payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    throw fail(401, 'Refresh token tidak valid atau kedaluwarsa');
  }
  if (!(await repo.findToken(refreshToken, payload.id))) throw fail(401, 'Refresh token sudah dicabut');
  const u = await repo.findById(payload.id);
  if (!u) throw fail(401, 'Pengguna tidak ditemukan');
  return { accessToken: signAccess(u) };
};

exports.logout = async (userId, { refreshToken }) => {
  if (refreshToken) await repo.deleteToken(refreshToken, userId);
  return { message: 'Logout berhasil' };
};