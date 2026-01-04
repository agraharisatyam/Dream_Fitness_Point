import { NextResponse } from 'next/server'
import { client, queries } from '@/lib/sanity/client'

export async function GET() {
  try {
    const transformations = await client.fetch(queries.transformations)
    return NextResponse.json(transformations)
  } catch (error) {
    console.error('Error fetching transformations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch transformations' },
      { status: 500 }
    )
  }
}

