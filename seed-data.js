const mongoose = require('mongoose');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio_db', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB for seeding'))
.catch(err => console.error('MongoDB connection error:', err));

// Sample skills based on user's portfolio
const skills = [
    {
        name: "Adobe Photoshop",
        category: "Software",
        proficiency: 9,
        description: "Advanced photo editing, digital art, and social media design",
        icon: "fab fa-adobe",
        featured: true
    },
    {
        name: "Adobe Illustrator",
        category: "Software",
        proficiency: 8,
        description: "Vector graphics, logo design, and illustration work",
        icon: "fab fa-adobe",
        featured: true
    },
    {
        name: "Figma",
        category: "Software",
        proficiency: 7,
        description: "UI/UX design, wireframing, and collaborative design",
        icon: "fab fa-figma",
        featured: true
    },
    {
        name: "Canva",
        category: "Software",
        proficiency: 8,
        description: "Quick social media posts, presentations, and marketing materials",
        icon: "fas fa-palette",
        featured: false
    },
    {
        name: "Microsoft PowerPoint",
        category: "Software",
        proficiency: 8,
        description: "Professional presentation decks and slide design",
        icon: "fas fa-presentation",
        featured: false
    },
    {
        name: "Microsoft Word",
        category: "Software",
        proficiency: 7,
        description: "Document design and layout",
        icon: "fas fa-file-word",
        featured: false
    },
    {
        name: "HTML & CSS",
        category: "Software",
        proficiency: 6,
        description: "Basic web design and coding knowledge",
        icon: "fab fa-html5",
        featured: false
    },
    {
        name: "Social Media Design",
        category: "Design",
        proficiency: 9,
        description: "Creating engaging posts for various social platforms",
        icon: "fas fa-share-alt",
        featured: true
    },
    {
        name: "Brochure Design",
        category: "Design",
        proficiency: 8,
        description: "Professional print materials and marketing collateral",
        icon: "fas fa-file-alt",
        featured: true
    },
    {
        name: "Presentation Design",
        category: "Design",
        proficiency: 8,
        description: "Creating compelling presentation decks and slides",
        icon: "fas fa-presentation",
        featured: true
    },
    {
        name: "Poster Design",
        category: "Design",
        proficiency: 8,
        description: "Eye-catching poster layouts and visual communication",
        icon: "fas fa-image",
        featured: true
    },
    {
        name: "Digital Art",
        category: "Illustration",
        proficiency: 8,
        description: "Creative digital illustrations and artwork",
        icon: "fas fa-paint-brush",
        featured: true
    },
    {
        name: "Portrait Art",
        category: "Illustration",
        proficiency: 9,
        description: "Human portraits and character illustrations",
        icon: "fas fa-user",
        featured: true
    },
    {
        name: "Caricature Art",
        category: "Illustration",
        proficiency: 9,
        description: "Fun and expressive caricature drawings",
        icon: "fas fa-smile",
        featured: true
    },
    {
        name: "Invitation Design",
        category: "Design",
        proficiency: 8,
        description: "Elegant invitation cards and event materials",
        icon: "fas fa-envelope",
        featured: true
    },
    {
        name: "Typography",
        category: "Typography",
        proficiency: 7,
        description: "Font selection and text layout design",
        icon: "fas fa-font",
        featured: false
    },
    {
        name: "Color Theory",
        category: "Design",
        proficiency: 8,
        description: "Understanding color psychology and harmonious palettes",
        icon: "fas fa-palette",
        featured: false
    },
    {
        name: "Layout Design",
        category: "Design",
        proficiency: 8,
        description: "Creating balanced and visually appealing layouts",
        icon: "fas fa-th-large",
        featured: false
    }
];

// Sample projects based on user's portfolio
const projects = [
    {
        title: "Social Media Campaign Design",
        description: "Comprehensive social media design package including posts for Instagram, Facebook, and LinkedIn. Created engaging visuals that increased engagement by 40%.",
        technologies: ["Adobe Photoshop", "Canva", "Figma"],
        imageUrl: "https://via.placeholder.com/400x300/667eea/ffffff?text=Social+Media+Design",
        imageFolder: "social-media-campaign",
        images: ["instagram-post-1.jpg", "instagram-post-2.jpg", "facebook-banner.jpg", "linkedin-post.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/1ygso-XbSYD2OVk79l6XRRGXihi4_6fNv?usp=drive_link",
        githubUrl: "",
        featured: true
    },
    {
        title: "Corporate Brochure Design",
        description: "Professional corporate brochure designs for various clients including educational institutions and business organizations. Focused on clean layouts and compelling content presentation.",
        technologies: ["Adobe InDesign", "Adobe Illustrator", "Adobe Photoshop"],
        imageUrl: "https://via.placeholder.com/400x300/764ba2/ffffff?text=Corporate+Brochure",
        imageFolder: "corporate-brochure",
        images: ["brochure-front.jpg", "brochure-back.jpg", "brochure-inside.jpg", "brochure-mockup.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/1tYwuXGuOSK61Y9pDAtksJQI-teb1eIBy?usp=drive_link",
        githubUrl: "",
        featured: true
    },
    {
        title: "Business Presentation Deck",
        description: "Professional presentation designs for corporate clients including pitch decks, annual reports, and training materials. Enhanced visual communication and audience engagement.",
        technologies: ["Microsoft PowerPoint", "Adobe Illustrator", "Canva"],
        imageUrl: "https://via.placeholder.com/400x300/6f42c1/ffffff?text=Business+Presentation",
        imageFolder: "business-presentation",
        images: ["slide-1.jpg", "slide-2.jpg", "slide-3.jpg", "slide-4.jpg", "presentation-mockup.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/1vRK5nOr9tWM9JHXmcV57WUrVI7rFZ1u1?usp=drive_link",
        githubUrl: "",
        featured: false
    },
    {
        title: "Event Poster Collection",
        description: "Dynamic event posters for various occasions including festivals, workshops, and corporate events. Created eye-catching designs that effectively communicate event details.",
        technologies: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
        imageUrl: "https://via.placeholder.com/400x300/dc3545/ffffff?text=Event+Posters",
        imageFolder: "event-posters",
        images: ["concert-poster.jpg", "festival-poster.jpg", "exhibition-poster.jpg", "workshop-poster.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/1ygso-XbSYD2OVk79l6XRRGXihi4_6fNv?usp=drive_link",
        githubUrl: "",
        featured: false
    },
    {
        title: "Digital Portrait Collection",
        description: "Personalized digital portraits and character illustrations. Created unique artistic styles for individual clients and commercial projects.",
        technologies: ["Adobe Photoshop", "Procreate", "Adobe Illustrator"],
        imageUrl: "https://via.placeholder.com/400x300/ffc107/ffffff?text=Digital+Portraits",
        imageFolder: "digital-portraits",
        images: ["portrait-1.jpg", "portrait-2.jpg", "portrait-3.jpg", "portrait-4.jpg", "portrait-5.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/131ZvhMQp436dXtIVei3Dmvtq9ZwJ9bjf?usp=drive_link",
        githubUrl: "",
        featured: true
    },
    {
        title: "Wedding Caricature Series",
        description: "Custom wedding caricatures and illustrations capturing special moments. Created personalized artwork for couples and wedding celebrations.",
        technologies: ["Adobe Illustrator", "Procreate", "Adobe Photoshop"],
        imageUrl: "https://via.placeholder.com/400x300/17a2b8/ffffff?text=Wedding+Caricatures",
        imageFolder: "wedding-caricatures",
        images: ["couple-1.jpg", "couple-2.jpg", "couple-3.jpg", "family-caricature.jpg", "wedding-scene.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/131ZvhMQp436dXtIVei3Dmvtq9ZwJ9bjf?usp=drive_link",
        githubUrl: "",
        featured: false
    },
    {
        title: "Elegant Invitation Design",
        description: "Sophisticated invitation designs for weddings, corporate events, and special occasions. Focused on elegant typography and premium visual appeal.",
        technologies: ["Adobe InDesign", "Adobe Illustrator", "Adobe Photoshop"],
        imageUrl: "https://via.placeholder.com/400x300/28a745/ffffff?text=Elegant+Invitations",
        imageFolder: "elegant-invitations",
        images: ["wedding-invitation.jpg", "corporate-invitation.jpg", "birthday-invitation.jpg", "anniversary-invitation.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/1wl33kdLb_MyJEYNjwWukAnBSks1AMTDW?usp=drive_link",
        githubUrl: "",
        featured: false
    },
    {
        title: "UX Design Project",
        description: "User experience design projects including wireframes, prototypes, and user interface designs. Focused on creating intuitive and engaging digital experiences.",
        technologies: ["Figma", "Adobe XD", "Sketch", "InVision"],
        imageUrl: "https://via.placeholder.com/400x300/007bff/ffffff?text=UX+Design",
        imageFolder: "ux-design",
        images: ["wireframe-1.jpg", "wireframe-2.jpg", "prototype.jpg", "user-flow.jpg", "final-design.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/18T6mi9Dt9oSGSY71TKVwjqP763VkjgaU?usp=drive_link",
        githubUrl: "",
        featured: true
    },
    {
        title: "Digital Art Collection",
        description: "Creative digital artwork including abstract designs, concept art, and illustrations. Explored various artistic styles and digital painting techniques.",
        technologies: ["Adobe Photoshop", "Procreate", "Adobe Illustrator"],
        imageUrl: "https://via.placeholder.com/400x300/fd7e14/ffffff?text=Digital+Art",
        imageFolder: "digital-art",
        images: ["abstract-1.jpg", "abstract-2.jpg", "concept-art.jpg", "illustration-1.jpg", "illustration-2.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/1ygso-XbSYD2OVk79l6XRRGXihi4_6fNv?usp=drive_link",
        githubUrl: "",
        featured: false
    },
    {
        title: "Email Marketing Design",
        description: "Professional email marketing templates and campaigns. Created engaging visual designs that improve click-through rates and brand recognition.",
        technologies: ["Adobe Photoshop", "Canva", "Mailchimp"],
        imageUrl: "https://via.placeholder.com/400x300/17a2b8/ffffff?text=Email+Marketing",
        imageFolder: "email-marketing",
        images: ["email-mockup.jpg", "newsletter-template.jpg", "promotional-email.jpg", "welcome-email.jpg"],
        liveUrl: "https://drive.google.com/drive/folders/1UBxtHhmUIa8m2tPAuEO6osNsgiEvYKCs?usp=drive_link",
        githubUrl: "",
        featured: false
    }
];

async function seedDatabase() {
    try {
        // Clear existing data
        await Project.deleteMany({});
        await Skill.deleteMany({});
        console.log('Cleared existing data');

        // Insert skills
        const createdSkills = await Skill.insertMany(skills);
        console.log(`Added ${createdSkills.length} skills`);

        // Insert projects
        const createdProjects = await Project.insertMany(projects);
        console.log(`Added ${createdProjects.length} projects`);

        console.log('Database seeded successfully!');
        console.log('\nYour portfolio now includes:');
        console.log(`- ${createdSkills.length} design skills`);
        console.log(`- ${createdProjects.length} design projects`);
        console.log('\nVisit http://localhost:3000/admin to view your portfolio!');

        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding database:', error);
        mongoose.connection.close();
    }
}

seedDatabase(); 