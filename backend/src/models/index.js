const sequelize = require('../config/database');
const User = require('./User');
const Design = require('./Design');
const Material = require('./Material');
const Category = require('./Category');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const DesignLike = require('./DesignLike');
const DesignFork = require('./DesignFork');
const DesignReview = require('./DesignReview');
const RewardTransaction = require('./RewardTransaction');
const UserFollow = require('./UserFollow');
const Collection = require('./Collection');
const CollectionItem = require('./CollectionItem');
const Notification = require('./Notification');
const UserAddress = require('./UserAddress');

// Define associations
User.hasMany(Design, { foreignKey: 'userId', as: 'designs' });
Design.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

Design.hasMany(OrderItem, { foreignKey: 'designId', as: 'orderItems' });
OrderItem.belongsTo(Design, { foreignKey: 'designId', as: 'design' });

Category.hasMany(Design, { foreignKey: 'categoryId', as: 'designs' });
Design.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

Category.hasMany(Material, { foreignKey: 'categoryId', as: 'materials' });
Material.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

User.hasMany(DesignLike, { foreignKey: 'userId', as: 'likes' });
DesignLike.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Design.hasMany(DesignLike, { foreignKey: 'designId', as: 'likes' });
DesignLike.belongsTo(Design, { foreignKey: 'designId', as: 'design' });

User.hasMany(DesignReview, { foreignKey: 'userId', as: 'reviews' });
DesignReview.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Design.hasMany(DesignReview, { foreignKey: 'designId', as: 'reviews' });
DesignReview.belongsTo(Design, { foreignKey: 'designId', as: 'design' });

User.hasMany(RewardTransaction, { foreignKey: 'userId', as: 'rewardTransactions' });
RewardTransaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// User follows
User.belongsToMany(User, {
  through: UserFollow,
  as: 'following',
  foreignKey: 'followerId',
  otherKey: 'followingId'
});

User.belongsToMany(User, {
  through: UserFollow,
  as: 'followers',
  foreignKey: 'followingId',
  otherKey: 'followerId'
});

// Collections
User.hasMany(Collection, { foreignKey: 'userId', as: 'collections' });
Collection.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Collection.belongsToMany(Design, {
  through: CollectionItem,
  as: 'designs',
  foreignKey: 'collectionId',
  otherKey: 'designId'
});

Design.belongsToMany(Collection, {
  through: CollectionItem,
  as: 'collections',
  foreignKey: 'designId',
  otherKey: 'collectionId'
});

// User addresses
User.hasMany(UserAddress, { foreignKey: 'userId', as: 'addresses' });
UserAddress.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Notifications
User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  User,
  Design,
  Material,
  Category,
  Order,
  OrderItem,
  DesignLike,
  DesignFork,
  DesignReview,
  RewardTransaction,
  UserFollow,
  Collection,
  CollectionItem,
  Notification,
  UserAddress
};
