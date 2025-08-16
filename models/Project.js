const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Project title is required'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Project description is required'],
        trim: true,
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    technologies: {
        type: [String],
        required: [true, 'At least one technology is required'],
        validate: {
            validator: function(v) {
                return v.length > 0;
            },
            message: 'At least one technology must be specified'
        }
    },
    // Main thumbnail image for the project
    imageUrl: {
        type: String,
        required: [true, 'Project image URL is required'],
        trim: true
    },
    // Folder path for project images
    imageFolder: {
        type: String,
        required: [true, 'Project image folder is required'],
        trim: true
    },
    // Array of additional image filenames in the folder
    images: {
        type: [String],
        default: []
    },
    liveUrl: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (v) {
                    // Allow both external URLs and local paths
                    return /^(https?:\/\/.+|\/.*)$/.test(v);
                }
                return true;
            },
            message: 'Live URL must be a valid URL starting with http:// or https://, or a local path starting with /'
        }
    },
    githubUrl: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (v) {
                    return /^https?:\/\/.+/.test(v);
                }
                return true;
            },
            message: 'GitHub URL must be a valid URL starting with http:// or https://'
        }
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
projectSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Project', projectSchema); 