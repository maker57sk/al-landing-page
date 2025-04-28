import { useId } from 'react'
import clsx from 'clsx'
import Image from 'next/image'

export function Logomark({
  invert = false,
  filled = false,
  ...props
}: React.ComponentPropsWithoutRef<'div'> & {
  invert?: boolean
  filled?: boolean
}) {
  return (
    <div {...props}>
      <Image
        src="/aiml-logo.png"
        alt="AI/ML Logo"
        width={32}
        height={32}
        className={invert ? 'brightness-[100]' : undefined}
      />
    </div>
  )
}

export function Logo({
  className,
  invert = false,
  filled = false,
  ...props
}: React.ComponentPropsWithoutRef<'div'> & {
  invert?: boolean
  filled?: boolean
}) {
  return (
    <div className={className} {...props}>
      <Image
        src="/aiml-logo.png"
        alt="AI/ML Logo"
        width={82}
        height={82}
        style={{ height: 'auto' }}
        className={`'brightness-[100]' inline-block`}
      />
      <span className={`ml-4 inline-block ${invert ? 'text-white' : 'text-black'}`}>
      <p className={clsx(
            'font-display text-2xl font-bold',
            invert ? 'text-white' : 'text-neutral-950'
          )}>
            AIML UAE
          </p>
      </span>
     
    </div>
  )
}
