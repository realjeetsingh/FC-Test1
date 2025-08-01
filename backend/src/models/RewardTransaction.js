const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const RewardTransaction = sequelize.define('RewardTransaction', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id'
  },
  type: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  amount: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  referenceId: {
    type: DataTypes.UUID,
    field: 'reference_id'
  },
  referenceType: {
    type: DataTypes.STRING(50),
    field: 'reference_type'
  },
  balanceAfter: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'balance_after'
  }
}, {
  tableName: 'reward_transactions'
});