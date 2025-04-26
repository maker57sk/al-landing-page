# Supabase Authentication Setup Guide

This guide walks you through setting up authentication in this Next.js application using Supabase.

## 1. Create a Supabase Project

1. Sign up or log in to [Supabase](https://supabase.com)
2. Create a new project
3. Make note of your project URL and anon/public key from the project settings -> API section

## 2. Configure Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

```
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Application URL (for redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Replace the placeholders with your actual Supabase URL and anon key.

## 3. Configure Authentication Providers in Supabase

### Email/Password Authentication

1. Go to your Supabase project dashboard
2. Navigate to Authentication -> Providers
3. Ensure "Email" is enabled
4. Configure your email templates in the "Email Templates" section

### OAuth Providers (Google, Microsoft)

1. Go to your Supabase project dashboard
2. Navigate to Authentication -> Providers
3. Find Google and/or Microsoft Azure in the list
4. Enable them and configure with your OAuth credentials

#### Google OAuth Setup

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" -> "Credentials"
4. Create an "OAuth client ID"
5. Add the following redirect URI: `https://your-supabase-project.supabase.co/auth/v1/callback`
6. Copy the Client ID and Client Secret to Supabase

#### Microsoft OAuth Setup

1. Go to the [Azure Portal](https://portal.azure.com/)
2. Register a new application
3. Set up the redirect URI: `https://your-supabase-project.supabase.co/auth/v1/callback`
4. Create a client secret
5. Copy the Application (client) ID and Client Secret to Supabase

## 4. Customize the Authentication Flow

You can customize the authentication flow by editing the following files:

- `src/contexts/AuthContext.tsx` - Main authentication context
- `src/app/auth/login/page.tsx` - Login page
- `src/app/auth/signup/page.tsx` - Signup page
- `src/app/auth/reset-password/page.tsx` - Password reset request page
- `src/app/auth/update-password/page.tsx` - Update password page
- `src/app/auth/callback/page.tsx` - OAuth callback handler

## 5. Protecting Routes

Use the `ProtectedRoute` component to protect routes that require authentication:

```tsx
import { ProtectedRoute } from '@/components/ProtectedRoute'

export default function ProtectedPage() {
  return (
    <ProtectedRoute>
      {/* Your protected content here */}
    </ProtectedRoute>
  )
}
```

Or use the `useAuth` hook to create your own protected routes:

```tsx
import { useAuth } from '@/contexts/AuthContext'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function CustomProtectedPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, isLoading, router])
  
  if (isLoading || !user) {
    return <LoadingComponent />
  }
  
  return <YourProtectedContent />
}
```

## 6. Testing Authentication

1. Start your development server: `npm run dev`
2. Navigate to `/auth/signup` to create a new account
3. Test logging in at `/auth/login`
4. Test OAuth providers by clicking the respective buttons
5. Test password reset flow from the login page

## 7. Production Considerations

- Update your OAuth redirect URIs when deploying to production
- Set up proper email templates in Supabase for production
- Consider implementing security features like rate limiting and captcha 