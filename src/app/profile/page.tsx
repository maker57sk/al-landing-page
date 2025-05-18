'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

import { Container } from '@/components/Container'
import { Button } from '@/components/Button'
import { FadeIn } from '@/components/FadeIn'
import { useAuth } from '@/contexts/AuthContext'
import { DevBypassAuth } from '@/components/DevBypassAuth'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { isDevelopment } from '@/utils/environment'
import { Profile } from '@/types/supabase'
import { getProfileByUserId, updateProfile, ensureProfile } from '@/services/profileService'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { AuroraText } from '@/components/ui/aurora-text'
import { NumberTicker } from '@/components/ui/number-ticker'

// Mock data for saved assessments - would come from API in real app
const mockSavedAssessments = [
  {
    id: '1',
    title: 'Department of Finance AI Strategy',
    date: '2023-10-15',
    status: 'Completed',
    score: 78,
    domain: 'Finance',
  },
  {
    id: '2',
    title: 'Healthcare Division Assessment',
    date: '2023-11-22',
    status: 'In Progress',
    score: null,
    domain: 'Healthcare',
  },
  {
    id: '3',
    title: 'IT Infrastructure Review',
    date: '2023-12-05',
    status: 'Completed',
    score: 92,
    domain: 'IT',
  },
];

const mockActivityData = [
  { id: 1, action: 'Started assessment', date: '2023-12-05T14:30:00Z', target: 'IT Infrastructure Review' },
  { id: 2, action: 'Completed assessment', date: '2023-12-05T16:45:00Z', target: 'IT Infrastructure Review' },
  { id: 3, action: 'Viewed solutions', date: '2023-12-06T09:15:00Z', target: 'AI Implementation Options' },
  { id: 4, action: 'Started assessment', date: '2023-11-22T10:00:00Z', target: 'Healthcare Division Assessment' },
];

// Mock user data for localhost testing
const mockUserData = {
  id: 'local-user-123',
  email: 'test@example.com',
  user_metadata: {
    full_name: 'Local Test User',
    avatar_url: null
  },
  app_metadata: {
    provider: 'email'
  },
  last_sign_in_at: new Date().toISOString()
};

const mockProfileData: Profile = {
  id: 'local-profile-123',
  user_id: 'local-user-123',
  full_name: 'Local Test User',
  organization: 'AIML UAE Test Org',
  job_title: 'Developer',
  bio: 'This is a mock profile for local testing purposes.',
  avatar_url: null,
  email_updates: true,
  marketing_emails: false,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

function ProfileContent() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [savedAssessments, setSavedAssessments] = useState(mockSavedAssessments)
  const [activityData, setActivityData] = useState(mockActivityData)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    organization: '',
    job_title: '',
    bio: '',
    email_updates: true,
    marketing_emails: false,
  })

  // Handle sign out
  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  // Fetch user profile
  useEffect(() => {
    async function fetchProfile() {
      if (!user?.id) return
      
      setIsLoading(true)
      try {
        // Ensure user has a profile, create one if not exists
        const userProfile = await ensureProfile(user.id, {
          full_name: user?.user_metadata?.full_name,
          avatar_url: user?.user_metadata?.avatar_url,
          email: user?.email
        })
        
        setProfile(userProfile)
        
        // Initialize form data
        if (userProfile) {
          setFormData({
            full_name: userProfile.full_name || '',
            organization: userProfile.organization || '',
            job_title: userProfile.job_title || '',
            bio: userProfile.bio || '',
            email_updates: userProfile.email_updates,
            marketing_emails: userProfile.marketing_emails,
          })
        }
      } catch (error) {
        console.error('Error fetching profile:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    fetchProfile()
  }, [user])

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    })
  }

  // Save profile changes
  const handleSaveProfile = async () => {
    if (!user?.id) return
    
    setIsSaving(true)
    try {
      const updatedProfile = await updateProfile(user.id, {
        full_name: formData.full_name,
        organization: formData.organization,
        job_title: formData.job_title,
        bio: formData.bio,
        email_updates: formData.email_updates,
        marketing_emails: formData.marketing_emails,
        updated_at: new Date().toISOString()
      })
      
      setProfile(updatedProfile)
      alert('Profile updated successfully!')
    } catch (error) {
      console.error('Error updating profile:', error)
      alert('Failed to update profile. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  // In a real app, fetch user's saved assessments and activity
  useEffect(() => {
    // This would be API calls in a real application
    // Example: 
    // fetchUserAssessments(user.id).then(setSavedAssessments)
    // fetchUserActivity(user.id).then(setActivityData)
  }, [])

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
      
{/*             
            <div className="flex items-center gap-4">
              <div className="relative"> */}
                {/* <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center text-sm gap-2 text-neutral-700 hover:text-neutral-900"
                >
                  <div className="h-9 w-9 rounded-full bg-[#eef2ff] border border-[#c7d2fe] flex items-center justify-center overflow-hidden">
                    {user?.user_metadata?.avatar_url ? (
                      <Image
                        src={user.user_metadata.avatar_url}
                        alt={user.user_metadata?.full_name || 'User'}
                        width={36}
                        height={36}
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-sm font-medium text-[#2563eb]">
                        {(user?.user_metadata?.full_name || user?.email || '?')[0].toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="hidden sm:block font-medium">{user?.user_metadata?.full_name || user?.email?.split('@')[0]}</span>
                  <svg 
                    className={`h-4 w-4 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button> */}
                
                {/* User Menu Dropdown */}
         
         
              {/* </div>
            </div> */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <Container>
          <div className="grid grid-cols-12 gap-8">
            {/* Sidebar */}
            <div className="col-span-12 md:col-span-3">
              <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                {/* Profile Section */}
                <div className="p-6 border-b border-neutral-100">
                  <div className="flex items-center mb-4">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="h-14 w-14 rounded-full bg-[#eef2ff] border-2 border-[#c7d2fe] flex items-center justify-center overflow-hidden shadow-sm"
                    >
                      {user?.user_metadata?.avatar_url ? (
                        <Image
                          src={user.user_metadata.avatar_url}
                          alt={profile?.full_name || user?.user_metadata?.full_name || 'User'}
                          width={64}
                          height={64}
                          className="object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-medium text-[#2563eb]">
                          {(profile?.full_name || user?.user_metadata?.full_name || user?.email || '?')[0].toUpperCase()}
                        </span>
                      )}
                    </motion.div>
                    <div className="ml-4">
                      <h2 className="text-lg font-semibold text-neutral-900">
                        {profile?.full_name || user?.user_metadata?.full_name || 'User'}
                      </h2>
                      <p className="text-sm text-neutral-500">
                        {user?.email}
                        {profile?.organization && (
                          <span className="block text-xs text-neutral-400 mt-0.5">
                            {profile.job_title && `${profile.job_title}, `}{profile.organization}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <ShimmerButton 
                      shimmerColor="rgba(59, 130, 246, 0.5)"
                      background="linear-gradient(to right, #3b82f6, #2563eb)"
                      className="w-full justify-center font-medium text-white"
                      onClick={() => window.location.href="/assessment"}
                    >
                      Start New Assessment
                    </ShimmerButton>
                  </div>
                </div>
                
                {/* Navigation */}
                <nav className="p-2">
                  <ul className="space-y-1">
                    <li>
                      <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'dashboard'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h2" />
                        </svg>
                        Dashboard
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab('assessments')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'assessments'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                        </svg>
                        Assessments
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab('activity')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'activity'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Activity
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'settings'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Settings
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
            
            {/* Main Content Area */}
            <div className="col-span-12 md:col-span-9">
              <AnimatePresence mode="wait">
                {/* Dashboard Tab */}
                {activeTab === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Welcome Section */}
                    <div className="bg-white rounded-xl border border-neutral-200 p-6 mb-6">
                      <h1 className="text-2xl font-bold text-neutral-900 mb-2">
                        Welcome back, <AuroraText 
                          colors={["#3b82f6", "#2563eb", "#1d4ed8", "#3b82f6"]} 
                          className="font-bold"
                        >
                          {profile?.full_name?.split(' ')[0] || user?.user_metadata?.full_name?.split(' ')[0] || 'there'}!
                        </AuroraText>
                      </h1>
                      <p className="text-neutral-600">
                        Manage your AI assessments and explore implementation opportunities tailored for your organization
                        {profile?.organization ? ` at ${profile.organization}` : ''}.
                      </p>
                    </div>
                    
                    {/* Stats Section */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      <motion.div 
                        whileHover={{ y: -4 }}
                        className="bg-white rounded-xl border border-neutral-200 p-6"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-neutral-500">Assessments</h3>
                          <div className="h-8 w-8 rounded-full bg-[#eef2ff] flex items-center justify-center">
                            <svg className="h-4 w-4 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex items-end justify-between">
                          <div className="text-2xl font-bold text-neutral-900">
                            <NumberTicker value={savedAssessments.length} />
                          </div>
                          <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                            savedAssessments.length > 0 ? 'bg-green-50 text-green-600' : 'bg-neutral-100 text-neutral-600'
                          }`}>
                            {savedAssessments.length > 0 ? 'Active' : 'None yet'}
                          </div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ y: -4 }}
                        className="bg-white rounded-xl border border-neutral-200 p-6"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-neutral-500">Completion Rate</h3>
                          <div className="h-8 w-8 rounded-full bg-[#eef2ff] flex items-center justify-center">
                            <svg className="h-4 w-4 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex items-end justify-between">
                          <div className="text-2xl font-bold text-neutral-900">
                            {savedAssessments.length ? 
                              <NumberTicker 
                                value={Math.round((savedAssessments.filter(a => a.status === 'Completed').length / savedAssessments.length) * 100)} 
                                className="flex items-center"
                              />
                              :
                              '0%'
                            }
                            {savedAssessments.length > 0 && <span>%</span>}
                          </div>
                          <div className="text-xs font-medium px-2 py-1 rounded-full bg-blue-50 text-blue-600">
                            Avg Score: {savedAssessments.filter(a => a.score !== null).length > 0 ? 
                              Math.round(savedAssessments.filter(a => a.score !== null).reduce((acc, curr) => acc + curr.score!, 0) / 
                              savedAssessments.filter(a => a.score !== null).length) : 
                              'N/A'}
                          </div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ y: -4 }}
                        className="bg-white rounded-xl border border-neutral-200 p-6"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-neutral-500">Last Activity</h3>
                          <div className="h-8 w-8 rounded-full bg-[#eef2ff] flex items-center justify-center">
                            <svg className="h-4 w-4 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex items-end justify-between">
                          <div className="text-lg font-bold text-neutral-900 truncate max-w-[150px]">
                            {activityData.length > 0 ? 
                              new Date(activityData[0].date).toLocaleDateString() : 
                              'No activity'}
                          </div>
                          <div className="text-xs font-medium px-2 py-1 rounded-full bg-purple-50 text-purple-600">
                            Recent
                          </div>
                        </div>
                      </motion.div>
                    </div>
                    
                    {/* Quick Access Section */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <motion.div 
                        whileHover={{ y: -4, boxShadow: '0 12px 20px -10px rgba(59, 130, 246, 0.2)' }}
                        className="bg-gradient-to-br from-[#3b82f6]/10 to-white rounded-xl border border-[#c7d2fe] p-6 relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#3b82f6]/10 to-[#3b82f6]/0 rounded-full -mr-8 -mt-8"></div>
                        <div className="relative">
                          <h3 className="text-lg font-semibold text-neutral-900 mb-2">AI Assessment</h3>
                          <p className="text-sm text-neutral-600 mb-4">Evaluate your organization&apos;s AI readiness and receive tailored implementation strategies.</p>
                          <motion.div whileHover={{ x: 5 }} whileTap={{ x: 0 }}>
                            <Link href="/assessment" className="inline-flex items-center text-sm font-medium text-[#2563eb] hover:text-[#1d4ed8]">
                              Start assessment
                              <svg className="ml-1 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </Link>
                          </motion.div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ y: -4, boxShadow: '0 12px 20px -10px rgba(59, 130, 246, 0.2)' }}
                        className="bg-gradient-to-br from-[#3b82f6]/10 to-white rounded-xl border border-[#c7d2fe] p-6 relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#3b82f6]/10 to-[#3b82f6]/0 rounded-full -mr-8 -mt-8"></div>
                        <div className="relative">
                          <h3 className="text-lg font-semibold text-neutral-900 mb-2">AI Solutions</h3>
                          <p className="text-sm text-neutral-600 mb-4">Explore verified AI solutions and vendors that match your organization&apos;s needs.</p>
                          <motion.div whileHover={{ x: 5 }} whileTap={{ x: 0 }}>
                            <Link href="/assessment/solutions" className="inline-flex items-center text-sm font-medium text-[#2563eb] hover:text-[#1d4ed8]">
                              Browse solutions
                              <svg className="ml-1 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </Link>
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>
                    
                    {/* Recent Activity Section */}
                    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                      <div className="px-6 py-4 border-b border-neutral-100">
                        <h3 className="font-semibold text-neutral-900">Recent Activity</h3>
                      </div>
                      {activityData.length > 0 ? (
                        <div className="divide-y divide-neutral-100">
                          {activityData.slice(0, 3).map((activity) => (
                            <motion.div 
                              key={activity.id}
                              whileHover={{ backgroundColor: "#fafafa" }}
                              className="px-6 py-4 flex items-center"
                            >
                              <div className="h-9 w-9 rounded-full bg-[#eef2ff] flex items-center justify-center mr-4">
                                <svg className="h-4 w-4 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  {activity.action.includes('Started') && (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                  )}
                                  {activity.action.includes('Completed') && (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  )}
                                  {activity.action.includes('Viewed') && (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  )}
                                </svg>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-neutral-900">
                                  {activity.action}
                                </p>
                                <p className="text-xs text-neutral-500 truncate">
                                  {activity.target}
                                </p>
                              </div>
                              <div className="text-sm text-neutral-500">
                                {new Date(activity.date).toLocaleDateString()}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <div className="px-6 py-10 text-center">
                          <p className="text-neutral-500">No recent activity</p>
                        </div>
                      )}
                      {activityData.length > 3 && (
                        <div className="px-6 py-3 border-t border-neutral-100">
                          <button
                            onClick={() => setActiveTab('activity')}
                            className="text-sm font-medium text-[#2563eb] hover:text-[#1d4ed8]"
                          >
                            View all activity
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
                
                {/* Assessments Tab */}
                {activeTab === 'assessments' && (
                  <motion.div
                    key="assessments"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                      <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between">
                        <h2 className="font-semibold text-neutral-900">Your Assessments</h2>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Link
                            href="/assessment"
                            className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#eef2ff] text-[#2563eb] text-sm font-medium hover:bg-[#dbeafe]"
                          >
                            <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            New Assessment
                          </Link>
                        </motion.div>
                      </div>
                      
                      {savedAssessments.length > 0 ? (
                        <div className="divide-y divide-neutral-100">
                          {savedAssessments.map((assessment) => (
                            <motion.div
                              key={assessment.id}
                              whileHover={{ backgroundColor: "#fafafa" }}
                              className="p-6 transition-colors"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start">
                                  <div className="h-12 w-12 rounded-lg bg-[#eef2ff] flex items-center justify-center mr-4 flex-shrink-0">
                                    <svg className="h-6 w-6 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                    </svg>
                                  </div>
                                  <div>
                                    <h3 className="font-semibold text-neutral-900 mb-1">
                                      {assessment.title}
                                    </h3>
                                    <div className="flex items-center mb-2">
                                      <span className="text-xs text-neutral-500 mr-3">
                                        {new Date(assessment.date).toLocaleDateString()}
                                      </span>
                                      <span className="text-xs text-neutral-500 mr-3">
                                        Domain: {assessment.domain}
                                      </span>
                                      {assessment.status === 'Completed' ? (
                                        <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                                          <span className="mr-1 h-1.5 w-1.5 rounded-full bg-green-600"></span>
                                          Completed
                                        </span>
                                      ) : (
                                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                                          <span className="mr-1 h-1.5 w-1.5 rounded-full bg-amber-600"></span>
                                          In Progress
                                        </span>
                                      )}
                                    </div>
                                    {assessment.status === 'Completed' && (
                                      <div className="mt-3">
                                        <div className="h-2 bg-neutral-100 rounded-full w-full max-w-xs overflow-hidden">
                                          <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${assessment.score}%` }}
                                            transition={{ duration: 1, delay: 0.2 }}
                                            className="h-full bg-gradient-to-r from-[#3b82f6] to-[#2563eb] rounded-full"
                                          ></motion.div>
                                        </div>
                                        <div className="flex justify-between items-center mt-1">
                                          <span className="text-xs text-neutral-500">Score</span>
                                          <span className="text-sm font-medium text-[#2563eb]">{assessment.score}/100</span>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  {assessment.status === 'In Progress' ? (
                                    <motion.button
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                      className="px-3 py-1.5 text-sm font-medium rounded-md bg-[#3b82f6] text-white hover:bg-[#2563eb]"
                                    >
                                      Continue
                                    </motion.button>
                                  ) : (
                                    <motion.button
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                      className="px-3 py-1.5 text-sm font-medium rounded-md bg-[#eef2ff] text-[#2563eb] hover:bg-[#dbeafe]"
                                    >
                                      View Report
                                    </motion.button>
                                  )}
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="p-1.5 text-neutral-400 hover:text-neutral-700 rounded-md hover:bg-neutral-100"
                                  >
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                    </svg>
                                  </motion.button>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <div className="py-16 px-6 text-center">
                          <div className="mx-auto w-16 h-16 rounded-full bg-neutral-50 flex items-center justify-center mb-4">
                            <svg className="h-8 w-8 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                          </div>
                          <h3 className="text-neutral-900 font-medium mb-1">No assessments yet</h3>
                          <p className="text-neutral-500 text-sm max-w-sm mx-auto mb-6">
                            Start your first AI assessment to receive personalized implementation recommendations.
                          </p>
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <ShimmerButton 
                              shimmerColor="rgba(59, 130, 246, 0.5)"
                              background="linear-gradient(to right, #3b82f6, #2563eb)"
                              className="font-medium text-white"
                              onClick={() => window.location.href="/assessment"}
                            >
                              Start Assessment
                            </ShimmerButton>
                          </motion.div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
                
                {/* Activity Tab */}
                {activeTab === 'activity' && (
                  <motion.div
                    key="activity"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                      <div className="px-6 py-4 border-b border-neutral-100">
                        <h2 className="font-semibold text-neutral-900">Activity History</h2>
                      </div>
                      
                      {activityData.length > 0 ? (
                        <div className="divide-y divide-neutral-100">
                          {activityData.map((activity) => (
                            <motion.div
                              key={activity.id}
                              whileHover={{ backgroundColor: "#fafafa" }}
                              className="px-6 py-4 flex items-center"
                            >
                              <div className="h-10 w-10 rounded-full bg-[#eef2ff] flex items-center justify-center flex-shrink-0 mr-4">
                                <svg className="h-5 w-5 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  {activity.action.includes('Started') && (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                  )}
                                  {activity.action.includes('Completed') && (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  )}
                                  {activity.action.includes('Viewed') && (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  )}
                                </svg>
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between">
                                  <h3 className="text-sm font-medium text-neutral-900">{activity.action}</h3>
                                  <span className="text-xs text-neutral-500">
                                    {new Date(activity.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                </div>
                                <p className="text-sm text-neutral-600 mt-1">{activity.target}</p>
                                <p className="text-xs text-neutral-500 mt-1">
                                  {new Date(activity.date).toLocaleDateString([], { 
                                    weekday: 'long', 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                  })}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <div className="py-16 px-6 text-center">
                          <div className="mx-auto w-16 h-16 rounded-full bg-neutral-50 flex items-center justify-center mb-4">
                            <svg className="h-8 w-8 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <h3 className="text-neutral-900 font-medium mb-1">No activity yet</h3>
                          <p className="text-neutral-500 text-sm max-w-sm mx-auto">
                            Your activities will appear here as you use the platform.
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
                
                {/* Settings Tab */}
                {activeTab === 'settings' && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                      <div className="px-6 py-4 border-b border-neutral-100">
                        <h2 className="font-semibold text-neutral-900">Account Settings</h2>
                      </div>
                      {isLoading ? (
                        <div className="p-6 flex justify-center">
                          <div className="w-8 h-8 border-2 border-[#3b82f6] border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      ) : (
                        <div className="p-6">
                          <div className="max-w-2xl">
                            {/* Profile Information Section */}
                            <div className="mb-8">
                              <h3 className="text-lg font-medium text-neutral-900 mb-4">Profile Information</h3>
                              <div className="space-y-4">
                                <div>
                                  <label htmlFor="full_name" className="block text-sm font-medium text-neutral-700 mb-1">
                                    Full Name
                                  </label>
                                  <input
                                    type="text"
                                    id="full_name"
                                    name="full_name"
                                    className="w-full rounded-md border border-neutral-300 px-4 py-2 text-neutral-900 focus:border-[#3b82f6] focus:ring-[#3b82f6] focus:ring-1 focus:outline-none"
                                    value={formData.full_name}
                                    onChange={handleInputChange}
                                  />
                                </div>
                                
                                <div>
                                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                                    Email Address
                                  </label>
                                  <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="w-full rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2 text-neutral-500"
                                    value={user?.email || ''}
                                    disabled
                                  />
                                  <p className="mt-1 text-xs text-neutral-500">Email cannot be changed</p>
                                </div>
                                
                                <div>
                                  <label htmlFor="organization" className="block text-sm font-medium text-neutral-700 mb-1">
                                    Organization
                                  </label>
                                  <input
                                    type="text"
                                    id="organization"
                                    name="organization"
                                    className="w-full rounded-md border border-neutral-300 px-4 py-2 text-neutral-900 focus:border-[#3b82f6] focus:ring-[#3b82f6] focus:ring-1 focus:outline-none"
                                    value={formData.organization}
                                    onChange={handleInputChange}
                                  />
                                </div>
                                
                                <div>
                                  <label htmlFor="job_title" className="block text-sm font-medium text-neutral-700 mb-1">
                                    Job Title
                                  </label>
                                  <input
                                    type="text"
                                    id="job_title"
                                    name="job_title"
                                    className="w-full rounded-md border border-neutral-300 px-4 py-2 text-neutral-900 focus:border-[#3b82f6] focus:ring-[#3b82f6] focus:ring-1 focus:outline-none"
                                    value={formData.job_title}
                                    onChange={handleInputChange}
                                  />
                                </div>
                                
                                <div>
                                  <label htmlFor="bio" className="block text-sm font-medium text-neutral-700 mb-1">
                                    Bio
                                  </label>
                                  <textarea
                                    id="bio"
                                    name="bio"
                                    rows={3}
                                    className="w-full rounded-md border border-neutral-300 px-4 py-2 text-neutral-900 focus:border-[#3b82f6] focus:ring-[#3b82f6] focus:ring-1 focus:outline-none"
                                    value={formData.bio}
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </div>
                            </div>
                            
                            {/* Communication Preferences */}
                            <div className="mb-8">
                              <h3 className="text-lg font-medium text-neutral-900 mb-4">Communication Preferences</h3>
                              <div className="space-y-3">
                                <div className="flex items-start">
                                  <div className="flex items-center h-5">
                                    <input
                                      id="email_updates"
                                      name="email_updates"
                                      type="checkbox"
                                      checked={formData.email_updates}
                                      onChange={handleInputChange}
                                      className="h-4 w-4 rounded border-neutral-300 text-[#3b82f6] focus:ring-[#3b82f6]"
                                    />
                                  </div>
                                  <div className="ml-3 text-sm">
                                    <label htmlFor="email_updates" className="font-medium text-neutral-700">
                                      Email updates
                                    </label>
                                    <p className="text-neutral-500">Receive updates about your assessments and new features.</p>
                                  </div>
                                </div>
                                
                                <div className="flex items-start">
                                  <div className="flex items-center h-5">
                                    <input
                                      id="marketing_emails"
                                      name="marketing_emails"
                                      type="checkbox"
                                      checked={formData.marketing_emails}
                                      onChange={handleInputChange}
                                      className="h-4 w-4 rounded border-neutral-300 text-[#3b82f6] focus:ring-[#3b82f6]"
                                    />
                                  </div>
                                  <div className="ml-3 text-sm">
                                    <label htmlFor="marketing_emails" className="font-medium text-neutral-700">
                                      Marketing emails
                                    </label>
                                    <p className="text-neutral-500">Receive news about AI solutions and implementation strategies.</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {/* Account Information */}
                            <div className="mb-8">
                              <h3 className="text-lg font-medium text-neutral-900 mb-4">Account Information</h3>
                              <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="text-neutral-500">Account ID</p>
                                    <p className="font-medium text-neutral-900 mt-1">{user?.id?.substring(0, 8)}...</p>
                                  </div>
                                  <div>
                                    <p className="text-neutral-500">Account Created</p>
                                    <p className="font-medium text-neutral-900 mt-1">
                                      {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'N/A'}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-neutral-500">Auth Provider</p>
                                    <p className="font-medium text-neutral-900 mt-1 capitalize">
                                      {user?.app_metadata?.provider || 'Email'}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-neutral-500">Last Sign In</p>
                                    <p className="font-medium text-neutral-900 mt-1">
                                      {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString() : 'N/A'}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                              <ShimmerButton
                                onClick={handleSaveProfile}
                                disabled={isSaving}
                                shimmerColor="rgba(59, 130, 246, 0.5)"
                                background="linear-gradient(to right, #3b82f6, #2563eb)" 
                                className="font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {isSaving ? (
                                  <>
                                    <span className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Saving...
                                  </>
                                ) : 'Save Changes'}
                              </ShimmerButton>
                              <button
                                onClick={handleSignOut}
                                className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
                              >
                                Sign out
                              </button>
                            </div>
                            
                            {/* Danger Zone */}
                            <div className="mt-12">
                              <h3 className="text-lg font-medium text-red-600 mb-4">Danger Zone</h3>
                              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                                <h4 className="text-base font-medium text-red-800 mb-2">Delete Account</h4>
                                <p className="text-sm text-red-600 mb-4">
                                  Permanently delete your account and all associated data. This action cannot be undone.
                                </p>
                                <motion.button
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                  className="inline-flex items-center rounded-md border border-red-600 bg-white px-4 py-2 text-sm font-medium text-red-600 shadow-sm hover:bg-red-50 focus:outline-none"
                                >
                                  Delete Account
                                </motion.button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </main>
    </div>
  )
}

// Localhost Profile Component
function LocalhostProfile() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [savedAssessments, setSavedAssessments] = useState(mockSavedAssessments);
  const [activityData, setActivityData] = useState(mockActivityData);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [profile, setProfile] = useState<Profile>(mockProfileData);
  const [formData, setFormData] = useState({
    full_name: mockProfileData.full_name || '',
    organization: mockProfileData.organization || '',
    job_title: mockProfileData.job_title || '',
    bio: mockProfileData.bio || '',
    email_updates: mockProfileData.email_updates,
    marketing_emails: mockProfileData.marketing_emails,
  });
  
  // Mock sign out function
  const handleSignOut = () => {
    alert('Sign out clicked - this is a localhost test environment');
  };
  
  // Mock save profile function
  const handleSaveProfile = () => {
    alert('Profile saved in localhost mode');
    setProfile({
      ...profile,
      ...formData,
      updated_at: new Date().toISOString()
    });
  };
  
  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };
  
  // The rest of the component is the same as ProfileContent
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                {/* <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center text-sm gap-2 text-neutral-700 hover:text-neutral-900"
                >
                  <div className="h-9 w-9 rounded-full bg-[#eef2ff] border border-[#c7d2fe] flex items-center justify-center overflow-hidden">
                    <span className="text-sm font-medium text-[#2563eb]">
                      {mockUserData.user_metadata.full_name[0]}
                    </span>
                  </div>
                  <span className="hidden sm:block font-medium">{mockUserData.user_metadata.full_name}</span>
                  <svg 
                    className={`h-4 w-4 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                 */}
                {/* User Menu Dropdown */}
                {/* {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                    <Link
                      href="/assessment"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    >
                      New Assessment
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    >
                      Sign Out
                    </button>
                  </div>
                )} */}
              </div>
              <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                Localhost Test Environment
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Rest of the profile content - same as ProfileContent */}
      <main className="py-8">
        <Container>
          <div className="grid grid-cols-12 gap-8">
            {/* Sidebar */}
            <div className="col-span-12 md:col-span-3">
              <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                {/* Profile Section */}
                <div className="p-6 border-b border-neutral-100">
                  <div className="flex items-center mb-4">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="h-16 w-16 rounded-full bg-[#eef2ff] border-2 border-[#c7d2fe] flex items-center justify-center overflow-hidden shadow-sm"
                    >
                      <span className="text-2xl font-medium text-[#2563eb]">
                        {mockUserData.user_metadata.full_name[0]}
                      </span>
                    </motion.div>
                    <div className="ml-4">
                      <h2 className="text-lg font-semibold text-neutral-900">
                        {profile.full_name}
                      </h2>
                      <p className="text-sm text-neutral-500">
                        {mockUserData.email}
                        {profile.organization && (
                          <span className="block text-xs text-neutral-400 mt-0.5">
                            {profile.job_title && `${profile.job_title}, `}{profile.organization}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <ShimmerButton 
                      shimmerColor="rgba(59, 130, 246, 0.5)"
                      background="linear-gradient(to right, #3b82f6, #2563eb)"
                      className="w-full justify-center font-medium text-white"
                      onClick={() => window.location.href="/assessment"}
                    >
                      Start New Assessment
                    </ShimmerButton>
                  </div>
                </div>
                
                {/* Navigation - same as in ProfileContent */}
                <nav className="p-2">
                  <ul className="space-y-1">
                    <li>
                      <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'dashboard'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h2" />
                        </svg>
                        Dashboard
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab('assessments')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'assessments'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                        </svg>
                        Assessments
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab('activity')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'activity'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Activity
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === 'settings'
                            ? 'bg-[#eef2ff] text-[#2563eb]'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Settings
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
            
            {/* Main Content Area - Same as in ProfileContent */}
            <div className="col-span-12 md:col-span-9">
              {/* ... existing tabs and content ... */}
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false)
  const [showDevBypass, setShowDevBypass] = useState(false)
  const [isLocalhost, setIsLocalhost] = useState(false)
  const { isLoading } = useAuth()

  // Set mounted state after component mounts to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
    setShowDevBypass(isDevelopment())
    
    // Check if running on localhost
    if (typeof window !== 'undefined') {
      setIsLocalhost(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    }
  }, [])

  // Show loading state while determining environment
  if (!mounted) {
    return (
      <Container className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative mx-auto h-16 w-16 mb-6"
          >
            <motion.div
              animate={{
                rotate: 360,
                transition: { duration: 1.5, repeat: Infinity, ease: 'linear' },
              }}
              className="absolute h-full w-full"
            >
              <div className="absolute h-full w-full rounded-full border-4 border-t-[#3b82f6] border-r-transparent border-b-transparent border-l-transparent"></div>
            </motion.div>
          </motion.div>
          <h2 className="text-lg font-medium text-neutral-950">Loading your profile...</h2>
        </div>
      </Container>
    )
  }

  // Return localhost fallback if on localhost
  if (isLocalhost) {
    return <LocalhostProfile />
  }

  if (showDevBypass) {
    return (
      <DevBypassAuth>
        <ProfileContent />
      </DevBypassAuth>
    )
  }

  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  )
}
