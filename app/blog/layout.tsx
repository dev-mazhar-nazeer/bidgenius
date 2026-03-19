import MarketingHeader from '@/components/shared/MarketingHeader'

// Blog pages render their own footer:
//   /blog/page.tsx          → imports <BlogFooter />
//   /blog/[slug]/page.tsx   → imports <BlogDetailFooter />

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <MarketingHeader />
      <main style={{ paddingTop: 76 /* header height */ }}>
        {children}
      </main>
    </>
  )
}