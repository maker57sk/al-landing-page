'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/Button'
import React from 'react'
import './ChatAssessment.css'

// Define the message types for our chat interface
type MessageRole = 'system' | 'user' | 'assistant';

interface Message {
  id: string;
  role: MessageRole;
  content: string;
  options?: Option[];
  isTyping?: boolean;
}

interface Option {
  label: string;
  value: string;
  hint?: string;
}

export default function ChatAssessment() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [userInput, setUserInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [assessmentComplete, setAssessmentComplete] = useState(false)
  const [formData, setFormData] = useState({
    // Company info
    'company-name': '',
    'industry': '',
    'company-size': '',
    'region': '',
    // Tech assessment
    'data-availability': '',
    'tech-infrastructure': '',
    'ai-experience': '',
    // Business goals
    'primary-goals': '',
    'business-challenges': ''
  })

  // Progress calculation
  const totalQuestions = 9
  const progress = Math.round(((currentQuestion) / totalQuestions) * 100)

  // Questions and scripts for the conversational interface
  const questions = useRef([
    {
      id: 'welcome',
      content: "👋 Hi there! I'm your **AI Assessment Assistant**. I'll help you discover how AI can transform your business in just **2 minutes**. You'll get a **personalized report** at the end.\n\nReady to start?",
      options: [
        { label: "Yes, let's begin!", value: "start" },
        // { label: "Tell me more first", value: "more-info" }
      ]
    },
    {
      id: 'company-name',
      content: "Great! First, what's the name of your company?",
      field: 'company-name',
      type: 'text'
    },
    {
      id: 'industry',
      content: "Thanks! And what industry is **{{company-name}}** in?",
      field: 'industry',
      options: [
        { label: "Finance & Banking", value: "finance" },
        { label: "Healthcare", value: "healthcare" },
        { label: "Retail & E-commerce", value: "retail" },
        { label: "Manufacturing", value: "manufacturing" },
        { label: "Technology", value: "technology" },
        { label: "Education", value: "education" },
        { label: "Government", value: "government" },
        { label: "Other", value: "other" }
      ]
    },
    {
      id: 'company-size',
      content: "How big is your team at **{{company-name}}**?",
      field: 'company-size',
      options: [
        { label: "Small (1-50 employees)", value: "small" },
        { label: "Medium (51-250 employees)", value: "medium" },
        { label: "Large (251-1000 employees)", value: "large" },
        { label: "Enterprise (1000+ employees)", value: "enterprise" }
      ]
    },
    {
      id: 'region',
      content: "Where is **{{company-name}}** primarily operating?",
      field: 'region',
      options: [
        { label: "UAE", value: "uae" },
        { label: "Other GCC", value: "gcc" },
        { label: "MENA", value: "mena" },
        { label: "Europe", value: "europe" },
        { label: "Americas", value: "americas" },
        { label: "Asia Pacific", value: "asia" },
        { label: "Other", value: "other" }
      ]
    },
    {
      id: 'tech-transition',
      content: "Thanks for sharing that information about **{{company-name}}**! Now, let's talk about your **technology landscape**. This will help us understand what AI solutions might work best for you.",
      options: [
        { label: "Continue", value: "continue" }
      ]
    },
    {
      id: 'data-availability',
      content: "What types of **data** does {{company-name}} collect and store?",
      field: 'data-availability',
      options: [
        { label: "Structured data", value: "structured", hint: "Databases, spreadsheets, tables, etc." },
        { label: "Unstructured data", value: "unstructured", hint: "Documents, images, audio, videos, etc." },
        { label: "Both structured and unstructured", value: "both" },
        { label: "Limited data collection", value: "limited" },
        { label: "No significant data collection", value: "none" }
      ]
    },
    {
      id: 'tech-infrastructure',
      content: "How would you describe {{company-name}}'s current **technology infrastructure**?",
      field: 'tech-infrastructure',
      options: [
        { label: "Advanced", value: "advanced", hint: "Cloud-based, modern tech stack" },
        { label: "Moderate", value: "moderate", hint: "Mix of cloud and on-premises" },
        { label: "Legacy systems", value: "legacy", hint: "Primarily on-premises" },
        { label: "Minimal technology adoption", value: "minimal" }
      ]
    },
    {
      id: 'ai-experience',
      content: "What's {{company-name}}'s **experience with AI** so far?",
      field: 'ai-experience',
      options: [
        { label: "Extensive", value: "extensive", hint: "Multiple AI implementations" },
        { label: "Moderate", value: "moderate", hint: "One or two AI projects" },
        { label: "Beginners", value: "beginners", hint: "Planning first AI project" },
        { label: "No experience with AI", value: "none" }
      ]
    },
    {
      id: 'business-transition',
      content: "✨ Great! You're more than **halfway done**! ✨\nNow let's talk about your **business goals** and challenges to help us provide tailored AI recommendations.",
      options: [
        { label: "Let's continue", value: "continue" }
      ]
    },
    {
      id: 'primary-goals',
      content: "What are {{company-name}}'s **primary goals** for implementing AI?",
      field: 'primary-goals',
      options: [
        { label: "Improving operational efficiency", value: "efficiency" },
        { label: "Enhancing customer experience", value: "customer" },
        { label: "Developing new products/services", value: "products" },
        { label: "Improving decision making", value: "decision" },
        { label: "Reducing costs", value: "costs" },
        { label: "Exploring AI capabilities", value: "exploring" }
      ]
    },
    {
      id: 'business-challenges',
      content: "**Last question!** What specific business challenges is {{company-name}} trying to solve with AI?",
      field: 'business-challenges',
      type: 'text',
      isLongText: true
    },
    {
      id: 'completion',
      content: "🎉 **Thank you for completing the assessment!** 🎉\n\nI'm generating your **personalized AI opportunities report** now...",
      isCompletion: true
    }
  ])

  // Initialize chat with welcome message
  useEffect(() => {
    console.log('Initializing assessment chat...');
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: questions.current[0].content,
        options: questions.current[0].options
      }
    ]);
    console.log('Welcome message set');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Add a ref for the messages container
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to the bottom when messages change
  useEffect(() => {
    console.log('Messages updated, current count:', messages.length);
    if (messagesEndRef.current && messagesContainerRef.current) {
      // Scroll the messages container instead of the entire page
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
    }
  }, [messages])

  // Process markdown-like syntax in messages
  const processMessageContent = (content: string) => {
    // Replace **text** with <strong>text</strong> for bold emphasis
    return content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  }

  // Handle form data updates and show typing indicators between messages
  const handleOptionSelect = async (value: string, questionId: string) => {
    // Prevent multiple clicks while processing
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    try {
      // Find the current question
      const currentQuestionObj = questions.current.find(q => q.id === questionId)
      
      // Handle special cases
      if (questionId === 'welcome') {
        if (value === 'more-info') {
          addMessage({
            id: 'more-info-response',
            role: 'assistant',
            content: "This assessment helps us understand your business needs and technical landscape. You'll answer 9 quick questions, and then we'll generate a personalized report showing how AI can benefit your specific situation. All your information is kept confidential. Ready to start now?",
            options: [{ label: "Let's begin!", value: "start" }]
          })
          setIsSubmitting(false);
          return;
        }
      }
      
      if (questionId === 'error-retry') {
        if (value === 'retry') {
          // Retry submission logic
          setAssessmentComplete(true);
          submitAssessment();
          setIsSubmitting(false);
          return;
        }
      }
      
      // Add user's selection to the chat
      const selectedOption = currentQuestionObj?.options?.find(opt => opt.value === value)
      if (selectedOption) {
        addMessage({
          id: `user-${Date.now()}`,
          role: 'user',
          content: selectedOption.label
        })
      } else {
        addMessage({
          id: `user-${Date.now()}`,
          role: 'user',
          content: value
        })
      }

      // If the question has a field, update the form data
      if (currentQuestionObj?.field) {
        updateFormData(currentQuestionObj.field, value)
      }
      
      // Show typing indicator and next question
      await showNextQuestion()
    } catch (error) {
      console.error('Error handling option select:', error);
      // Show error to user
      addMessage({
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `An error occurred while processing your selection. Please try again.`,
        options: [{ label: "Continue", value: "continue" }]
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  // Handle text input submission
  const handleTextSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userInput.trim() || isSubmitting) return
    
    setIsSubmitting(true)
    
    try {
      // Find the current question
      const currentQuestionObj = questions.current[currentQuestion]
      
      // Add user's text to the chat
      addMessage({
        id: `user-${Date.now()}`,
        role: 'user',
        content: userInput
      })
      
      // Update form data
      if (currentQuestionObj?.field) {
        updateFormData(currentQuestionObj.field, userInput)
      }
      
      setUserInput('')
      
      // Show typing indicator and next question
      await showNextQuestion()
    } catch (error) {
      console.error('Error handling text submit:', error)
      // Show error to user
      addMessage({
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `An error occurred while processing your input. Please try again.`,
        options: [{ label: "Continue", value: "continue" }]
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Update form data
  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // Show typing indicator and next question
  const showNextQuestion = async () => {
    // Add typing indicator
    const typingId = `typing-${Date.now()}`
    addMessage({
      id: typingId,
      role: 'assistant',
      content: '',
      isTyping: true
    })
    
    // Wait for a brief period to simulate typing
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))
    
    // Remove typing indicator
    setMessages(prev => prev.filter(msg => msg.id !== typingId))
    
    // Move to next question
    const nextQuestionIndex = currentQuestion + 1
    
    // If we have more questions, show the next one
    if (nextQuestionIndex < questions.current.length) {
      let nextContent = questions.current[nextQuestionIndex].content
      
      // Replace placeholders with actual values
      Object.keys(formData).forEach(key => {
        nextContent = nextContent.replace(`{{${key}}}`, formData[key as keyof typeof formData] || 'your company')
      })
      
      // Add the next question message before updating currentQuestion state
      addMessage({
        id: questions.current[nextQuestionIndex].id,
        role: 'assistant',
        content: nextContent,
        options: questions.current[nextQuestionIndex].options
      })
      
      // Update the current question index AFTER adding the message
      setCurrentQuestion(nextQuestionIndex)
      
      // If this is the completion message, trigger submission
      if (questions.current[nextQuestionIndex].isCompletion) {
        setAssessmentComplete(true)
        submitAssessment()
      }
    }
  }

  // Add a message to the chat
  const addMessage = (message: Message) => {
    console.log('Adding message:', message);
    setMessages(prev => {
      const newMessages = [...prev, message];
      console.log('New messages array length:', newMessages.length);
      return newMessages;
    });
  }

  // Submit the assessment
  const submitAssessment = async () => {
    setIsSubmitting(true)
    
    try {
      // Basic validation check before submission
      const requiredFields = ['company-name', 'industry', 'company-size', 'region'];
      const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
      
      if (missingFields.length > 0) {
        throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
      }
      
      // Log the data being sent to the API
      console.log('Submitting assessment data:', formData);
      
      const response = await fetch('/api/assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          submitted_at: new Date().toISOString(), // Add timestamp
        }),
      })

      let errorData;
      try {
        errorData = await response.json();
      } catch (e) {
        // If response is not JSON, use text
        const text = await response.text();
        errorData = { message: text || 'Unknown error occurred' };
      }

      if (!response.ok) {
        // Handle specific HTTP status codes
        switch (response.status) {
          case 404:
            throw new Error('The assessment submission endpoint could not be found. Please try again later.');
          case 400:
            throw new Error(`Invalid submission: ${errorData.message || 'Please check your input.'}`);
          case 500:
            throw new Error('Server error. Our team has been notified. Please try again later.');
          default:
            throw new Error(errorData.message || `Error submitting assessment (${response.status})`);
        }
      }

      if (!errorData.sessionId) {
        throw new Error('No session ID returned from server. Please try again.');
      }
      
      // Store the session ID in sessionStorage for retrieval on results page
      sessionStorage.setItem('assessmentSessionId', errorData.sessionId)
      
      // Add final success message before redirecting
      addMessage({
        id: `success-${Date.now()}`,
        role: 'assistant',
        content: "✅ Your assessment has been successfully submitted! Redirecting you to your personalized AI opportunities report..."
      });
      
      // Wait a moment to show the completion and success messages before redirecting
      setTimeout(() => {
        router.push('/assessment/results')
      }, 2000)
      
    } catch (err) {
      console.error('Error submitting assessment:', err)
      
      // Show a more helpful error message to the user
      addMessage({
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `I'm sorry, there was an error submitting your assessment: ${err instanceof Error ? err.message : 'Unknown error'}. Please try again.`,
        options: [{ label: "Try Again", value: "retry" }]
      })
      
      setAssessmentComplete(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render message bubble
  const renderMessage = (message: Message) => {
    if (message.isTyping) {
      return (
        <div className="assistant-message typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      )
    }
    
    if (message.role === 'assistant') {
      return (
        <div className="flex flex-col space-y-3 max-w-[85%]">
          <div className="assistant-message p-4">
            <div dangerouslySetInnerHTML={{ __html: processMessageContent(message.content) }} />
          </div>
          
          {message.options && message.options.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {message.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleOptionSelect(option.value, message.id)}
                  className="option-button hover:scale-105 transition-transform"
                  style={{ color: 'var(--button-text, #333)', fontWeight: 500 }}
                >
                  <span className="option-label">{option.label}</span>
                  {option.hint && <div className="option-hint" style={{ color: 'var(--hint-text, #555)' }}>{option.hint}</div>}
                </button>
              ))}
            </div>
          )}
        </div>
      )
    } else {
      return (
        <div className="user-message p-3 max-w-[85%]">
          {message.content}
        </div>
      )
    }
  }

  // Helper to determine if current question is a text input
  const currentQuestionIsText = () => {
    const q = questions.current[currentQuestion]
    return q && (q.type === 'text' || !q.options)
  }

  // Helper to determine if current question is the last one being shown
  const isLastQuestion = () => {
    return currentQuestion === questions.current.length - 1 || assessmentComplete
  }

  // Generate motivational messages based on progress
  const getMotivationalMessage = () => {
    if (progress < 30) return "Just starting out! 🚀"
    if (progress < 60) return "You're making great progress! 👍"
    if (progress < 90) return "Almost there! 🙌"
    return "Final stretch! 🏁"
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress bar */}
      <div className="progress-container">
        <div className="flex justify-between text-sm mb-1">
          <span className="font-medium">{getMotivationalMessage()}</span>
          <span className="font-medium">{progress}% Complete</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill transition-all duration-500 ease-in-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="mt-1 text-xs text-neutral-500 text-right">
          {currentQuestion > 0 ? `Question ${currentQuestion} of ${totalQuestions - 3}` : 'Getting started'}
        </div>
      </div>

      {/* Chat container */}
      <div className="chat-container shadow-lg">
        <div className="flex flex-col h-full">
          {/* Chat header */}
          <div className="chat-header">
            <div className="flex items-center">
              <div className="assistant-avatar h-10 w-10 rounded-full flex items-center justify-center text-white pulse-animation">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
              </div>
              <div className="ml-3">
                <div className="font-medium">AI Assessment Assistant</div>
                <div className="text-xs text-neutral-500">
                  {isSubmitting ? 'Processing your assessment...' : 
                    <span className="flex items-center">
                      <span className="inline-block h-2 w-2 rounded-full bg-green-500 mr-1 animate-pulse"></span> 
                      Online
                    </span>
                  }
                </div>
              </div>
            </div>
          </div>
          
          {/* Chat messages */}
          <div className="chat-messages flex-1 overflow-y-auto" ref={messagesContainerRef}>
            <div className="flex flex-col space-y-4 p-1">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {renderMessage(message)}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          {/* Input area */}
          {!assessmentComplete && currentQuestionIsText() && (
            <form onSubmit={handleTextSubmit} className="input-area">
              <div className="flex items-end space-x-2">
                <div className="flex-1">
                  <label htmlFor="message-input" className="sr-only">Type your message</label>
                  <input
                    id="message-input"
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Type your answer here..."
                    className="message-input focus:ring-2 focus:ring-blue-300 transition-all"
                    disabled={isSubmitting}
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  disabled={!userInput.trim() || isSubmitting}
                  className="send-button hover:bg-blue-600 transition-colors"
                  aria-label="Send message"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Security message */}
      <div className="mt-6 flex items-center justify-center">
        <div className="text-center text-sm text-neutral-500">
          <div className="mb-1 flex items-center justify-center">
            <svg className="mr-1 h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <strong>100% secure and confidential</strong>
          </div>
          <div>We never share your information with third parties.</div>
        </div>
      </div>
    </div>
  )
} 