# Project Checklists

## 🔍 SEO Checklist

- [x] **Meta Tags**: Unique title and description for every page.
- [x] **OpenGraph**: OG tags for social sharing (configured in `layout.tsx`).
- [x] **Sitemap**: `sitemap.xml` auto-generated.
- [x] **Robots.txt**: `robots.txt` configured.
- [x] **Structured Data**: JSON-LD for Person schema implemented.
- [x] **Semantic HTML**: Proper use of `<header>`, `<main>`, `<footer>`, `<article>`, `<section>`.
- [ ] **Canonical Tags**: Ensure canonical URLs are set (default in Next.js metadata).

### Code Snippet (Metadata)
```tsx
export const metadata: Metadata = {
  title: "Jasmin Kadiya | Portfolio",
  description: "Program Leadership & Web Development",
  openGraph: {
    title: "Jasmin Kadiya",
    description: "Program Leadership & Web Development",
    url: "https://jasmin-kadiya.vercel.app",
    siteName: "Jasmin Kadiya Portfolio",
    images: [
      {
        url: "https://jasmin-kadiya.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};
```

## ♿ Accessibility (ADA) Checklist

- [x] **Keyboard Navigation**: All interactive elements are focusable and usable with keyboard.
- [x] **Focus States**: Visible focus rings on buttons and links.
- [x] **Alt Text**: Images have descriptive `alt` attributes.
- [x] **Contrast**: Colors meet WCAG AA standards.
- [x] **ARIA Labels**: Used for icon-only buttons (e.g., mobile menu toggle).
- [x] **Semantic Structure**: Headings (`h1`-`h6`) in correct order.

### Code Snippet (Accessible Button)
```tsx
<Button aria-label="Toggle Menu">
  <Menu className="h-5 w-5" />
</Button>
```

## ⚡ Performance Checklist

- [x] **Image Optimization**: Using `next/image` for automatic resizing and format conversion (WebP/AVIF).
- [x] **Code Splitting**: Next.js App Router automatically splits code by route.
- [x] **Font Optimization**: Using `next/font` for self-hosted Google Fonts (Inter).
- [x] **Lazy Loading**: Images below the fold are lazy-loaded by default.
- [ ] **Lighthouse Score**: Target > 90. Run audit in DevTools.

### Performance Config
`next.config.ts`:
```ts
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};
```
