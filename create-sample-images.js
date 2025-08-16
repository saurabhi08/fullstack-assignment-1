const fs = require('fs');
const path = require('path');

// Sample image data for each project
const projectImages = {
    'social-media-campaign': [
        'instagram-post-1.jpg',
        'instagram-post-2.jpg', 
        'facebook-banner.jpg',
        'linkedin-post.jpg'
    ],
    'corporate-brochure': [
        'brochure-front.jpg',
        'brochure-back.jpg',
        'brochure-inside.jpg',
        'brochure-mockup.jpg'
    ],
    'business-presentation': [
        'slide-1.jpg',
        'slide-2.jpg',
        'slide-3.jpg',
        'slide-4.jpg',
        'presentation-mockup.jpg'
    ],
    'event-posters': [
        'concert-poster.jpg',
        'festival-poster.jpg',
        'exhibition-poster.jpg',
        'workshop-poster.jpg'
    ],
    'digital-portraits': [
        'portrait-1.jpg',
        'portrait-2.jpg',
        'portrait-3.jpg',
        'portrait-4.jpg',
        'portrait-5.jpg'
    ],
    'wedding-caricatures': [
        'couple-1.jpg',
        'couple-2.jpg',
        'couple-3.jpg',
        'family-caricature.jpg',
        'wedding-scene.jpg'
    ],
    'elegant-invitations': [
        'wedding-invitation.jpg',
        'corporate-invitation.jpg',
        'birthday-invitation.jpg',
        'anniversary-invitation.jpg'
    ],
    'ux-design': [
        'wireframe-1.jpg',
        'wireframe-2.jpg',
        'prototype.jpg',
        'user-flow.jpg',
        'final-design.jpg'
    ],
    'digital-art': [
        'abstract-1.jpg',
        'abstract-2.jpg',
        'illustration-1.jpg',
        'illustration-2.jpg',
        'concept-art.jpg'
    ],
    'email-marketing': [
        'newsletter-template.jpg',
        'promotional-email.jpg',
        'welcome-email.jpg',
        'email-mockup.jpg'
    ]
};

// Create sample HTML files that redirect to placeholder images
function createSampleImages() {
    const basePath = path.join(__dirname, 'public', 'images', 'projects');
    
    Object.keys(projectImages).forEach(projectFolder => {
        const projectPath = path.join(basePath, projectFolder);
        
        // Ensure project folder exists
        if (!fs.existsSync(projectPath)) {
            fs.mkdirSync(projectPath, { recursive: true });
        }
        
        projectImages[projectFolder].forEach(imageName => {
            const imagePath = path.join(projectPath, imageName);
            
            // Create a simple HTML file that shows a placeholder
            const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <title>${imageName}</title>
    <style>
        body { 
            margin: 0; 
            padding: 20px; 
            font-family: Arial, sans-serif; 
            background: #f8f9fa;
        }
        .placeholder {
            width: 100%;
            max-width: 800px;
            height: 600px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 24px;
            text-align: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        .info {
            margin-top: 20px;
            padding: 15px;
            background: white;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
    </style>
</head>
<body>
    <div class="placeholder">
        <div>
            <h2>${imageName.replace('.jpg', '')}</h2>
            <p>Sample Image for ${projectFolder.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
        </div>
    </div>
    <div class="info">
        <h3>Image Information:</h3>
        <p><strong>Project:</strong> ${projectFolder.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
        <p><strong>Filename:</strong> ${imageName}</p>
        <p><strong>Path:</strong> /images/projects/${projectFolder}/${imageName}</p>
        <p><em>This is a placeholder. Replace this file with your actual image.</em></p>
    </div>
</body>
</html>`;
            
            // Write the HTML file
            fs.writeFileSync(imagePath, htmlContent);
            console.log(`Created: ${imagePath}`);
        });
    });
    
    console.log('\n✅ Sample images created successfully!');
    console.log('📁 Check the public/images/projects/ folders');
    console.log('🖼️  Replace the HTML files with actual image files');
}

createSampleImages(); 