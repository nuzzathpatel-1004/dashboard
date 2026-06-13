const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('attendance_db', 'root', 'root123', {
  host: '127.0.0.1',
  dialect: 'mysql',
  port:3302,
  logging: false 
});

// Connection test
sequelize.authenticate()
  .then(() => console.log('MySQL connected with Sequelize'))
  .catch(err => console.log('DB Error:', err));

module.exports = sequelize;