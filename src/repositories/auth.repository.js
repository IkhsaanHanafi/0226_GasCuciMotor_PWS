const { Op } = require('sequelize');
const { User, RefreshToken } = require('../models');

exports.findByEmail = (email) => User.findOne({ where: { email }, raw: true });
exports.findById = (id) => User.findByPk(id, { attributes: ['id', 'role'], raw: true });
exports.createUser = (data) => User.create(data);
exports.saveToken = (user_id, token, days) =>
  RefreshToken.create({ user_id, token, expired_at: new Date(Date.now() + days * 864e5) });
exports.findToken = (token, user_id) =>
  RefreshToken.findOne({ where: { token, user_id, expired_at: { [Op.gt]: new Date() } } });
exports.deleteToken = (token, user_id) => RefreshToken.destroy({ where: { token, user_id } });