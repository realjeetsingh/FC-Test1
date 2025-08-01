const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DesignLike = sequelize.define('DesignLike', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id',
    references: {
      model: 'users',
      key: 'id'
    }
  },
  designId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'design_id',
    references: {
      model: 'designs',
      key: 'id'
    }
  }
}, {
  tableName: 'design_likes',
  indexes: [
    { 
      fields: ['user_id', 'design_id'],
      unique: true
    },
    { fields: ['design_id'] },
    { fields: ['user_id'] }
  ]
});

module.exports = DesignLike;
