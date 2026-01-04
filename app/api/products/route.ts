import { NextResponse } from 'next/server'
import { client, queries } from '@/lib/sanity/client'

export async function GET() {
  try {
    const products = await client.fetch(queries.products)
    return NextResponse.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

