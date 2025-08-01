const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UserFollow = sequelize.define('UserFollow', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  followerId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'follower_id'
  },
  followingId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'following_id'
  }
}, {
  tableName: 'user_follows'
});