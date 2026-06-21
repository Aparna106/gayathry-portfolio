export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteTitle,
  siteDescription,
  email,
  linkedin,
  footerText
}`;

export const allWritingQuery = `*[_type == "writing"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  category,
  tags,
  readTime,
  publishedAt,
  featured,
  coverImage,
  body
}`;

export const featuredWritingQuery = `*[_type == "writing" && featured == true] | order(publishedAt desc)[0...3] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  category,
  readTime,
  publishedAt,
  coverImage
}`;

export const writingBySlugQuery = `*[_type == "writing" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  body,
  category,
  tags,
  readTime,
  publishedAt,
  coverImage,
  "relatedSlugs": relatedArticles[]->slug.current
}`;

export const allPhotographyQuery = `*[_type == "photography"] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  caption,
  alt,
  location,
  featured,
  image,
  aspectRatio
}`;

export const featuredPhotographyQuery = `*[_type == "photography" && featured == true] | order(_createdAt desc)[0...6] {
  _id,
  title,
  category,
  caption,
  alt,
  location,
  image,
  aspectRatio
}`;

export const resumeQuery = `*[_type == "resume"][0] {
  summary,
  experience,
  education,
  skills,
  awards,
  "pdfUrl": pdfFile.asset->url
}`;

export const aboutQuery = `*[_type == "about"][0] {
  heroHeadline,
  heroSubheadline,
  biography,
  philosophy,
  timeline,
  disciplines,
  "archiveImages": archiveImages[]->{
    _id,
    title,
    category,
    caption,
    alt,
    image,
    aspectRatio
  }
}`;

export const contactQuery = `*[_type == "contact"][0] {
  intro,
  closingStatement
}`;

export const testimonialsQuery = `*[_type == "testimonial" && featured == true] {
  _id,
  name,
  title,
  organization,
  quote
}`;

export const searchQuery = `{
  "writing": *[_type == "writing" && (
    title match $term ||
    excerpt match $term ||
    pt::text(body) match $term
  )] | order(featured desc, publishedAt desc)[0...8] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    coverImage
  },
  "photography": *[_type == "photography" && (
    title match $term ||
    caption match $term ||
    location match $term
  )][0...8] {
    _id,
    title,
    "slug": slug.current,
    caption,
    category,
    image
  }
}`;
