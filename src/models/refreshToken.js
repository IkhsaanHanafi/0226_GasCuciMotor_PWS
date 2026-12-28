const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('refresh_token', {
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  token: { type: DataTypes.STRING(500), allowNull: false, unique: true },
  expired_at: { type: DataTypes.DATE, allowNull: false },
});