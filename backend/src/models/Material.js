const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Material = sequelize.define('Material', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [1, 255]
    }
  },
  description: {
    type: DataTypes.TEXT
  },
  categoryId: {
    type: DataTypes.UUID,
    field: 'category_id',
    references: {
      model: 'categories',
      key: 'id'
    }
  },
  type: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      isIn: [['fabric', 'thread', 'button', 'zipper', 'trim', 'other']]
    }
  },
  color: {
    type: DataTypes.STRING(50)
  },
  pattern: {
    type: DataTypes.STRING(100)
  },
  texture: {
    type: DataTypes.STRING(100)
  },
  weight: {
    type: DataTypes.DECIMAL(5, 2)
  },
  composition: {
    type: DataTypes.TEXT
  },
  careInstructions: {
    type: DataTypes.TEXT,
    field: 'care_instructions'
  },
  pricePerUnit: {
    type: DataTypes.DECIMAL(8, 2),
    allowNull: false,
    field: 'price_per_unit',
    validate: {
      min: 0
    }
  },
  unit: {
    type: DataTypes.STRING(20),
    defaultValue: 'yard',
    validate: {
      isIn: [['yard', 'meter', 'piece', 'roll', 'pack']]
    }
  },
  stockQuantity: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'stock_quantity'
  },
  imageUrl: {
    type: DataTypes.TEXT,
    field: 'image_url'
  },
  thumbnailUrl: {
    type: DataTypes.TEXT,
    field: 'thumbnail_url'
  },
  fabricSwatchUrl: {
    type: DataTypes.TEXT,
    field: 'fabric_swatch_url'
  },
  sustainabilityRating: {
    type: DataTypes.INTEGER,
    field: 'sustainability_rating',
    validate: {
      min: 1,
      max: 10
    }
  },
  supplierInfo: {
    type: DataTypes.JSONB,
    field: 'supplier_info'
  },
  properties: {
    type: DataTypes.JSONB
  },
  isPremium: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_premium'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  }
}, {
  tableName: 'materials',
  indexes: [
    { fields: ['category_id'] },
    { fields: ['type'] },
    { fields: ['color'] },
    { fields: ['is_active'] },
    { fields: ['is_premium'] }
  ]
});

module.exports = Material;
