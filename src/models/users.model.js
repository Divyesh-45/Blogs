const { Schema, model, Model } = require('mongoose');

const collectionNames = require('../../config/models');

const schema = new Schema(
  {
    name: {
      type: String,
    },
    email: {
      type: String,
    },
    password: {
      type: String,
    },
  },
  { timestamps: true },
);

class User extends Model {
  static async getUserById(id) {
    return this.findById(id).select('-password');
  }
}
schema.loadClass(User);

module.exports = model('users', schema, collectionNames?.users);
