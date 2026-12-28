const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('karyawan', {
  nama: { type: DataTypes.STRING(100), allowNull: false },
  no_hp: DataTypes.STRING(20),
  is_aktif: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
});