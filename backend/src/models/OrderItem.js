const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrderItem = sequelize.define('OrderItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  orderId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'order_id',
    references: {
      model: 'orders',
      key: 'id'
    }
  },
  designId: {
    type: DataTypes.UUID,
    field: 'design_id',
    references: {
      model: 'designs',
      key: 'id'
    }
  },
  itemType: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'item_type',
    validate: {
      isIn: [['design', 'material', 'component']]
    }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'unit_price'
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'total_price'
  },
  customizationData: {
    type: DataTypes.JSONB,
    field: 'customization_data'
  },
  productionNotes: {
    type: DataTypes.TEXT,
    field: 'production_notes'
  },
  status: {
    type: DataTypes.STRING(50),
    defaultValue: 'pending'
  }
}, {
  tableName: 'order_items',
  indexes: [
    { fields: ['order_id'] },
    { fields: ['design_id'] }
  ]
});

module.exports = OrderItem;
