import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { getBlogById } from '@/actions/blogs'
import BlogForm from '@/components/blog/BlogForm'

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { userId } = await auth()
  if (!userId || userId !== process.env.NEXT_PUBLIC_ADMIN_CLERK_ID) {
    redirect('/dashboard')
  }

  const { id }  = await params
  const blog    = await getBlogById(id)

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
          Edit Post
        </h2>
        <p className="text-[13px] text-[#9BA5CC] mt-0.5">{blog.title}</p>
      </div>
      <BlogForm mode="edit" initialData={blog} />
    </div>
  )
}