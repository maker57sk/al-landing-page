import clsx from 'clsx'

function Office({
  name,
  children,
  invert = false,
}: {
  name: string
  children: React.ReactNode
  invert?: boolean
}) {
  return (
    <address
      className={clsx(
        'text-sm not-italic',
        invert ? 'text-neutral-300' : 'text-neutral-600',
      )}
    >
      <strong className={invert ? 'text-white' : 'text-neutral-950'}>
        {name}
      </strong>
      <br />
      {children}
    </address>
  )
}

interface OfficesProps {
  className?: string
}

export function Offices({ className }: OfficesProps) {
  return (
    <div className={className}>
      <div>
        <h4 className="font-display text-base font-semibold text-neutral-950">
          Dubai Office
        </h4>
        <p className="mt-4 text-sm text-neutral-700">
          Dubai Silicon Oasis<br />
          Dubai, UAE
        </p>
      </div>
      <div>
        <h4 className="font-display text-base font-semibold text-neutral-950">
          Abu Dhabi Office
        </h4>
        <p className="mt-4 text-sm text-neutral-700">
          Masdar City<br />
          Abu Dhabi, UAE
        </p>
      </div>
    </div>
  )
}
