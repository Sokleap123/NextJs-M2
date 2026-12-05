import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const loginData = await request.json()
    const baseUrl = process.env.ISHOP_BASE_URL

    if (!baseUrl) {
      return NextResponse.json({ message: 'Authentication service is not configured.' }, { status: 500 })
    }

    const upstreamResponse = await fetch(`${baseUrl}/auth/Login?emailVerified=true`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginData),
    })
    const responseData = await upstreamResponse.json().catch(() => null)

    return NextResponse.json(responseData ?? { message: 'The authentication service returned an empty response.' }, {
      status: upstreamResponse.status,
    })
  } catch {
    return NextResponse.json({ message: 'Unable to reach the authentication service.' }, { status: 502 })
  }
}
