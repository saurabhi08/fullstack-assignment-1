const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Skill name is required'],
        trim: true,
        maxlength: [50, 'Skill name cannot be more than 50 characters']
    },
    category: {
        type: String,
        required: [true, 'Skill category is required'],
        enum: {
            values: ['Software', 'Design', 'Illustration', 'Typography', 'Branding', 'Other'],
            message: 'Category must be one of: Software, Design, Illustration, Typography, Branding, Other'
        }
    },
    proficiency: {
        type: Number,
        required: [true, 'Proficiency level is required'],
        min: [1, 'Proficiency must be at least 1'],
        max: [10, 'Proficiency cannot exceed 10']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [200, 'Description cannot be more than 200 characters']
    },
    icon: {
        type: String,
        trim: true
    },
    featured: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
skillSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Skill', skillSchema); 