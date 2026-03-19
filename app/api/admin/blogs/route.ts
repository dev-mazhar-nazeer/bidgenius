import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { createBlog, getAllBlogs } from '@/actions/blogs'

import { generateSlug, estimateReadTime } from '@/lib/utils/blog'
function isAdmin(userId: string) {
  return userId === process.env.NEXT_PUBLIC_ADMIN_CLERK_ID
}

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId || !isAdmin(userId)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const blogs = await getAllBlogs()
    return NextResponse.json({ blogs })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId || !isAdmin(userId)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { title, description, content, banner_url, author, status, meta_title, meta_desc, tags } = body

    if (!title || !content) {
      return NextResponse.json({ error: 'Title and content are required' }, { status: 400 })
    }

    const slug      = generateSlug(title)
    const read_time = estimateReadTime(content)

    const blog = await createBlog({
      title, slug, description, content,
      banner_url, author, status,
      meta_title, meta_desc,
      tags: tags ?? [],
      read_time,
    })

    return NextResponse.json({ blog })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed' }, { status: 500 })
  }
}