const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CollectionItem = sequelize.define('CollectionItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  collectionId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'collection_id'
  },
  designId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'design_id'
  },
  addedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'added_at'
  }
}, {
  tableName: 'collection_items'
});