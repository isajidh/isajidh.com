---

# Reusable Website Template Engine Technical Specification v2.0 (Upgraded Template Architecture)

**Target Project:** Reconstruct into a production-grade reusable website template engine supporting multi-user, multi-brand, zero-code customization
Reference: [https://adayinthelife.pro/](https://adayinthelife.pro/)

---

## 1. Core Architecture Principle: Three-Tier Separation Model

| Layer               | Responsibility                              | Technical Implementation                                               | Supports Dynamic Updates    |
| ------------------- | ------------------------------------------- | ---------------------------------------------------------------------- | --------------------------- |
| Content Layer       | Single source of truth for all dynamic data | Markdown + Frontmatter / JSON Schema / Headless CMS (TinaCMS / Sanity) | ✅ Yes (Git or CMS updates)  |
| Configuration Layer | Brand, layout, navigation, theme settings   | site-config.json / theme.json (runtime loaded)                         | ✅ Yes (no rebuild required) |
| Presentation Layer  | Stateless UI components                     | React components (props/context driven)                                | ❌ No (code change required) |

**Rule:**
All components must NOT contain hardcoded content. Everything must be injected via external data sources.

---

## 2. Central Content System: Unified Data Source Standards

### 2.1 Data Format Options

* **Recommended:** Markdown + Frontmatter (Git-friendly, supports MDX)
* **Alternative:** JSON Schema (for structured non-technical usage)
* **Advanced:** TinaCMS (visual editing + Git sync)

---

### 2.2 Content Structure Definition (content/posts)

```md id="content-post-example"
---
title: "How to Build a Reusable Template"
slug: "building-reusable-templates"
excerpt: "Explains three-layer separation in frontend template systems"
category: ["architecture", "template-engine"]
coverImage: "/images/posts/template-arch.jpg"
publishedAt: "2026-07-01"
seo:
  title: "Reusable Website Template Architecture Guide | No-Code Customization"
  description: "Learn how to build configurable multi-site templates using Next.js + TinaCMS"
  keywords: ["template engine", "headless cms", "next.js", "multi-site"]
---

## Content Body...
```

---

### 2.3 Global Content Data (content/site/)

* profile.json → name, avatar, social links
* testimonials.json → testimonials list
* navigation.json → menus and footer links
* seo-global.json → default SEO, favicon, canonical URL

**Rule:**
All content must be loaded via unified utility functions (e.g. `fetchContent()`), never directly imported inside components.

---

## 3. Configuration Layer: Theme & Layout Engine

---

### 3.1 Global Config File (config/site-config.json)

```json id="site-config"
{
  "siteTitle": "My Tech Portfolio",
  "siteSubtitle": "Building with intention",
  "logo": "/images/logo.svg",
  "theme": {
    "colors": {
      "primary": "#3b82f6",
      "secondary": "#10b981",
      "background": "#ffffff",
      "text": "#1f2937"
    },
    "typography": {
      "fontFamily": "Inter",
      "headingScale": [1.5, 1.4, 1.3, 1.2, 1.1, 1]
    }
  },
  "navigation": [
    { "label": "Home", "href": "/" },
    { "label": "Blog", "href": "/blog" },
    { "label": "About", "href": "/about" }
  ],
  "homepageSections": [
    "hero",
    "intro",
    "posts",
    "testimonials",
    "newsletter"
  ],
  "isDarkModeEnabled": false,
  "enableAnalytics": true
}
```

---

### 3.2 Configuration Loading Mechanism

* Use `useConfig()` hook in `app/layout.tsx`
* Load config dynamically at runtime

---

### Multi-Instance Structure

```text
config/
├── site-a/
│   └── site-config.json
├── site-b/
│   └── site-config.json
└── default/
    └── site-config.json
```

---

### Runtime Selection

```bash
NEXT_PUBLIC_SITE_ID=site-a
```

---

## 4. Presentation Layer: Fully Decoupled Components

---

## 4.1 Design Rules

* Components must be pure functions
* Data is passed only via props/context
* No direct import of JSON/Markdown inside UI components

---

## 4.2 Example Component: PostCard.tsx

```tsx id="postcard"
import { type Post } from '@/types/post';

interface PostCardProps {
  post: Post;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <Image
        src={post.coverImage}
        alt={post.title}
        width={400}
        height={225}
        className="rounded-lg object-cover"
      />
      <h3 className="mt-4 text-xl font-semibold group-hover:text-primary">
        {post.title}
      </h3>
      <p className="mt-2 text-gray-600">{post.excerpt}</p>
      <Badge category={post.category} />
    </motion.article>
  );
}
```

**Rule:**
Component does not know where data comes from — it only renders props.

---

## 4.3 Dynamic Layout Rendering (Homepage.tsx)

```tsx id="homepage"
import { siteConfig } from '@/config/site-config';

const SECTION_MAP = {
  hero: HeroSection,
  intro: IntroSection,
  posts: PostsSection,
  testimonials: TestimonialsSection,
  newsletter: NewsletterSection,
};

export default function HomePage() {
  const { homepageSections } = siteConfig;

  return (
    <main>
      {homepageSections.map((section) => {
        const SectionComponent = SECTION_MAP[section];
        return SectionComponent ? (
          <SectionComponent key={section} />
        ) : null;
      })}
    </main>
  );
}
```

**Key Idea:**
Layout is fully configurable without code changes.

---

## 5. Multi-Instance Support (Multi-Site Deployment)

| Site    | Config Path     | Content Path     | Route   | URL                                                    |
| ------- | --------------- | ---------------- | ------- | ------------------------------------------------------ |
| site-a  | config/site-a/  | content/site-a/  | /site-a | [https://domain.com/site-a](https://domain.com/site-a) |
| site-b  | config/site-b/  | content/site-b/  | /site-b | [https://domain.com/site-b](https://domain.com/site-b) |
| default | config/default/ | content/default/ | /       | [https://domain.com](https://domain.com)               |

---

### 5.1 Implementation Strategy

Use Next.js middleware:

```ts id="middleware"
import { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const siteId = pathname.split('/')[1];

  if (['site-a', 'site-b'].includes(siteId)) {
    request.nextUrl.pathname = pathname.replace(`/${siteId}`, '');
    request.nextUrl.searchParams.set('siteId', siteId);
  }
}
```

* `useConfig()` loads correct site based on `siteId`
* Single codebase supports unlimited sites

---

## 6. Deployment & Operations

| Environment    | Config Method            | Tools            |
| -------------- | ------------------------ | ---------------- |
| Development    | local config/ + content/ | npm run dev      |
| Testing        | feature branches         | Vercel Preview   |
| Production     | ENV-based site selection | Vercel / Netlify |
| Content Update | Git or TinaCMS           | GitHub Actions   |

CI/CD:

* Git push → build → deploy automatically per site

---

## 7. Edge Cases & Fault Tolerance

| Scenario              | Solution                                 |
| --------------------- | ---------------------------------------- |
| Missing config        | fallback to default/                     |
| Corrupted content     | render empty state + log                 |
| Undefined theme color | use default palette                      |
| Invalid navigation    | auto-filter + 404 fallback               |
| No homepage sections  | inject default (hero + posts)            |
| JS disabled           | SSR ensures static content still visible |

---

## 8. Final Deliverable

This template engine achieves:

* ✅ Zero-code customization (JSON/Markdown only)
* ✅ Multi-tenant architecture (single codebase, multiple sites)
* ✅ Fully data-driven UI (no hardcoded content)
* ✅ Extensible system (add components via SECTION_MAP)
* ✅ Production-ready (SEO, SSR, performance, accessibility)

---

### Final Outcome

Users can build and customize a professional personal website **without writing React code**, only by editing configuration and content files.
