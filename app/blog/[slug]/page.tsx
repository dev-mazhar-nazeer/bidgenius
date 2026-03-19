import { getBlogBySlug, getPublishedBlogs } from '@/actions/blogs'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import BlogDetailFooter from '@/components/blog/BlogDetailFooter'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  try {
    const blog = await getBlogBySlug(slug)
    return {
      title:       blog.meta_title ?? blog.title,
      description: blog.meta_desc  ?? blog.description,
      openGraph: {
        title:       blog.meta_title ?? blog.title,
        description: blog.meta_desc  ?? blog.description,
        images:      blog.banner_url ? [blog.banner_url] : [],
      },
    }
  } catch {
    return { title: 'Blog Post | BidGenius' }
  }
}

export async function generateStaticParams() {
  const blogs = await getPublishedBlogs()
  return blogs.map((b) => ({ slug: b.slug }))
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  let blog
  try {
    blog = await getBlogBySlug(slug)
  } catch {
    notFound()
  }

  // ── Fetch real related posts from DB (exclude current post) ──
  // Pick up to 3 posts that share at least one tag with current post,
  // falling back to the 3 most recent published posts.
  let relatedPosts: { title: string; slug: string; tags?: string[]; read_time?: number }[] = []
  try {
    const allBlogs = await getPublishedBlogs()
    const currentTags = blog.tags ?? []

    // Score posts by tag overlap
    const scored = allBlogs
      .filter(b => b.slug !== slug)
      .map(b => ({
        title:     b.title,
        slug:      b.slug,
        tags:      b.tags ?? [],
        read_time: b.read_time,
        score:     (b.tags ?? []).filter((t: string) => currentTags.includes(t)).length,
      }))
      .sort((a, b) => b.score - a.score)

    relatedPosts = scored.slice(0, 3)
  } catch {
    // silently fail — footer just won't show related posts section
  }

  return (
    <>
      {/* ── Narrow reading column ── */}
      <div className="max-w-[760px] mx-auto px-4 py-12">

        {/* Back */}
        <Link href="/blog">
          <span className="text-[13px] text-[#9BA5CC] hover:text-[#1B3FE8] transition-colors cursor-pointer mb-8 block">
            ← All Posts
          </span>
        </Link>

        {/* Tags */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {blog.tags?.slice(0, 3).map((tag: string) => (
            <span
              key={tag}
              className="text-[11px] font-semibold px-2.5 py-1 bg-[#EEF2FF] text-[#1B3FE8] rounded-full capitalize"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="font-[--font-poppins] text-[32px] font-bold text-[#0A0F2E] tracking-[-0.5px] leading-tight mb-4">
          {blog.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[#E4E8F8] flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1B3FE8] flex items-center justify-center">
              <span className="text-[11px] font-bold text-white">B</span>
            </div>
            <span className="text-[13px] font-medium text-[#5A6490]">{blog.author}</span>
          </div>
          <span className="text-[#E4E8F8]">·</span>
          <span className="text-[13px] text-[#9BA5CC]">{blog.read_time} min read</span>
          <span className="text-[#E4E8F8]">·</span>
          <span className="text-[13px] text-[#9BA5CC]">
            {blog.published_at
              ? new Date(blog.published_at).toLocaleDateString('en-US', {
                  month: 'long',
                  day:   'numeric',
                  year:  'numeric',
                })
              : ''}
          </span>
        </div>

        {/* Banner image */}
        {blog.banner_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={blog.banner_url}
            alt={blog.title}
            className="w-full h-[320px] object-cover rounded-2xl mb-8 border border-[#E4E8F8]"
          />
        )}

        {/* Article content */}
        <div
          className="
            prose prose-lg max-w-none
            [&_h1]:font-[--font-poppins] [&_h1]:text-[28px] [&_h1]:font-bold [&_h1]:text-[#0A0F2E] [&_h1]:mt-8 [&_h1]:mb-4
            [&_h2]:font-[--font-poppins] [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:text-[#0A0F2E] [&_h2]:mt-8 [&_h2]:mb-3
            [&_h3]:font-[--font-poppins] [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:text-[#0A0F2E] [&_h3]:mt-6 [&_h3]:mb-2
            [&_p]:text-[16px] [&_p]:text-[#374151] [&_p]:leading-[1.85] [&_p]:mb-5
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ul_li]:mb-2 [&_ul_li]:text-[16px] [&_ul_li]:text-[#374151]
            [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_ol_li]:mb-2 [&_ol_li]:text-[16px] [&_ol_li]:text-[#374151]
            [&_blockquote]:border-l-4 [&_blockquote]:border-[#1B3FE8] [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-[#5A6490] [&_blockquote]:my-6 [&_blockquote]:bg-[#F8F9FF] [&_blockquote]:py-3 [&_blockquote]:rounded-r-xl
            [&_code]:bg-[#F1F3FC] [&_code]:text-[#1B3FE8] [&_code]:px-2 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[14px]
            [&_pre]:bg-[#0A0F2E] [&_pre]:text-[#A8D8EA] [&_pre]:p-5 [&_pre]:rounded-xl [&_pre]:my-6 [&_pre]:overflow-x-auto
            [&_img]:rounded-xl [&_img]:my-6 [&_img]:max-w-full [&_img]:border [&_img]:border-[#E4E8F8]
            [&_a]:text-[#1B3FE8] [&_a]:underline [&_a]:underline-offset-2
            [&_hr]:border-[#E4E8F8] [&_hr]:my-8
            [&_strong]:font-semibold [&_strong]:text-[#0A0F2E]
          "
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </div>

      {/* ── Full-width footer — outside the narrow column ── */}
      <BlogDetailFooter
        currentSlug={slug}
        currentTitle={blog.title}
        tags={blog.tags ?? []}
        authorName={blog.author ?? 'BidGenius Team'}
        relatedPosts={relatedPosts}
      />
    </>
  )
}