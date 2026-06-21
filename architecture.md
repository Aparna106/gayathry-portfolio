Technical Architecture
Project: Gayathry K Menon Personal Portfolio
Stack: Next.js + TypeScript + Tailwind CSS + Framer Motion + Sanity CMS + Vercel
This architecture assumes the UX architecture and Creative Direction Document are the source of truth.
The resulting system should feel editorial, calm, premium, highly performant, and easy to evolve over time.

1. High-Level System Architecture
   ┌─────────────────────────────┐
   │ Visitors │
   └──────────────┬──────────────┘
   │
   ▼
   ┌─────────────────────────────┐
   │ Vercel Edge │
   │ CDN + Image Optimization │
   └──────────────┬──────────────┘
   │
   ▼
   ┌─────────────────────────────┐
   │ Next.js │
   │ App Router (RSC) │
   │ │
   │ Pages │
   │ Components │
   │ Search │
   │ SEO │
   │ Metadata │
   └──────────────┬──────────────┘
   │
   ▼
   ┌─────────────────────────────┐
   │ Sanity CMS │
   │ │
   │ Content Models │
   │ Media Library │
   │ Portable Text │
   │ GROQ Queries │
   └──────────────┬──────────────┘
   │
   ▼
   ┌─────────────────────────────┐
   │ Analytics Layer │
   │ Vercel Analytics │
   │ GA4 │
   │ Search Analytics │
   └─────────────────────────────┘

2. Folder Structure
   Application Structure
   src/

├── app/
│ ├── page.tsx
│ ├── about/
│ ├── photography/
│ ├── writing/
│ ├── writing/[slug]/
│ ├── resume/
│ ├── contact/
│ ├── search/
│ ├── sitemap.ts
│ ├── robots.ts
│ ├── layout.tsx
│ ├── loading.tsx
│ ├── not-found.tsx
│ └── error.tsx
│
├── components/
│ ├── layout/
│ │ ├── Header
│ │ ├── Footer
│ │ ├── Navigation
│ │ └── SearchOverlay
│ │
│ ├── home/
│ ├── about/
│ ├── photography/
│ ├── writing/
│ ├── resume/
│ ├── contact/
│ │
│ ├── shared/
│ │ ├── Section
│ │ ├── Container
│ │ ├── RichText
│ │ ├── Button
│ │ ├── Tag
│ │ ├── Card
│ │ └── Divider
│ │
│ ├── media/
│ │ ├── ResponsiveImage
│ │ ├── Lightbox
│ │ ├── GalleryGrid
│ │ └── Figure
│ │
│ └── motion/
│ ├── FadeIn
│ ├── Reveal
│ └── PageTransition
│
├── lib/
│ ├── sanity/
│ │ ├── client.ts
│ │ ├── queries.ts
│ │ ├── image.ts
│ │ └── preview.ts
│ │
│ ├── seo/
│ ├── analytics/
│ ├── search/
│ └── utils/
│
├── hooks/
│
├── styles/
│
├── types/
│
├── constants/
│
└── sanity/
├── schemas/
├── desk/
└── config/

3. Component Architecture
   Design Principle
   The UI should be composed from a small set of editorial building blocks.

Layout Components
RootLayout
Responsibilities:
Metadata injection
Global styles
Analytics
Navigation
Footer

Header
Contains:
Wordmark
Primary navigation
Search trigger
Mobile menu
Behavior:
Transparent on hero
Solid after scroll threshold

Footer
Contains:
Copyright
Navigation links
Social links
Contact CTA

Content Components
EditorialSection
Used everywhere.
Properties:
Title
Eyebrow
Content
Background variant
Spacing variant

RichTextRenderer
Supports:
Headings
Pull quotes
Paragraphs
Lists
Inline images
Embedded media

FeaturedWritingCard
Contains:
Title
Category
Excerpt
Read time
CTA

PhotographyCard
Contains:
Cover image
Series title
Location
Description

TestimonialCard
Contains:
Quote
Person
Title
Organization

ResumeTimeline
Contains:
Date
Position
Organization
Description

SearchOverlay
Contains:
Search input
Recent searches
Suggested content
Results list

4. CMS Schema Design

Site Settings
Single Document
Site Settings
Fields:
Global
Site Title
Site Description
Canonical URL
Navigation
Menu Items
Footer
Footer Text
Social Links
SEO
Default OG Image
Meta Description
Contact
Email
LinkedIn
Instagram
Twitter/X

Writing
Document Type
writing
Fields:
Editorial
Title
Slug
Excerpt
Body
Metadata
Publish Date
Read Time
Featured Flag
Classification
Categories
Tags
Media
Cover Image
OG Image
SEO
Meta Title
Meta Description
Relationships:
Writing
├── Categories
└── Tags

Photography
Document Type
photography
Fields:
Core
Title
Slug
Description
Gallery
Cover Image
Images[]
Metadata
Location
Date
Featured
SEO
Meta Title
Meta Description
Relationships:
Photography
└── Gallery Images

Resume
Single Document
resume
Fields:
Introduction
Summary
Experience
Array:
Company
Position
Duration
Description
Education
Array:
Institution
Degree
Duration
Skills
Array
Awards
Array
Download File
PDF Asset

Testimonials
Document Type
testimonial
Fields:
Name
Title
Organization
Quote
Featured
Portrait

Content Relationships
Site Settings
│
├── Writing
│ ├── Categories
│ └── Tags
│
├── Photography
│
├── Testimonials
│
└── Resume

5. Search Architecture
   Search Scope
   Searches:
   Writing
   Title
   Excerpt
   Body
   Tags
   Photography
   Title
   Description
   Location
   Resume
   Experience
   Skills

Implementation
Sanity Search Index
Source:
Sanity Content
↓
Search Index
↓
Next.js Search API
↓
UI Overlay

Search Results Ranking
Priority:

1. Exact title match
2. Featured content
3. Recent content
4. Tag relevance
5. Body relevance

Search Experience
Desktop
Overlay modal.
Mobile
Full-screen search.
Keyboard
⌘ + K
Ctrl + K

6. SEO Architecture
   Metadata Strategy
   Every page generates:
   Title
   Description
   Canonical URL
   Open Graph
   Twitter Card
   Structured Data

Structured Data
Website Schema
Homepage
Person Schema
About Page
Article Schema
Writing Entries
ImageObject Schema
Photography Entries
Breadcrumb Schema
All interior pages

Dynamic Sitemap
Generated automatically.
Includes:
Pages
Writing
Photography

7. Accessibility Strategy
   Target:
   WCAG 2.2 AA

Semantic Structure
Every page:
header
main
section
article
footer

Keyboard Navigation
Support:
Full navigation
Search
Lightbox
Menus

Focus Management
Visible focus states.
No hidden focus traps.

Reduced Motion
Framer Motion respects:
prefers-reduced-motion

Image Accessibility
Every image requires:
Alt text
Decorative image option

8. Image Optimization Strategy
   Photography is the core visual asset.

Sanity Image Pipeline
Original Upload
↓
Sanity CDN
↓
Responsive Variants
↓
Next Image
↓
Browser

Responsive Sizes
Mobile
480–768px
Tablet
768–1280px
Desktop
1280–2560px

Formats
Preferred:
AVIF
WebP
Fallback:
JPEG

Loading Strategy
Above fold:
priority=true
Below fold:
lazy

9. Performance Strategy
   Rendering Strategy
   Static Generation
   Use for:
   Home
   About
   Resume

Incremental Static Regeneration
Use for:
Writing
Photography
Revalidation:
60 seconds

Code Splitting
Lazy load:
Lightbox
Search
Motion-heavy sections

Performance Targets
Lighthouse:
Performance ≥ 95
Accessibility ≥ 100
SEO ≥ 100
Best Practices ≥ 100

10. Metadata Strategy
    Centralized metadata builder.
    generateMetadata()
    Receives:
    Title
    Description
    Image
    Canonical URL
    Returns:
    Open Graph
    Twitter
    Structured Data

Open Graph Assets
Create templates:
Homepage
Branded image
Writing
Article image
Photography
Gallery cover image

11. Deployment Strategy

Environments
Development
Local
localhost

Preview
Every pull request
preview.vercel.app

Production
Primary domain

CI/CD Pipeline
GitHub
↓
Pull Request
↓
Vercel Preview
↓
QA Approval
↓
Production Deploy

Content Deployment
Sanity webhooks trigger:
Content Change
↓
Revalidation
↓
Fresh Static Page

12. Analytics Strategy
    Platform
    Vercel Analytics
    For:
    Performance
    Traffic
    Google Analytics 4
    For:
    Behavior
    Engagement

Events
Track:
Navigation
Menu Clicks
Footer Clicks
Content
Writing Views
Writing Completion
Photography Views
Search
Search Opened
Search Query
Search Result Click
Contact
Contact CTA Click
Email Click
Social Link Click

Dashboard Metrics
Content
Most viewed essays
Most viewed galleries
Engagement
Time on page
Scroll depth
Conversion
Contact interactions
Resume downloads

13. Future Scalability Considerations
    Phase 2: Journal
    New content type:
    journal
    Uses existing Writing architecture.

Phase 3: Newsletter
Add:
Email collection
Audience segmentation
No redesign required.

Phase 4: Client Work
New content type:
projects
Compatible with existing Photography model.

Phase 5: Multi-Language
Structure:
en
fr
de
Supported through localized Sanity fields.

Phase 6: AI-Powered Search
Replace keyword search with:
Semantic Search
Vector Embeddings
Natural Language Queries
without changing CMS structure.

Final Architectural Principles
Content-first, interface-second.
Editorial quality over application complexity.
Static by default, dynamic only when necessary.
Motion should communicate presence, never decoration.
Accessibility is a core quality metric.
Every image must be optimized without compromising photographic integrity.
CMS authors should be able to manage all content without developer intervention.
The architecture should comfortably support 5–10 years of content growth without structural changes.
