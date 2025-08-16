const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Project = require('../models/Project');
const Skill = require('../models/Skill');

// Dashboard - Show overview of all collections
router.get('/', async (req, res) => {
    try {
        const projectCount = await Project.countDocuments();
        const skillCount = await Skill.countDocuments();
        const recentProjects = await Project.find().sort({ createdAt: -1 }).limit(3);
        const recentSkills = await Skill.find().sort({ createdAt: -1 }).limit(3);

        res.render('admin/dashboard', {
            title: 'Admin Dashboard',
            projectCount,
            skillCount,
            recentProjects,
            recentSkills
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'Failed to load dashboard',
            error: error
        });
    }
});

// PROJECTS ROUTES
// List all projects
router.get('/projects', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.render('admin/projects/index', {
            title: 'Manage Projects',
            projects
        });
    } catch (error) {
        console.error('Projects list error:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'Failed to load projects',
            error: error
        });
    }
});

// Show create project form
router.get('/projects/new', (req, res) => {
    res.render('admin/projects/new', {
        title: 'Add New Project'
    });
});

// Create new project
router.post('/projects', [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('technologies').isArray({ min: 1 }).withMessage('At least one technology is required'),
    body('imageUrl').trim().isURL().withMessage('Valid image URL is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('admin/projects/new', {
                title: 'Add New Project',
                errors: errors.array(),
                project: req.body
            });
        }

        const project = new Project(req.body);
        await project.save();
        
        req.flash = req.flash || {};
        req.flash.success = 'Project created successfully!';
        res.redirect('/admin/projects');
    } catch (error) {
        console.error('Create project error:', error);
        res.render('admin/projects/new', {
            title: 'Add New Project',
            errors: [{ msg: error.message }],
            project: req.body
        });
    }
});

// Show edit project form
router.get('/projects/:id/edit', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).render('error', {
                title: 'Project Not Found',
                message: 'The project you are looking for does not exist.',
                error: {}
            });
        }
        res.render('admin/projects/edit', {
            title: 'Edit Project',
            project
        });
    } catch (error) {
        console.error('Edit project error:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'Failed to load project for editing',
            error: error
        });
    }
});

// Update project
router.put('/projects/:id', [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('technologies').isArray({ min: 1 }).withMessage('At least one technology is required'),
    body('imageUrl').trim().isURL().withMessage('Valid image URL is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const project = await Project.findById(req.params.id);
            return res.render('admin/projects/edit', {
                title: 'Edit Project',
                project: { ...project.toObject(), ...req.body },
                errors: errors.array()
            });
        }

        await Project.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
        req.flash = req.flash || {};
        req.flash.success = 'Project updated successfully!';
        res.redirect('/admin/projects');
    } catch (error) {
        console.error('Update project error:', error);
        const project = await Project.findById(req.params.id);
        res.render('admin/projects/edit', {
            title: 'Edit Project',
            project: { ...project.toObject(), ...req.body },
            errors: [{ msg: error.message }]
        });
    }
});

// Delete project
router.delete('/projects/:id', async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({ error: 'Failed to delete project' });
    }
});

// View project gallery
router.get('/projects/:id/gallery', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).render('error', {
                title: 'Project Not Found',
                message: 'The project you are looking for does not exist.',
                error: {}
            });
        }
        
        res.render('admin/projects/gallery', {
            title: `${project.title} - Gallery`,
            project
        });
    } catch (error) {
        console.error('Project gallery error:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'Failed to load project gallery',
            error: error
        });
    }
});

// SKILLS ROUTES
// List all skills
router.get('/skills', async (req, res) => {
    try {
        const skills = await Skill.find().sort({ category: 1, name: 1 });
        res.render('admin/skills/index', {
            title: 'Manage Skills',
            skills
        });
    } catch (error) {
        console.error('Skills list error:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'Failed to load skills',
            error: error
        });
    }
});

// Show create skill form
router.get('/skills/new', (req, res) => {
    res.render('admin/skills/new', {
        title: 'Add New Skill'
    });
});

// Create new skill
router.post('/skills', [
    body('name').trim().notEmpty().withMessage('Skill name is required'),
    body('category').isIn(['Software', 'Design', 'Illustration', 'Typography', 'Branding', 'Other']).withMessage('Valid category is required'),
    body('proficiency').isInt({ min: 1, max: 10 }).withMessage('Proficiency must be between 1 and 10')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('admin/skills/new', {
                title: 'Add New Skill',
                errors: errors.array(),
                skill: req.body
            });
        }

        const skill = new Skill(req.body);
        await skill.save();
        
        req.flash = req.flash || {};
        req.flash.success = 'Skill created successfully!';
        res.redirect('/admin/skills');
    } catch (error) {
        console.error('Create skill error:', error);
        res.render('admin/skills/new', {
            title: 'Add New Skill',
            errors: [{ msg: error.message }],
            skill: req.body
        });
    }
});

// Show edit skill form
router.get('/skills/:id/edit', async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);
        if (!skill) {
            return res.status(404).render('error', {
                title: 'Skill Not Found',
                message: 'The skill you are looking for does not exist.',
                error: {}
            });
        }
        res.render('admin/skills/edit', {
            title: 'Edit Skill',
            skill
        });
    } catch (error) {
        console.error('Edit skill error:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'Failed to load skill for editing',
            error: error
        });
    }
});

// Update skill
router.put('/skills/:id', [
    body('name').trim().notEmpty().withMessage('Skill name is required'),
    body('category').isIn(['Software', 'Design', 'Illustration', 'Typography', 'Branding', 'Other']).withMessage('Valid category is required'),
    body('proficiency').isInt({ min: 1, max: 10 }).withMessage('Proficiency must be between 1 and 10')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const skill = await Skill.findById(req.params.id);
            return res.render('admin/skills/edit', {
                title: 'Edit Skill',
                skill: { ...skill.toObject(), ...req.body },
                errors: errors.array()
            });
        }

        await Skill.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
        req.flash = req.flash || {};
        req.flash.success = 'Skill updated successfully!';
        res.redirect('/admin/skills');
    } catch (error) {
        console.error('Update skill error:', error);
        const skill = await Skill.findById(req.params.id);
        res.render('admin/skills/edit', {
            title: 'Edit Skill',
            skill: { ...skill.toObject(), ...req.body },
            errors: [{ msg: error.message }]
        });
    }
});

// Delete skill
router.delete('/skills/:id', async (req, res) => {
    try {
        await Skill.findByIdAndDelete(req.params.id);
        res.json({ message: 'Skill deleted successfully' });
    } catch (error) {
        console.error('Delete skill error:', error);
        res.status(500).json({ error: 'Failed to delete skill' });
    }
});

module.exports = router; 