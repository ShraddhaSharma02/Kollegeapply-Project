# University Landing Pages Project

This project contains two responsive landing pages for **SRM University** and **KIITEE University** with integrated lead forms, API endpoints, and Pipedream workflow integration.

## 🎯 Project Features

### Landing Pages
- ✅ **SRM University Landing Page** (`index.html`)
- ✅ **KIITEE University Landing Page** (`kiit.html`)
- ✅ Fully responsive design (Mobile & Desktop)
- ✅ Modern and attractive UI/UX
- ✅ Smooth scrolling navigation
- ✅ Modal for course-wise fees

### Lead Form Features
- Full Name
- Email
- Phone Number (10-digit, India validation)
- State (All Indian states)
- Course Interested
- Intake Year
- Consent Checkbox
- Form submission to Pipedream API
- Success/Error messages without page refresh

### API Endpoints
1. **Simple JSON API**: `/api/simple`
2. **Nested JSON APIs**:
   - `/api/fees/srm` - SRM University course fees
   - `/api/fees/kiit` - KIITEE University course fees
   - `/api/university/:name` - University information

### CTAs (Call-to-Actions)
- ✅ "Check Course-wise Fees" - Opens modal with dynamic fee data
- ✅ "Download Brochure" - Shows confirmation message
- ✅ "Apply Now" - Scrolls to lead form

## 📁 Project Structure

```
.
├── index.html          # SRM University landing page
├── kiit.html           # KIITEE University landing page
├── styles.css          # Shared CSS styles
├── script.js           # JavaScript for forms and modals
├── server.js           # Express.js server with API endpoints
├── package.json        # Node.js dependencies
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- A Pipedream account (for webhook integration)

### Installation Steps

1. **Clone or download the project**
   ```bash
   cd "E:\Kollege Apply task"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Pipedream Webhook URL**
   
   Open `script.js` and replace `YOUR_PIPEDREAM_WEBHOOK_URL_HERE` with your actual Pipedream webhook URL:
   ```javascript
   const PIPEDREAM_WEBHOOK_URL = 'https://your-pipedream-webhook-url.com';
   ```

   **To get a Pipedream webhook URL:**
   1. Go to [Pipedream](https://pipedream.com)
   2. Create a new workflow
   3. Add an HTTP trigger
   4. Copy the webhook URL
   5. Add any actions you want (e.g., save to Google Sheets, send email, etc.)

4. **Start the server**
   ```bash
   npm start
   ```

5. **Access the application**
   - SRM University: http://localhost:3000
   - KIITEE University: http://localhost:3000/kiit
   - API Endpoints: http://localhost:3000/api/simple

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Free SSL)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Configure environment variables** (if needed)

### Option 2: Netlify (Free SSL)

1. **Install Netlify CLI**
   ```bash
   npm i -g netlify-cli
   ```

2. **Create `netlify.toml`** (already included)
   ```toml
   [build]
     command = "npm install"
     functions = "netlify/functions"
   
   [[redirects]]
     from = "/*"
     to = "/.netlify/functions/server"
     status = 200
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Option 3: Render (Free SSL)

1. Go to [Render](https://render.com)
2. Create a new Web Service
3. Connect your repository
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Deploy

### Option 4: Railway (Free SSL)

1. Go to [Railway](https://railway.app)
2. Create a new project
3. Connect your repository
4. Railway will auto-detect Node.js and deploy

### Option 5: Heroku (Free tier available)

1. **Install Heroku CLI**
2. **Login and create app**
   ```bash
   heroku login
   heroku create your-app-name
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

## 📡 API Endpoints

### 1. Simple JSON API
**GET** `/api/simple`

**Response:**
```json
{
  "message": "Welcome to University API",
  "status": "success",
  "data": {
    "universities": ["SRM University", "KIITEE University"],
    "totalUniversities": 2,
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

### 2. SRM University Fees (Nested JSON)
**GET** `/api/fees/srm`

**Response:**
```json
{
  "university": "SRM University",
  "academicYear": "2024-2025",
  "courses": [
    {
      "name": "Computer Science Engineering",
      "duration": "4 years",
      "feeRange": {
        "min": 200000,
        "max": 350000
      },
      "breakdown": {
        "tuitionFee": 280000,
        "hostelFee": 120000,
        "messFee": 60000,
        "otherCharges": 30000
      }
    }
  ]
}
```

### 3. KIITEE University Fees (Nested JSON)
**GET** `/api/fees/kiit`

Similar structure to SRM fees endpoint.

### 4. University Information (Nested JSON)
**GET** `/api/university/:name`

**Examples:**
- `/api/university/srm`
- `/api/university/kiit`

**Response includes:**
- University details
- Location information
- Accreditation details
- Statistics
- Departments and programs

## 🔧 Pipedream Integration

### Setting up Pipedream Workflow

1. **Create a new workflow** in Pipedream
2. **Add HTTP trigger** - This gives you a webhook URL
3. **Add actions** (optional):
   - Save to Google Sheets
   - Send email notification
   - Store in database
   - Send to CRM
4. **Copy the webhook URL** and paste it in `script.js`

### Form Data Structure Sent to Pipedream

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "state": "Maharashtra",
  "course": "Computer Science Engineering",
  "intakeYear": "2024",
  "consent": true,
  "university": "SRM University",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 📱 Responsive Design

The landing pages are fully responsive and optimized for:
- **Mobile devices** (320px and above)
- **Tablets** (768px and above)
- **Desktop** (1024px and above)
- **Large screens** (1200px and above)

### Responsive Features
- Hamburger menu for mobile navigation
- Flexible grid layouts
- Touch-friendly buttons
- Optimized font sizes
- Mobile-first approach

## 🎨 Design Features

- Modern gradient hero sections
- Smooth animations and transitions
- Card-based layouts
- Icon integration (Font Awesome)
- Professional color scheme
- Clean typography
- Hover effects
- Modal dialogs

## 📝 Form Validation

- **Full Name**: Required, text input
- **Email**: Required, email validation
- **Phone**: Required, 10-digit Indian number validation
- **State**: Required, dropdown with all Indian states
- **Course**: Required, dropdown with available courses
- **Intake Year**: Required, dropdown (2024, 2025, 2026)
- **Consent**: Required checkbox

## 🔒 Security Considerations

- Input sanitization
- CORS enabled for API
- HTTPS recommended for production
- Form validation on client-side
- Server-side validation recommended for production

## 🐛 Troubleshooting

### Issue: Form not submitting
- Check if Pipedream webhook URL is correctly configured
- Check browser console for errors
- Verify network connectivity

### Issue: API endpoints not working
- Ensure server is running (`npm start`)
- Check if port 3000 is available
- Verify API endpoint URLs

### Issue: Modal not opening
- Check browser console for JavaScript errors
- Verify API endpoint is accessible
- Check network tab for API calls

## 📞 Support

For issues or questions:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure Node.js version is 14 or higher
4. Check Pipedream webhook URL configuration

## 📄 License

MIT License - Feel free to use and modify as needed.

## 🎯 Next Steps

1. **Deploy to hosting platform** (Vercel, Netlify, Render, etc.)
2. **Configure Pipedream webhook** with your URL
3. **Test form submissions** end-to-end
4. **Customize content** as per your requirements
5. **Add analytics** (Google Analytics, etc.)
6. **Set up email notifications** in Pipedream

## ✅ Checklist for Deployment

- [ ] Install dependencies (`npm install`)
- [ ] Configure Pipedream webhook URL in `script.js`
- [ ] Test locally (`npm start`)
- [ ] Test form submission
- [ ] Test API endpoints
- [ ] Test responsive design on mobile
- [ ] Deploy to hosting platform
- [ ] Verify SSL certificate
- [ ] Test live deployment
- [ ] Submit URLs for review

---

**Project Status**: ✅ Complete and Ready for Deployment

**Last Updated**: 2024

