# Rocio Professional Portraits - Subdomain Landing Page

A luxury professional portrait landing page specializing in executive headshots, corporate portraits, and women empowerment sessions.

## 🎯 Overview

This is a dedicated landing page for Rocio's professional portrait services, designed to live as a subdomain (e.g., `professional.rociophotography.com`) while maintaining the same design excellence and brand consistency as the main photography website.

## ✨ Key Features

### 📄 Sections
1. **Hero** - Powerful opening statement about professional branding
2. **Services** - 4 professional service offerings with pricing
3. **Why Rocio** - Credibility and experience highlights
4. **Portfolio** - Professional portrait gallery with filtering
5. **Process** - 4-step journey from consultation to delivery
6. **Testimonials** - Success stories from executives and leaders
7. **FAQ** - Common professional portrait questions
8. **CTA** - Multiple calls-to-action with contact options

### 🎨 Design System
- **Professional Color Palette**: Deep charcoal, warm gold, soft taupe
- **Typography**: Playfair Display (elegance), Lato (readability), Cormorant Garamond (accent)
- **Style**: Corporate, sophisticated, authoritative yet approachable
- **Animations**: Subtle, professional (Framer Motion)
- **Layout**: Clean, modern, focused on content hierarchy

### 📱 Responsive
- Mobile-first approach
- Touch-friendly navigation
- Optimized for all devices

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Visit http://localhost:3000
```

## 📁 Project Structure

```
rocio-professional/
├── app/
│   ├── components/
│   │   └── blocks/
│   │       ├── Hero.tsx          # Hero section
│   │       ├── Services.tsx      # Service offerings
│   │       ├── WhyRocio.tsx      # Why choose us
│   │       ├── Portfolio.tsx     # Gallery showcase
│   │       ├── Process.tsx       # 4-step process
│   │       ├── Testimonials.tsx  # Client success stories
│   │       ├── FAQ.tsx           # Common questions
│   │       └── CTA.tsx           # Calls to action
│   ├── layout.tsx                # Root layout with header/footer
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🎨 Design Highlights

### Professional Color System
- **Primary**: #1a1a1a (Deep Charcoal - authoritative, professional)
- **Secondary**: #c4a474 (Warm Gold - luxury, premium)
- **Accent**: #e8e0d5 (Soft Taupe - professional warmth)
- **Light**: #f8f6f3 (Off-white - clean, modern)

### Typography
- **Display**: Playfair Display (elegant serif for headings)
- **Body**: Lato (clean sans-serif for readability)
- **Accent**: Cormorant Garamond (sophisticated serif for special text)

## 🔧 Services Offered

### 1. Executive Headshots ($499)
- 90-minute session
- 30+ edited images
- Multiple looks & outfits
- LinkedIn-ready files
- Professional retouching

### 2. Corporate Team Portraits ($1,200)
- 3-hour session
- 10+ individual headshots
- Group portraits
- Variety of locations
- Bulk delivery files

### 3. Women Empowerment Sessions ($599)
- 2-hour session
- 50+ edited images
- Style & wardrobe guidance
- Confidence coaching
- Digital gallery delivery

### 4. Personal Branding ($799)
- 3-hour session
- 60+ images
- Professional + lifestyle mix
- Multiple settings
- Personal brand coaching

## 🎯 Target Audience

- **Executives & Leadership**: C-suite, directors, managers
- **Professionals**: Entrepreneurs, lawyers, consultants
- **Women in Business**: Leaders, founders, rising professionals
- **Corporate Teams**: Organizations needing team portraits

## 💼 Subdomain Setup

To deploy this as a subdomain:

```bash
# Option 1: Vercel Subdomain
1. Push to GitHub
2. Create new Vercel project
3. Add custom domain: professional.rociophotography.com
4. Configure DNS settings

# Option 2: Redirect from Main Domain
# Add in main site's next.config.js:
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

## 📊 Page Structure

### Hero Section
- Powerful headline: "Your Image Is Your Brand"
- Key value propositions
- Dual CTA buttons (View Services, Schedule Consultation)
- Professional aesthetic with image placeholder

### Services Grid
- 4 service cards with icons
- Pricing clearly displayed
- Feature lists for each package
- Hover effects for interactivity

### Why Rocio Section
- 20+ years experience stats
- 4 key reasons to choose Rocio
- Professional credentials
- Trust indicators

### Portfolio Gallery
- Filterable by service type
- Professional portrait showcase
- Lightbox modal for full-size viewing
- Hover effects reveal details

### 4-Step Process
- Timeline visualization
- Detailed explanation for each step
- Checkmarks for specific deliverables
- Professional journey mapping

### Testimonials
- 4 executive testimonials
- 5-star ratings
- Professional titles
- Avatar images

### FAQ Section
- 8 professional portrait FAQs
- Expandable accordion
- Professional language
- Practical information

### CTA Section
- Dark background for contrast
- 3 contact method cards
- Phone, email, booking options
- Primary action button

## 🔌 Integration Points

### Email Integration
```
professional@rociophotography.com
(Separate email for professional inquiries)
```

### Phone
```
(770) 555-1234
(Same main phone line)
```

### Booking System
- Can integrate with main site's booking system
- Or create separate professional booking flow
- Calendar integration for scheduling

## 🚀 Deployment

### Vercel (Recommended)
```bash
# 1. Push to GitHub
git push origin main

# 2. Create new Vercel project
# Select repository

# 3. Configure environment variables
# Add domain: professional.rociophotography.com

# 4. Deploy!
```

### Docker
```bash
docker build -t rocio-professional .
docker run -p 3000:3000 rocio-professional
```

### Traditional Hosting
```bash
npm run build
npm start
```

## 📱 Responsive Design

- **Mobile**: Touch-friendly, single column
- **Tablet**: 2-column layouts, optimized touch targets
- **Desktop**: Full-width, multi-column layouts
- **Large Screens**: Constrained max-width for readability

## ♿ Accessibility

- Semantic HTML
- WCAG 2.1 AA compliance
- Proper color contrast
- Keyboard navigation support
- Screen reader friendly

## 📈 Performance Targets

- Page Load: < 2 seconds
- Lighthouse Score: > 90
- Mobile Performance: > 85

## 🤖 Private Concierge

This site includes a built-in luxury concierge widget with five specialist roles behind one premium interface:

1. Session Concierge
2. Style Director
3. Experience Planner
4. Artwork Advisor
5. Booking Closer

### Live AI Mode

The concierge works in two modes:

- **Live AI**: Uses the server route at `app/api/concierge/route.ts` with the OpenAI SDK.
- **Studio Fallback**: Uses local intent routing and handcrafted luxury responses when no API key is configured.

### Environment Setup

Create `.env.local` in the project root and add:

```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
```

You can also copy the template from `.env.example`.

After adding the key, restart the dev server:

```bash
npm run dev
```

### Key Files

- `app/components/concierge/PrivateConcierge.tsx` — concierge widget UI
- `app/components/concierge/ConciergeExperience.tsx` — concierge showcase section
- `app/components/concierge/concierge-data.ts` — five-agent architecture, routing, prompts, fallback logic
- `app/api/concierge/route.ts` — live server-side AI endpoint
- Accessibility: 100

## 🎓 Built With

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Hot Toast** - Notifications

## 📝 Key Files to Customize

### Change Pricing
Edit `/app/components/blocks/Services.tsx` - update `services` array

### Update Testimonials
Edit `/app/components/blocks/Testimonials.tsx` - modify `testimonials` array

### Modify Colors
Edit `/tailwind.config.ts` and `/app/globals.css` - adjust color palette

### Add Portfolio Images
Edit `/app/components/blocks/Portfolio.tsx` - add image URLs

### Update Process Steps
Edit `/app/components/blocks/Process.tsx` - modify `steps` array

### Change FAQs
Edit `/app/components/blocks/FAQ.tsx` - update `faqs` array

## 🔒 Security

- Environment variables for sensitive data
- No API keys exposed
- Security headers configured
- HTTPS enforced

## 📞 Support

### For Users
- Contact: professional@rociophotography.com
- Phone: (770) 555-1234

### For Developers
- Check documentation in each component
- Review README sections
- Code is well-commented

## 🎉 Success Checklist

Before launch:
- [ ] `npm run dev` starts without errors
- [ ] All sections display correctly
- [ ] Mobile responsive (tested on devices)
- [ ] No console errors
- [ ] Images load properly
- [ ] Links work (back to main site, email, phone)
- [ ] Forms are ready for booking system
- [ ] Subdomain DNS configured
- [ ] Analytics set up (Google Analytics)
- [ ] SEO optimized

## 📊 Analytics Integration

Add Google Analytics:
```tsx
// In app/layout.tsx
import Script from 'next/script'

<Script strategy="afterInteractive" 
  src={`https://www.googletagmanager.com/gtag/js?id=GA_ID`} 
/>
```

## 🎨 Future Enhancements

- Booking system integration
- Payment processing (Stripe)
- Email automation (SendGrid)
- Client testimonial submission form
- Before/after gallery slider
- Video testimonials
- Live chat support
- Blog integration

## 📝 License

This website is built specifically for Rocio Professional Portraits.

---

**Status**: ✅ Production Ready  
**Created**: March 27, 2026  

This professional portrait landing page complements the main Rocio Photography website while specifically targeting corporate and executive clients seeking professional imaging solutions.
