'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/pagination'
import type { Blog } from '@/app/blog/page'
import BlogFooter from '@/components/blog/BlogFooter'   // ← import karo upar


// ── Tag colors ──
const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  upwork:      { bg: '#EEF2FF', text: '#1B3FE8' },
  fiverr:      { bg: '#E6FBF7', text: '#00856e' },
  pakistan:    { bg: '#FEF9C3', text: '#854D0E' },
  ai:          { bg: '#F3E8FF', text: '#7C3AED' },
  proposals:   { bg: '#FFE4E6', text: '#BE123C' },
  beginners:   { bg: '#ECFDF5', text: '#065F46' },
  freelancing: { bg: '#F0F9FF', text: '#0369A1' },
  skills:      { bg: '#FFF7ED', text: '#C2410C' },
  tips:        { bg: '#F0FDF4', text: '#15803D' },
  income:      { bg: '#FDF4FF', text: '#A21CAF' },
  tools:       { bg: '#FFF1F2', text: '#BE123C' },
  default:     { bg: '#F1F5F9', text: '#475569' },
}

function getTagColor(tag: string) {
  const key = tag.toLowerCase()
  for (const [k, v] of Object.entries(TAG_COLORS)) {
    if (key.includes(k)) return v
  }
  return TAG_COLORS.default
}

const CARD_GRADIENTS = [
  'linear-gradient(135deg, #0A0F2E, #1B3FE8)',
  'linear-gradient(135deg, #065F46, #00D4AA)',
  'linear-gradient(135deg, #7C3AED, #1B3FE8)',
  'linear-gradient(135deg, #BE123C, #F97316)',
  'linear-gradient(135deg, #0369A1, #00D4AA)',
  'linear-gradient(135deg, #854D0E, #F59E0B)',
]

// ── Filter tabs ──
const TABS = [
  { label: 'All',           key: 'all'         },
  { label: 'Upwork',        key: 'upwork'      },
  { label: 'Fiverr',        key: 'fiverr'      },
  { label: '🇵🇰 Pakistan',  key: 'pakistan'    },
  { label: 'AI Tools',      key: 'ai'          },
  { label: 'Proposals',     key: 'proposals'   },
  { label: 'Beginners',     key: 'beginners'   },
  { label: 'Income',        key: 'income'      },
  { label: 'Skills',        key: 'skills'      },
  { label: 'Platforms',     key: 'platforms'   },
  { label: 'Freelancing',   key: 'freelancing' },
]

function matchesTab(blog: Blog, tabKey: string): boolean {
  if (tabKey === 'all') return true
  return blog.tags?.some(t => t.toLowerCase().includes(tabKey)) ?? false
}

// ── Blog card ──
function BlogCard({ blog, index }: { blog: Blog; index: number }) {
  return (
    <Link href={`/blog/${blog.slug}`}>
      <article className="group h-full flex flex-col bg-white border border-[#E4E8F8]
        rounded-2xl overflow-hidden cursor-pointer
        hover:shadow-[0_12px_40px_rgba(27,63,232,0.10)] hover:-translate-y-1
        transition-all duration-200">

        {/* Image / gradient */}
        <div className="relative h-[190px] flex-shrink-0 overflow-hidden">
          {blog.banner_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={blog.banner_url}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center p-5"
              style={{ background: CARD_GRADIENTS[index % CARD_GRADIENTS.length] }}
            >
              <p className="font-[--font-poppins] text-[13px] font-bold text-white text-center leading-snug line-clamp-3">
                {blog.title}
              </p>
            </div>
          )}
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1
            px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full">
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span className="text-[9px] font-semibold text-white">{blog.read_time} min</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {blog.tags?.slice(0, 2).map(tag => {
              const color = getTagColor(tag)
              return (
                <span
                  key={tag}
                  className="text-[10.5px] font-bold px-2.5 py-1 rounded-full capitalize"
                  style={{ background: color.bg, color: color.text }}
                >
                  {tag}
                </span>
              )
            })}
          </div>

          <h3 className="font-[--font-poppins] text-[16px] font-bold text-[#0A0F2E]
            leading-snug mb-2 line-clamp-2 group-hover:text-[#1B3FE8] transition-colors">
            {blog.title}
          </h3>

          <p className="text-[13px] text-[#5A6490] leading-relaxed line-clamp-2 mb-4 flex-1">
            {blog.description}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-[#F1F3FC] mt-auto">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1B3FE8] to-[#00D4AA]
                flex items-center justify-center shrink-0">
                <span className="text-[10px] font-bold text-white">B</span>
              </div>
              <span className="text-[12px] text-[#9BA5CC]">{blog.author}</span>
            </div>
            <span className="text-[12px] font-bold text-[#1B3FE8]
              opacity-0 group-hover:opacity-100 transition-opacity">
              Read →
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

// ── Main component ──
export default function BlogClientPage({ blogs }: { blogs: Blog[] }) {
  const [activeTab, setActiveTab] = useState('all')
  const [visible,   setVisible  ] = useState(true)
  const [displayed, setDisplayed] = useState<Blog[]>(blogs.slice(5))
  const timerRef  = useRef<ReturnType<typeof setTimeout> | null>(null)
  const swiperRef = useRef<SwiperType | null>(null)

  // Featured slides — top 5
  const featured = blogs.slice(0, 5)
  // All rest — skip featured
  const allRest  = blogs.slice(5)

  function handleTabClick(key: string) {
    if (key === activeTab) return
    setVisible(false)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setActiveTab(key)
      const filtered = key === 'all'
        ? allRest
        : allRest.filter(b => matchesTab(b, key))
      setDisplayed(filtered)
      setVisible(true)
    }, 250)
  }

  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden bg-[#0A0F2E]">

        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize:  '32px 32px',
          }}
        />

        {/* Glow blobs */}
        <div
          className="absolute top-[-100px] left-[-60px] w-[350px] h-[350px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #1B3FE8, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-60px] right-[-40px] w-[280px] h-[280px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #00D4AA, transparent 70%)' }}
        />

        <div className="relative max-w-[1200px] mx-auto px-6 py-20 text-center">

          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/8 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#00D4AA] animate-pulse" />
            <span className="text-[11px] font-bold text-white/60 uppercase tracking-[3px]">
              BidGenius Blog
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-[--font-poppins] text-[46px] sm:text-[60px] font-bold text-white
            leading-[1.1] tracking-[-1.5px] mb-5">
            Win More Freelance
            <br />
            <span className="text-[#00D4AA]">Projects & Clients</span>
          </h1>

          <p className="text-[16px] text-white/50 max-w-[520px] mx-auto leading-[1.8] mb-10">
            In-depth guides, proposal templates, and income strategies for
            Upwork, Fiverr, and freelancers worldwide.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-10 flex-wrap">
            {[
              { value: `${blogs.length}+`, label: 'Free Articles'  },
              { value: '20+',              label: 'Topics Covered' },
              { value: '100%',             label: 'Always Free'    },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="font-[--font-poppins] text-[30px] font-bold text-white leading-none">
                  {s.value}
                </p>
                <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured Carousel ── */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 mt-[-44px] mb-16">

        <style>{`
          .blog-swiper .swiper-pagination {
            position: static;
            margin-top: 0;
          }
          .blog-swiper .swiper-pagination-bullet {
            background: #CBD5E1;
            opacity: 1;
            width: 6px;
            height: 6px;
            margin: 0 3px !important;
            transition: all 0.3s ease;
          }
          .blog-swiper .swiper-pagination-bullet-active {
            background: #1B3FE8;
            width: 20px;
            border-radius: 3px;
          }
        `}</style>

        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={0}
            speed={600}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, el: '.custom-pagination' }}
            loop
            onSwiper={(swiper) => { swiperRef.current = swiper }}
            className="blog-swiper rounded-3xl overflow-hidden"
          >
            {featured.map((blog) => (
              <SwiperSlide key={blog.id}>
                <Link href={`/blog/${blog.slug}`}>
                  <div className="group cursor-pointer bg-white border border-[#E4E8F8]
                    rounded-3xl overflow-hidden hover:shadow-[0_20px_60px_rgba(27,63,232,0.12)]
                    transition-shadow duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                      {/* Left: Content */}
                      <div className="p-8 sm:p-10 flex flex-col justify-center min-h-[320px]">
                        <div className="flex items-center gap-3 mb-5 flex-wrap">
                          <span className="text-[11px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider bg-[#EEF2FF] text-[#1B3FE8]">
                            ✦ Featured
                          </span>
                          {blog.tags?.[0] && (
                            <span
                              className="text-[11px] font-semibold px-3 py-1.5 rounded-full capitalize"
                              style={getTagColor(blog.tags[0])}
                            >
                              {blog.tags[0]}
                            </span>
                          )}
                        </div>

                        <h2 className="font-[--font-poppins] text-[26px] sm:text-[32px] font-bold text-[#0A0F2E]
                          leading-tight mb-4 group-hover:text-[#1B3FE8] transition-colors">
                          {blog.title}
                        </h2>

                        <p className="text-[14px] text-[#5A6490] leading-relaxed mb-8 line-clamp-3">
                          {blog.description}
                        </p>

                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1B3FE8] to-[#00D4AA]
                            flex items-center justify-center shrink-0">
                            <span className="text-[11px] font-bold text-white">B</span>
                          </div>
                          <div>
                            <p className="text-[13px] font-semibold text-[#0A0F2E]">{blog.author}</p>
                            <p className="text-[12px] text-[#9BA5CC]">{blog.read_time} min read</p>
                          </div>
                          <div className="ml-auto flex items-center gap-1.5 text-[#1B3FE8] font-bold text-[13px]
                            group-hover:gap-3 transition-all">
                            Read Article
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                              strokeWidth="2.5" strokeLinecap="round">
                              <line x1="5" y1="12" x2="19" y2="12"/>
                              <polyline points="12 5 19 12 12 19"/>
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Right: Image */}
                      <div className="relative h-[240px] lg:h-auto min-h-[300px] overflow-hidden">
                        {blog.banner_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={blog.banner_url}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center p-8"
                            style={{ background: 'linear-gradient(135deg, #0A0F2E, #1B3FE8)' }}
                          >
                            <p className="font-[--font-poppins] text-[18px] font-bold text-white text-center leading-snug">
                              {blog.title}
                            </p>
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* ── Custom controls bar ── */}
          <div className="flex items-center justify-between mt-4 px-1">

            {/* Pagination dots — left */}
            <div className="custom-pagination flex items-center gap-1" />

            {/* Arrows — right, side by side */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="w-8 h-8 flex items-center justify-center rounded-full
                  border border-[#E4E8F8] bg-white text-[#5A6490]
                  hover:bg-[#1B3FE8] hover:border-[#1B3FE8] hover:text-white
                  transition-all duration-200 shadow-sm"
                aria-label="Previous"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
              </button>

              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="w-8 h-8 flex items-center justify-center rounded-full
                  border border-[#E4E8F8] bg-white text-[#5A6490]
                  hover:bg-[#1B3FE8] hover:border-[#1B3FE8] hover:text-white
                  transition-all duration-200 shadow-sm"
                aria-label="Next"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6">

        {/* ── Filter Tabs ── */}
        <div className="mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            {TABS.map(tab => {
              const count = tab.key === 'all'
                ? allRest.length
                : allRest.filter(b => matchesTab(b, tab.key)).length
              if (count === 0 && tab.key !== 'all') return null
              const isActive = activeTab === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => handleTabClick(tab.key)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold
                    border transition-all duration-200 select-none
                    ${isActive
                      ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white shadow-[0_4px_14px_rgba(27,63,232,0.3)]'
                      : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:text-[#1B3FE8] hover:bg-[#EEF2FF]'
                    }
                  `}
                >
                  {tab.label}
                  <span className={`
                    text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center
                    ${isActive ? 'bg-white/20 text-white' : 'bg-[#F1F3FC] text-[#9BA5CC]'}
                  `}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Blog Grid with fade transition ── */}
        <div
          style={{
            opacity:    visible ? 1 : 0,
            transform:  visible ? 'translateY(0px)' : 'translateY(10px)',
            transition: 'opacity 0.25s ease, transform 0.25s ease',
          }}
        >
          {displayed.length === 0 ? (
            <div className="flex flex-col items-center py-20 gap-4">
              <span className="text-[48px]">🔍</span>
              <p className="font-[--font-poppins] text-[18px] font-bold text-[#0A0F2E]">
                No articles in this category yet
              </p>
              <button
                onClick={() => handleTabClick('all')}
                className="btn-primary mt-2"
              >
                View all articles
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-6">
                <h2 className="font-[--font-poppins] text-[20px] font-bold text-[#0A0F2E]">
                  {TABS.find(t => t.key === activeTab)?.label ?? 'All'} Articles
                </h2>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F1F3FC] text-[#9BA5CC]">
                  {displayed.length} posts
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-20">
                {displayed.map((blog, i) => (
                  <BlogCard key={blog.id} blog={blog} index={i} />
                ))}
              </div>
            </>
          )}
        </div>

        {/* ── Bottom CTA ── */}
        <div
          className="mb-20 rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)' }}
        >
          <div className="px-8 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="font-[--font-poppins] text-[28px] sm:text-[34px] font-bold text-white mb-3 leading-tight">
                Ready to win more bids?
              </p>
              <p className="text-[15px] text-white/55 max-w-[420px] leading-relaxed">
                AI-powered proposals in 60 seconds. Used by freelancers on
                Upwork, Fiverr, and 20+ platforms.
              </p>
            </div>
            <Link href="/sign-up">
              <button
                className="h-12 px-8 rounded-xl text-[15px] font-bold text-[#0A0F2E]
                  transition-all hover:scale-105 hover:shadow-lg whitespace-nowrap"
                style={{ background: 'linear-gradient(135deg, #00D4AA, #00C07A)' }}
              >
                Try BidGenius Free →
              </button>
            </Link>
          </div>
        </div>

      </div>
      <BlogFooter />
    </div>
  )
}