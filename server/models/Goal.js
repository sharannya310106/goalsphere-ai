const mongoose = require('mongoose')

const goalSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  milestones: [
    {
      text: String,
      done: {
        type: Boolean,
        default: false
      }
    }
  ]
}, { timestamps: true })

module.exports = mongoose.model('Goal', goalSchema)