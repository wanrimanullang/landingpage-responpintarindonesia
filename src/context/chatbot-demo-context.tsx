import React, { createContext, useContext, useState, useCallback } from 'react';

interface ChatbotDemoModalContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ChatbotDemoModalContext = createContext<ChatbotDemoModalContextValue | null>(null);

export function ChatbotDemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <ChatbotDemoModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </ChatbotDemoModalContext.Provider>
  );
}

export function useChatbotDemoModal(): ChatbotDemoModalContextValue {
  const context = useContext(ChatbotDemoModalContext);
  if (!context) {
    throw new Error('useChatbotDemoModal must be used within a ChatbotDemoModalProvider');
  }
  return context;
}
