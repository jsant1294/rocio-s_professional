# Professional Portraits Subdomain - Deployment & Setup Guide

## 🎯 Overview

This guide covers deploying the Rocio Professional Portraits landing page as a subdomain (e.g., `professional.rociophotography.com`).

## 🚀 QUICK START (5 Minutes)

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local  # (If using APIs)

# 3. Run development server
npm run dev

# 4. Visit http://localhost:3000
```

## 📋 DEPLOYMENT OPTIONS

### Option 1: Vercel Subdomain (RECOMMENDED - 10 minutes)

**Why Vercel?**
- Zero-config Next.js deployment
- Automatic deployments on push
- Free tier for subdomain
- Best performance

**Steps:**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Add professional portraits subdomain"
   git push origin main
   ```

2. **Create Vercel Project**
   - Go to https://vercel.com/new
   - Select "rocio-professional" repository
   - Click "Import"

3. **Configure Domain**
   - Project Settings → Domains
   - Add domain: `professional.rociophotography.com`
   - Follow DNS setup instructions

4. **DNS Configuration** (at your domain registrar)
   ```
   CNAME: professional → cname.vercel.com
   ```

5. **Deploy!**
   - Click "Deploy"
   - Wait for build to complete
   - Visit your new subdomain

### Option 2: Docker Container

**Setup:**
```bash
# Build image
docker build -t rocio-professional .

# Run container
docker run -p 3000:3000 rocio-professional

# Visit http://localhost:3000
```

### Option 3: Traditional Node Hosting

**Setup:**
```bash
npm run build
npm start
```

## 🌐 SUBDOMAIN CONFIGURATION

### DNS Setup (GoDaddy, Namecheap, etc.)

Create a CNAME record:
```
Type: CNAME
Name: professional
Value: cname.vercel.com
```

### Main Site Redirect (Optional)

Add to main site's `next.config.js`:
```javascript
redirects: async () => {
  return [
    {
      source: '/professional',
      destination: 'https://professional.rociophotography.com',
      permanent: true,
    },
  ]
}
```

## 🔧 ENVIRONMENT SETUP

Create `.env.local` (if needed for APIs):
```
# Email
NEXT_PUBLIC_CONTACT_EMAIL=professional@rociophotography.com

# Phone
NEXT_PUBLIC_PHONE=+17705551234

# Booking
NEXT_PUBLIC_BOOKING_URL=https://rociophotography.com/booking
```

## 📊 SEO OPTIMIZATION

### Meta Tags
```tsx
// In app/layout.tsx
export const metadata = {
  title: 'Professional Portraits | Rocio Photography Studio',
  description: 'Executive headshots, corporate portraits, and women empowerment sessions.',
  keywords: 'professional headshots, executive portraits, corporate photography',
  openGraph: {
    title: 'Professional Portraits | Rocio Photography',
    description: 'Luxury professional portrait services',
    url: 'https://professional.rociophotography.com',
    siteName: 'Rocio Photography',
    type: 'website',
  },
}
```

### Sitemap (Optional)
```xml
<!-- public/sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://professional.rociophotography.com</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://professional.rociophotography.com#services</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://professional.rociophotography.com#portfolio</loc>
    <priority>0.8</priority>
  </url>
</urlset>
```

## 🎨 CUSTOMIZATION

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  secondary: {
    600: '#your-color', // Change gold accent
  }
}
```

### Update Contact Info
Edit `app/layout.tsx`:
```typescript
<a href="tel:YOUR_PHONE_NUMBER">
<a href="mailto:YOUR_EMAIL">
```

### Modify Services
Edit `app/components/blocks/Services.tsx`:
```typescript
const services = [
  {
    title: 'Your Service Name',
    price: '$999',
    // ... other properties
  }
]
```

## 📱 TESTING CHECKLIST

Before launch:
- [ ] Homepage loads in < 2 seconds
- [ ] All sections visible and styled
- [ ] Mobile responsive (iPhone, Android)
- [ ] Links work (email, phone, back to main site)
- [ ] No console errors (F12)
- [ ] Images load properly
- [ ] Animations smooth
- [ ] Form ready for booking integration
- [ ] Subdomain DNS working
- [ ] SSL certificate active (HTTPS)

## 🔍 ANALYTICS SETUP

### Google Analytics

1. Create GA4 property for subdomain
2. Add Script to `app/layout.tsx`:
```tsx
import Script from 'next/script'

<Script strategy="afterInteractive"
  src={`https://www.googletagmanager.com/gtag/js?id=G-YOUR_ID`}
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-YOUR_ID');
  `}
</Script>
```

### Track Events
```javascript
// Track button clicks
gtag('event', 'book_session_clicked', {
  'service': 'Executive Headshots'
})
```

## 🔐 SECURITY

- [ ] No API keys in code
- [ ] Environment variables protected
- [ ] HTTPS enabled
- [ ] Security headers set
- [ ] No sensitive data exposed

## 📞 CONTACT INTEGRATION

### Email Setup
```bash
# Create separate professional inquiry email
professional@rociophotography.com
```

### Phone Integration
```typescript
// app/components/blocks/CTA.tsx
<a href="tel:+17705551234">
  Call: (770) 555-1234
</a>
```

### Form Integration (Optional)
Connect to booking system or CRM:
- Typeform
- Gravity Forms
- Custom API

## 📈 PERFORMANCE OPTIMIZATION

### Image Optimization
```typescript
import Image from 'next/image'

<Image
  src="path/to/image"
  alt="description"
  width={500}
  height={600}
  priority
/>
```

### Code Splitting
Next.js automatically splits code, but you can optimize with:
```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./Heavy'), {
  loading: () => <p>Loading...</p>,
})
```

## 🚨 TROUBLESHOOTING

### Build Fails
```bash
# Clear cache
rm -rf .next

# Rebuild
npm run build
```

### Images Not Loading
- Check image URLs are valid
- Verify domains in `next.config.js`
- Check image dimensions

### Subdomain Not Working
- Verify DNS CNAME record
- Wait 24-48 hours for propagation
- Check domain registrar settings
- Verify Vercel domain configuration

### Slow Performance
- Run: `npm run build`
- Check Vercel Analytics
- Optimize images
- Enable caching headers

## 🎯 NEXT STEPS

1. **Deploy**: Follow Vercel setup above
2. **Test**: Check all features work
3. **Analytics**: Set up Google Analytics
4. **Monitor**: Check performance weekly
5. **Promote**: Link from main site and social

## 📊 SUCCESS METRICS

Track these KPIs:
- Page load time (target: <2s)
- Bounce rate (target: <40%)
- Booking inquiries (track conversions)
- Mobile traffic percentage
- Time on page (target: >2min)

## 🔄 KEEPING IT UPDATED

### Weekly
- Check analytics
- Monitor form submissions
- Verify links still work

### Monthly
- Update portfolio images
- Review testimonials
- Check for broken links
- Update pricing if needed

### Quarterly
- Refresh portfolio
- Update testimonials
- Optimize performance
- Review analytics trends

## 📞 SUPPORT

### Common Issues

**Q: Subdomain shows 404**  
A: Verify DNS CNAME is set correctly. Wait 24-48 hours for propagation.

**Q: Images aren't loading**  
A: Check `next.config.js` image domains. Ensure image URLs are public.

**Q: Build failing on Vercel**  
A: Check Environment variables are set. Review build logs in Vercel dashboard.

**Q: Slow page load**  
A: Optimize images, enable caching, check third-party scripts.

## 🎉 FINAL CHECKLIST

- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Subdomain DNS configured
- [ ] SSL certificate active
- [ ] Build successful
- [ ] All features tested
- [ ] Analytics configured
- [ ] Contact form ready
- [ ] Mobile responsive verified
- [ ] Performance optimized

---

**Status**: ✅ Ready to Deploy  
**Estimated Setup Time**: 15-30 minutes  

Once deployed, your professional portraits subdomain will be live and ready to attract executive and corporate clients!

**Questions?** Check the main README.md or contact your hosting provider.
