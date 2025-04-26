import Link from 'next/link'

const links = [
  { href: '/about', label: 'About' },
  { href: '/process', label: 'Process' },
  { href: '/assessment', label: 'AI Assessment' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function NavLinks() {
  return (
    <>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm text-neutral-700 transition hover:text-neutral-950"
        >
          {link.label}
        </Link>
      ))}
    </>
  )
} 