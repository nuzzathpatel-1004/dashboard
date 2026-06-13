const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Fee = sequelize.define('Fee', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  studentName: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  month: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.ENUM('Paid', 'Pending'), defaultValue: 'Pending' },
  paidDate: { type: DataTypes.DATEONLY, allowNull: true }
}, {
  tableName: 'fees',
  timestamps: true
});

module.exports = Fee;