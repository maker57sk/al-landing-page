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
        title="Be Part of UAE's AI Revolution, Not Just a Spectator."
        invert
      >
        <p>
        We&aposre not just building technology - we&aposre shaping the future of AI in the Middle East. Our team is writing the playbook for the next decade of innovation..
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <GridList>
          <GridListItem title="Pioneering Spirit" invert>
          Join the architects of UAE&aposs AI future. Our team members 
          aren&apost just witnessing the AI revolution - they&aposre actively shaping it, 
          working on projects that will define the next decade.
          </GridListItem>
          <GridListItem title="Innovation Freedom" invert>
          We&aposve created an environment where breakthrough ideas 
          flourish. Our flexible approach means you can pursue your vision 
          while contributing to projects that are transforming industries.
          </GridListItem>
          <GridListItem title=" Global Impact" invert>
         Your work here doesn&apost just stay in UAE - it reaches globally. 
         We&aposre building solutions that are setting new standards 
         for AI innovation worldwide, and we&aposre just getting started.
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
        Discover how AIML UAE can help your organization 
        harness the power of artificial intelligence.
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
      <SectionIntro
        // eyebrow="Services"
        title="Empowering UAE&aposs AI Revolution through Comprehensive Solutions"
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          We provide cutting-edge AI solutions aligned with UAE&aposs National Strategy
          for Artificial Intelligence 2031, helping organizations transform and innovate.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <div className="mb-16">
          <h2 className="font-display text-3xl font-medium tracking-tight text-neutral-950 mb-8">
            Join UAE&aposs AI Revolution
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
            <ListItem title="AI Knowledge Hub">
              Access comprehensive resources, training programs, and certification
              courses tailored for the UAE market, helping professionals and
              organizations master AI technologies.
            </ListItem>
            <ListItem title="AI Consulting Services">
              Expert guidance for AI strategy development, implementation, and
              optimization, ensuring alignment with UAE&aposs AI regulations and
              business objectives.
            </ListItem>
            <ListItem title="AI Marketplace">
              Connect with verified AI solution providers, explore cutting-edge
              technologies, and find the perfect match for your organization&aposs
              AI needs.
            </ListItem>
            <ListItem title="Investment Facilitation">
              Bridge the gap between innovative AI startups and investors,
              facilitating growth in the UAE&aposs AI ecosystem through strategic
              partnerships and funding opportunities.
            </ListItem>
          </List>
        </div>
      </Container>
    </>
  )
}

export const metadata: Metadata = {
  description:
    'Shaping the future of AI from UAE to the world.',
}

export default async function Home() {
  let caseStudies = (await loadCaseStudies()).slice(0, 3)

  return (
    <>
      <Container className="mt-24 sm:mt-32 md:mt-56">
        <FadeIn className="max-w-3xl">
          <h1 className="font-display text-5xl font-medium tracking-tight [text-wrap:balance] text-neutral-950 sm:text-7xl">
          Shaping the future of AI from UAE to the world.
          </h1>
          <p className="mt-6 text-xl text-neutral-600">
          We&aposre building the foundation for AI revolution, creating tools and platforms that empower businesses to harness the power of artificial intelligence.
          </p>
        </FadeIn>
      </Container>

      <Clients />

      <CaseStudies caseStudies={caseStudies} />

      <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        client={{ name: 'Phobia', logo: logoPhobiaDark }}
      >
       The AIML.AE platform has been instrumental in accelerating our AI initiatives,
        providing access to top talent and innovative solutions that align perfectly
        with UAE&aposs AI strategy and regulatory framework.
      </Testimonial>

      <Services />

      <ContactSection />
    </>
  )
}
