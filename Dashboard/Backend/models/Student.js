const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  rollNo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  course: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'students', // MySQL me table ka naam
  timestamps: true // createdAt, updatedAt auto add hoga
});

module.exports = Student;