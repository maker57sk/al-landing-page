import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Metadata } from 'next'
import { AssessmentContent } from './AssessmentContent'

export const metadata: Metadata = {
  title: 'Free AI Business Assessment | AIML UAE',
  description: 'Get a personalized AI roadmap for your business in just 5 minutes with our free assessment tool. No strings attached.',
}

export default function AssessmentPage() {
  return (
    <Container className="mt-24 sm:mt-32 md:mt-40">
      <FadeIn>
        <AssessmentContent />
      </FadeIn>
    </Container>
  )
} 