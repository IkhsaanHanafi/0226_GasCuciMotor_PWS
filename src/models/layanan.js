const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('layanan', {
  nama: { type: DataTypes.STRING(100), allowNull: false },
  deskripsi: DataTypes.TEXT,
  harga: { type: DataTypes.INTEGER, allowNull: false },
  durasi_menit: { type: DataTypes.INTEGER, allowNull: false },
  is_aktif: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
});