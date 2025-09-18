# Deployment Guide

## 🚀 Quick Deployment Options

### 1. Netlify (Recommended)

1. **Fork/Clone the repository**
   ```bash
   git clone https://github.com/Workk001/portfolio.git
   cd portfolio
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub account
   - Select the repository
   - Build settings:
     - Build command: (leave empty)
     - Publish directory: `/` (root)
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - Go to Site Settings > Domain management
   - Add custom domain
   - Configure DNS records

### 2. Vercel

1. **Deploy with Vercel**
   ```bash
   npm i -g vercel
   vercel --prod
   ```

2. **Or use Vercel Dashboard**
   - Go to [Vercel](https://vercel.com)
   - Import Git Repository
   - Select the portfolio repo
   - Deploy

### 3. GitHub Pages

1. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Save

2. **Access your site**
   - URL: `https://yourusername.github.io/portfolio`

### 4. Traditional Web Hosting

1. **Upload files via FTP/cPanel**
   - Upload all files to public_html or www folder
   - Ensure index.html is in the root directory

## ⚙️ Configuration

### Environment-Specific Settings

**For Production:**
- Update contact links with your actual information
- Replace placeholder URLs in meta tags
- Add Google Analytics (optional)
- Add your actual resume/CV file

**Update these in index.html:**
```html
<!-- Update these URLs -->
<meta property="og:url" content="https://yourdomain.com">
<link rel="canonical" href="https://yourdomain.com">
```

### Performance Optimizations

**Already Included:**
- Optimized CSS and JavaScript
- Preloaded critical resources
- Compressed images
- Mobile-first responsive design

**Additional Optimizations:**
```html
<!-- Add to <head> for better caching -->
<meta http-equiv="Cache-Control" content="max-age=31536000">
```

## 🔧 Customization

### Personal Information
Update these sections in `index.html`:

1. **Contact Information**
   - Email addresses
   - Phone numbers
   - Social media links

2. **Projects**
   - Add your actual project URLs
   - Update project descriptions
   - Add real project images

3. **Skills**
   - Update skill levels
   - Add/remove technologies

### Styling
Modify `styles-optimized.css`:

1. **Colors**
   ```css
   :root {
       --primary: #your-color;
       --secondary: #your-color;
   }
   ```

2. **Fonts**
   - Update Google Fonts imports
   - Change font families in CSS variables

## 📊 Analytics Setup (Optional)

### Google Analytics 4
Add to `<head>`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 🔒 Security Headers

For production, add these headers (via hosting provider):

```
Content-Security-Policy: default-src 'self' 'unsafe-inline' fonts.googleapis.com fonts.gstatic.com ui-avatars.com
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

## 📱 PWA Setup (Optional)

Add these files for Progressive Web App:

1. **manifest.json**
2. **service-worker.js**
3. **Icons** (192x192, 512x512)

## ✅ Pre-Deployment Checklist

- [ ] Update all personal information
- [ ] Test on multiple devices and browsers
- [ ] Verify all links work correctly
- [ ] Check loading performance
- [ ] Validate HTML/CSS
- [ ] Test contact form functionality
- [ ] Ensure responsive design works
- [ ] Add real project screenshots
- [ ] Update meta tags and SEO information

## 🌐 Domain Setup

### Custom Domain Configuration

1. **Purchase domain** from registrar (Namecheap, GoDaddy, etc.)

2. **Configure DNS:**
   ```
   Type: A
   Name: @
   Value: [Your hosting IP]
   
   Type: CNAME
   Name: www
   Value: yourdomain.com
   ```

3. **SSL Certificate:**
   - Most modern hosting providers include free SSL
   - Let's Encrypt is automatically configured on Netlify/Vercel

## 📈 Monitoring

### Performance Monitoring
- Use Google PageSpeed Insights
- Lighthouse audits
- GTmetrix for detailed analysis

### Uptime Monitoring
- UptimeRobot (free tier available)
- StatusCake
- Pingdom

## 🚀 Continuous Deployment

Set up automatic deployments:

1. **Netlify:** Automatically deploys on git push
2. **Vercel:** Automatically deploys on git push
3. **GitHub Actions:** Custom deployment workflows

---

**Need help with deployment?** Feel free to reach out:
- Email: chanwariyadhruv2306@gmail.com
- GitHub: [@Workk001](https://github.com/Workk001)