'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { generateSlug } from '@/lib/utils/blog'
// Dynamic import — editor is client only
const TiptapEditor = dynamic(() => import('./TiptapEditor'), { ssr: false })

interface BlogFormProps {
  initialData?: {
    id?:          string
    title?:       string
    slug?:        string
    description?: string
    content?:     string
    banner_url?:  string
    author?:      string
    status?:      string
    meta_title?:  string
    meta_desc?:   string
    tags?:        string[]
  }
  mode: 'create' | 'edit'
}

export default function BlogForm({ initialData, mode }: BlogFormProps) {
  const router = useRouter()

  const [title,       setTitle      ] = useState(initialData?.title       ?? '')
  const [slug,        setSlug       ] = useState(initialData?.slug        ?? '')
  const [description, setDescription] = useState(initialData?.description ?? '')
  const [content,     setContent    ] = useState(initialData?.content     ?? '')
  const [bannerUrl,   setBannerUrl  ] = useState(initialData?.banner_url  ?? '')
  const [bannerMode,  setBannerMode ] = useState<'url' | 'upload'>('url')
  const [author,      setAuthor     ] = useState(initialData?.author      ?? 'BidGenius Team')
  const [status,      setStatus     ] = useState(initialData?.status      ?? 'draft')
  const [metaTitle,   setMetaTitle  ] = useState(initialData?.meta_title  ?? '')
  const [metaDesc,    setMetaDesc   ] = useState(initialData?.meta_desc   ?? '')
  const [tags,        setTags       ] = useState(initialData?.tags?.join(', ') ?? '')
  const [isSaving,    setIsSaving   ] = useState(false)
  const [error,       setError      ] = useState('')
  const [uploadingBanner, setUploadingBanner] = useState(false)

  function handleTitleChange(val: string) {
    setTitle(val)
    if (!initialData?.slug) {
      setSlug(generateSlug(val))
    }
    if (!metaTitle) setMetaTitle(val)
  }

  async function handleBannerUpload(file: File) {
    setUploadingBanner(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/upload/image', { method: 'POST', body: formData })
      if (!res.ok) throw new Error('Upload failed')
      const { url } = await res.json()
      setBannerUrl(url)
    } catch (err) {
      setError('Banner upload failed')
    } finally {
      setUploadingBanner(false)
    }
  }

  async function handleSave(saveStatus: 'draft' | 'published') {
    if (!title || !content) {
      setError('Title and content are required')
      return
    }
    setIsSaving(true)
    setError('')

    try {
      const payload = {
        title, slug, description, content,
        banner_url: bannerUrl || null,
        author, status: saveStatus,
        meta_title: metaTitle || null,
        meta_desc:  metaDesc  || null,
        tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      }

      const url    = mode === 'create' ? '/api/admin/blogs' : `/api/admin/blogs/${initialData?.id}`
      const method = mode === 'create' ? 'POST' : 'PUT'

      const res  = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Save failed')
      }

      router.push('/admin/blogs')
      router.refresh()

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-[900px] flex flex-col gap-6">

      {error && (
        <div className="flex items-center gap-2 p-3.5 bg-red-50 border border-red-100 rounded-xl">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-[13px] text-red-600 font-medium">{error}</p>
        </div>
      )}

      {/* Title + Slug */}
      <div className="card p-5 flex flex-col gap-4">
        <div>
          <label className="text-[13px] font-semibold text-[#0A0F2E] mb-1.5 block">
            Title <span className="text-[#EF4444]">*</span>
          </label>
          <input
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="How to Write a Winning Upwork Proposal..."
            className="w-full h-[44px] px-4 text-[15px] font-semibold text-[#0A0F2E] border border-[#E4E8F8] rounded-xl outline-none focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08 transition-all placeholder:text-[#9BA5CC]"
          />
        </div>
        <div>
          <label className="text-[13px] font-semibold text-[#0A0F2E] mb-1.5 block">Slug</label>
          <div className="flex items-center gap-2 h-[40px] px-4 border border-[#E4E8F8] rounded-xl bg-[#F8F9FF]">
            <span className="text-[12px] text-[#9BA5CC]">bidgenius.io/blog/</span>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="flex-1 text-[13px] text-[#1B3FE8] outline-none bg-transparent"
            />
          </div>
        </div>
        <div>
          <label className="text-[13px] font-semibold text-[#0A0F2E] mb-1.5 block">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description for SEO and blog listing..."
            rows={2}
            className="w-full px-4 py-3 text-[13.5px] text-[#0A0F2E] border border-[#E4E8F8] rounded-xl outline-none focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08 transition-all resize-none placeholder:text-[#9BA5CC]"
          />
        </div>
      </div>

      {/* Banner Image */}
      <div className="card p-5">
        <label className="text-[13px] font-semibold text-[#0A0F2E] mb-3 block">Banner Image</label>

        <div className="flex gap-2 mb-3 p-1 bg-[#F1F3FC] rounded-xl w-fit">
          {(['url', 'upload'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setBannerMode(m)}
              className={`px-4 py-1.5 rounded-lg text-[12.5px] font-semibold transition-all ${bannerMode === m ? 'bg-white text-[#1B3FE8] shadow-sm' : 'text-[#9BA5CC]'}`}
            >
              {m === 'url' ? '🔗 URL' : '📤 Upload'}
            </button>
          ))}
        </div>

        {bannerMode === 'url' ? (
          <input
            value={bannerUrl}
            onChange={(e) => setBannerUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full h-[40px] px-4 text-[13px] text-[#0A0F2E] border border-[#E4E8F8] rounded-xl outline-none focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08 transition-all placeholder:text-[#9BA5CC]"
          />
        ) : (
          <label className={`flex items-center justify-center gap-2 h-[80px] border-2 border-dashed border-[#E4E8F8] rounded-xl cursor-pointer hover:border-[#1B3FE8] hover:bg-[#EEF2FF] transition-all ${uploadingBanner ? 'opacity-60' : ''}`}>
            {uploadingBanner ? (
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B3FE8" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
            ) : (
              <>
                <span className="text-[20px]">📤</span>
                <span className="text-[13px] text-[#9BA5CC]">Click to upload banner image</span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleBannerUpload(f) }}
            />
          </label>
        )}

        {bannerUrl && (
          <div className="mt-3 relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bannerUrl} alt="Banner preview" className="w-full h-[180px] object-cover rounded-xl border border-[#E4E8F8]" />
            <button
              type="button"
              onClick={() => setBannerUrl('')}
              className="absolute top-2 right-2 w-7 h-7 bg-white border border-[#E4E8F8] rounded-full flex items-center justify-center text-[#EF4444] hover:bg-red-50 transition-colors"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Content Editor */}
      <div className="card p-5">
        <label className="text-[13px] font-semibold text-[#0A0F2E] mb-3 block">
          Content <span className="text-[#EF4444]">*</span>
        </label>
        <TiptapEditor
          content={content}
          onChange={setContent}
          placeholder="Start writing your blog post... You can paste images directly!"
        />
      </div>

      {/* Meta + Settings */}
      <div className="card p-5 flex flex-col gap-4">
        <p className="text-[13px] font-bold text-[#0A0F2E]">SEO & Settings</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[12px] font-semibold text-[#9BA5CC] mb-1.5 block">Author</label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E] border border-[#E4E8F8] rounded-xl outline-none focus:border-[#1B3FE8] transition-all"
            />
          </div>
          <div>
            <label className="text-[12px] font-semibold text-[#9BA5CC] mb-1.5 block">Tags (comma separated)</label>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="upwork, proposals, freelancing"
              className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E] border border-[#E4E8F8] rounded-xl outline-none focus:border-[#1B3FE8] transition-all placeholder:text-[#9BA5CC]"
            />
          </div>
        </div>

        <div>
          <label className="text-[12px] font-semibold text-[#9BA5CC] mb-1.5 block">Meta Title (SEO)</label>
          <input
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            placeholder="Leave empty to use post title"
            className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E] border border-[#E4E8F8] rounded-xl outline-none focus:border-[#1B3FE8] transition-all placeholder:text-[#9BA5CC]"
          />
          <p className="text-[11px] text-[#9BA5CC] mt-1">{metaTitle.length}/60 characters</p>
        </div>

        <div>
          <label className="text-[12px] font-semibold text-[#9BA5CC] mb-1.5 block">Meta Description (SEO)</label>
          <textarea
            value={metaDesc}
            onChange={(e) => setMetaDesc(e.target.value)}
            placeholder="Brief description for search engines..."
            rows={2}
            className="w-full px-3.5 py-2.5 text-[13px] text-[#0A0F2E] border border-[#E4E8F8] rounded-xl outline-none focus:border-[#1B3FE8] transition-all resize-none placeholder:text-[#9BA5CC]"
          />
          <p className="text-[11px] text-[#9BA5CC] mt-1">{metaDesc.length}/160 characters</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between gap-4 pb-8">
        <button
          type="button"
          onClick={() => router.push('/admin/blogs')}
          className="btn-secondary"
        >
          ← Cancel
        </button>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => handleSave('draft')}
            disabled={isSaving}
            className="btn-secondary disabled:opacity-60"
          >
            {isSaving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            type="button"
            onClick={() => handleSave('published')}
            disabled={isSaving}
            className="btn-primary disabled:opacity-60"
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Publishing...
              </span>
            ) : '🚀 Publish'}
          </button>
        </div>
      </div>
    </div>
  )
}