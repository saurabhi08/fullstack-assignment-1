# Graphic Design Portfolio Admin Dashboard & API

A Node.js Express application with MongoDB integration for managing graphic design portfolio projects and skills. Features a beautiful admin dashboard and RESTful API endpoints.

## Features

### Admin Dashboard
- **Modern UI**: Beautiful, responsive design with gradient backgrounds and glass-morphism effects
- **Design Project Management**: Create, edit, and delete portfolio design projects
- **Design Skills Management**: Add and manage design tools and skills with proficiency levels
- **Dashboard Overview**: Statistics and recent items display
- **Form Validation**: Client and server-side validation with error handling
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### API Endpoints
- `GET /api/projects` - Get all design projects
- `GET /api/projects/:id` - Get specific design project
- `GET /api/skills` - Get all design skills
- `GET /api/skills/:id` - Get specific design skill
- `GET /api/skills/category/:category` - Get skills by category
- `GET /api/dashboard` - Get dashboard summary data

### Database Collections
1. **Design Projects Collection**
   - Title, description, design tools used
   - Image URL, project link, case study link
   - Featured flag, creation/update timestamps

2. **Design Skills Collection**
   - Name, category (Software, Design, Illustration, Typography, Branding, Other)
   - Proficiency level (1-10), description, icon
   - Featured flag, creation/update timestamps

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Assignment1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/portfolio_db?retryWrites=true&w=majority
   PORT=3000
   NODE_ENV=development
   ```

4. **Configure MongoDB Atlas**
   - Create a new cluster on MongoDB Atlas
   - Add your IP address to Network Access (or use 0.0.0.0/0 for anywhere)
   - Create a database user with read/write permissions
   - Get your connection string and update the `.env` file

5. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the application**
   - Admin Dashboard: http://localhost:3000/admin
   - API Base URL: http://localhost:3000/api

## Usage

### Admin Dashboard
1. Navigate to `/admin` to access the dashboard
2. Use the navigation menu to manage design projects and skills
3. Add sample data to test the functionality

### API Usage
```bash
# Get all design projects
curl http://localhost:3000/api/projects

# Get all design skills
curl http://localhost:3000/api/skills

# Get skills by category
curl http://localhost:3000/api/skills/category/Software

# Get dashboard data
curl http://localhost:3000/api/dashboard
```

## Sample Data

### Sample Design Project
```json
{
  "title": "Brand Identity for Tech Startup",
  "description": "Complete brand identity design including logo, color palette, typography, and brand guidelines for a modern tech startup.",
  "technologies": ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
  "imageUrl": "https://via.placeholder.com/400x300",
  "liveUrl": "https://behance.net/project-link",
  "githubUrl": "https://medium.com/case-study-link",
  "featured": true
}
```

### Sample Design Skill
```json
{
  "name": "Adobe Photoshop",
  "category": "Software",
  "proficiency": 9,
  "description": "Advanced photo editing and digital painting techniques",
  "icon": "fab fa-adobe",
  "featured": true
}
```

## Deployment

### Deploy to Heroku
1. Create a Heroku account and install Heroku CLI
2. Create a new Heroku app
3. Add MongoDB Atlas as an add-on or use your existing cluster
4. Set environment variables in Heroku dashboard
5. Deploy using Git:
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

### Deploy to Railway
1. Go to [Railway](https://railway.app)
2. Connect your GitHub repository
3. Add environment variables in Railway dashboard
4. Deploy automatically

### Deploy to Render
1. Go to [Render](https://render.com)
2. Connect your GitHub repository
3. Choose "Web Service"
4. Set environment variables
5. Deploy

### Deploy to Vercel
1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Set environment variables
4. Deploy

## API Documentation

### Projects Endpoints

#### GET /api/projects
Returns all design projects sorted by creation date.

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "...",
      "title": "Design Project Title",
      "description": "Project description",
      "technologies": ["Adobe Photoshop", "Illustrator"],
      "imageUrl": "https://...",
      "liveUrl": "https://...",
      "githubUrl": "https://...",
      "featured": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### GET /api/projects/:id
Returns a specific design project by ID.

### Skills Endpoints

#### GET /api/skills
Returns all design skills sorted by category and name.

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "...",
      "name": "Adobe Photoshop",
      "category": "Software",
      "proficiency": 9,
      "description": "Advanced photo editing",
      "icon": "fab fa-adobe",
      "featured": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### GET /api/skills/category/:category
Returns skills filtered by category.

## File Structure

```
Assignment1/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (create this)
├── README.md             # This file
├── models/
│   ├── Project.js        # Design project model
│   └── Skill.js          # Design skill model
├── routes/
│   ├── admin.js          # Admin dashboard routes
│   └── api.js            # API routes
└── views/
    ├── layout.pug        # Base layout template
    ├── error.pug         # Error page template
    └── admin/
        ├── dashboard.pug # Dashboard page
        ├── projects/
        │   ├── index.pug # Design projects list
        │   ├── new.pug   # New design project form
        │   └── edit.pug  # Edit design project form
        └── skills/
            ├── index.pug # Design skills list
            ├── new.pug   # New design skill form
            └── edit.pug  # Edit design skill form
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: Pug (Jade)
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Font Awesome
- **Validation**: Express Validator
- **HTTP Methods**: Method Override for PUT/DELETE

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the developer or create an issue in the repository.

---

**Note**: Make sure to update the MongoDB connection string in the `.env` file with your actual MongoDB Atlas credentials before running the application. 