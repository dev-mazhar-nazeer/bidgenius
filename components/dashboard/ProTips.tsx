import Link from 'next/link'

const tips = [
  { emoji: '💡', text: 'Add client URL for', bold: '3x better personalization' },
  { emoji: '🎯', text: 'Train brand voice to', bold: 'sound more human'         },
  { emoji: '📧', text: 'Send follow-ups within', bold: '48 hours'               },
]

export default function ProTips() {
  return (
    <div className="rounded-xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)' }}>

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
        <div>
          <p className="font-[--font-poppins] text-[15px] font-bold text-white">Pro Tips ⚡</p>
          <p className="text-[12px] text-white/40 mt-0.5">Boost your win rate</p>
        </div>
      </div>

      {/* Tips */}
      <div className="p-5 flex flex-col gap-4">
        {tips.map((t, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/[0.08] flex items-center justify-center shrink-0 text-[14px]">
              {t.emoji}
            </div>
            <p className="text-[13px] text-white/70 leading-relaxed pt-1">
              {t.text} <strong className="text-white font-semibold">{t.bold}</strong>
            </p>
          </div>
        ))}

        <Link href="/settings" className="block mt-1">
          <button className="btn-accent w-full justify-center text-[13px] h-10">
            Upgrade for More Tips →
          </button>
        </Link>
      </div>
    </div>
  )
}