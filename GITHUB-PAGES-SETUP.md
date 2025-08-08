# GitHub Pages Deployment Guide

## 🚀 **Step-by-Step Setup**

### **1. Repository Setup**
- ✅ Repository is already on GitHub
- ✅ All changes committed and pushed

### **2. GitHub Pages Configuration**

#### **Option A: Using GitHub Actions (Recommended)**
1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The workflow will automatically deploy when you push to main

#### **Option B: Manual Setup**
1. Go to **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Select **gh-pages** branch
4. Click **Save**

### **3. Custom Domain Setup**

#### **Domain Configuration:**
1. In **Settings** → **Pages**, enter your custom domain:
   - **Custom domain:** `krishnacabs.com`
2. Check **Enforce HTTPS**
3. Click **Save**

#### **DNS Configuration:**
Add these DNS records to your domain provider:

**For Apex Domain (krishnacabs.com):**
```
Type: A
Name: @
Value: 185.199.108.153
TTL: 3600
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: yourusername.github.io
TTL: 3600
```

### **4. Deploy Your Site**

#### **Automatic Deployment (Recommended):**
```bash
# Push to main branch - GitHub Actions will deploy automatically
git push origin main
```

#### **Manual Deployment:**
```bash
# Install gh-pages if not already installed
npm install --save-dev gh-pages

# Deploy
npm run deploy
```

### **5. Verify Deployment**

1. **Check GitHub Actions:**
   - Go to **Actions** tab in your repository
   - Verify the deployment workflow completed successfully

2. **Check GitHub Pages:**
   - Go to **Settings** → **Pages**
   - Verify the site is deployed

3. **Test Your Domain:**
   - Visit `https://krishnacabs.com`
   - Should show your Krishna Rides website

### **6. Important Notes**

#### **Static Site Limitations:**
- ✅ **Frontend works perfectly** - All pages, forms, and UI
- ⚠️ **Backend API won't work** - GitHub Pages only serves static files
- 🔧 **Forms will still work** - They use mailto links (no backend needed)

#### **Form Functionality:**
- Contact and booking forms will open the user's email client
- Emails will be sent to `bookings@krishnacabpvtltd.com`
- No server-side processing required

### **7. Troubleshooting**

#### **If site doesn't load:**
1. Check GitHub Actions for build errors
2. Verify DNS settings are correct
3. Wait 5-10 minutes for DNS propagation
4. Check if custom domain is properly configured

#### **If forms don't work:**
1. Forms use mailto links (no backend needed)
2. Test by clicking form submit buttons
3. Should open email client with pre-filled message

### **8. Next Steps After Deployment**

1. **Set up SSL certificate** (automatic with GitHub Pages)
2. **Configure email client** for mailto links
3. **Test all pages and forms**
4. **Monitor site performance**

## 🎉 **Your site will be live at:**
**https://krishnacabs.com**

The deployment will happen automatically when you push to the main branch! 