'use server'

import { supabaseAdmin } from '@/lib/supabase/server'

export interface Blog {
  id:           string
  title:        string
  slug:         string
  description:  string
  content:      string
  banner_url:   string | null
  author:       string
  status:       'draft' | 'published'
  meta_title:   string | null
  meta_desc:    string | null
  tags:         string[]
  read_time:    number
  views:        number
  published_at: string | null
  created_at:   string
  updated_at:   string
}

// ── Public: Get all published blogs ──
export async function getPublishedBlogs() {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('id, title, slug, description, banner_url, author, tags, read_time, views, published_at, created_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  if (error) throw new Error(error.message)
  return (data ?? []) as Partial<Blog>[]
}

// ── Public: Get single blog by slug ──
export async function getBlogBySlug(slug: string) {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (error) throw new Error(error.message)

  // Increment views
  await supabaseAdmin
    .from('blogs')
    .update({ views: (data.views ?? 0) + 1 })
    .eq('id', data.id)

  return data as Blog
}

// ── Admin: Get all blogs ──
export async function getAllBlogs() {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return (data ?? []) as Blog[]
}

// ── Admin: Get single blog by ID ──
export async function getBlogById(id: string) {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw new Error(error.message)
  return data as Blog
}

// ── Admin: Create blog ──
export async function createBlog(input: {
  title:       string
  slug:        string
  description: string
  content:     string
  banner_url?: string
  author?:     string
  status:      'draft' | 'published'
  meta_title?: string
  meta_desc?:  string
  tags?:       string[]
  read_time?:  number
}) {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .insert({
      ...input,
      published_at: input.status === 'published' ? new Date().toISOString() : null,
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as Blog
}

// ── Admin: Update blog ──
export async function updateBlog(id: string, input: Partial<Blog>) {
  const updateData = {
    ...input,
    published_at: input.status === 'published' && !input.published_at
      ? new Date().toISOString()
      : input.published_at,
  }

  const { data, error } = await supabaseAdmin
    .from('blogs')
    .update(updateData)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as Blog
}

// ── Admin: Delete blog ──
export async function deleteBlog(id: string) {
  const { error } = await supabaseAdmin
    .from('blogs')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}
