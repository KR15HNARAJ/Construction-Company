const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a project title'],
    trim: true,
    maxLength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a project description'],
    trim: true
  },
  images: {
    type: [String],
    default: ['https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'],
    validate: {
      validator: function (arr) {
        return arr.length > 0;
      },
      message: 'At least one image is required'
    }
  },
  category: {
    type: String,
    required: [true, 'Please specify a category'],
    enum: ['Residential', 'Commercial', 'Renovation', 'Interior'],
    default: 'Residential'
  },
  location: {
    type: String,
    trim: true,
    default: ""
  },
  status: {
    type: String,
    enum: ['Ongoing', 'Completed', 'Upcoming'],
    default: 'Completed'
  },
  area: {
    type: String,
    trim: true,
    default: ""
  },
  client: {
    type: String,
    trim: true,
    default: ""
  },
  completionYear: {
    type: Number,
    default: new Date().getFullYear()
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add indexes for better query performance
projectSchema.index({ category: 1 });
projectSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Project', projectSchema);