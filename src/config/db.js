require('dotenv').config();
const { Sequelize } = require('sequelize');

const url = process.env.DATABASE_URL;

module.exports = new Sequelize(url, {
  dialect: 'postgres',
  dialectModule: require('pg'),
  dialectOptions: url.includes('supabase')
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
  logging: false,
  define: { freezeTableName: true, timestamps: false },
});