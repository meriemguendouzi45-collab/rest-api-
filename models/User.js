const mongoose = require('mongoose');


const UserSchema = mongoose.Schema({
  name: {
    type: String,
    required: true, 
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,   
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  age: {
    type: Number,
    required: false, 
    min: 0
  },
  role: {
    type: String,
    enum: ['user', 'admin'], 
    default: 'user'
  }
}, {
  timestamps: true 
});


module.exports = mongoose.model('User', UserSchema);