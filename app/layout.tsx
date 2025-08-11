import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vend5 - AI-driven Enterprise Data Solution',
  description: 'Pioneering enterprise data intelligence for the next generation. Transforming the way enterprises collect, process, and leverage data with the power of AI.',
  keywords: 'AI, enterprise data, machine learning, data analytics, business intelligence, automation',
  authors: [{ name: 'Vend5 Team' }],
  openGraph: {
    title: 'Vend5 - AI-driven Enterprise Data Solution',
    description: 'Pioneering enterprise data intelligence for the next generation.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
} 