import * as cheerio from 'cheerio'

export interface ScrapedData {
  title: string
  description: string
  headings: string[]
  bodyText: string
  url: string
}
export interface UpworkJob {
  id: string
  title: string
  description: string
  budget: string
  jobType: string
  skills: string[]
  clientInfo: string
  postedAt: string
  proposals: string
  url: string
}



export async function scrapeWebsite(url: string): Promise<ScrapedData> {
  try {
    // Validate URL
    const validUrl = url.startsWith('http') ? url : `https://${url}`

    const response = await fetch(validUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BidGenius/1.0)',
      },
      signal: AbortSignal.timeout(8000),
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status}`)
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    // Remove unwanted elements
    $('script, style, nav, footer, header, iframe, noscript').remove()

    // Extract data
    const title = $('title').text().trim() ||
      $('h1').first().text().trim() || ''

    const description =
      $('meta[name="description"]').attr('content') ||
      $('meta[property="og:description"]').attr('content') || ''

    const headings: string[] = []
    $('h1, h2, h3').each((_, el) => {
      const text = $(el).text().trim()
      if (text && text.length > 3 && text.length < 150) {
        headings.push(text)
      }
    })

    // Get meaningful body text (first 2000 chars)
    const bodyText = $('main, article, .content, #content, body')
      .first()
      .text()
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 2000)

    return {
      title,
      description,
      headings: headings.slice(0, 10),
      bodyText,
      url: validUrl,
    }
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : 'Failed to scrape website'
    )
  }
}
export async function scrapeUpworkJobs(searchUrl: string): Promise<UpworkJob[]> {
  try {
    const validUrl = searchUrl.startsWith('http') ? searchUrl : `https://${searchUrl}`

    if (!validUrl.includes('upwork.com')) {
      throw new Error('Only Upwork URLs are supported')
    }

    const response = await fetch(validUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Cache-Control': 'no-cache',
      },
      signal: AbortSignal.timeout(10000),
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch Upwork: ${response.status}`)
    }

    const html = await response.text()
    const $    = (await import('cheerio')).load(html)

    const jobs: UpworkJob[] = []

    // Upwork job listings selector
    $('article.job-tile, [data-test="job-tile"], .up-card-section').each((i, el) => {
      if (i >= 10) return // max 10 jobs

      const title       = $(el).find('h2.job-tile-title, [data-test="job-tile-title"], h3').first().text().trim()
      const description = $(el).find('[data-test="job-description-text"], .job-description, p').first().text().trim()
      const budget      = $(el).find('[data-test="budget"], .job-type-label, [class*="budget"]').first().text().trim()
      const skills      = $(el).find('[data-test="token"], .up-skill-badge, [class*="skill"]')
        .map((_, s) => $(s).text().trim()).get().filter(Boolean).slice(0, 8)
      const proposals   = $(el).find('[data-test="proposals"], [class*="proposals"]').first().text().trim()
      const postedAt    = $(el).find('[data-test="posted-on"], time, [class*="posted"]').first().text().trim()
      const clientInfo  = $(el).find('[data-test="client-info"], [class*="client"]').first().text().trim()
      const jobUrl      = $(el).find('a[href*="/jobs/"]').first().attr('href') || ''

      if (!title) return

      jobs.push({
        id:          `job_${i}`,
        title:       title || 'Untitled Job',
        description: description.slice(0, 500) || 'No description',
        budget:      budget || 'Not specified',
        jobType:     budget.toLowerCase().includes('/hr') ? 'hourly' : 'fixed',
        skills:      skills.length > 0 ? skills : [],
        clientInfo:  clientInfo || 'Client info not available',
        postedAt:    postedAt || 'Recently',
        proposals:   proposals || 'Unknown',
        url:         jobUrl.startsWith('http') ? jobUrl : `https://www.upwork.com${jobUrl}`,
      })
    })

    // Fallback — agar Upwork scraping block ho jaye
    if (jobs.length === 0) {
      throw new Error('BLOCKED')
    }

    return jobs

  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    if (msg === 'BLOCKED') {
      throw new Error('Upwork is blocking direct scraping. Please use the manual entry option below.')
    }
    throw new Error(msg)
  }
}