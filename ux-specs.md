UX Architecture & Wireframe Specification
Project: Gayathry K Menon — Personal Brand & Editorial Website
This architecture translates the Creative Direction Document into a complete UX blueprint. The site should feel like a curated luxury publication, personal archive, and professional portfolio simultaneously—not a conventional portfolio website. The experience must prioritize editorial pacing, photography-led storytelling, and restrained luxury.

1. Global Information Architecture
   Primary Navigation
   Fixed editorial masthead navigation.
   Left
   GAYATHRY K MENON (wordmark)
   Center / Right
   About
   Photography
   Writing
   Resume
   Contact
   Utility
   Search Archive icon
   Behavior
   Fixed top navigation
   Transparent over hero
   Gains subtle charcoal blur on scroll
   Mobile becomes full-screen editorial takeover menu

2. Global User Journey
   Entry Path A (Recruiters)
   Home → About → Resume → Contact
   Entry Path B (Luxury Brand Clients)
   Home → Photography → Writing → Contact
   Entry Path C (Creative Discovery)
   Home → Photography → Writing → About → Contact
   Entry Path D (Search Users)
   Search → Writing/Photography Result → Contact

3. Global Layout System
   Desktop
   1440–1600px container
   Structure:
   12-column grid
   Asymmetric editorial compositions
   Large image column
   Narrow content column
   Tablet
   768–1024px
   Structure:
   8-column grid
   Reduced asymmetry
   Stacked image/content blocks
   Mobile
   375–430px
   Structure:
   Single column
   Full-width imagery
   Large typography
   Generous vertical rhythm

HOME PAGE

User Goal
Understand who Gayathry is within 10 seconds and choose a deeper exploration path.

Home Section Order
Hero
Editorial Introduction
Featured Writing
Featured Photography
Expertise Snapshot
Resume Highlight
Closing Editorial CTA

SECTION 1 — HERO
Purpose
Create immediate emotional impact.
Content
Eyebrow
LUXURY STORYTELLING • WRITING • PHOTOGRAPHY
Headline
Single editorial statement.
Supporting Line
1–2 sentence positioning statement.
Hero Portrait
Large editorial image.
CTA Group
Primary:
Explore Writing
Secondary:
View Photography
Resume
Contact
Only one primary CTA should exist.

Desktop Layout
70% image
30% content

---

| PORTRAIT |
| |
| Headline |
| Intro |
| CTA |

---

Tablet
Image top
Content bottom

Mobile
Full-screen portrait
Headline overlay
CTAs beneath

Visual Treatment
Rich black background
Warm portrait photography
Large serif display typography
Maximum whitespace

Interaction
Slow parallax
Fade-in typography
CTA underline animations

SECTION 2 — EDITORIAL INTRODUCTION
Purpose
Explain positioning.
Content
Short narrative:
Strategist
Writer
Photographer

Layout
Desktop:
Text Column | Empty Space
Editorial magazine style.

CTA
Read More About

SECTION 3 — FEATURED WRITING
Purpose
Show intellectual depth.
Content
3 featured pieces.
Each card:
Category
Title
Excerpt
Read Time

Layout
Desktop
Large Featured Article

Card 2 Card 3

CTA
View All Writing

Interaction
Hover:
Gold underline
Image scale

SECTION 4 — FEATURED PHOTOGRAPHY
Purpose
Lead with visual authority.
Content
Featured gallery preview.
6 images.

Desktop
Editorial mosaic.
Large Hero Image

Small Small

Large Horizontal

CTA
View Photography Archive

Interaction
Hover:
View indicator
Warm overlay
Lightbox preview

SECTION 5 — EXPERTISE SNAPSHOT
Purpose
Translate creativity into professional credibility.
Content
Three cards:
Luxury Marketing
Brand Storytelling
Hospitality Experience

Layout
3-column grid

CTA
View Resume

SECTION 6 — RESUME PREVIEW
Purpose
Recruiter conversion point.
Content
Highlights:
Education
Experience
Skills

Layout
Split view.
Left:
Timeline
Right:
Summary

CTA
Download Resume

SECTION 7 — CLOSING CTA
Purpose
Transition into conversation.
Content
Editorial statement.
CTA
Let's Start a Conversation

ABOUT PAGE

Section Order
Hero
Biography
Professional Philosophy
Timeline
Creative Disciplines
Personal Archive
Contact CTA

ABOUT HERO
Purpose
Introduce person behind the work.
Layout
Large portrait.
Headline:
"About"
Subheadline:
Narrative positioning.

BIOGRAPHY
Content
Long-form editorial biography.

Desktop
Image | Biography

Mobile
Stacked.

PROFESSIONAL PHILOSOPHY
Content
3 editorial principles.
Presented as pull quotes.

TIMELINE
Content
Career milestones.

Layout
Vertical timeline.

CREATIVE DISCIPLINES
Three feature blocks:
Writing
Photography
Strategy

PERSONAL ARCHIVE
Curated imagery.
Travel.
Books.
Observations.
Purpose:
Humanize brand.

CTA
Contact

PHOTOGRAPHY PAGE

User Goal
Experience visual storytelling.

Section Order
Hero
Category Filters
Gallery
Featured Story
Archive CTA

HERO
Large immersive image.
Minimal text.

FILTERS
Categories:
Travel
Hospitality
Lifestyle
Editorial
Forest green tags recommended.

GALLERY
Desktop
4-column editorial masonry.
| Large |
| Small Small |

| Large Horizontal |

Tablet
3-column grid.

Mobile
2-column grid.

LIGHTBOX EXPERIENCE
Purpose:
Immersive viewing.
Contains:
Image
Caption
Category
Previous / Next
Motion:
Soft scale and fade.

FEATURED PHOTO STORY
Photo essay section.
Image sequence with narrative text.

CTA
Read Related Writing

WRITING PAGE

User Goal
Discover essays, poetry, and thought pieces.

Section Order
Hero
Featured Article
Writing Categories
Archive
Continue Reading

HERO
Warm ivory reading environment.

FEATURED ARTICLE
Large editorial card.
Contains:
Title
Excerpt
Read Time

CATEGORIES
Essays
Poetry
Luxury
Travel
Reflections

ARCHIVE
Article cards.
Each includes:
Title
Category
Excerpt
Read Time

Desktop
3-column grid.

Mobile
Single-column list.

ARTICLE DETAIL TEMPLATE
Required reading mode:
Narrow measure
55–65 characters
Reading progress line
Reading time
Drop cap opening
Pull quotes
Related reading at bottom

CTA
Continue Reading

RESUME PAGE

User Goal
Evaluate qualifications quickly.

Section Order
Resume Hero
Executive Summary
Experience
Education
Skills
Download CTA
Contact CTA

HERO
Headline:
Resume
Subheadline:
Professional summary.

EXECUTIVE SUMMARY
Short professional overview.

EXPERIENCE
Timeline format.
Each role:
Company
Position
Dates
Achievements

EDUCATION
Editorial cards.

SKILLS
Grouped categories.
Brand Strategy
Marketing
Writing
Photography

DOWNLOAD CTA
Prominent but restrained.

CONTACT PAGE

User Goal
Start a conversation with minimal friction.

Section Order
Hero
Contact Introduction
Contact Form
Direct Contact Methods
Closing Statement

HERO
Headline:
Let's Talk
Minimal supporting copy.

CONTACT FORM
Fields
Name
Email
Subject
Message

Style
Underline inputs
Floating labels
Gold focus state
Large spacing between fields

CTA
Send Message

DIRECT CONTACT
Email
LinkedIn

CLOSING STATEMENT
Editorial sign-off.

FOOTER STRUCTURE
Footer functions as a magazine masthead.
Layout
Column 1
Name
Column 2
Navigation
Column 3
Email
Column 4
LinkedIn
Bottom
Short closing line.
Example:
"Thank you for reading."

SEARCH EXPERIENCE
Based directly on the Creative Direction requirements.
Entry Point
Single Search Archive icon.

Overlay
Full-screen black overlay.
Large serif search field.

---

Search the Archive

[ search input ]

WRITING
Result
Result

PHOTOGRAPHY
Result
Result

PROJECTS
Result

---

Results Card
Thumbnail
Category
Title
Excerpt
Same design language as archive cards.

Search States
Empty
Suggested categories
Active
Grouped results
No Results
Editorial message:
"No pieces found. Try another path."

CMS CONTENT MODEL
Content Types
Writing
Fields:
Title
Slug
Category
Excerpt
Body
Featured Image
Read Time
Publish Date
Related Articles

Photography
Fields:
Title
Category
Image
Caption
Alt Text
Featured

About Content
Fields:
Biography
Philosophy
Timeline Entries

Resume
Fields:
Experience
Education
Skills
Download File

Contact
Fields:
Intro Copy
Contact Details

CMS RELATIONSHIPS
Writing
├─ Categories
├─ Related Writing
└─ Related Photography

Photography
├─ Categories
└─ Related Writing

About
├─ Timeline
└─ Featured Writing

Resume
└─ Contact

Search
├─ Writing
├─ Photography
└─ Resume

Final UX Principle
Every page should feel like a different chapter of the same luxury publication. Photography establishes mood first, typography delivers meaning second, and functionality remains present but intentionally quiet. Navigation, spacing, transitions, and hierarchy must consistently reinforce the feeling of moving through a curated personal archive rather than a traditional portfolio site.
