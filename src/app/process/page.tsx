
import { type Metadata } from 'next'

import { Blockquote } from '@/components/Blockquote'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { GridPattern } from '@/components/GridPattern'
import { List, ListItem } from '@/components/List'
import { PageIntro } from '@/components/PageIntro'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { TagList, TagListItem } from '@/components/TagList'
import imageLaptop from '@/images/laptop.jpg'
import imageMeeting from '@/images/meeting.jpg'
import imageWhiteboard from '@/images/whiteboard.jpg'

function Section({
  title,
  image,
  children,
}: {
  title: string
  image: React.ComponentPropsWithoutRef<typeof StylizedImage>
  children: React.ReactNode
}) {
  return (
    <Container className="group/section [counter-increment:section]">
      <div className="lg:flex lg:items-center lg:justify-end lg:gap-x-8 lg:group-even/section:justify-start xl:gap-x-20">
        <div className="flex justify-center">
          <FadeIn className="w-[33.75rem] flex-none lg:w-[45rem]">
            <StylizedImage
              {...image}
              sizes="(min-width: 1024px) 41rem, 31rem"
              className="justify-center lg:justify-end lg:group-even/section:justify-start"
            />
          </FadeIn>
        </div>
        <div className="mt-12 lg:mt-0 lg:w-[37rem] lg:flex-none lg:group-even/section:order-first">
          <FadeIn>
            <div
              className="font-display text-base font-semibold before:text-neutral-300 before:content-['/_'] after:text-neutral-950 after:content-[counter(section,decimal-leading-zero)]"
              aria-hidden="true"
            />
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl">
              {title}
            </h2>
            <div className="mt-6">{children}</div>
          </FadeIn>
        </div>
      </div>
    </Container>
  )
}

function Discover() {
  return (
    <Section title="Discover" image={{ src: imageWhiteboard }}>
      <div className="space-y-6 text-base text-neutral-600">
        <p>
          We begin by deeply understanding your{" "}
          <strong className="font-semibold text-neutral-950">AI needs</strong> and
          challenges. Our team works closely with your stakeholders to analyze your
          current processes, data infrastructure, and business objectives.
        </p>
        <p>
          Through comprehensive assessments, we evaluate your data quality,
          existing systems, and identify opportunities where{" "}
          <strong className="font-semibold text-neutral-950">AI solutions</strong>{" "}
          can create the most impact. We examine both technical requirements and
          business constraints to ensure realistic implementation.
        </p>
        <p>
          This discovery phase concludes with a detailed{" "}
          <strong className="font-semibold text-neutral-950">roadmap</strong> that
          outlines potential AI solutions, implementation strategies, and expected
          ROI metrics.
        </p>
      </div>

      <h3 className="mt-12 font-display text-base font-semibold text-neutral-950">
        Included in this phase
      </h3>
      <TagList className="mt-4">
        <TagListItem>Requirements analysis</TagListItem>
        <TagListItem>Data assessment</TagListItem>
        <TagListItem>Technical feasibility study</TagListItem>
        <TagListItem>Stakeholder workshops</TagListItem>
        <TagListItem>ROI projections</TagListItem>
        <TagListItem>Solution architecture</TagListItem>
      </TagList>
    </Section>
  )
}

function Build() {
  return (
    <Section title="Build" image={{ src: imageLaptop, shape: 1 }}>
      <div className="space-y-6 text-base text-neutral-600">
        <p>
          Based on the discovery findings, we develop and implement custom AI
          solutions that align with your specific needs. Our approach combines
          proven AI frameworks with tailored modifications to ensure optimal
          performance for your use case.
        </p>
        <p>
          Each project is assigned a dedicated AI architect who oversees the
          development process and ensures clear communication throughout. We
          believe in an iterative approach, with regular feedback loops to
          refine and optimize the AI models.
        </p>
        <p>
          Our team maintains complete transparency about model performance,
          limitations, and potential improvements. We focus on building
          explainable AI solutions that your team can understand and trust.
        </p>
      </div>

      <Blockquote
        author={{ name: 'Sarah Chen', role: 'CTO of TechForward' }}
        className="mt-12"
      >
        Their expertise in AI implementation and commitment to transparency helped
        us transform our data into actionable insights.
      </Blockquote>
    </Section>
  )
}

function Deliver() {
  return (
    <Section title="Deliver" image={{ src: imageMeeting, shape: 2 }}>
      <div className="space-y-6 text-base text-neutral-600">
        <p>
          We ensure smooth deployment of your AI solution with comprehensive{' '}
          <strong className="font-semibold text-neutral-950">
            testing and validation
          </strong>
          . This includes rigorous performance evaluation and bias testing.
        </p>
        <p>
          Our team provides thorough documentation and{' '}
          <strong className="font-semibold text-neutral-950">training</strong>{' '}
          to your staff, ensuring they understand how to effectively use and
          monitor the AI systems. We believe in building internal capability
          rather than creating dependency.
        </p>
        <p>
          Post-deployment, we offer ongoing{' '}
          <strong className="font-semibold text-neutral-950">
            monitoring and optimization
          </strong>{' '}
          services to ensure your AI solutions continue to perform optimally as
          your data and requirements evolve.
        </p>
      </div>

      <h3 className="mt-12 font-display text-base font-semibold text-neutral-950">
        Included in this phase
      </h3>
      <List className="mt-8">
        <ListItem title="Validation">
          Comprehensive testing across various scenarios to ensure reliability
          and accuracy of AI predictions.
        </ListItem>
        <ListItem title="Integration">
          Seamless integration with your existing systems and workflows, with
          minimal disruption to operations.
        </ListItem>
        <ListItem title="Support">
          Ongoing monitoring, maintenance, and optimization to ensure long-term
          success of your AI implementation.
        </ListItem>
      </List>
    </Section>
  )
}

function Values() {
  return (
    <div className="relative mt-24 pt-24 sm:mt-32 sm:pt-32 lg:mt-40 lg:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[884px] overflow-hidden rounded-t-4xl bg-linear-to-b from-neutral-50">
        <GridPattern
          className="absolute inset-0 h-full w-full fill-neutral-100 stroke-neutral-950/5 [mask-image:linear-gradient(to_bottom_left,white_40%,transparent_50%)]"
          yOffset={-270}
        />
      </div>

      <SectionIntro
        eyebrow="Our values"
        title="Balancing innovation with responsibility"
      >
        <p>
          We believe in harnessing the power of AI while maintaining the highest
          standards of ethics and responsibility. Our approach combines cutting-edge
          technology with practical business value.
        </p>
      </SectionIntro>

      <Container className="mt-24">
        <GridList>
          <GridListItem title="Ethical AI">
            We prioritize responsible AI development, ensuring fairness,
            transparency, and accountability in all our solutions.
          </GridListItem>
          <GridListItem title="Data-Driven">
            Our recommendations and solutions are always backed by thorough
            analysis and empirical evidence.
          </GridListItem>
          <GridListItem title="Collaborative">
            We work closely with your team to ensure knowledge transfer and
            build internal AI capabilities.
          </GridListItem>
          <GridListItem title="Transparent">
            We maintain complete clarity about our AI models' capabilities,
            limitations, and decision-making processes.
          </GridListItem>
          <GridListItem title="Innovative">
            We stay at the forefront of AI advancements while ensuring
            practical and reliable implementations.
          </GridListItem>
          <GridListItem title="Results-Focused">
            Our success is measured by the tangible business value our AI
            solutions deliver to your organization.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'Our Process',
  description:
    'We combine expertise in AI with a structured approach to deliver practical and ethical AI solutions for your business.',
}

export default function Process() {
  return (
    <>
      <PageIntro eyebrow="Our process" title="How we work">
        <p>
          We follow a systematic approach to AI consultation and implementation,
          ensuring that every solution we deliver is practical, ethical, and
          aligned with your business objectives.
        </p>
      </PageIntro>

      <div className="mt-24 space-y-24 [counter-reset:section] sm:mt-32 sm:space-y-32 lg:mt-40 lg:space-y-40">
        <Discover />
        <Build />
        <Deliver />
      </div>

      <Values />

      <ContactSection />
    </>
  )
}
