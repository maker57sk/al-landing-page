import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Solutions Marketplace | AIML UAE',
  description: 'Explore our curated selection of UAE-compliant AI solutions and service providers that match your business needs.',
}

export default function SolutionsLayout({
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