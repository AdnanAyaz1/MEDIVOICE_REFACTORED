'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { AI_RESPONSES, CHAT_SUGGESTIONS } from '@/constants';
import type { ChatMessage } from '@/types';

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('appointment') || lower.includes('schedule') || lower.includes('book')) return AI_RESPONSES.appointment;
  if (lower.includes('prescription') || lower.includes('refill') || lower.includes('medication')) return AI_RESPONSES.prescription;
  if (lower.includes('result') || lower.includes('lab')) return AI_RESPONSES.results;
  if (lower.includes('hour') || lower.includes('open') || lower.includes('close')) return AI_RESPONSES.hours;
  if (lower.includes('insurance') || lower.includes('coverage') || lower.includes('accept')) return AI_RESPONSES.insurance;
  return AI_RESPONSES.default;
}

export function useInteractiveChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isExpanded) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isExpanded]);

  useEffect(() => {
    if (messages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages([{
          id: 'welcome',
          text: 'Hello! I\'m MediVoice AI. I can help you schedule appointments, refill prescriptions, check office hours, and more. What can I help you with today?',
          sender: 'ai',
          timestamp: new Date(),
        }]);
        setIsTyping(false);
      }, 1000);
    }
  }, [messages.length]);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(text),
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  }, []);

  return {
    messages,
    input,
    setInput,
    isTyping,
    isExpanded,
    setIsExpanded,
    sendMessage,
    messagesEndRef,
    inputRef,
    suggestions: CHAT_SUGGESTIONS,
  };
}


