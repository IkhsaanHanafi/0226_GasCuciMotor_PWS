const db = require('../config/db');
const User = require('./user');
const Motor = require('./motor');
const Layanan = require('./layanan');
const Karyawan = require('./karyawan');
const Pesanan = require('./pesanan');
const RefreshToken = require('./refreshToken');

const relasi = (induk, anak, foreignKey, onDelete) => {
  induk.hasMany(anak, { foreignKey, onDelete });
  anak.belongsTo(induk, { foreignKey, onDelete });
};

relasi(User, Motor, 'user_id', 'CASCADE');
relasi(User, RefreshToken, 'user_id', 'CASCADE');
relasi(User, Pesanan, 'user_id', 'RESTRICT');
relasi(Motor, Pesanan, 'motor_id', 'RESTRICT');
relasi(Layanan, Pesanan, 'layanan_id', 'RESTRICT');
relasi(Karyawan, Pesanan, 'karyawan_id', 'RESTRICT');

module.exports = { db, User, Motor, Layanan, Karyawan, Pesanan, RefreshToken };