import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Zapier AI Solutions Marketplace | AIML UAE',
  description: 'Browse Zapier AI solutions and integration tools for your workflow automation needs',
}

export default function ZapierSolutionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
    </>
  )
} 