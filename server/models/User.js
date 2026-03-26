const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['client', 'freelancer'], required: true },
  bio: { type: String, default: '' },
  pfp: { type: String, default: '' }, // profile picture url
  rating: { type: Number, default: 0 },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (p) {
  return await bcrypt.compare(p, this.password);
};

module.exports = mongoose.model('User', userSchema);
