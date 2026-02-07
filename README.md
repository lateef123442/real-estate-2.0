# Professional Real Estate Platform

A full-stack MERN (MongoDB, Express, React, Node.js) real estate management platform with admin dashboard, property listings, agent profiles, and lead management.

## 🚀 Features

### Frontend (Public Website)
- ✅ Responsive home page with featured properties
- ✅ Advanced property search with filters (location, price, type, bedrooms, bathrooms)
- ✅ Individual property detail pages with image galleries
- ✅ Agent profile pages with property listings
- ✅ Contact form with WhatsApp integration
- ✅ About and Services pages
- ✅ Mobile-responsive design
- ✅ SEO-optimized

### Admin Dashboard
- ✅ Secure login/logout system
- ✅ Property Management (Create, Read, Update, Delete)
- ✅ Multi-image upload for properties
- ✅ Agent Management (Add, Edit, Delete agents)
- ✅ Lead Management with status tracking
- ✅ Dashboard analytics and statistics
- ✅ Notes system for leads

### Backend API
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose ODM
- ✅ JWT authentication
- ✅ Role-based access control (Admin/Agent)
- ✅ File upload handling with Multer
- ✅ Input validation and sanitization
- ✅ Rate limiting and security headers
- ✅ Error handling middleware

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## 🛠️ Installation

### 1. Clone or Extract the Project

```bash
cd realestate-platform
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and configure:

```env
NODE_ENV=development
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/realestate_db

# JWT Secret (Use a strong random string in production)
JWT_SECRET=your_super_secret_jwt_key_change_this_2024

# Admin Credentials
ADMIN_EMAIL=admin@realestate.com
ADMIN_PASSWORD=Admin@123456

# Frontend URL
CLIENT_URL=http://localhost:3000

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./server/uploads
```

### 4. Start MongoDB

Ensure MongoDB is running on your system:

```bash
# On Linux/Mac
sudo systemctl start mongod

# On Windows (if installed as service)
net start MongoDB

# Or run directly
mongod
```

### 5. Run the Application

#### Development Mode (Recommended for testing)

```bash
# From root directory - runs both backend and frontend
npm run dev
```

This will start:
- Backend API on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

#### Production Mode

```bash
# Build frontend
npm run build

# Start backend
npm start
```

## 📁 Project Structure

```
realestate-platform/
├── server/                      # Backend
│   ├── controllers/            # Request handlers
│   │   ├── authController.js
│   │   ├── propertyController.js
│   │   ├── agentController.js
│   │   └── leadController.js
│   ├── models/                 # MongoDB schemas
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Agent.js
│   │   └── Lead.js
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── agentRoutes.js
│   │   └── leadRoutes.js
│   ├── middleware/             # Custom middleware
│   │   ├── auth.js
│   │   ├── upload.js
│   │   └── errorHandler.js
│   ├── uploads/                # Uploaded files
│   │   ├── properties/
│   │   └── agents/
│   └── server.js               # Entry point
├── client/                      # Frontend
│   ├── public/
│   └── src/
│       ├── components/         # React components
│       │   ├── admin/
│       │   └── public/
│       ├── pages/              # Page components
│       │   ├── admin/
│       │   └── public/
│       ├── context/            # Context API
│       ├── services/           # API services
│       ├── utils/              # Utilities
│       └── App.js
├── .env                        # Environment variables
├── .env.example               # Environment template
├── package.json
└── README.md
```

## 🔐 Default Admin Credentials

**Email:** admin@realestate.com  
**Password:** Admin@123456

**⚠️ IMPORTANT:** Change these credentials immediately after first login!

## 🌐 API Endpoints

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/register` - Register new user (Admin only)
- GET `/api/auth/me` - Get current user
- PUT `/api/auth/updatepassword` - Update password

### Properties
- GET `/api/properties` - Get all properties (with filters)
- GET `/api/properties/:id` - Get single property
- GET `/api/properties/featured` - Get featured properties
- POST `/api/properties` - Create property (Admin only)
- PUT `/api/properties/:id` - Update property (Admin only)
- DELETE `/api/properties/:id` - Delete property (Admin only)

### Agents
- GET `/api/agents` - Get all agents
- GET `/api/agents/:id` - Get single agent
- GET `/api/agents/:id/stats` - Get agent statistics
- POST `/api/agents` - Create agent (Admin only)
- PUT `/api/agents/:id` - Update agent (Admin only)
- DELETE `/api/agents/:id` - Delete agent (Admin only)

### Leads
- GET `/api/leads` - Get all leads (Admin only)
- GET `/api/leads/:id` - Get single lead (Admin only)
- GET `/api/leads/stats` - Get lead statistics (Admin only)
- POST `/api/leads` - Create lead (Public)
- PUT `/api/leads/:id` - Update lead (Admin only)
- DELETE `/api/leads/:id` - Delete lead (Admin only)
- POST `/api/leads/:id/notes` - Add note to lead (Admin only)

## 🎨 Customization

### Change Brand Name
Edit `client/src/components/public/Navbar.js` line 27

### Update Contact Information
Edit `client/src/components/public/Footer.js` lines 46-54

### Modify Colors
Edit `client/src/index.css` CSS variables (lines 7-16)

## 📱 Features to Implement (Optional)

The base system includes all core features. Consider adding:

1. **Email Integration**
   - Nodemailer for email notifications
   - Lead assignment notifications
   - Property inquiry confirmations

2. **Advanced Search**
   - Map integration (Google Maps API)
   - Geo-location search
   - Saved searches for users

3. **Payment Integration**
   - Property booking system
   - Deposit payments
   - Paystack/Flutterwave integration

4. **Analytics**
   - Google Analytics integration
   - Property view tracking
   - User behavior analytics

## 🚀 Deployment

### Deploying to VPS (Ubuntu)

1. **Server Setup**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Install Nginx
sudo apt install -y nginx

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

2. **Upload Project**
```bash
# Using SCP or Git
scp -r realestate-platform user@your-server-ip:/var/www/
# OR
git clone your-repo-url /var/www/realestate-platform
```

3. **Configure Environment**
```bash
cd /var/www/realestate-platform
nano .env
# Update production settings
```

4. **Install Dependencies & Build**
```bash
npm run install-all
cd client && npm run build && cd ..
```

5. **Start with PM2**
```bash
pm2 start server/server.js --name realestate-api
pm2 startup
pm2 save
```

6. **Configure Nginx**
```bash
sudo nano /etc/nginx/sites-available/realestate
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /var/www/realestate-platform/client/build;
        try_files $uri /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Uploaded files
    location /uploads {
        alias /var/www/realestate-platform/server/uploads;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/realestate /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

7. **SSL Certificate (Let's Encrypt)**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Deploying to Heroku

1. **Install Heroku CLI**
```bash
npm install -g heroku
heroku login
```

2. **Create Heroku App**
```bash
heroku create your-app-name
```

3. **Add MongoDB Atlas**
```bash
heroku addons:create mongolab:sandbox
```

4. **Configure Environment**
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret-key
heroku config:set CLIENT_URL=https://your-app-name.herokuapp.com
```

5. **Add Procfile**
```
web: node server/server.js
```

6. **Deploy**
```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/realestate_db
```

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 PID
```

### File Upload Issues
```bash
# Ensure upload directories exist
mkdir -p server/uploads/properties server/uploads/agents

# Set permissions
chmod 755 server/uploads
```

## 📞 Support

For issues or questions:
- Create an issue in the project repository
- Email: support@realestatepro.com

## 📄 License

This project is licensed under the MIT License.

## 🙏 Credits

Built with:
- React.js - Frontend framework
- Node.js & Express - Backend
- MongoDB - Database
- JWT - Authentication
- Multer - File uploads
- React Router - Routing
- React Icons - Icons
- React Toastify - Notifications

---

**Project Value:** ₦700,000  
**Delivery:** Production-ready full-stack application  
**Support:** Complete documentation and deployment guide included
