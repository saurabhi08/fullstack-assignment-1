# Deployment Guide

## MongoDB Atlas Setup

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Sign up for a free account
3. Create a new project

### 2. Create a Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select a cloud provider and region
4. Click "Create"

### 3. Set Up Database Access
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create a username and password (save these!)
5. Set privileges to "Read and write to any database"
6. Click "Add User"

### 4. Set Up Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add your specific IP addresses
5. Click "Confirm"

### 5. Get Connection String
1. Go back to "Database" in the left sidebar
2. Click "Connect"
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<username>`, `<password>`, and `<dbname>` with your values

### 6. Create .env File
Create a `.env` file in your project root:
```env
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/portfolio_db?retryWrites=true&w=majority
PORT=3000
NODE_ENV=development
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Access the application:
   - Admin Dashboard: http://localhost:3000/admin
   - API: http://localhost:3000/api

## Deployment Options

### Option 1: Heroku

1. Install Heroku CLI and login:
   ```bash
   npm install -g heroku
   heroku login
   ```

2. Create Heroku app:
   ```bash
   heroku create your-app-name
   ```

3. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI="your_mongodb_connection_string"
   heroku config:set NODE_ENV="production"
   ```

4. Deploy:
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push heroku main
   ```

### Option 2: Railway

1. Go to [Railway](https://railway.app)
2. Connect your GitHub repository
3. Add environment variables in Railway dashboard
4. Deploy automatically

### Option 3: Render

1. Go to [Render](https://render.com)
2. Connect your GitHub repository
3. Choose "Web Service"
4. Set environment variables
5. Deploy

### Option 4: Vercel

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Set environment variables
4. Deploy

## Environment Variables

### Required Variables
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `PORT`: Server port (usually set by hosting platform)
- `NODE_ENV`: Environment (development/production)

### Example .env File
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio_db?retryWrites=true&w=majority
PORT=3000
NODE_ENV=production
```

## Testing the Deployment

1. **Test Admin Dashboard**:
   - Navigate to `https://your-app-url.com/admin`
   - Add some sample projects and skills
   - Test all CRUD operations

2. **Test API Endpoints**:
   ```bash
   # Test projects endpoint
   curl https://your-app-url.com/api/projects
   
   # Test skills endpoint
   curl https://your-app-url.com/api/skills
   
   # Test dashboard endpoint
   curl https://your-app-url.com/api/dashboard
   ```

3. **Verify Data in MongoDB Atlas**:
   - Go to your MongoDB Atlas dashboard
   - Click "Browse Collections"
   - Verify your data is being saved

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Check your connection string
   - Verify username/password
   - Ensure IP is whitelisted

2. **Port Issues**:
   - Use `process.env.PORT` in production
   - Don't hardcode port 3000

3. **Environment Variables**:
   - Ensure `.env` file is in project root
   - Check variable names match exactly

4. **CORS Issues**:
   - Add CORS middleware if needed
   - Configure allowed origins

### Getting Help

- Check the application logs in your hosting platform
- Verify MongoDB Atlas connection
- Test locally first
- Check the README.md for detailed setup instructions 