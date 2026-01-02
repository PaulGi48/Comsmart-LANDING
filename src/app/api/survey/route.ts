import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const surveySchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(1, 'Phone number is required'),
  company: z.string().optional(),
  serviceType: z.string().min(1, 'Service type is required'),
  projectDetails: z.string().min(1, 'Project details are required'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = surveySchema.parse(body)

    // Here you would typically save to database
    // For now, we'll just log and return success
    console.log('Survey request submission:', validatedData)

    return NextResponse.json(
      { message: 'Survey request submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Survey request error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}