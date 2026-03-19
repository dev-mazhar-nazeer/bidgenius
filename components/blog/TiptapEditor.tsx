'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import Underline from '@tiptap/extension-underline'
import Highlight from '@tiptap/extension-highlight'
import { useCallback } from 'react'

interface TiptapEditorProps {
  content:   string
  onChange:  (html: string) => void
  placeholder?: string
}

const ToolbarButton = ({
  onClick, active, title, children,
}: {
  onClick: () => void
  active?: boolean
  title:   string
  children: React.ReactNode
}) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    className={`
      w-8 h-8 flex items-center justify-center rounded-lg text-[13px] transition-all
      ${active
        ? 'bg-[#1B3FE8] text-white'
        : 'text-[#5A6490] hover:bg-[#EEF2FF] hover:text-[#1B3FE8]'
      }
    `}
  >
    {children}
  </button>
)

export default function TiptapEditor({ content, onChange, placeholder }: TiptapEditorProps) {
  const editor = useEditor({
      immediatelyRender: false,  // ✅ yeh line add karo

    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Image.configure({
        inline:   false,
        allowBase64: true,
      }),
      Link.configure({
        openOnClick:       false,
        HTMLAttributes: { class: 'text-[#1B3FE8] underline' },
      }),
      Placeholder.configure({
        placeholder: placeholder ?? 'Start writing your blog post...',
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Underline,
      Highlight.configure({ multicolor: false }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      handleDrop: (view, event) => {
        const files = event.dataTransfer?.files
        if (files && files[0]?.type.startsWith('image/')) {
          handleImageUpload(files[0])
          return true
        }
        return false
      },
      handlePaste: (view, event) => {
        const items = event.clipboardData?.items
        if (items) {
          for (const item of Array.from(items)) {
            if (item.type.startsWith('image/')) {
              const file = item.getAsFile()
              if (file) {
                handleImageUpload(file)
                return true
              }
            }
          }
        }
        return false
      },
    },
  })

  const handleImageUpload = useCallback(async (file: File) => {
    if (!editor) return

    // Show placeholder
    const placeholderUrl = URL.createObjectURL(file)
    editor.chain().focus().setImage({ src: placeholderUrl, alt: 'Uploading...' }).run()

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload/image', {
        method: 'POST',
        body:   formData,
      })

      if (!res.ok) throw new Error('Upload failed')

      const { url } = await res.json()

      // Replace placeholder with real URL
      editor.view.state.doc.descendants((node, pos) => {
        if (node.type.name === 'image' && node.attrs.src === placeholderUrl) {
          editor.chain()
            .setNodeSelection(pos)
            .setImage({ src: url, alt: file.name })
            .run()
        }
      })

    } catch (err) {
      console.error('Image upload failed:', err)
    }
  }, [editor])

  const addImage = useCallback(() => {
    const url = window.prompt('Image URL:')
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }, [editor])

  const setLink = useCallback(() => {
    const url = window.prompt('URL:')
    if (url && editor) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }
  }, [editor])

  if (!editor) return null

  return (
    <div className="border border-[#E4E8F8] rounded-xl overflow-hidden focus-within:border-[#1B3FE8] focus-within:ring-[3px] focus-within:ring-[#1B3FE8]/08 transition-all">

      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-3 py-2 border-b border-[#E4E8F8] bg-[#F8F9FF] flex-wrap">

        {/* History */}
        <ToolbarButton onClick={() => editor.chain().focus().undo().run()} title="Undo">↩</ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().redo().run()} title="Redo">↪</ToolbarButton>

        <div className="w-px h-6 bg-[#E4E8F8] mx-1" />

        {/* Headings */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          active={editor.isActive('heading', { level: 1 })}
          title="Heading 1"
        >H1</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive('heading', { level: 2 })}
          title="Heading 2"
        >H2</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          active={editor.isActive('heading', { level: 3 })}
          title="Heading 3"
        >H3</ToolbarButton>

        <div className="w-px h-6 bg-[#E4E8F8] mx-1" />

        {/* Formatting */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive('bold')}
          title="Bold"
        ><strong>B</strong></ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive('italic')}
          title="Italic"
        ><em>I</em></ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive('underline')}
          title="Underline"
        ><u>U</u></ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          active={editor.isActive('highlight')}
          title="Highlight"
        >▌</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleCode().run()}
          active={editor.isActive('code')}
          title="Inline Code"
        >`</ToolbarButton>

        <div className="w-px h-6 bg-[#E4E8F8] mx-1" />

        {/* Lists */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive('bulletList')}
          title="Bullet List"
        >•</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive('orderedList')}
          title="Numbered List"
        >1.</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive('blockquote')}
          title="Blockquote"
        >"</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          active={editor.isActive('codeBlock')}
          title="Code Block"
        >{'</>'}</ToolbarButton>

        <div className="w-px h-6 bg-[#E4E8F8] mx-1" />

        {/* Alignment */}
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          active={editor.isActive({ textAlign: 'left' })}
          title="Align Left"
        >⬅</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          active={editor.isActive({ textAlign: 'center' })}
          title="Center"
        >☰</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          active={editor.isActive({ textAlign: 'right' })}
          title="Align Right"
        >➡</ToolbarButton>

        <div className="w-px h-6 bg-[#E4E8F8] mx-1" />

        {/* Link + Image */}
        <ToolbarButton
          onClick={setLink}
          active={editor.isActive('link')}
          title="Add Link"
        >🔗</ToolbarButton>
        <ToolbarButton onClick={addImage} title="Add Image from URL">🖼️</ToolbarButton>

        {/* Image upload */}
        <label className="w-8 h-8 flex items-center justify-center rounded-lg text-[13px] transition-all text-[#5A6490] hover:bg-[#EEF2FF] hover:text-[#1B3FE8] cursor-pointer" title="Upload Image">
          📤
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleImageUpload(file)
            }}
          />
        </label>

        <div className="w-px h-6 bg-[#E4E8F8] mx-1" />

        <ToolbarButton
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          title="Divider"
        >—</ToolbarButton>
      </div>

      {/* Editor content */}
      <EditorContent
        editor={editor}
        className="min-h-[400px] px-6 py-5 prose prose-sm max-w-none
          [&_.ProseMirror]:outline-none
          [&_.ProseMirror_h1]:text-[28px] [&_.ProseMirror_h1]:font-bold [&_.ProseMirror_h1]:text-[#0A0F2E] [&_.ProseMirror_h1]:mt-6 [&_.ProseMirror_h1]:mb-3
          [&_.ProseMirror_h2]:text-[22px] [&_.ProseMirror_h2]:font-bold [&_.ProseMirror_h2]:text-[#0A0F2E] [&_.ProseMirror_h2]:mt-5 [&_.ProseMirror_h2]:mb-2
          [&_.ProseMirror_h3]:text-[18px] [&_.ProseMirror_h3]:font-bold [&_.ProseMirror_h3]:text-[#0A0F2E] [&_.ProseMirror_h3]:mt-4 [&_.ProseMirror_h3]:mb-2
          [&_.ProseMirror_p]:text-[15px] [&_.ProseMirror_p]:text-[#374151] [&_.ProseMirror_p]:leading-[1.8] [&_.ProseMirror_p]:mb-4
          [&_.ProseMirror_ul]:list-disc [&_.ProseMirror_ul]:pl-6 [&_.ProseMirror_ul]:mb-4
          [&_.ProseMirror_ol]:list-decimal [&_.ProseMirror_ol]:pl-6 [&_.ProseMirror_ol]:mb-4
          [&_.ProseMirror_li]:mb-1 [&_.ProseMirror_li]:text-[15px] [&_.ProseMirror_li]:text-[#374151]
          [&_.ProseMirror_blockquote]:border-l-4 [&_.ProseMirror_blockquote]:border-[#1B3FE8] [&_.ProseMirror_blockquote]:pl-4 [&_.ProseMirror_blockquote]:italic [&_.ProseMirror_blockquote]:text-[#5A6490] [&_.ProseMirror_blockquote]:my-4
          [&_.ProseMirror_code]:bg-[#F1F3FC] [&_.ProseMirror_code]:text-[#1B3FE8] [&_.ProseMirror_code]:px-1.5 [&_.ProseMirror_code]:py-0.5 [&_.ProseMirror_code]:rounded [&_.ProseMirror_code]:text-[13px]
          [&_.ProseMirror_pre]:bg-[#0A0F2E] [&_.ProseMirror_pre]:text-[#A8D8EA] [&_.ProseMirror_pre]:p-4 [&_.ProseMirror_pre]:rounded-xl [&_.ProseMirror_pre]:my-4 [&_.ProseMirror_pre]:overflow-x-auto
          [&_.ProseMirror_img]:rounded-xl [&_.ProseMirror_img]:my-4 [&_.ProseMirror_img]:max-w-full
          [&_.ProseMirror_a]:text-[#1B3FE8] [&_.ProseMirror_a]:underline
          [&_.ProseMirror_hr]:border-[#E4E8F8] [&_.ProseMirror_hr]:my-6
          [&_.ProseMirror_.is-empty::before]:content-[attr(data-placeholder)] [&_.ProseMirror_.is-empty::before]:text-[#9BA5CC] [&_.ProseMirror_.is-empty::before]:pointer-events-none [&_.ProseMirror_.is-empty::before]:float-left [&_.ProseMirror_.is-empty::before]:h-0
        "
      />

      {/* Word count */}
      <div className="px-4 py-2 border-t border-[#E4E8F8] bg-[#F8F9FF] flex justify-between items-center">
        <span className="text-[11px] text-[#9BA5CC]">
          {editor.storage.characterCount?.characters?.() ?? 0} characters ·{' '}
          {editor.storage.characterCount?.words?.() ?? 0} words
        </span>
        <span className="text-[11px] text-[#9BA5CC]">
          Paste images directly · Ctrl+Z to undo
        </span>
      </div>
    </div>
  )
}