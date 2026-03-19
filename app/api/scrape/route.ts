import { NextRequest, NextResponse } from 'next/server'
import { scrapeWebsite } from '@/lib/scraper/scrape-client'
import { analyzeClientWebsite } from '@/lib/ai/generate'
import { auth } from '@clerk/nextjs/server'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { url } = await req.json()
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    // Scrape website
    const scraped = await scrapeWebsite(url)

    // AI analyze
    const analysis = await analyzeClientWebsite(scraped)

    return NextResponse.json({ success: true, analysis })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Scraping failed' },
      { status: 500 }
    )
  }
}