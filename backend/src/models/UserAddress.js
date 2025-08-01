const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UserAddress = sequelize.define('UserAddress', {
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
    type: DataTypes.STRING(20),
    defaultValue: 'shipping'
  },
  isDefault: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_default'
  },
  firstName: {
    type: DataTypes.STRING(100),
    field: 'first_name'
  },
  lastName: {
    type: DataTypes.STRING(100),
    field: 'last_name'
  },
  company: {
    type: DataTypes.STRING
  },
  addressLine1: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'address_line1'
  },
  addressLine2: {
    type: DataTypes.STRING,
    field: 'address_line2'
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  state: {
    type: DataTypes.STRING(100)
  },
  postalCode: {
    type: DataTypes.STRING(20),
    allowNull: false,
    field: 'postal_code'
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(20)
  }
}, {
  tableName: 'user_addresses'
});

module.exports = {
  DesignFork,
  DesignReview,
  RewardTransaction,
  UserFollow,
  Collection,
  CollectionItem,
  Notification,
  UserAddress
};