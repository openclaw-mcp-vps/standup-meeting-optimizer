import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Standup Meeting Optimizer — AI-Powered Daily Standup Insights',
  description: 'Analyze standup transcripts to identify blockers, suggest pairing opportunities, and track team velocity with AI.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="85224828-dd69-48a9-8451-a0f992e410d9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
