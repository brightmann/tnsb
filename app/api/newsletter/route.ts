import { NewsletterAPI } from 'pliny/newsletter'

export const dynamic = 'force-static'

const handler = NewsletterAPI({
  provider: 'buttondown',
})

// The static build writes a disabled endpoint; only configured servers accept subscriptions.
export function GET(request: Request) {
  if (!process.env.BUTTONDOWN_API_KEY || process.env.EXPORT) {
    return Response.json({ error: 'Newsletter not configured' }, { status: 404 })
  }
  return handler(request)
}

export const POST = GET
