const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('motor', {
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  plat: { type: DataTypes.STRING(15), allowNull: false, unique: true },
  merk: DataTypes.STRING(50),
  tipe: DataTypes.STRING(50),
  warna: DataTypes.STRING(30),
});