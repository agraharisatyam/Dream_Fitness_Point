import { NextResponse } from 'next/server'
import { client, queries } from '@/lib/sanity/client'

export async function GET() {
  try {
    const facilities = await client.fetch(queries.facilities)
    return NextResponse.json(facilities)
  } catch (error) {
    console.error('Error fetching facilities:', error)
    return NextResponse.json(
      { error: 'Failed to fetch facilities' },
      { status: 500 }
    )
  }
}

