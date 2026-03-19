import Link from 'next/link'

export const metadata = {
  title: 'Refund Policy — BidGenius',
  description: 'BidGenius refund policy — simple, fair, and no questions asked within 7 days.',
}

export default function RefundPage() {
  return (
    <div style={{ fontFamily: 'var(--font-jakarta)', background: '#fff', color: '#0A0F2E', minHeight: '100vh' }}>

      {/* ── Header ── */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)',
        padding: '80px 24px 60px',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            color: 'rgba(255,255,255,0.45)', textDecoration: 'none',
            fontSize: 13, marginBottom: 32, transition: 'color 0.15s',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Back to Home
          </Link>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.25)',
            borderRadius: 100, padding: '5px 14px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#00D4AA', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Legal
            </span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 800, color: '#fff', letterSpacing: '-1px', marginBottom: 16, lineHeight: 1.1,
          }}>
            Refund Policy
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>
            Last updated: March 1, 2026
          </p>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 24px 100px' }}>

        {/* The short version */}
        <div style={{
          background: 'linear-gradient(135deg, #E6FAF2, #F0FDF9)',
          border: '1px solid #6EE7B7',
          borderRadius: 16, padding: '24px 28px',
          marginBottom: 52,
          display: 'flex', gap: 18, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12, background: '#00C07A',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, fontSize: 20,
          }}>
            ✅
          </div>
          <div>
            <p style={{
              fontFamily: 'var(--font-poppins)', fontSize: 16, fontWeight: 700,
              color: '#065F46', marginBottom: 6,
            }}>
              The short version
            </p>
            <p style={{ fontSize: 14.5, color: '#047857', lineHeight: 1.75 }}>
              If you are not satisfied within the first <strong>7 days</strong> of any paid
              subscription, email us at{' '}
              <a href="mailto:hello@bidgenius.pro" style={{ color: '#065F46', fontWeight: 600 }}>
                hello@bidgenius.pro
              </a>{' '}
              and we will issue a <strong>full refund — no questions asked</strong>. That is our promise.
            </p>
          </div>
        </div>

        {/* ── Section 1 ── */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 16,
          }}>
            1. Our 7-Day Money-Back Guarantee
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85, marginBottom: 14 }}>
            We stand behind BidGenius with a full 7-day money-back guarantee on all paid plans
            (Pro and Agency). If you subscribe and decide — for any reason — that BidGenius is not
            right for you, simply reach out within seven days of your most recent payment and we
            will refund the full amount charged.
          </p>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85 }}>
            This guarantee exists because we are confident BidGenius will deliver real value to your
            freelance business. We do not want your money if the product does not work for you.
          </p>
        </div>

        <div style={{ height: 1, background: '#E4E8F8', marginBottom: 48 }} />

        {/* ── Section 2 ── */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 16,
          }}>
            2. What Is Eligible for a Refund
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
            {[
              {
                eligible: true,
                text: 'First payment on a new Pro or Agency subscription, within 7 days of the charge date.',
              },
              {
                eligible: true,
                text: 'Monthly renewal charges, if you contact us within 7 days of that specific renewal.',
              },
              {
                eligible: true,
                text: 'Accidental double-charges or billing errors of any kind.',
              },
              {
                eligible: true,
                text: 'Cases where a technical issue on our end prevented you from using the Service.',
              },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', gap: 14, alignItems: 'flex-start',
                padding: '14px 18px',
                background: '#F0FDF9', border: '1px solid #A7F3D0',
                borderRadius: 12,
              }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                  stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round" style={{ marginTop: 1, flexShrink: 0 }}>
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <p style={{ fontSize: 14, color: '#065F46', lineHeight: 1.7, margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: '#E4E8F8', marginBottom: 48 }} />

        {/* ── Section 3 ── */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 16,
          }}>
            3. What Is Not Eligible for a Refund
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85, marginBottom: 18 }}>
            We want to be completely transparent about the situations where refunds do not apply:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              'Requests made more than 7 days after the charge date.',
              'Partial-month refunds after the 7-day window has passed.',
              'Free plan usage — the Free plan has no cost and therefore no refunds apply.',
              'Dissatisfaction with the quality of a specific AI-generated proposal. Results vary based on the brief and context provided.',
              'Situations where you have violated our Terms of Service, including misuse or abuse of the platform.',
              'Refund requests submitted after your account has already been used to generate a substantial volume of proposals (more than 50) in that billing period.',
            ].map((text, i) => (
              <div key={i} style={{
                display: 'flex', gap: 14, alignItems: 'flex-start',
                padding: '14px 18px',
                background: '#FFF7F7', border: '1px solid #FECACA',
                borderRadius: 12,
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" style={{ marginTop: 2, flexShrink: 0 }}>
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                <p style={{ fontSize: 14, color: '#7F1D1D', lineHeight: 1.7, margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: '#E4E8F8', marginBottom: 48 }} />

        {/* ── Section 4 ── */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 16,
          }}>
            4. How to Request a Refund
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85, marginBottom: 24 }}>
            Requesting a refund is simple and takes less than 2 minutes. Follow these steps:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                step: '01',
                title: 'Send an email',
                desc: 'Email hello@bidgenius.pro from the address associated with your BidGenius account.',
              },
              {
                step: '02',
                title: 'Include your details',
                desc: 'Include your full name, the email on your account, and the approximate date of the charge. No other information is needed.',
              },
              {
                step: '03',
                title: 'We confirm within 4 hours',
                desc: 'Our support team will acknowledge your request within 4 business hours and confirm the refund.',
              },
              {
                step: '04',
                title: 'Refund hits your account',
                desc: 'Refunds are processed through Lemon Squeezy back to your original payment method. Depending on your bank, funds typically appear within 5–10 business days.',
              },
            ].map((s, i) => (
              <div key={i} style={{
                display: 'flex', gap: 20, alignItems: 'flex-start',
                padding: '20px 22px', background: '#F8F9FF',
                border: '1px solid #E4E8F8', borderRadius: 14,
              }}>
                <div style={{
                  fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 800,
                  color: '#C7D0F8', flexShrink: 0, lineHeight: 1, minWidth: 34,
                }}>
                  {s.step}
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700, color: '#0A0F2E', marginBottom: 6 }}>
                    {s.title}
                  </p>
                  <p style={{ fontSize: 14, color: '#5A6490', lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: '#E4E8F8', marginBottom: 48 }} />

        {/* ── Section 5 ── */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 16,
          }}>
            5. Subscription Cancellation vs. Refund
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85, marginBottom: 14 }}>
            Cancelling your subscription and requesting a refund are two separate actions. Here is
            how each one works:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              {
                label: 'Cancellation',
                color: '#1B3FE8', bg: '#EEF2FF', border: '#C7D4FB',
                points: [
                  'Stops future billing immediately.',
                  'You keep access to your paid plan until the end of the current billing period.',
                  'No refund is issued for the current period.',
                  'Can be done from Settings → Billing at any time.',
                ],
              },
              {
                label: 'Refund',
                color: '#00856e', bg: '#E6FAF2', border: '#6EE7B7',
                points: [
                  'Returns the amount already charged to your payment method.',
                  'Must be requested within 7 days of the charge.',
                  'Your account will be downgraded to the Free plan.',
                  'Requested by emailing hello@bidgenius.pro.',
                ],
              },
            ].map((col, i) => (
              <div key={i} style={{
                padding: '20px 22px', background: col.bg,
                border: `1px solid ${col.border}`, borderRadius: 14,
              }}>
                <p style={{
                  fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
                  color: col.color, marginBottom: 14,
                }}>
                  {col.label}
                </p>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.points.map((pt, pi) => (
                    <li key={pi} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 14, color: col.color, flexShrink: 0, marginTop: 1 }}>•</span>
                      <span style={{ fontSize: 13, color: '#374151', lineHeight: 1.65 }}>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: '#E4E8F8', marginBottom: 48 }} />

        {/* ── Section 6 ── */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 16,
          }}>
            6. Exceptional Circumstances
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85, marginBottom: 14 }}>
            We understand that life is unpredictable. If you are outside the 7-day window but have
            a genuinely exceptional circumstance — such as a medical emergency, a billing error
            on our end, or a significant service outage that affected your account — please contact
            us anyway.
          </p>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85 }}>
            We review every case individually and we will always try to do right by you. We are a
            small team that genuinely cares about our users, and we will never hide behind a policy
            when common sense says otherwise.
          </p>
        </div>

        <div style={{ height: 1, background: '#E4E8F8', marginBottom: 48 }} />

        {/* ── Section 7 ── */}
        <div style={{ marginBottom: 56 }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 16,
          }}>
            7. Payment Processing
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85, marginBottom: 14 }}>
            All BidGenius payments are processed by{' '}
            <strong style={{ color: '#0A0F2E' }}>Lemon Squeezy</strong>, who acts as the Merchant
            of Record. This means Lemon Squeezy handles the financial transaction, tax collection,
            and — in the event of a refund — the return of funds to your original payment method.
          </p>
          <p style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85 }}>
            Refund timelines are partially dependent on Lemon Squeezy and your bank or card issuer.
            We initiate all approved refunds within one business day. From that point, funds
            typically appear on your statement within <strong style={{ color: '#0A0F2E' }}>5–10
            business days</strong>, though some banks may take up to 14 days.
          </p>
        </div>

        {/* ── CTA block ── */}
        <div style={{
          background: 'linear-gradient(135deg, #0A0F2E, #162060)',
          borderRadius: 20, padding: '36px 36px',
          display: 'flex', flexDirection: 'column' as const, alignItems: 'center',
          textAlign: 'center', gap: 16,
        }}>
          <div style={{ fontSize: 36 }}>💬</div>
          <div>
            <p style={{
              fontFamily: 'var(--font-poppins)', fontSize: 20, fontWeight: 700,
              color: '#fff', marginBottom: 8,
            }}>
              Need a refund or have a question?
            </p>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 400 }}>
              Our support team responds within 4 hours. We are here to help — not to make refunds difficult.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="mailto:hello@bidgenius.pro" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#00D4AA', color: '#0A0F2E', textDecoration: 'none',
              padding: '12px 24px', borderRadius: 10,
              fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
              boxShadow: '0 4px 16px rgba(0,212,170,0.35)',
            }}>
              Email Us →
            </a>
            <Link href="/#contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff', textDecoration: 'none',
              padding: '12px 24px', borderRadius: 10,
              fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 600,
            }}>
              Contact Form
            </Link>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>
            hello@bidgenius.pro · Response within 4 business hours
          </p>
        </div>

        {/* Related links */}
        <div style={{ marginTop: 48, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {[
            { label: '← Back to Home',      href: '/'          },
            { label: 'Privacy Policy',       href: '/privacy'   },
            { label: 'Terms of Service',     href: '/terms'     },
            { label: 'Pricing Plans',        href: '/#pricing'  },
          ].map(l => (
            <Link key={l.label} href={l.href} style={{
              fontSize: 13, color: '#1B3FE8', textDecoration: 'none',
              padding: '7px 14px', border: '1px solid #C7D4FB',
              borderRadius: 8, background: '#EEF2FF',
              transition: 'all 0.15s',
            }}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}