import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import Link from 'next/link'

export const metadata = {
  title: 'Free AI Business Assessment | AIML UAE',
  description: 'Get a free personalized AI implementation roadmap worth AED 5,000 in just 5 minutes',
}

export default function Assessment() {
  return (
    <>
      <PageIntro eyebrow="100% Free Assessment" title="Discover Your Business's AI Potential in 5 Minutes">
        <p>
          Our free assessment tool analyzes your business profile to
          identify high-impact AI opportunities with potential ROI. Get
          a personalized implementation roadmap worth AED 5,000 - at no cost.
        </p>
        <div className="mt-10 max-w-2xl space-y-6 text-base">
          <p>
            <Link href="/assessment/start">
              <Button>Start Free Assessment Now</Button>
            </Link>
            <span className="ml-4 text-sm text-neutral-600 italic">No credit card required. Takes only 5 minutes.</span>
          </p>
        </div>
      </PageIntro>

      <Container className="mt-16 md:mt-24">
        <FadeIn>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="bg-neutral-950 p-8 text-white rounded-lg">
              <h3 className="text-xl font-semibold mb-3">AI Opportunity Scanner</h3>
              <p>Get 3+ tailored AI opportunities with ROI estimates specific to your business needs</p>
            </div>
            <div className="bg-neutral-950 p-8 text-white rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Implementation Roadmaps</h3>
              <p>Receive a step-by-step action plan with timelines, resources, and risk assessment</p>
            </div>
            <div className="bg-neutral-950 p-8 text-white rounded-lg">
              <h3 className="text-xl font-semibold mb-3">UAE-Specific Solutions</h3>
              <p>Connect with pre-vetted AI providers that comply with UAE regulations and requirements</p>
            </div>
          </div>
        </FadeIn>
      </Container>

      <Container className="mt-16 md:mt-24">
        <FadeIn>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-semibold mb-8">How It Works</h2>
            
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="relative">
                <div className="absolute -left-3 -top-3 h-8 w-8 rounded-full bg-neutral-950 text-white flex items-center justify-center">1</div>
                <div className="rounded-lg border border-neutral-200 p-5 shadow-sm">
                  <h3 className="text-lg font-semibold mb-2">5-Min Questionnaire</h3>
                  <p className="text-sm text-neutral-600">Answer simple questions about your industry, size, and business goals</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-3 -top-3 h-8 w-8 rounded-full bg-neutral-950 text-white flex items-center justify-center">2</div>
                <div className="rounded-lg border border-neutral-200 p-5 shadow-sm">
                  <h3 className="text-lg font-semibold mb-2">Instant Analysis</h3>
                  <p className="text-sm text-neutral-600">Our AI immediately processes your data to identify opportunities</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-3 -top-3 h-8 w-8 rounded-full bg-neutral-950 text-white flex items-center justify-center">3</div>
                <div className="rounded-lg border border-neutral-200 p-5 shadow-sm">
                  <h3 className="text-lg font-semibold mb-2">Tailored Recommendations</h3>
                  <p className="text-sm text-neutral-600">Get personalized AI solutions with ROI projections and implementation steps</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-3 -top-3 h-8 w-8 rounded-full bg-neutral-950 text-white flex items-center justify-center">4</div>
                <div className="rounded-lg border border-neutral-200 p-5 shadow-sm">
                  <h3 className="text-lg font-semibold mb-2">Ready-to-Use Roadmap</h3>
                  <p className="text-sm text-neutral-600">Download your custom plan and connect with UAE-compliant solutions</p>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-neutral-50 p-6 rounded-lg">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-lg font-semibold">What our users are saying</h3>
                  <p className="text-neutral-600 mt-1">"The assessment identified AI opportunities we hadn't even considered, with a potential 30% revenue increase." - Mohammed A., Finance Director</p>
                </div>
                <Link href="/assessment/start">
                  <Button>Get Your Free Assessment</Button>
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </>
  )
} 