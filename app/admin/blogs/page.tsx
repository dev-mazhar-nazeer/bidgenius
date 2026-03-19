import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { getAllBlogs } from '@/actions/blogs'
import Link from 'next/link'
import DeleteBlogButton from '@/components/blog/DeleteBlogButton'

export default async function AdminBlogsPage() {
  const { userId } = await auth()
  if (!userId || userId !== process.env.NEXT_PUBLIC_ADMIN_CLERK_ID) {
    redirect('/dashboard')
  }

  const blogs = await getAllBlogs()

  const published = blogs.filter(b => b.status === 'published').length
  const drafts    = blogs.filter(b => b.status === 'draft').length

  return (
    <div>

      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="font-[--font-poppins] text-[24px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Blog Posts
          </h1>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-[12.5px] text-[#9BA5CC]">{blogs.length} total</span>
            <span className="text-[#E4E8F8]">·</span>
            <span className="text-[12.5px] text-[#00C07A] font-medium">{published} published</span>
            <span className="text-[#E4E8F8]">·</span>
            <span className="text-[12.5px] text-[#9BA5CC]">{drafts} drafts</span>
          </div>
        </div>

        <Link href="/admin/blogs/new">
          <button className="btn-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Blog Post
          </button>
        </Link>
      </div>

      {/* Table */}
      {blogs.length === 0 ? (
        <div className="card flex flex-col items-center py-20 gap-4">
          <span className="text-[40px]">📝</span>
          <p className="font-[--font-poppins] text-[18px] font-bold text-[#0A0F2E]">No posts yet</p>
          <p className="text-[13.5px] text-[#9BA5CC]">Create your first blog post</p>
          <Link href="/admin/blogs/new">
            <button className="btn-primary mt-2">Create First Post</button>
          </Link>
        </div>
      ) : (
        <div className="card overflow-hidden">

          {/* Table header */}
          <div className="grid grid-cols-[1fr_100px_80px_80px_180px] gap-4 px-5 py-3 bg-[#F8F9FF] border-b border-[#E4E8F8]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC]">Title</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC]">Status</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC]">Views</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC]">Read</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC]">Actions</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#E4E8F8]">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="grid grid-cols-[1fr_100px_80px_80px_180px] gap-4 px-5 py-4 items-center hover:bg-[#F8F9FF] transition-colors"
              >
                {/* Title */}
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-[#0A0F2E] truncate">{blog.title}</p>
                  <p className="text-[11.5px] text-[#9BA5CC] mt-0.5 truncate">
                    /blog/{blog.slug}
                  </p>
                </div>

                {/* Status */}
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full w-fit ${
                  blog.status === 'published'
                    ? 'bg-[#E6FAF2] text-[#00C07A]'
                    : 'bg-[#F1F3FC] text-[#9BA5CC]'
                }`}>
                  {blog.status}
                </span>

                {/* Views */}
                <span className="text-[13px] text-[#5A6490] font-medium">{blog.views ?? 0}</span>

                {/* Read time */}
                <span className="text-[13px] text-[#9BA5CC]">{blog.read_time}m</span>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {/* View public */}
                  {blog.status === 'published' && (
                    <Link href={`/blog/${blog.slug}`} target="_blank">
                      <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-[#E4E8F8] text-[#9BA5CC] hover:border-[#1B3FE8] hover:text-[#1B3FE8] hover:bg-[#EEF2FF] transition-all"
                        title="View post">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                      </button>
                    </Link>
                  )}

                  {/* Edit */}
                  <Link href={`/admin/blogs/${blog.id}`}>
                    <button className="h-8 px-3 flex items-center gap-1.5 rounded-lg border border-[#1B3FE8] text-[#1B3FE8] bg-[#EEF2FF] hover:bg-[#1B3FE8] hover:text-white transition-all text-[12px] font-semibold"
                      title="Edit post">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                      Edit
                    </button>
                  </Link>

                  {/* Delete */}
                  <DeleteBlogButton blogId={blog.id} />
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  )
}