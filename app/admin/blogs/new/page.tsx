import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import BlogForm from '@/components/blog/BlogForm'

export default async function NewBlogPage() {
  const { userId } = await auth()
  if (!userId || userId !== process.env.NEXT_PUBLIC_ADMIN_CLERK_ID) {
    redirect('/dashboard')
  }
  return (
    <div>
      <div className="mb-6">
        <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
          New Blog Post
        </h2>
      </div>
      <BlogForm mode="create" />
    </div>
  )
}