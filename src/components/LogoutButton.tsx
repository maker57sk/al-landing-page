'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

interface LogoutButtonProps {
  className?: string
  variant?: 'primary' | 'secondary'
  children?: React.ReactNode
}

export function LogoutButton({ 
  className = '',
  variant = 'primary',
  children 
}: LogoutButtonProps) {
  const { signOut } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await signOut()
      router.push('/')
    } catch (error) {
      console.error('Error during logout:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const baseStyles = 'inline-flex items-center justify-center rounded-md text-sm font-semibold transition'
  const variantStyles = variant === 'primary'
    ? 'bg-neutral-950 py-2 px-3 text-white hover:bg-neutral-800'
    : 'text-neutral-950 py-1 px-2 hover:bg-neutral-100'

  return (
    <button
      onClick={handleLogout}
      disabled={isLoading}
      className={`${baseStyles} ${variantStyles} ${className} ${isLoading ? 'opacity-70' : ''}`}
    >
      {isLoading ? 'Logging out...' : children || 'Sign Out'}
    </button>
  )
} 