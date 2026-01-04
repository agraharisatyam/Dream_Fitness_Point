import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { SanityImageSource } from '@sanity/image-url/lib/types/types'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})

const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

// GROQ Queries
export const queries = {
  // Events
  events: `*[_type == "event"] | order(date desc) {
    _id,
    title,
    slug,
    date,
    type,
    description,
    "imageUrl": image.asset->url,
    publishedAt
  }`,
  
  // Blog Posts
  blogPosts: `*[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    author,
    publishedAt,
    excerpt,
    "imageUrl": image.asset->url
  }`,
  
  // Transformations
  transformations: `*[_type == "transformation" && featured == true] | order(publishedAt desc) {
    _id,
    name,
    duration,
    weight,
    quote,
    "beforeImageUrl": beforeImage.asset->url,
    "afterImageUrl": afterImage.asset->url,
    publishedAt
  }`,
  
  // Products
  products: `*[_type == "product" && inStock == true] | order(_createdAt desc) {
    _id,
    name,
    slug,
    category,
    price,
    description,
    benefits,
    "imageUrl": image.asset->url,
    affiliateLink,
    inStock
  }`,
  
  // Facilities
  facilities: `*[_type == "facility"] | order(_createdAt asc) {
    _id,
    name,
    description,
    features,
    "imageUrl": image.asset->url
  }`,
  
  // Class Schedules
  classSchedules: `*[_type == "classSchedule"] | order(time asc) {
    _id,
    name,
    time,
    days,
    instructor,
    capacity,
    description
  }`,
  
  // Gallery Images
  galleryImages: `*[_type == "galleryImage"] | order(_createdAt desc) {
    _id,
    title,
    alt,
    category,
    featured,
    "imageUrl": image.asset->url
  }`,
  
  // Contact Submissions
  contactSubmissions: `*[_type == "contactSubmission"] | order(submittedAt desc) {
    _id,
    name,
    email,
    phone,
    intent,
    message,
    submittedAt,
    status
  }`,
}

