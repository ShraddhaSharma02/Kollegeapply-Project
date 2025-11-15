# Deployment Guide

This guide provides step-by-step instructions for deploying the University Landing Pages project to various free hosting platforms with SSL.

## 🚀 Quick Deployment Options

### 1. Vercel (Recommended - Easiest)

**Steps:**
1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "New Project"
3. Import your Git repository or upload the project folder
4. Vercel will auto-detect Node.js
5. Click "Deploy"
6. Your site will be live with SSL in seconds!

**URLs:**
- Main site: `https://your-project.vercel.app`
- SRM University: `https://your-project.vercel.app`
- KIITEE University: `https://your-project.vercel.app/kiit`

**Note:** Make sure to update the `PIPEDREAM_WEBHOOK_URL` in `script.js` before deploying, or use Vercel environment variables.

---

### 2. Netlify

**Steps:**
1. Go to [netlify.com](https://netlify.com) and sign up/login
2. Click "Add new site" → "Deploy manually"
3. Drag and drop your project folder
4. Netlify will deploy automatically
5. Your site is live with SSL!

**For API endpoints:**
- You may need to use Netlify Functions
- Or deploy the server separately on Render/Railway

**URLs:**
- Main site: `https://your-project.netlify.app`

---

### 3. Render

**Steps:**
1. Go to [render.com](https://render.com) and sign up/login
2. Click "New" → "Web Service"
3. Connect your Git repository or deploy from GitHub
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click "Create Web Service"
6. Render will deploy with SSL automatically

**URLs:**
- Main site: `https://your-project.onrender.com`
- API: `https://your-project.onrender.com/api/simple`

**Note:** Free tier may spin down after inactivity. First request may take 30-60 seconds.

---

### 4. Railway

**Steps:**
1. Go to [railway.app](https://railway.app) and sign up/login
2. Click "New Project"
3. Select "Deploy from GitHub" or "Empty Project"
4. Add your code
5. Railway auto-detects Node.js and deploys
6. Your site is live with SSL!

**URLs:**
- Main site: `https://your-project.up.railway.app`

---

### 5. Heroku

**Steps:**
1. Install Heroku CLI: `npm install -g heroku-cli`
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Deploy: `git push heroku main`
5. Open: `heroku open`

**Note:** Heroku free tier is no longer available, but paid plans start at $5/month.

---

## 🔧 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Update `PIPEDREAM_WEBHOOK_URL` in `script.js` with your actual webhook URL
- [ ] Test the application locally (`npm start`)
- [ ] Test form submission
- [ ] Test API endpoints
- [ ] Test responsive design on mobile
- [ ] Verify all links work correctly

---

## 📝 Setting Up Pipedream Webhook

### Step 1: Create Pipedream Account
1. Go to [pipedream.com](https://pipedream.com)
2. Sign up for a free account

### Step 2: Create Workflow
1. Click "New Workflow"
2. Name it "University Lead Form"

### Step 3: Add HTTP Trigger
1. Search for "HTTP" trigger
2. Select "HTTP / Webhook"
3. Copy the webhook URL (e.g., `https://your-webhook.m.pipedream.net`)

### Step 4: Add Actions (Optional)
You can add actions like:
- **Google Sheets**: Save form data to spreadsheet
- **Email**: Send notification email
- **Slack**: Send notification to Slack channel
- **Database**: Store in PostgreSQL, MongoDB, etc.

### Step 5: Update script.js
Replace `YOUR_PIPEDREAM_WEBHOOK_URL_HERE` in `script.js` with your webhook URL.

---

## 🌐 Environment Variables (Optional)

For production, you can use environment variables instead of hardcoding the webhook URL:

### Vercel
1. Go to Project Settings → Environment Variables
2. Add: `PIPEDREAM_WEBHOOK_URL` = `your-webhook-url`
3. Update `script.js` to read from environment (requires server-side rendering)

### Render
1. Go to Environment tab
2. Add environment variable: `PIPEDREAM_WEBHOOK_URL`
3. Update code to use `process.env.PIPEDREAM_WEBHOOK_URL`

---

## ✅ Post-Deployment Testing

After deployment, test:

1. **Landing Pages**
   - [ ] SRM University page loads correctly
   - [ ] KIITEE University page loads correctly
   - [ ] All sections display properly
   - [ ] Navigation works smoothly

2. **Responsive Design**
   - [ ] Test on mobile (320px+)
   - [ ] Test on tablet (768px+)
   - [ ] Test on desktop (1024px+)
   - [ ] Hamburger menu works on mobile

3. **Forms**
   - [ ] Form validation works
   - [ ] Form submits to Pipedream
   - [ ] Success message displays
   - [ ] Error handling works

4. **Modals**
   - [ ] Fees modal opens correctly
   - [ ] Fees data loads from API
   - [ ] Modal closes properly

5. **API Endpoints**
   - [ ] `/api/simple` returns JSON
   - [ ] `/api/fees/srm` returns nested JSON
   - [ ] `/api/fees/kiit` returns nested JSON
   - [ ] `/api/university/:name` returns data

6. **SSL**
   - [ ] Site loads with HTTPS
   - [ ] No mixed content warnings
   - [ ] SSL certificate is valid

---

## 🔍 Troubleshooting

### Issue: API endpoints return 404
**Solution:** 
- For static hosting (Netlify/Vercel), you may need to use serverless functions
- For Render/Railway, ensure the server is running

### Issue: Form doesn't submit
**Solution:**
- Check browser console for errors
- Verify Pipedream webhook URL is correct
- Check CORS settings
- Test webhook URL directly with Postman/curl

### Issue: SSL certificate issues
**Solution:**
- Most platforms provide SSL automatically
- Wait a few minutes after deployment
- Clear browser cache
- Check platform documentation

---

## 📊 Recommended Setup

**Best for beginners:** Vercel
- Easiest setup
- Automatic SSL
- Great documentation
- Free tier is generous

**Best for APIs:** Render or Railway
- Full Node.js support
- Persistent connections
- Better for backend APIs

**Best for static sites:** Netlify
- Excellent for static files
- Great CDN
- Easy drag-and-drop deployment

---

## 🎯 Final Steps

1. Deploy to your chosen platform
2. Update Pipedream webhook URL
3. Test everything thoroughly
4. Share your live URLs:
   - Landing Page 1 (SRM): `https://your-site.com`
   - Landing Page 2 (KIITEE): `https://your-site.com/kiit`
   - API Example: `https://your-site.com/api/simple`

---

**Need Help?** Check the main README.md for detailed setup instructions.

