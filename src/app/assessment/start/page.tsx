import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import AssessmentForm from './AssessmentForm'

export const metadata = {
  title: 'Free Business Assessment | 5 Minutes to Your AI Roadmap',
  description: 'Complete this 5-minute assessment to receive your free personalized AI implementation roadmap worth AED 5,000',
}

export default function AssessmentStart() {
  return (
    <>
      <PageIntro eyebrow="Free 5-Minute Assessment" title="Unlock Your Business's AI Potential">
        <p>
          Answer a few quick questions about your business to receive your
          personalized AI opportunity report and implementation roadmap.
          This assessment is completely free and takes just 5 minutes to complete.
        </p>
        <div className="mt-4 flex items-center justify-center space-x-4">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 text-sm">100% Free</span>
          </div>
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 text-sm">Takes 5 Minutes</span>
          </div>
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 text-sm">Personalized Results</span>
          </div>
        </div>
      </PageIntro>

      <Container className="mt-16 md:mt-24">
        <FadeIn>
          <AssessmentForm />
        </FadeIn>
      </Container>
    </>
  )
} 