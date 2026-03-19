import { getPublishedBlogs } from '@/actions/blogs'
import BlogClientPage from '@/components/blog/BlogClientPage'
import type { Metadata } from 'next'


export const metadata: Metadata = {
  title: 'Freelancing Tips & Proposal Guides | BidGenius Blog',
  description: 'Learn how to write winning Upwork proposals, use AI for freelancing, and grow your freelance career.',
}

export default async function BlogPage() {
  const blogs = await getPublishedBlogs()
  return <BlogClientPage blogs={blogs as Blog[]} />
}

export interface Blog {
  id:          string
  title:       string
  slug:        string
  description: string
  banner_url:  string | null
  author:      string
  tags:        string[]
  read_time:   number
  views:       number
  published_at: string | null
  created_at:  string
}