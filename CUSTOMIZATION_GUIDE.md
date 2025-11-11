# TLC Landscaping Website - Customization Guide

This guide will help you customize the website with your actual content and deploy it to the web.

## Overview

This is a professional, production-ready website for TLC Landscaping built with React, TypeScript, and Tailwind CSS. It includes:

- Responsive design (mobile, tablet, desktop)
- SEO-optimized with proper meta tags
- Accessible (WCAG 2.1 AA compliant)
- Fast loading and optimized performance
- Contact form with validation
- Image gallery with lightbox
- Google Maps integration
- Click-to-call functionality

## Placeholder Content to Replace

### 1. Images
All images currently use Pexels stock photos. Replace with your actual project photos:

**Hero Section** (`src/components/Hero.tsx`, line 10):
- Replace background image URL with your best landscape photo

**Portfolio Section** (`src/components/Portfolio.tsx`):
- Lines 4-35: Replace before/after project images (4 projects)
- Lines 38-47: Replace gallery images (8 images)

**About Section** (`src/components/About.tsx`):
- Lines 51-75: Replace 4 images showing your work and team

### 2. Business Information

**Contact Details** (`src/components/Contact.tsx`):
- Line 84: Update email address from `info@tlclandscaping.com`
- Line 111: Update the Google Maps embed URL with your actual location

**Footer** (`src/components/Footer.tsx`):
- Line 15: Update company founding year (currently "since 2008")
- Line 21: Update Facebook URL
- Line 28: Update Instagram URL
- Line 86: Update email address

**Business Hours**:
Currently set as:
- Monday-Friday: 7am - 6pm
- Saturday: 8am - 4pm
- Sunday: Closed

Update in `src/components/Contact.tsx` (lines 174-176) and `src/components/Footer.tsx` (lines 103-107) if different.

### 3. Testimonials
**File**: `src/components/Testimonials.tsx`

Replace the 4 sample testimonials (lines 4-39) with real customer reviews. Each testimonial includes:
- Customer name
- Location
- Project type
- Rating (1-5 stars)
- Testimonial text

### 4. Service Offerings
**File**: `src/components/Services.tsx`

The 8 services listed (lines 4-53) can be customized:
- Edit service titles, descriptions, and seasonal availability
- Add or remove services as needed
- Update icons by choosing from [Lucide React icons](https://lucide.dev/)

### 5. FAQ Section
**File**: `src/components/FAQ.tsx`

Update the 8 FAQ questions and answers (lines 4-51) based on common customer questions specific to your business.

### 6. Service Area
**File**: `src/components/About.tsx`

Update the list of cities/communities you serve (lines 51-70). Currently includes:
- Waterford, White Lake, Clarkston, Auburn Hills, Pontiac, West Bloomfield, Lake Orion

## Customization Instructions

### Colors
The website uses a green and earth brown color scheme. To change:

**Primary Colors** (Forest Green):
- `bg-green-700`, `text-green-700`, `border-green-700`
- Tailwind class: Adjust opacity with `-600`, `-800` for variations

**Accent Colors** (Amber/Brown):
- `bg-amber-800`, `text-amber-800`, `border-amber-800`

**Background Colors**:
- `from-green-50 via-amber-50 to-green-50` (gradients)

To change the entire color scheme, use Find & Replace:
1. Replace `green-700` with your primary color (e.g., `blue-700`)
2. Replace `amber-800` with your accent color (e.g., `orange-700`)
3. Update corresponding `-50`, `-100`, `-600`, `-800` variants

### Fonts
The website uses system fonts for fast loading. To add custom fonts:

1. Update `index.html` to include Google Fonts or font files
2. Modify `tailwind.config.js` to add font family
3. Apply font classes in components

### Text Content

**Business Name/Tagline**:
- Header: `src/components/Header.tsx` (lines 25-28)
- Footer: `src/components/Footer.tsx` (lines 11-15)

**Hero Headline**:
- `src/components/Hero.tsx` (lines 18-21): "Transform Your Outdoor Space"

**Section Descriptions**:
Each section has a heading and description that can be customized to match your brand voice.

## Form Handling

The contact form (`src/components/Contact.tsx`) currently logs to console. To connect to a backend:

### Option 1: Email Service (Formspree, EmailJS)
1. Sign up for [Formspree](https://formspree.io) (free tier available)
2. Get your form endpoint
3. Update the `handleSubmit` function (line 19) to POST to your endpoint

### Option 2: Supabase Backend
The project includes Supabase. To store form submissions:
1. Create a `contact_submissions` table in Supabase
2. Use the Supabase client to insert form data
3. Set up email notifications via Supabase Functions

### Option 3: Custom Backend
Send form data to your own API endpoint.

## Google Maps Integration

Update the map embed URL in `src/components/Contact.tsx` (line 111):

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your business address
3. Click "Share" → "Embed a map"
4. Copy the iframe `src` URL
5. Replace the current placeholder URL

## Deployment Options

### Recommended: Netlify (Free)

1. **Sign up**: Create account at [netlify.com](https://www.netlify.com)
2. **Deploy**:
   - Drag and drop the `dist` folder to Netlify
   - Or connect your GitHub repository for automatic deployments
3. **Custom Domain**: Add your own domain in site settings

### Vercel (Free)

1. **Sign up**: Create account at [vercel.com](https://vercel.com)
2. **Deploy**:
   - Install Vercel CLI: `npm i -g vercel`
   - Run: `vercel`
   - Follow prompts
3. **Custom Domain**: Add in project settings

### GitHub Pages (Free)

1. **Build**: Run `npm run build`
2. **Deploy**:
   - Create GitHub repository
   - Install gh-pages: `npm install -D gh-pages`
   - Add to package.json scripts: `"deploy": "gh-pages -d dist"`
   - Run: `npm run deploy`
3. **Access**: Your site will be at `https://yourusername.github.io/repo-name`

## SEO Optimization

The site includes SEO best practices. To further optimize:

### Update Meta Tags
File: `index.html`

- Title (line 7): Keep under 60 characters
- Description (line 8): Keep under 160 characters
- Keywords (line 9): Add relevant local search terms

### Add Schema Markup
Add structured data for local business:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "TLC Landscaping",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5266 Tubbs Rd",
    "addressLocality": "Waterford",
    "addressRegion": "MI",
    "postalCode": "48327"
  },
  "telephone": "(248) 618-9481",
  "priceRange": "$$"
}
</script>
```

Add this to `index.html` before the closing `</head>` tag.

### Create Sitemap
After deployment, submit your sitemap to Google Search Console.

## Analytics

To track website visitors:

### Google Analytics
1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get your tracking ID
3. Add tracking code to `index.html` before `</head>`

### Simple Analytics (Privacy-friendly alternative)
1. Sign up at [simpleanalytics.com](https://simpleanalytics.com)
2. Add their script tag to `index.html`

## Performance Optimization

The site is already optimized, but you can further improve:

1. **Image Optimization**:
   - Use WebP format for images
   - Compress images before uploading (use TinyPNG or Squoosh)
   - Keep images under 200KB each

2. **Lazy Loading**:
   - Images already use lazy loading via browser native support

3. **CDN**:
   - Netlify and Vercel automatically use CDN
   - For custom hosting, use Cloudflare

## Testing Checklist

Before going live:

- [ ] Test on mobile devices (iOS and Android)
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Verify all links work
- [ ] Test contact form submission
- [ ] Check click-to-call on mobile
- [ ] Verify Google Maps loads correctly
- [ ] Test image gallery lightbox
- [ ] Check loading speed (use Google PageSpeed Insights)
- [ ] Validate HTML (use W3C Validator)
- [ ] Test accessibility (use WAVE or Lighthouse)

## Support

If you need help customizing or deploying:

1. Check component files - they include comments explaining functionality
2. Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)
3. React docs: [react.dev](https://react.dev)
4. Lucide icons: [lucide.dev](https://lucide.dev)

## Development Commands

- `npm run dev` - Start development server (runs automatically)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run typecheck` - Check TypeScript types

## File Structure

```
src/
├── components/
│   ├── Header.tsx       - Sticky navigation header
│   ├── Hero.tsx         - Hero section with CTA
│   ├── Services.tsx     - Services grid and features
│   ├── Portfolio.tsx    - Before/after and gallery
│   ├── About.tsx        - Company info and service areas
│   ├── Testimonials.tsx - Customer reviews
│   ├── FAQ.tsx          - Frequently asked questions
│   ├── Contact.tsx      - Contact form and info
│   └── Footer.tsx       - Footer with links and info
├── App.tsx              - Main app component
├── main.tsx             - App entry point
└── index.css            - Global styles
```

## Final Notes

- Keep images optimized for web (compress before uploading)
- Update content regularly to improve SEO
- Consider adding a blog section for lawn care tips
- Connect social media accounts and post regularly
- Request reviews from happy customers
- Monitor Google Analytics to understand visitor behavior

Good luck with your website! 🌱
