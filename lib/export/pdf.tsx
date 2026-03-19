import { pdf, Document as PDFDocument, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import React from 'react'

const styles = StyleSheet.create({
  page: {
    padding:         48,
    fontFamily:      'Helvetica',
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection:    'row',
    justifyContent:   'space-between',
    alignItems:       'center',
    marginBottom:     32,
    paddingBottom:    16,
    borderBottomWidth: 2,
    borderBottomColor: '#1B3FE8',
  },
  logoText: {
    fontSize:   22,
    fontFamily: 'Helvetica-Bold',
    color:      '#1B3FE8',
  },
  meta: {
    fontSize:  9,
    color:     '#9BA5CC',
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize:          13,
    fontFamily:        'Helvetica-Bold',
    color:             '#0A0F2E',
    marginBottom:      10,
    marginTop:         24,
    paddingBottom:     6,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E8F8',
  },
  body: {
    fontSize:   11,
    color:      '#374151',
    lineHeight: 1.7,
  },
  badge: {
    backgroundColor: '#EEF2FF',
    color:           '#1B3FE8',
    fontSize:        9,
    fontFamily:      'Helvetica-Bold',
    paddingTop:      4,      // ✅ string nahi — alag properties
    paddingBottom:   4,
    paddingLeft:     10,
    paddingRight:    10,
    borderRadius:    20,
    alignSelf:       'flex-start',
    marginBottom:    12,
  },
  emailCard: {
    backgroundColor: '#F8F9FF',
    borderWidth:     1,
    borderColor:     '#E4E8F8',
    borderRadius:    8,
    padding:         14,
    marginBottom:    10,
  },
  emailLabel: {
    fontSize:      9,
    fontFamily:    'Helvetica-Bold',
    color:         '#1B3FE8',
    marginBottom:  4,
    textTransform: 'uppercase',
  },
  emailSubject: {
    fontSize:     11,
    fontFamily:   'Helvetica-Bold',
    color:        '#0A0F2E',
    marginBottom: 6,
  },
  emailBody: {
    fontSize:   10,
    color:      '#5A6490',
    lineHeight: 1.6,
  },
  footer: {
    position:       'absolute',
    bottom:         24,
    left:           48,
    right:          48,
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    borderTopWidth: 1,
    borderTopColor: '#E4E8F8',
    paddingTop:     10,
  },
  footerText: {
    fontSize: 8,
    color:    '#9BA5CC',
  },
})

interface ExportData {
  title:           string
  serviceType:     string
  status:          string
  createdAt:       string
  proposalText:    string
  contractText?:   string
  followupEmails?: Array<{ subject: string; body: string; send_after_days: number }>
}

function ProposalPDF({ data }: { data: ExportData }) {
  return (
    <PDFDocument

    >
      <Page size="A4" style={styles.page}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logoText}>
            Bid<Text style={{ color: '#00D4AA' }}>Genius</Text>
          </Text>
          <View>
            <Text style={styles.meta}>Generated: {data.createdAt}</Text>
            <Text style={styles.meta}>Service: {data.serviceType}</Text>
            <Text style={styles.meta}>Status: {data.status.toUpperCase()}</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={{ fontSize: 18, fontFamily: 'Helvetica-Bold', color: '#0A0F2E', marginBottom: 20 }}>
          {data.title}
        </Text>

        {/* Proposal */}
        <View style={styles.badge}>
          <Text>PROPOSAL</Text>
        </View>
        <Text style={styles.body}>{data.proposalText}</Text>

        {/* Contract */}
        {data.contractText && (
          <View>
            <Text style={styles.sectionTitle}>CONTRACT</Text>
            <Text style={styles.body}>{data.contractText}</Text>
          </View>
        )}

        {/* Follow-ups */}
        {data.followupEmails && data.followupEmails.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>FOLLOW-UP EMAILS</Text>
            {data.followupEmails.map((email, i) => (
              <View key={i} style={styles.emailCard}>
                <Text style={styles.emailLabel}>
                  Email {i + 1} · Day {email.send_after_days}
                </Text>
                <Text style={styles.emailSubject}>{email.subject}</Text>
                <Text style={styles.emailBody}>{email.body}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>BidGenius — AI Proposal Engine</Text>
          <Text style={styles.footerText}>bidgenius.io</Text>
        </View>

      </Page>
    </PDFDocument>
  )
}

// ✅ Direct JSX — no React.createElement needed
export async function generatePDF(data: ExportData): Promise<Blob> {
  const blob = await pdf(<ProposalPDF data={data} />).toBlob()
  return blob
}