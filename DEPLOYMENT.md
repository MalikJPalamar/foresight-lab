# ForesightLab Deployment Guide

## 🚀 Quick Deployment Options

### Option 1: Vercel (Recommended for Next.js)

1. **Connect Repository**
   ```bash
   # Push to GitHub first (already done)
   # Go to vercel.com and import your repository
   ```

2. **Configure Environment Variables**
   - Copy `.env.example` to `.env.local` in your project
   - Fill in your database URLs and API keys
   - Vercel will prompt you to add these during import

3. **Deploy**
   - Vercel will automatically detect Next.js
   - Click "Deploy" and your app will be live in minutes

**Database Note**: For full functionality, you'll need to set up external databases (PostgreSQL, MongoDB, etc.) as Vercel has limitations with persistent databases.

### Option 2: Railway (Full-Stack Deployment)

1. **Set Up Railway Project**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login to Railway
   railway login
   
   # Create new project
   railway init
   ```

2. **Add Database Services**
   ```bash
   # Add PostgreSQL
   railway add postgresql
   
   # Add MongoDB
   railway add mongodb
   
   # Add Redis (optional)
   railway add redis
   ```

3. **Deploy Application**
   ```bash
   railway up
   ```

### Option 3: Self-Hosted (Full Control)

1. **Server Requirements**
   - Node.js 18+
   - PostgreSQL 13+
   - MongoDB 4.4+
   - Redis (optional)
   - Nginx (recommended)

2. **Database Setup**
   ```bash
   # Set up PostgreSQL database
   createdb foresightlab
   
   # Set up MongoDB database
   # Create database through MongoDB shell or Compass
   ```

3. **Application Setup**
   ```bash
   # Clone repository
   git clone https://github.com/MalikJPalamar/foresight-lab.git
   cd foresight-lab
   
   # Install dependencies
   npm install
   
   # Set up environment variables
   cp .env.example .env
   # Edit .env with your database URLs
   
   # Run database migrations
   npm run db:push
   
   # Build application
   npm run build
   
   # Start production server
   npm start
   ```

## 🗄️ Database Setup

### PostgreSQL Schema
```sql
-- Create database
CREATE DATABASE foresightlab;

-- Create user
CREATE USER foresightlab_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE foresightlab TO foresightlab_user;

-- Connect and run migrations
-- The application will handle schema creation via Prisma
```

### MongoDB Setup
```javascript
// Connect to MongoDB shell
use foresightlab

// Create collections (Prisma will handle this)
db.createCollection('signals')
db.createCollection('research_notes')
db.createCollection('trends')
```

### Environment Variables Required

Copy `.env.example` to `.env` and fill in:

```bash
# Database URLs (adjust for your deployment)
DATABASE_URL="postgresql://user:password@host:5432/foresightlab"
MONGODB_URI="mongodb://user:password@host:27017/foresightlab"

# Authentication
NEXTAUTH_SECRET="your-super-secret-key"
NEXTAUTH_URL="https://yourdomain.com"

# Production URL
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

## 🔧 Production Optimizations

### Performance
- [ ] Enable database connection pooling
- [ ] Set up Redis for session storage
- [ ] Configure CDN for static assets
- [ ] Enable database query optimization

### Security
- [ ] Set up SSL/TLS certificates
- [ ] Configure security headers
- [ ] Set up database backups
- [ ] Configure monitoring and alerting

### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Configure analytics (Google Analytics)
- [ ] Set up performance monitoring
- [ ] Configure uptime monitoring

## 📱 PWA Deployment

The application is already configured as a PWA. For production:

1. **SSL Required**: PWA features require HTTPS
2. **Service Worker**: Automatically registered
3. **Web App Manifest**: Configured in `public/manifest.json`
4. **Icons**: Add 192x192 and 512x512 icons to `public/`

## 🚀 Deployment Checklist

- [ ] GitHub repository created and pushed
- [ ] Environment variables configured
- [ ] Database services set up
- [ ] Domain name configured
- [ ] SSL certificate installed
- [ ] PWA icons added
- [ ] Analytics configured
- [ ] Monitoring set up
- [ ] Backup strategy implemented

## 🔍 Troubleshooting

### Common Issues

**Build Errors**
- Check Node.js version (18+ required)
- Verify all dependencies are installed
- Check environment variables

**Database Connection Issues**
- Verify database URLs are correct
- Check database server is running
- Ensure database user has proper permissions

**PWA Issues**
- Ensure HTTPS is enabled
- Check service worker registration
- Verify web app manifest is accessible

## 📞 Support

For deployment issues:
1. Check the logs in your deployment platform
2. Verify environment variables are set correctly
3. Ensure database connections are working
4. Check the application health endpoint

---

**🎉 Once deployed, ForesightLab will be available as a fully functional Strategic Foresight PWA with offline capabilities!**
