import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Assessment Results | AIML UAE',
  description: 'Your customized AI implementation opportunities and roadmap',
}

export default function AssessmentResultsLayout({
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