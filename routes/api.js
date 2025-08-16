const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Skill = require('../models/Skill');

// GET /api/projects - Return all projects as JSON
router.get('/projects', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (error) {
        console.error('API Projects error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch projects'
        });
    }
});

// GET /api/projects/:id - Return specific project as JSON
router.get('/projects/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({
                success: false,
                error: 'Project not found'
            });
        }
        res.json({
            success: true,
            data: project
        });
    } catch (error) {
        console.error('API Project detail error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch project'
        });
    }
});

// GET /api/skills - Return all skills as JSON
router.get('/skills', async (req, res) => {
    try {
        const skills = await Skill.find().sort({ category: 1, name: 1 });
        res.json({
            success: true,
            count: skills.length,
            data: skills
        });
    } catch (error) {
        console.error('API Skills error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch skills'
        });
    }
});

// GET /api/skills/:id - Return specific skill as JSON
router.get('/skills/:id', async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);
        if (!skill) {
            return res.status(404).json({
                success: false,
                error: 'Skill not found'
            });
        }
        res.json({
            success: true,
            data: skill
        });
    } catch (error) {
        console.error('API Skill detail error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch skill'
        });
    }
});

// GET /api/skills/category/:category - Return skills by category
router.get('/skills/category/:category', async (req, res) => {
    try {
        const skills = await Skill.find({ category: req.params.category }).sort({ name: 1 });
        res.json({
            success: true,
            category: req.params.category,
            count: skills.length,
            data: skills
        });
    } catch (error) {
        console.error('API Skills by category error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch skills by category'
        });
    }
});

// GET /api/dashboard - Return dashboard summary data
router.get('/dashboard', async (req, res) => {
    try {
        const projectCount = await Project.countDocuments();
        const skillCount = await Skill.countDocuments();
        const recentProjects = await Project.find().sort({ createdAt: -1 }).limit(3);
        const recentSkills = await Skill.find().sort({ createdAt: -1 }).limit(3);
        
        // Get skills grouped by category
        const skillsByCategory = await Skill.aggregate([
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 },
                    skills: { $push: '$$ROOT' }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.json({
            success: true,
            data: {
                projectCount,
                skillCount,
                recentProjects,
                recentSkills,
                skillsByCategory
            }
        });
    } catch (error) {
        console.error('API Dashboard error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch dashboard data'
        });
    }
});

// Welcome message for /api root
router.get('/', (req, res) => {
    res.json({
        message: "Welcome to the Design Portfolio API!",
        endpoints: [
            "/api/projects",
            "/api/projects/:id",
            "/api/skills",
            "/api/skills/:id",
            "/api/skills/category/:category",
            "/api/dashboard"
        ]
    });
});

module.exports = router; 