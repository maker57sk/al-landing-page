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

# Supabase Profile Integration Setup

This document explains how to set up the Supabase profile integration for the AIML UAE website.

## Prerequisites

1. A Supabase project set up with authentication enabled
2. Supabase project URL and anon key

## Environment Variables

Ensure the following environment variables are set in your `.env.local` file:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Creating the Profiles Table

There are two ways to create the profiles table:

### Option 1: Using the SQL Editor in Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Create a new query
4. Copy and paste the SQL from `supabase/migrations/20240101000000_create_profiles_table.sql`
5. Run the query

### Option 2: Using Supabase CLI (for Development)

If you're using the Supabase CLI for local development:

1. Make sure the Supabase CLI is installed
2. Navigate to your project root
3. Run `supabase migration up` to apply the migration

## Table Structure

The `profiles` table has the following structure:

- `id` (UUID) - Primary key
- `user_id` (UUID) - Foreign key to `auth.users` table
- `full_name` (TEXT) - User's full name
- `avatar_url` (TEXT) - URL to user's avatar image
- `organization` (TEXT) - User's organization
- `job_title` (TEXT) - User's job title
- `bio` (TEXT) - User's bio or description
- `email_updates` (BOOLEAN) - Whether user wants email updates
- `marketing_emails` (BOOLEAN) - Whether user wants marketing emails
- `created_at` (TIMESTAMP) - When the profile was created
- `updated_at` (TIMESTAMP) - When the profile was last updated

## Row Level Security (RLS)

The table has Row Level Security enabled with the following policies:

- Users can only view, update, and delete their own profiles
- Users can only insert profiles with their own user ID

## Profile Creation Flow

The application automatically handles profile creation:

1. When a user signs in for the first time, the `ensureProfile` function checks if they have a profile
2. If no profile exists, one is created using information from the auth record
3. This happens automatically in the profile page component

## Troubleshooting

If you encounter issues:

1. Verify that your environment variables are set correctly
2. Check that the Supabase user has the correct permissions
3. Look for errors in the browser console related to Supabase queries
4. Ensure the RLS policies are configured correctly 