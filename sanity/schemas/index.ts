import { SchemaTypeDefinition } from 'sanity'
import event from './event'
import blogPost from './blogPost'
import transformation from './transformation'
import product from './product'
import facility from './facility'
import classSchedule from './classSchedule'
import galleryImage from './galleryImage'
import contactSubmission from './contactSubmission'

export const schemaTypes: SchemaTypeDefinition[] = [
  event,
  blogPost,
  transformation,
  product,
  facility,
  classSchedule,
  galleryImage,
  contactSubmission,
]

