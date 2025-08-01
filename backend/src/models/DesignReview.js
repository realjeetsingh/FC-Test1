const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DesignReview = sequelize.define('DesignReview', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  designId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'design_id'
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id'
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 5 }
  },
  reviewText: {
    type: DataTypes.TEXT,
    field: 'review_text'
  },
  images: {
    type: DataTypes.JSONB
  },
  isVerifiedPurchase: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_verified_purchase'
  },
  helpfulCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'helpful_count'
  }
}, {
  tableName: 'design_reviews'
});