'use client';

import { useEffect } from 'react';

interface WhatsAppWidgetProps {
  phoneNumber: string;
  name: string;
  status?: string;
  avatar?: string;
  welcomeMessage?: string;
  buttonText?: string;
  autoOpen?: boolean;
}

declare global {
  interface Window {
    initWhatsAppWidget: (config: WhatsAppWidgetProps) => void;
    whatsAppWidgetLoaded?: boolean;
  }
}

export default function WhatsAppWidget({
  phoneNumber,
  name,
  status = "Online",
  avatar = "https://getwidget.com/assets/images/avatar.png",
  welcomeMessage = "Hi there 👋\nHow can I help you?",
  buttonText = "Chat on WhatsApp",
  autoOpen = false
}: WhatsAppWidgetProps) {
  
  useEffect(() => {
    // Check if script is already loaded
    if (window.whatsAppWidgetLoaded) {
      if (window.initWhatsAppWidget) {
        window.initWhatsAppWidget({
          phoneNumber,
          name,
          status,
          avatar,
          welcomeMessage,
          buttonText,
          autoOpen
        });
      }
      return;
    }

    // Load the WhatsApp widget script
    const script = document.createElement('script');
    script.src = 'https://scripts.getwidget.com/whatsapp.js';
    script.async = true;
    script.onload = () => {
      // Mark as loaded
      window.whatsAppWidgetLoaded = true;
      
      // Initialize the widget once the script is loaded
      if (window.initWhatsAppWidget) {
        window.initWhatsAppWidget({
          phoneNumber,
          name,
          status,
          avatar,
          welcomeMessage,
          buttonText,
          autoOpen
        });
      }
    };
    
    document.body.appendChild(script);
    
    // Cleanup function
    return () => {
      // We don't remove the script on unmount to prevent reloading
      // the same script multiple times, causing the duplicate declaration
    };
  }, [phoneNumber, name, status, avatar, welcomeMessage, buttonText, autoOpen]);
  
  // This component doesn't render anything visible
  return null;
} 