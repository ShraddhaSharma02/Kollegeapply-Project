# Setup Checklist

Use this checklist to ensure everything is set up correctly before deployment.

## 📋 Pre-Deployment Checklist

### 1. Installation
- [ ] Node.js installed (v14 or higher)
- [ ] npm installed
- [ ] Project files downloaded/extracted
- [ ] Navigate to project directory

### 2. Dependencies
- [ ] Run `npm install`
- [ ] Verify `node_modules` folder created
- [ ] No installation errors

### 3. Pipedream Configuration
- [ ] Created Pipedream account
- [ ] Created new workflow
- [ ] Added HTTP trigger
- [ ] Copied webhook URL
- [ ] Updated `script.js` with webhook URL
- [ ] Tested webhook URL (optional)

### 4. Local Testing
- [ ] Run `npm start`
- [ ] Server starts without errors
- [ ] Access http://localhost:3000 (SRM page)
- [ ] Access http://localhost:3000/kiit (KIITEE page)
- [ ] Test navigation menu
- [ ] Test "Check Course-wise Fees" button
- [ ] Modal opens and shows fee data
- [ ] Test form submission
- [ ] Form shows success message
- [ ] Test API endpoints:
  - [ ] http://localhost:3000/api/simple
  - [ ] http://localhost:3000/api/fees/srm
  - [ ] http://localhost:3000/api/fees/kiit
- [ ] Test responsive design:
  - [ ] Mobile view (resize browser)
  - [ ] Tablet view
  - [ ] Desktop view
  - [ ] Hamburger menu works on mobile

### 5. Deployment Preparation
- [ ] Choose hosting platform (Vercel/Netlify/Render/Railway)
- [ ] Create account on chosen platform
- [ ] Review deployment guide in DEPLOYMENT.md
- [ ] Prepare Git repository (if using Git-based deployment)

### 6. Deployment
- [ ] Deploy to chosen platform
- [ ] Verify deployment successful
- [ ] Check SSL certificate active
- [ ] Test live URLs:
  - [ ] Main landing page (SRM)
  - [ ] KIITEE landing page
  - [ ] API endpoints
- [ ] Test form submission on live site
- [ ] Verify data received in Pipedream

### 7. Final Verification
- [ ] All pages load correctly
- [ ] No console errors
- [ ] Forms work correctly
- [ ] APIs return correct data
- [ ] Responsive design works on mobile
- [ ] SSL certificate valid
- [ ] All links work
- [ ] Images/icons display correctly

## 🐛 Common Issues & Solutions

### Issue: npm install fails
**Solution:** 
- Check Node.js version: `node --version`
- Update Node.js if version < 14
- Clear npm cache: `npm cache clean --force`
- Try deleting `node_modules` and `package-lock.json`, then reinstall

### Issue: Server won't start
**Solution:**
- Check if port 3000 is available
- Try different port: `PORT=3001 npm start`
- Check for syntax errors in `server.js`
- Verify all dependencies installed

### Issue: Form doesn't submit
**Solution:**
- Check browser console for errors
- Verify Pipedream webhook URL is correct
- Test webhook URL with Postman/curl
- Check network tab for failed requests

### Issue: API endpoints return 404
**Solution:**
- Verify server is running
- Check API endpoint URLs
- Test with: `curl http://localhost:3000/api/simple`
- Check server logs for errors

### Issue: Modal doesn't open
**Solution:**
- Check browser console for JavaScript errors
- Verify API endpoint is accessible
- Check network tab for API calls
- Ensure `script.js` is loaded

### Issue: Responsive design broken
**Solution:**
- Clear browser cache
- Check CSS file is loaded
- Verify viewport meta tag in HTML
- Test in different browsers

## 📝 Notes

- **Pipedream Webhook:** Must be configured before form will work
- **API Endpoints:** Work best with server-based hosting (Render/Railway)
- **Static Hosting:** For Netlify/Vercel, may need serverless functions for APIs
- **SSL:** Most platforms provide SSL automatically

## ✅ Ready for Submission

Once all items are checked:
1. Deploy to hosting platform
2. Test everything thoroughly
3. Collect URLs:
   - Landing Page 1 (SRM): `https://your-site.com`
   - Landing Page 2 (KIITEE): `https://your-site.com/kiit`
   - API Example: `https://your-site.com/api/simple`
4. Prepare Drive folder with all project files
5. Submit URLs and Drive link

---

**Good luck with your submission! 🚀**

