import { type Metadata } from 'next'

import { RootLayout } from '@/components/RootLayout'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import { AuthProvider } from '@/contexts/AuthContext'

import '@/styles/tailwind.css'
import '@/styles/animations.css'

export const metadata: Metadata = {
  title: {
    template: '%s - AI Revolution',
    default: 'AIML UAE - Shaping the future of AI from UAE to the world',
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-neutral-950 text-base antialiased">
      <body className="flex min-h-full flex-col">
        <AuthProvider>
          <RootLayout>{children}</RootLayout>
          <WhatsAppWidget 
            phoneNumber="+971585893090"
            name="Sal"
            status="Online"
            avatar="https://getwidget.com/assets/images/avatar.png"
            welcomeMessage="Hi there 👋\nHow can I help you?"
            buttonText="Chat on WhatsApp"
            autoOpen={false}
          />
        </AuthProvider>
      </body>
    </html>
  )
}
