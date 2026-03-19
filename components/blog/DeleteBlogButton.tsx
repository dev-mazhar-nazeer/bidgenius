'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DeleteBlogButton({ blogId }: { blogId: string }) {
  const [confirming, setConfirming] = useState(false)
  const [deleting,   setDeleting  ] = useState(false)
  const router = useRouter()

  async function handleDelete() {
    setDeleting(true)
    try {
      await fetch(`/api/admin/blogs/${blogId}`, { method: 'DELETE' })
      router.refresh()
    } catch (err) {
      console.error(err)
    } finally {
      setDeleting(false)
      setConfirming(false)
    }
  }

  if (confirming) {
    return (
      <div className="flex gap-1">
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="h-8 px-3 text-[12px] font-semibold bg-[#EF4444] text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-60"
        >
          {deleting ? '...' : 'Yes'}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="h-8 px-3 text-[12px] btn-secondary"
        >
          No
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="h-8 px-3 text-[12px] font-semibold text-[#EF4444] border border-[#EF4444]/20 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
    >
      Delete
    </button>
  )
}