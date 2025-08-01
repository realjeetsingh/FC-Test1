const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DesignFork = sequelize.define('DesignFork', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  originalDesignId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'original_design_id'
  },
  forkedDesignId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'forked_design_id'
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id'
  }
}, {
  tableName: 'design_forks'
});