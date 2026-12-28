const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('user', {
  nama: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  no_hp: DataTypes.STRING(20),
  alamat: DataTypes.TEXT,
  password_hash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'customer'), allowNull: false, defaultValue: 'customer' },
});