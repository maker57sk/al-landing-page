import { supabase } from '@/utils/supabase'
import { Profile } from '@/types/supabase'

/**
 * Fetches a user's profile by user ID
 */
export async function getProfileByUserId(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    console.error('Error fetching profile:', error)
    return null
  }

  return data
}

/**
 * Creates a new profile for a user
 */
export async function createProfile(profile: {
  user_id: string
  full_name?: string | null
  avatar_url?: string | null
  organization?: string | null
  job_title?: string | null
  bio?: string | null
  email_updates?: boolean
  marketing_emails?: boolean
}): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .insert({
      ...profile,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating profile:', error)
    return null
  }

  return data
}

/**
 * Updates a user's profile
 */
export async function updateProfile(
  userId: string,
  profile: Partial<Omit<Profile, 'id' | 'user_id' | 'created_at'>>
): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .update({
      ...profile,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .select()
    .single()

  if (error) {
    console.error('Error updating profile:', error)
    return null
  }

  return data
}

/**
 * Ensures a user has a profile
 * If the profile doesn't exist, creates one with default values
 */
export async function ensureProfile(userId: string, userData?: {
  full_name?: string | null
  avatar_url?: string | null
  email?: string | null
}): Promise<Profile | null> {
  // First check if profile exists
  const profile = await getProfileByUserId(userId)
  
  // If profile exists, return it
  if (profile) return profile
  
  // Otherwise create a new profile
  return createProfile({
    user_id: userId,
    full_name: userData?.full_name || null,
    avatar_url: userData?.avatar_url || null,
    email_updates: true,
    marketing_emails: false,
  })
} 