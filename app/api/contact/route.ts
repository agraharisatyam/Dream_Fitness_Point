import { NextRequest, NextResponse } from 'next/server'
import { client } from '@/lib/sanity/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, intent, message } = body

    // Validate required fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Save to Sanity
    const submission = await client.create({
      _type: 'contactSubmission',
      name,
      email,
      phone,
      intent: intent || 'general',
      message,
      submittedAt: new Date().toISOString(),
      status: 'new',
    })

    return NextResponse.json(
      { success: true, id: submission._id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit form' },
      { status: 500 }
    )
  }
}

