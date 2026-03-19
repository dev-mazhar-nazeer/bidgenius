import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy — BidGenius',
  description: 'BidGenius privacy policy — how we collect, use, and protect your data.',
}

const SECTIONS = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us when you create an account, use our services, or contact us for support.

**Account Information:** Your name, email address, and password when you register for BidGenius.

**Usage Data:** Proposals you generate, brand voice samples you upload, job briefs you submit, and interaction logs used to improve our AI models and service quality.

**Payment Information:** We use Lemon Squeezy to process all payments. We never store your full credit card details on our servers. Lemon Squeezy acts as the Merchant of Record for all transactions.

**Technical Data:** Browser type, IP address, device information, and session cookies used for security, fraud prevention, and analytics purposes.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to:

- Provide, maintain, and continuously improve BidGenius services
- Generate AI proposals using the brief and context you provide
- Process transactions and send related payment information
- Send technical notices, product updates, and customer support messages
- Respond to your comments, questions, and support requests
- Monitor usage patterns to improve the overall user experience
- Detect, prevent, and address fraudulent or abusive activity
- Comply with legal obligations and enforce our Terms of Service`,
  },
  {
    title: '3. Data Storage and Security',
    content: `Your data is stored securely using Supabase (PostgreSQL) with row-level security policies enabled. All data is encrypted in transit using TLS/SSL encryption.

We take reasonable and appropriate technical measures to protect your personal information from unauthorized access, use, alteration, or disclosure. However, no method of internet transmission is 100% secure, and we cannot guarantee absolute security.

Brand voice samples and proposals you upload are stored only to provide our service. You can permanently delete your data at any time from the Settings page of your account.`,
  },
  {
    title: '4. Third-Party Services',
    content: `We integrate with the following third-party services to operate BidGenius:

- **Clerk:** Authentication and user account management
- **Supabase:** Database storage and file hosting
- **Groq / OpenAI:** AI model inference for proposal generation
- **Lemon Squeezy:** Payment processing and subscription management (Merchant of Record)
- **Resend:** Transactional email delivery
- **Vercel:** Application hosting and edge function execution

Each of these services maintains its own privacy policy governing how they handle the data shared with them through our integration.`,
  },
  {
    title: '5. Cookies and Tracking',
    content: `We use cookies and similar tracking technologies to:

- Keep you securely logged in to your account between sessions
- Remember your preferences and settings
- Analyze how our service is used to improve it
- Prevent fraud and unauthorized access

You can control or disable cookies through your browser settings. Please note that disabling cookies may limit certain functionality within BidGenius.`,
  },
  {
    title: '6. Your Rights',
    content: `Depending on your location, you may have the following rights regarding your personal data:

- **Access:** Request a copy of the personal data we hold about you
- **Correction:** Request correction of inaccurate or incomplete data
- **Deletion:** Request permanent deletion of your account and all associated data
- **Portability:** Export your data in a machine-readable, portable format
- **Opt-out:** Unsubscribe from non-essential marketing communications at any time

To exercise any of these rights, please email us at privacy@bidgenius.pro and we will respond within 30 days.`,
  },
  {
    title: '7. Data Retention',
    content: `We retain your account data for as long as your account remains active or as needed to provide our services. Proposals and brand voice data are retained to power the features you use.

When you delete your account, we will permanently delete all associated personal data within 30 days of your request, except where we are required to retain certain data for legal, regulatory, or legitimate business purposes.`,
  },
  {
    title: '8. Children\'s Privacy',
    content: `BidGenius is not directed at children under the age of 16. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us at privacy@bidgenius.pro and we will promptly delete that information.`,
  },
  {
    title: '9. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or legal requirements. We will notify you of any significant changes via email or through a prominent notice on our website at least 30 days before the change takes effect. Your continued use of BidGenius after changes are posted constitutes your acceptance of the updated policy.`,
  },
]

export default function PrivacyPage() {
  return (
    <div style={{ fontFamily: 'var(--font-jakarta)', background: '#fff', color: '#0A0F2E', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0A0F2E, #162060)', padding: '80px 24px 60px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
            fontSize: 13, marginBottom: 32,
          }}>
            ← Back to Home
          </Link>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.25)',
            borderRadius: 100, padding: '6px 16px', marginBottom: 20,  width: 'fit-content',
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#00D4AA', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Legal
            </span>
          </div>
          <h1 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 800, color: '#fff', letterSpacing: '-1px', marginBottom: 16,
          }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
            Last updated: March 1, 2026 · Effective immediately
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 24px 100px' }}>

        {/* Summary box */}
        <div style={{
          background: '#EEF2FF', border: '1px solid rgba(27,63,232,0.25)',
          borderRadius: 14, padding: '18px 24px', marginBottom: 48,
        }}>
          <p style={{ fontSize: 14, color: '#1B3FE8', lineHeight: 1.7 }}>
            <strong>Plain English Summary:</strong> We collect only what is necessary to run BidGenius.
            We never sell your data to third parties. Your proposals and brand voice samples belong to you.
            You can delete your account and all data at any time — no questions asked.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {SECTIONS.map((s, i) => (
            <div key={i}>
              <h2 style={{
                fontFamily: 'var(--font-poppins)', fontSize: 20, fontWeight: 700,
                color: '#0A0F2E', marginBottom: 16,
              }}>
                {s.title}
              </h2>
              <div style={{ fontSize: 15, color: '#5A6490', lineHeight: 1.85 }}>
                {s.content.split('\n\n').map((para, pi) => (
                  <p key={pi} style={{ marginBottom: 16 }}
                    dangerouslySetInnerHTML={{
                      __html: para
                        .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#0A0F2E">$1</strong>')
                        .replace(/^- /gm, '&nbsp;&nbsp;• ')
                        .replace(/\n/g, '<br/>')
                    }}
                  />
                ))}
              </div>
              {i < SECTIONS.length - 1 && (
                <div style={{ height: 1, background: '#E4E8F8', marginTop: 8 }} />
              )}
            </div>
          ))}
        </div>

        {/* Contact block */}
        <div style={{
          background: '#F8F9FF', borderRadius: 16, padding: '28px 32px', marginTop: 56,
          border: '1px solid #E4E8F8',
        }}>
          <h3 style={{ fontFamily: 'var(--font-poppins)', fontSize: 17, fontWeight: 700, color: '#0A0F2E', marginBottom: 8 }}>
            Questions about your privacy?
          </h3>
          <p style={{ fontSize: 14, color: '#5A6490', lineHeight: 1.7, marginBottom: 16 }}>
            Email us at <strong style={{ color: '#1B3FE8' }}>privacy@bidgenius.pro</strong> —
            we respond within 24 hours and take every privacy concern seriously.
          </p>
          <Link href="/#contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#1B3FE8', color: '#fff', textDecoration: 'none',
            padding: '10px 20px', borderRadius: 8,
            fontFamily: 'var(--font-poppins)', fontSize: 13, fontWeight: 600,
          }}>
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}