import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { GridList, GridListItem } from '@/components/GridList'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { Testimonial } from '@/components/Testimonial'
import { Button } from '@/components/Button'
import logoBrightPath from '@/images/clients/bright-path/logo-light.svg'
import logoFamilyFund from '@/images/clients/family-fund/logo-light.svg'
import logoGreenLife from '@/images/clients/green-life/logo-light.svg'
import logoHomeWork from '@/images/clients/home-work/logo-light.svg'
import logoMailSmirk from '@/images/clients/mail-smirk/logo-light.svg'
import logoNorthAdventures from '@/images/clients/north-adventures/logo-light.svg'
import logoPhobiaDark from '@/images/clients/phobia/logo-dark.svg'
import logoPhobiaLight from '@/images/clients/phobia/logo-light.svg'
import logoUnseal from '@/images/clients/unseal/logo-light.svg'
import imageLaptop from '@/images/laptop.jpg'
import { type CaseStudy, type MDXEntry, loadCaseStudies } from '@/lib/mdx'
import { PulsatingButton } from "@/components/magicui/pulsating-button";
import { AnimatedList } from "@/components/magicui/animated-list";
import { ShineBorder } from "../components/magicui/shine-border";
import { AuroraText } from "@/components/magicui/aurora-text";
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text";



const clients = [
  ['Technology Innovation Institute', logoPhobiaLight],
  ['AI71', logoFamilyFund],
  ['Suffescom Solutions', logoUnseal],
  ['ELEKS', logoMailSmirk],
  ['Microsoft UAE', logoHomeWork],
  ['BlackRock UAE', logoGreenLife],
  ['Abu Dhabi Investment Office', logoBrightPath],
  ['Dubai Future Foundation', logoNorthAdventures],
]

function Clients() {
  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-20 sm:mt-32 sm:py-32 lg:mt-56">
      <SectionIntro
        eyebrow="Join Our Vision"
        title="Be Part of UAE&apos;s AI Revolution, Not Just a Spectator."
        invert
      >
        <p>
        We&apos;re not just building technology - we&apos;re shaping the future of AI in the Middle East. Our team is writing the playbook for the next decade of innovation.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <GridList>
          <GridListItem title="Pioneering Spirit" invert>
          Join the architects of UAE&apos;s AI future. Our team members 
          aren&apos;t just witnessing the AI revolution - they&apos;re actively shaping it, 
          working on projects that will define the next decade.
          </GridListItem>
          <GridListItem title="Innovation Freedom" invert>
          We&apos;ve created an environment where breakthrough ideas 
          flourish. Our flexible approach means you can pursue your vision 
          while contributing to projects that are transforming industries.
          </GridListItem>
          <GridListItem title="Global Impact" invert>
         Your work here doesn&apos;t just stay in UAE - it reaches globally. 
         We&apos;re building solutions that are setting new standards 
         for AI innovation worldwide, and we&apos;re just getting started.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

function CaseStudies({
  caseStudies,
}: {
  caseStudies: Array<MDXEntry<CaseStudy>>
}) {
  return (
    <>
      <SectionIntro
        title="Transforming Business Through AI"
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
        Discover how we can help your organization 
        harness the power of AI.Using cutting-edge tools 
        and platforms that <AuroraText>empower businesses</AuroraText>. 
        We're building the foundation for AI revolution.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <FadeInStagger className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <FadeIn key={caseStudy.href} className="flex">
              <article className="relative flex w-full flex-col rounded-3xl p-6 ring-1 ring-neutral-950/5 transition hover:bg-neutral-50 sm:p-8">
                <h3>
                  <Link href={caseStudy.href}>
                    <span className="absolute inset-0 rounded-3xl" />
                    <Image
                      src={caseStudy.logo}
                      alt={caseStudy.client}
                      className="h-16 w-16"
                      unoptimized
                    />
                  </Link>
                </h3>
                <p className="mt-6 flex gap-x-2 text-sm text-neutral-950">
                
                </p>
                <p className="mt-6 font-display text-2xl font-semibold text-neutral-950">
                  {caseStudy.title}
                </p>
                <p className="mt-4 text-base text-neutral-600">
                  {caseStudy.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </>
  )
}

function Services() {
  return (
    <>
      {/* <SectionIntro
        // eyebrow="Services"
        title={<>Shaping the <AuroraText>future of AI</AuroraText> from UAE to the world.</>}
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          We&apos;re building the foundation for AI revolution, creating tools and platforms that empower businesses to harness the power of artificial intelligence.
        </p>
      </SectionIntro> */}
      <Container className="mt-16">
        <div className="mb-16">
          <h2 className="font-display text-3xl font-medium tracking-tight text-neutral-950 mb-8">
            Join UAE&apos;s AI Revolution
          </h2>
          <p className="text-neutral-600 mb-8">
            The United Arab Emirates is rapidly becoming a global leader in artificial intelligence, 
            with significant investments and ambitious national strategies driving growth.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="font-display text-3xl font-medium text-neutral-950">$3.47B</div>
              <div className="text-sm text-neutral-600">UAE AI Market Size (2023)</div>
            </div>
            <div>
              <div className="font-display text-3xl font-medium text-neutral-950">$46.33B</div>
              <div className="text-sm text-neutral-600">Projected Market Size (2030)</div>
            </div>
            <div>
              <div className="font-display text-3xl font-medium text-neutral-950">43.9%</div>
              <div className="text-sm text-neutral-600">Annual Growth Rate (CAGR)</div>
            </div>
            <div>
              <div className="font-display text-3xl font-medium text-neutral-950">14%</div>
              <div className="text-sm text-neutral-600">Expected Contribution to UAE GDP by 2030</div>
            </div>
          </div>
        </div>
        <div className="lg:flex lg:items-center lg:justify-end">
          <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
            <FadeIn className="w-[33.75rem] flex-none lg:w-[45rem]">
              <StylizedImage
                src={imageLaptop}
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-[33rem] lg:pl-4">
            <ListItem title="Free AI Business Assessment">
              Discover your AI potential in just 5 minutes. Our free assessment tool
              analyzes your business profile to identify high-impact, revenue-generating
              AI opportunities with detailed ROI projections.
              <div className="mt-2">
                <Link href="/assessment">
                  <span className="text-sm font-semibold text-neutral-950 transition hover:text-neutral-700">
                  <AnimatedGradientText>Get Your Free Assessment →
                  </AnimatedGradientText>
                  </span>
                </Link>
              </div>
            </ListItem>
            <ListItem title="AI Knowledge Hub">
              Access comprehensive resources, training programs, and certification
              courses tailored for the UAE market, helping professionals and
              organizations master AI technologies.
            </ListItem>
            <ListItem title="AI Marketplace">
              Connect with verified AI solution providers, explore cutting-edge
              technologies, and find the perfect match for your organization&apos;s
              AI needs.
              <div className="mt-2">
                <Link href="/assessment/solutions">
                  <span className="text-sm font-semibold text-neutral-950 transition hover:text-neutral-700">
                  <AnimatedGradientText>Browse Solutions →
                  </AnimatedGradientText>
                  </span>
                </Link>
              </div>
            </ListItem>
            <ListItem title="AI Consulting Services">
              Expert guidance for AI strategy development, implementation, and
              optimization, ensuring alignment with UAE&apos;s AI regulations and
              business objectives.
            </ListItem>
          </List>
        </div>
      </Container>
    </>
  )
}

function AiAssessmentSection() {
  return (
    <div className="mt-24 sm:mt-32 lg:mt-40 bg-neutral-50 py-20 rounded-3xl">
      <Container>
        <div className="lg:flex lg:items-center lg:gap-16">
          <div className="lg:w-1/2">
            <FadeIn>
              <div className="mb-4 inline-block rounded-full bg-neutral-950 px-4 py-1.5">
                <span className="text-sm font-medium uppercase tracking-wider text-white">100% Free</span>
              </div>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-neutral-950">
                Unlock Your AI Potential with Our Free Assessment
              </h2>
              <p className="mt-4 text-lg text-neutral-600">
                In just 5 minutes, discover exactly how AI can transform your business. 
                Get an instant, personalized roadmap worth AED 5,000 - completely free, no strings attached.
              </p>
              <ul className="mt-8 space-y-3">
                <li className="flex items-center">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-neutral-950 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="ml-3 text-neutral-700">Identify 3+ high-ROI AI opportunities for your business</span>
                </li>
                <li className="flex items-center">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-neutral-950 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="ml-3 text-neutral-700">Receive a step-by-step implementation plan with timelines</span>
                </li>
                <li className="flex items-center">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-neutral-950 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="ml-3 text-neutral-700">Access UAE-specific AI solutions tailored to your industry</span>
                </li>
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/assessment">
                <PulsatingButton>Start Free Assessment Now</PulsatingButton>
                  {/* <Button>Start Free Assessment Now</Button> */}
                </Link>
                <Link href="/assessment/solutions">
                  <Button invert>Explore AI Solutions</Button>
                </Link>
              </div>
              <p className="mt-4 text-sm text-neutral-600">
                <span className="italic">No credit card or commitment required. Over 500+ businesses assessed.</span>
              </p>
            </FadeIn>
          </div>
          <div className="mt-10 lg:mt-0 lg:w-1/2">
            <FadeIn>
       
              <div className="rounded-3xl bg-white shadow-lg p-6 lg:p-8 relative h-[500px] w-full overflow-hidden">
              <ShineBorder/>

                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-neutral-950 text-white">
                    
                      <span className="text-lg font-semibold">1</span>
                    

                
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-neutral-950">
                        5-Minute Questionnaire
                      </h3>
                      <p className="text-neutral-600">
                        Quick questions about your business needs and challenges
                      </p>
                  
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-neutral-950 text-white">
                      <span className="text-lg font-semibold">2</span>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-neutral-950">
                        Instant AI Analysis
                      </h3>
                      <p className="text-neutral-600">
                        Our AI engine immediately processes your data
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-neutral-950 text-white">
                      <span className="text-lg font-semibold">3</span>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-neutral-950">
                        Personalized AI Roadmap
                      </h3>
                      <p className="text-neutral-600">
                        Get tailored AI recommendations with ROI estimates
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-neutral-950 text-white">
                      <span className="text-lg font-semibold">4</span>
                      
                    </div>
                   
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-neutral-950">
                        Implementation Guide
                      </h3>
                      <p className="text-neutral-600">
                        Access a ready-to-use plan and UAE-specific solutions
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </div>
  )
}

export const metadata: Metadata = {
  description:
    'Shaping the future of AI from UAE to the world.',
}

export default function Home() {
  return (
    <>
      <Container className="mt-24 sm:mt-32 md:mt-56">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl font-medium tracking-tight text-neutral-950 [text-wrap:balance] sm:text-7xl">
          Shaping the <AuroraText>future of AI</AuroraText> from UAE to the world.
          </h1>
          {/* <p className="mt-6 text-xl text-neutral-600">
          We&apos;re building the foundation for AI revolution, creating tools and platforms that empower businesses to harness the power of artificial intelligence.
          </p> */}
          <div className="mt-8 flex gap-4">
            <Link href="/assessment">
              <PulsatingButton>FREE AI Business Assessment</PulsatingButton>
              {/* <Button>FREE AI Business Assessment</Button> */}
            </Link>
            {/* <Link href="/contact">
              <Button invert>Contact Us</Button>
            </Link> */}
          </div>
        </div>
      </Container>

      <Clients />

      <AiAssessmentSection />

      <CaseStudies caseStudies={[]} />

      {/* <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        client={{ name: 'Phobia', logo: logoPhobiaDark }}
      >
       The AIML.AE platform has been instrumental in accelerating our AI initiatives,
        providing access to top talent and innovative solutions that align perfectly
        with UAE&apos;s AI strategy and regulatory framework.
      </Testimonial> */}

      <Services />

      <ContactSection />
    </>
  )
}
