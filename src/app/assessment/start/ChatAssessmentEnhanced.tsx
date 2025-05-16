'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/Button'
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './ChatAssessmentEnhanced.css'

// Define the aurora text component
interface AuroraTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  speed?: number;
}

const AuroraText = ({ 
  children, 
  className = "", 
  colors = ["#FF0080", "#7928CA", "#0070F3", "#38bdf8"], 
  speed = 1 
}: AuroraTextProps) => {
  const gradientStyle = {
    backgroundImage: `linear-gradient(135deg, ${colors.join(", ")}, ${colors[0]})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animationDuration: `${10 / speed}s`,
  };

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="sr-only">{children}</span>
      <span
        className="relative animate-aurora bg-[length:200%_auto] bg-clip-text text-transparent"
        style={gradientStyle}
        aria-hidden="true"
      >
        {children}
      </span>
    </span>
  );
};

// Define the message types for our chat interface
type MessageRole = 'system' | 'user' | 'assistant';

// Define the form data structure
interface FormData {
  "company-name": string;
  industry: string;
  "company-size": string;
  region: string;
  "data-availability": string;
  "tech-infrastructure": string[] | string;
  "ai-experience": string;
  "primary-goals": string[] | string;
  "business-challenges": string;
}

// Define options structure
interface Option {
  label: string;
  value: string;
  hint?: string;
  selected?: boolean; // For multi-select tracking
}

// Define question structure
interface Question {
  id: string;
  content: string;
  field?: keyof FormData;
  options?: Option[];
  type?: 'text';
  isLongText?: boolean;
  isCompletion?: boolean;
  multiSelect?: boolean; // Flag for multi-select questions
}

// Define message structure
interface Message {
  id: string;
  role: MessageRole;
  content: string;
  options?: Option[];
  isTyping?: boolean;
  multiSelect?: boolean; // Flag for rendering multi-select UI
}

export default function ChatAssessmentEnhanced() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [userInput, setUserInput] = useState('')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [assessmentComplete, setAssessmentComplete] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  // State for tracking multi-select options
  const [selectedOptions, setSelectedOptions] = useState<{[key: string]: Set<string>}>({})
  const [formData, setFormData] = useState<FormData>({
    "company-name": '',
    industry: '',
    "company-size": '',
    region: '',
    "data-availability": '',
    "tech-infrastructure": '',
    "ai-experience": '',
    "primary-goals": '',
    "business-challenges": ''
  })

  // Define questions
  const questions = useRef<Question[]>([
    {
      id: 'welcome',
      content: "👋 **Welcome to the AIML UAE Assessment!**\n\nI&apos;ll help you <AuroraText>Discover Your AI Transformation Path</AuroraText> for your business. This short assessment will allow me to understand your needs and provide personalized AI recommendations.",
      options: [
        { label: "Get started", value: "start" },
        { label: "Tell me more about this assessment", value: "more-info" }
      ]
    },
    {
      id: 'company-name',
      content: "To personalize your experience, what&apos;s the **name of your company or organization**?",
      field: 'company-name',
      type: 'text'
    },
    {
      id: 'industry',
      content: "Great! What **industry** is {{company-name}} in?",
      field: 'industry',
      options: [
        { label: "Healthcare", value: "healthcare" },
        { label: "Finance/Banking", value: "finance" },
        { label: "Retail/E-commerce", value: "retail" },
        { label: "Manufacturing", value: "manufacturing" },
        { label: "Technology", value: "technology" },
        { label: "Education", value: "education" },
        { label: "Government", value: "government" },
        { label: "Energy/Utilities", value: "energy" },
        { label: "Transportation", value: "transportation" },
        { label: "Other", value: "other" }
      ]
    },
    {
      id: 'company-size',
      content: "What&apos;s the **size of {{company-name}}** in terms of employees?",
      field: 'company-size',
      options: [
        { label: "1-10 employees", value: "1-10" },
        { label: "11-50 employees", value: "11-50" },
        { label: "51-200 employees", value: "51-200" },
        { label: "201-1000 employees", value: "201-1000" },
        { label: "1000+ employees", value: "1000+" }
      ]
    },
    {
      id: 'region',
      content: "Where is **{{company-name}}** primarily operating?",
      field: 'region',
      options: [
        { label: "UAE", value: "uae" },
        { label: "Other GCC Countries", value: "gcc" },
        { label: "MENA Region", value: "mena" },
        { label: "Global", value: "global" }
      ]
    },
    {
      id: 'tech-transition',
      content: `Great! Let's talk about your **technology landscape** to understand what AI solutions might work best for you.`,
      options: [
        { label: "Continue", value: "continue" }
      ]
    },
    {
      id: 'tech-infrastructure',
      content: "What **technology infrastructure** is {{company-name}} currently using? (Select all that apply)",
      field: 'tech-infrastructure',
      multiSelect: true,
      options: [
        { label: "Cloud-based", value: "cloud", hint: "Using AWS, Azure, GCP, etc." },
        { label: "On-premise", value: "on-premise", hint: "Local servers and infrastructure" },
        { label: "Hybrid", value: "hybrid", hint: "Mix of cloud and on-premise" },
        { label: "Limited infrastructure", value: "limited", hint: "Basic IT setup" },
        { label: "Not sure", value: "unknown" }
      ]
    },
    {
      id: 'data-availability',
      content: "How would you describe {{company-name}}&apos;s **data readiness**?",
      field: 'data-availability',
      options: [
        { label: "Well-organized data", value: "organized", hint: "Clean, structured data in databases" },
        { label: "Some organized data", value: "some-organized", hint: "Mix of structured and unstructured data" },
        { label: "Mostly unstructured data", value: "unstructured", hint: "Documents, emails, etc." },
        { label: "Limited data available", value: "limited", hint: "Little digitized information" },
        { label: "Not sure", value: "unknown" }
      ]
    },
    {
      id: 'ai-experience',
      content: "What&apos;s {{company-name}}&apos;s **experience with AI** so far?",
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
      content: `✨ Great! You're more than **halfway done**! ✨\nNow let's talk about your **business goals** and challenges to help us provide tailored AI recommendations.`,
      options: [
        { label: "Continue", value: "continue" }
      ]
    },
    {
      id: 'primary-goals',
      content: "What are {{company-name}}&apos;s **primary goals** for implementing AI? (Select all that apply)",
      field: 'primary-goals',
      multiSelect: true,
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
      content: "🎉 **Thank you for completing the assessment!** 🎉\n\nI&apos;m generating your **personalized AI opportunities report** now...",
      isCompletion: true
    }
  ])

  // Calculate progress percentage
  const totalQuestions = questions.current.length
  const progress = Math.min(100, Math.round((currentQuestion / (totalQuestions - 1)) * 100))

  // Update form data
  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    console.log(`Updating form data field "${field}" with value:`, value);
    
    // Special handling for multi-select fields
    if (field === 'tech-infrastructure' || field === 'primary-goals') {
      // Ensure value is always an array for these fields
      const arrayValue = Array.isArray(value) ? value : [value];
      console.log(`Formatted ${field} as array:`, arrayValue);
      
      setFormData(prev => ({
        ...prev,
        [field]: arrayValue
      }));
      return;
    }
    
    // Normal handling for other fields
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }

  // Handle text submission
  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!userInput.trim() || isSubmitting) return
    
    // Find the current question
    const currentQuestionObj = questions.current[currentQuestion]
    
    // Add user&apos;s message to chat
    addMessage({
      id: `user-${Date.now()}`,
      role: 'user',
      content: userInput
    })
    
    // Update form data if this question has a field
    if (currentQuestionObj.field) {
      updateFormData(currentQuestionObj.field, userInput)
    }
    
    // Clear input
    setUserInput('')
    
    // Show next question
    showNextQuestion()
  }

  // Initialize chat with welcome message
  useEffect(() => {
    console.log('Initializing assessment chat...');
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: questions.current[0].content,
          options: questions.current[0].options
        }
      ]);
    }
    console.log('Welcome message set');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Add additional initialization to fix potential race condition
  useEffect(() => {
    // If we still don&apos;t have messages after a short delay, force initialization
    const timer = setTimeout(() => {
      if (messages.length === 0) {
        console.log('Forcing welcome message initialization');
        setMessages([
          {
            id: 'welcome',
            role: 'assistant',
            content: questions.current[0].content,
            options: questions.current[0].options
          }
        ]);
      }
    }, 500);

    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    // Check if content contains React component tags
    if (content.includes('<AuroraText>')) {
      // Split the content by AuroraText tags and process each part
      const parts = content.split(/(<AuroraText>.*?<\/AuroraText>)/);
      return parts.map((part, index) => {
        if (part.startsWith('<AuroraText>') && part.endsWith('</AuroraText>')) {
          // Extract text inside the AuroraText tags
          const text = part.replace('<AuroraText>', '').replace('</AuroraText>', '');
          // Return the AuroraText component with the extracted text
          return <AuroraText key={index}>{text}</AuroraText>;
        } else {
          // Process regular markdown in non-component parts
          const processed = part.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
          return <span key={index} dangerouslySetInnerHTML={{ __html: processed }} />;
        }
      });
    } else {
      // Replace **text** with <strong>text</strong> for bold emphasis
      return content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    }
  }

  // Handle option selection for both single and multi-select
  const handleOptionSelect = async (value: string, questionId: string) => {
    // Prevent multiple clicks while processing
    if (isSubmitting && !questions.current.find(q => q.id === questionId)?.multiSelect) return;
    
    try {
      // Find the current question
      const currentQuestionObj = questions.current.find(q => q.id === questionId)
      
      // For multi-select questions, add/remove from selectedOptions
      if (currentQuestionObj?.multiSelect) {
        // Initialize set if it doesn't exist
        if (!selectedOptions[questionId]) {
          setSelectedOptions(prev => ({ ...prev, [questionId]: new Set() }))
        }
        
        // Toggle the selection
        setSelectedOptions(prev => {
          const newSelections = new Set(prev[questionId] || [])
          
          if (newSelections.has(value)) {
            newSelections.delete(value)
          } else {
            newSelections.add(value)
          }
          
          return { ...prev, [questionId]: newSelections }
        })
        
        // Update the UI to show selected options
        setMessages(prev => {
          return prev.map(msg => {
            if (msg.id === questionId && msg.options) {
              // Find the current selected state for this option
              const updatedOptions = msg.options.map(opt => ({
                ...opt,
                selected: opt.value === value 
                  ? !opt.selected // Toggle the clicked option
                  : opt.selected // Keep others as is
              }))
              
              return { ...msg, options: updatedOptions }
            }
            return msg
          })
        })
        
        return // Don't proceed to next question yet
      }
      
      // For single-select, proceed as before
      setIsSubmitting(true);
      
      // Handle special cases
      if (questionId === 'welcome') {
        if (value === 'more-info') {
          addMessage({
            id: 'more-info-response',
            role: 'assistant',
            content: "This assessment helps us understand your business needs and technical landscape. You&apos;ll answer 9 quick questions, and then we&apos;ll generate a personalized report showing how AI can benefit your specific situation. All your information is kept confidential. Ready to start now?",
            options: [{ label: `Let's begin!`, value: "start" }]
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
      
      // Add user&apos;s selection to the chat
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
    } catch (err) {
      console.error('Error processing selection:', err)
    } finally {
      if (!questions.current.find(q => q.id === questionId)?.multiSelect) {
        setIsSubmitting(false)
      }
    }
  }

  // Submit selected options for multi-select questions
  const handleMultiSelectSubmit = async (questionId: string) => {
    setIsSubmitting(true)
    console.log('Multi-select submission for question:', questionId)
    
    // Get the selected options for this question
    const selectedOptionValues = selectedOptions[questionId] || new Set<string>()
    console.log('Selected options:', Array.from(selectedOptionValues))
    
    // Convert Set to Array for storage
    const selectedValuesArray = Array.from(selectedOptionValues)
    
    // Find the current question being answered
    const currentQ = questions.current.find(q => q.id === questionId)
    if (currentQ && currentQ.field) {
      console.log(`Updating form data field ${currentQ.field} with multi-select values:`, selectedValuesArray)
      
      // Update form data with selected options
      updateFormData(currentQ.field, selectedValuesArray)
      
      // Create user message showing their selection
      const options = currentQ.options || []
      const selectedLabels = options
        .filter(opt => selectedOptionValues.has(opt.value))
        .map(opt => opt.label)
        .join(', ')
      
      // Add user message
      addMessage({
        id: `user-${Date.now()}`,
        role: 'user',
        content: selectedLabels
      })
      
      // Prepare for next question
      await showNextQuestion()
    } else {
      console.error('Could not find matching question or field for ID:', questionId)
    }
    
    setIsSubmitting(false)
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
        const value = formData[key as keyof typeof formData];
        // Check if the value is an array and convert it to a comma-separated string
        const displayValue = Array.isArray(value) ? value.join(', ') : value as string;
        nextContent = nextContent.replace(`{{${key}}}`, displayValue || 'your company');
      })
      
      // Add the next question message before updating currentQuestion state
      addMessage({
        id: questions.current[nextQuestionIndex].id,
        role: 'assistant',
        content: nextContent,
        options: questions.current[nextQuestionIndex].options,
        multiSelect: questions.current[nextQuestionIndex].multiSelect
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

  const submitAssessment = async () => {
    try {
      // Show completion message
      addMessage({
        id: 'processing',
        role: 'assistant',
        content: "Processing your assessment..."
      })
      
      // Validate required fields before submission
      const requiredFields = ['company-name', 'industry', 'company-size', 'region'];
      const missingFields = requiredFields.filter(field => !formData[field as keyof FormData]);
      
      if (missingFields.length > 0) {
        console.error('Missing required fields before submission:', missingFields);
        throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
      }
      
      // Enhanced logging before submission
      console.log('=== FORM SUBMISSION ===');
      console.log('Form data to be submitted:', formData);
      
      // Prepare the submission data
      const submissionData = {
        ...formData,
        submitted_at: new Date().toISOString()
      };
      
      console.log('Making API request to /api/assessment');
      
      try {
        const response = await fetch('/api/assessment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(submissionData),
        });
        
        console.log('API response status:', response.status);
        
        // Check for HTTP errors
        if (!response.ok) {
          console.error('API response error:', response.status, response.statusText);
          throw new Error(`Server responded with status: ${response.status}`);
        }

        // Define response data interface
        interface ResponseData {
          success: boolean;
          message: string;
          sessionId: string;
          warning?: string;
          error?: any;
          timestamp?: string;
        }

        let responseData: ResponseData;
        try {
          responseData = await response.json();
          console.log('API response data:', responseData);
        } catch (e) {
          console.error('Error parsing response:', e);
          throw new Error('Failed to parse server response');
        }

        // Check for failure response
        if (!responseData.success) {
          console.error('API reported failure:', responseData);
          throw new Error(responseData.message || `Server reported an error`);
        }
        
        // Check for required fields in response
        if (!responseData.sessionId) {
          console.error('No session ID in response:', responseData);
          throw new Error('No session ID returned from server');
        }

        // Store the session ID
        sessionStorage.setItem('assessmentSessionId', responseData.sessionId);
        console.log('Session ID saved:', responseData.sessionId);
        
        // Check for warnings in the response
        if (responseData.warning) {
          console.warn('Server warning:', responseData.warning);
          // Add warning message
          addMessage({
            id: 'warning',
            role: 'assistant',
            content: `Note: ${responseData.warning}. Your assessment will continue, but we recommend contacting support if issues persist.`
          });
        }
        
        // Add success message
        addMessage({
          id: 'success',
          role: 'assistant',
          content: "Your assessment has been submitted successfully! We're preparing your personalized AI opportunities report."
        })
        
        // Navigate to the results page after a brief delay
        console.log('Preparing to redirect to results page...');
        setTimeout(() => {
          console.log('Redirecting to results page...');
          router.push(`/assessment/results?session=${responseData.sessionId}`)
        }, 2000)
      } catch (fetchError) {
        console.error('Fetch operation failed:', fetchError);
        throw fetchError;
      }
    } catch (err) {
      console.error('Error in submitAssessment:', err);
      console.error('Error details:', err instanceof Error ? err.message : 'Unknown error type');
      console.error('Form data at time of error:', formData);
      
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
          <motion.div 
            className="assistant-message p-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            {Array.isArray(processMessageContent(message.content)) 
              ? processMessageContent(message.content)
              : <div dangerouslySetInnerHTML={{ __html: processMessageContent(message.content) as string }} />
            }
          </motion.div>
          
          {message.options && message.options.length > 0 && (
            <motion.div 
              className={`flex ${message.multiSelect ? 'flex-col space-y-2' : 'flex-wrap gap-2'} mt-2`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <AnimatePresence>
                {message.multiSelect ? (
                  // Multi-select options with checkboxes
                  <>
                    <div className="text-sm text-neutral-500 mb-1">Select all that apply:</div>
                    {message.options.map((option) => (
                      <motion.div
                        key={option.value}
                        className={`multi-select-option ${option.selected ? 'selected' : ''}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ type: "spring", stiffness: 500, damping: 25 }}
                        onClick={() => handleOptionSelect(option.value, message.id)}
                      >
                        <div className="checkbox-container">
                          <input 
                            type="checkbox" 
                            checked={option.selected || false}
                            readOnly 
                            className="checkbox-input"
                          />
                          <div className={`custom-checkbox ${option.selected ? 'checked' : ''}`}>
                            {option.selected && (
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                                <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </div>
                        <div className="option-content">
                          <span className="option-label">{option.label}</span>
                          {option.hint && <div className="option-hint">{option.hint}</div>}
                        </div>
                      </motion.div>
                    ))}
                    
                    {/* Continue button for multi-select */}
                    <motion.button
                      onClick={() => handleMultiSelectSubmit(message.id)}
                      disabled={isSubmitting || !selectedOptions[message.id] || 
                                selectedOptions[message.id].size === 0}
                      className={`continue-button ${
                        isSubmitting || !selectedOptions[message.id] || 
                        selectedOptions[message.id].size === 0 ? 'disabled' : ''
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 25, delay: 0.2 }}
                    >
                      {isSubmitting ? 'Processing...' : 'Continue'}
                    </motion.button>
                  </>
                ) : (
                  // Single-select options as before
                  message.options.map((option) => (
                    <motion.button
                      key={option.value}
                      onClick={() => handleOptionSelect(option.value, message.id)}
                      className="option-button hover:scale-105 transition-transform"
                      whileHover={{ 
                        scale: 1.05, 
                        boxShadow: "0 10px 15px -3px rgba(179, 146, 240, 0.2)" 
                      }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    >
                      <span className="option-label">{option.label}</span>
                      {option.hint && <div className="option-hint">{option.hint}</div>}
                    </motion.button>
                  ))
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      )
    } else {
      return (
        <motion.div 
          className="user-message p-3 max-w-[85%]"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          {message.content}
        </motion.div>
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
    if (progress < 60) return "You&apos;re making great progress! 👍"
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
          <motion.div 
            className="progress-fill"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          ></motion.div>
        </div>
        <div className="mt-1 text-xs text-neutral-500 text-right">
          {currentQuestion > 0 ? `Question ${currentQuestion} of ${totalQuestions - 3}` : 'Getting started'}
        </div>
      </div>

      {/* Chat container */}
      <motion.div 
        className="chat-container shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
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
                <div className="font-medium text-lg text-primary-600 dark:text-primary-400">AI Assessment Assistant</div>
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
            <div className="flex flex-col space-y-4 p-4">
              {/* Fallback welcome message if messages array is empty */}
              {messages.length === 0 && (
                <div className="flex justify-start">
                  <div className="flex flex-col space-y-3 max-w-[85%]">
                    <div className="assistant-message">
                      <div dangerouslySetInnerHTML={{ 
                        __html: processMessageContent("👋 **Welcome to the AIML UAE Assessment!**\n\nI&apos;ll help you discover how AI can transform your business. This short assessment will allow me to understand your needs and provide personalized AI recommendations.") 
                      }} />
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <button
                        onClick={() => handleOptionSelect("start", "welcome")}
                        className="option-button hover:scale-105 transition-transform"
                      >
                        <span className="option-label">Get started</span>
                      </button>
                      <button
                        onClick={() => handleOptionSelect("more-info", "welcome")}
                        className="option-button hover:scale-105 transition-transform"
                      >
                        <span className="option-label">Tell me more about this assessment</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div 
                    key={message.id} 
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {renderMessage(message)}
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          {/* Input area */}
          {!assessmentComplete && currentQuestionIsText() && (
            <motion.form 
              onSubmit={handleTextSubmit} 
              className="input-area"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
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
                <motion.button
                  type="submit"
                  disabled={!userInput.trim() || isSubmitting}
                  className="send-button hover:bg-blue-600 transition-colors"
                  aria-label="Send message"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </motion.button>
              </div>
            </motion.form>
          )}
        </div>
      </motion.div>
    </div>
  )
} 