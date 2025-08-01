const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Design = sequelize.define('Design', {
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
  title: {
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
      isIn: [['template', 'custom', 'collaborative']]
    }
  },
  designData: {
    type: DataTypes.JSONB,
    allowNull: false,
    field: 'design_data'
  },
  previewImageUrl: {
    type: DataTypes.TEXT,
    field: 'preview_image_url'
  },
  thumbnailUrl: {
    type: DataTypes.TEXT,
    field: 'thumbnail_url'
  },
  materialsUsed: {
    type: DataTypes.JSONB,
    field: 'materials_used'
  },
  estimatedCost: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'estimated_cost'
  },
  difficultyLevel: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    field: 'difficulty_level',
    validate: {
      min: 1,
      max: 5
    }
  },
  completionTime: {
    type: DataTypes.INTEGER,
    field: 'completion_time'
  },
  sizeChart: {
    type: DataTypes.JSONB,
    field: 'size_chart'
  },
  measurementsRequired: {
    type: DataTypes.JSONB,
    field: 'measurements_required'
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.TEXT),
    defaultValue: []
  },
  isTemplate: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_template'
  },
  isPublic: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_public'
  },
  isSellable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_sellable'
  },
  isFeatured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_featured'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    validate: {
      min: 0
    }
  },
  licenseType: {
    type: DataTypes.STRING(50),
    defaultValue: 'standard',
    field: 'license_type',
    validate: {
      isIn: [['standard', 'premium', 'exclusive']]
    }
  },
  viewsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'views_count'
  },
  likesCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'likes_count'
  },
  forksCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'forks_count'
  },
  downloadsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'downloads_count'
  },
  ratingAverage: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0.00,
    field: 'rating_average'
  },
  ratingCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'rating_count'
  },
  status: {
    type: DataTypes.STRING(20),
    defaultValue: 'draft',
    validate: {
      isIn: [['draft', 'published', 'archived']]
    }
  },
  publishedAt: {
    type: DataTypes.DATE,
    field: 'published_at'
  }
}, {
  tableName: 'designs',
  indexes: [
    { fields: ['user_id'] },
    { fields: ['category_id'] },
    { fields: ['status'] },
    { fields: ['is_public'] },
    { fields: ['is_template'] },
    { fields: ['created_at'] },
    { fields: ['tags'], using: 'gin' }
  ]
});

// Instance methods
Design.prototype.incrementViews = function() {
  return this.increment('viewsCount');
};

Design.prototype.incrementLikes = function() {
  return this.increment('likesCount');
};

Design.prototype.decrementLikes = function() {
  return this.decrement('likesCount');
};

Design.prototype.incrementForks = function() {
  return this.increment('forksCount');
};

Design.prototype.incrementDownloads = function() {
  return this.increment('downloadsCount');
};

module.exports = Design;
