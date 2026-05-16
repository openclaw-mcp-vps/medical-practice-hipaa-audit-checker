import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HIPAA Audit Checker — Compliance for Medical Practices',
  description: 'Audit your medical practice for HIPAA compliance gaps. Scan workflows, identify violations, and get actionable remediation plans.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ff146715-54a3-4595-a184-90faba5733fb"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
