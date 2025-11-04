
/**
 * Modelo de Temperatura
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Temperature = sequelize.define('Temperature', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  ciudad: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  temperatura_celsius: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: {
      isFloat: true
    }
  },
  timestamp_utc: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isDate: true
    }
  },
  humidity: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  description: {
    type: DataTypes.STRING(255),
    allowNull: true
  }
}, {
  tableName: 'temperaturas',
  timestamps: true,
  indexes: [
    {
      name: 'idx_ciudad',
      fields: ['ciudad']
    },
    {
      name: 'idx_timestamp',
      fields: ['timestamp_utc']
    },
    {
      name: 'idx_ciudad_timestamp',
      fields: ['ciudad', 'timestamp_utc']
    }
  ]
});

module.exports = Temperature;
