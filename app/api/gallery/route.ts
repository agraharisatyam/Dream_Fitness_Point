import { NextResponse } from 'next/server'
import { client, queries } from '@/lib/sanity/client'

export async function GET() {
  try {
    const images = await client.fetch(queries.galleryImages)
    return NextResponse.json(images)
  } catch (error) {
    console.error('Error fetching gallery images:', error)
    return NextResponse.json(
      { error: 'Failed to fetch gallery images' },
      { status: 500 }
    )
  }
}

