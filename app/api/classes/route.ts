import { NextResponse } from 'next/server'
import { client, queries } from '@/lib/sanity/client'

export async function GET() {
  try {
    const classes = await client.fetch(queries.classSchedules)
    return NextResponse.json(classes)
  } catch (error) {
    console.error('Error fetching classes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch classes' },
      { status: 500 }
    )
  }
}

