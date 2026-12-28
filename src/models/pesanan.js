const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('pesanan', {
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  motor_id: { type: DataTypes.INTEGER, allowNull: false },
  layanan_id: { type: DataTypes.INTEGER, allowNull: false },
  karyawan_id: DataTypes.INTEGER,
  tanggal: { type: DataTypes.DATEONLY, allowNull: false },
  nomor_antrian: { type: DataTypes.INTEGER, allowNull: false },
  status: { type: DataTypes.ENUM('menunggu', 'dicuci', 'selesai', 'batal'), allowNull: false, defaultValue: 'menunggu' },
  catatan: DataTypes.TEXT,
  total_harga: { type: DataTypes.INTEGER, allowNull: false },
  status_bayar: { type: DataTypes.ENUM('belum', 'lunas'), allowNull: false, defaultValue: 'belum' },
  tanggal_bayar: DataTypes.DATE,
}, {
  indexes: [{ unique: true, fields: ['tanggal', 'nomor_antrian'] }],
});