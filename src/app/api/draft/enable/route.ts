import { draftMode } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { previewSecret } from '@/sanity/env'
// Read secret directly here to avoid exporting server-only secret elsewhere

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')
  const redirect = searchParams.get('redirect') || '/'

  if (!previewSecret || secret !== previewSecret) {
    return new NextResponse('Invalid secret', { status: 401 })
  }

  (await draftMode()).enable()
  return NextResponse.redirect(new URL(redirect, request.url))
}

