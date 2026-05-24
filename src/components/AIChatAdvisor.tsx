/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, MessageSquare, X, ChevronRight, User } from 'lucide-react';
import { Language, TRANSLATIONS } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface AIChatAdvisorProps {
  language: Language;
}

export default function AIChatAdvisor({ language }: AIChatAdvisorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: language === 'fr' 
        ? "Jambo ! Je suis votre Conseiller Solidaire AfriCoop. Comment puis-je vous aider aujourd'hui à développer votre activité, comprendre nos paiements fractionnés, ou investir dans un projet local ?" 
        : language === 'sw'
        ? "Jambo ! Mimi ni Mshauri wako wa AfriCoop. Naweza kukusaidia vipi leo kukuza biashara yako, kuelewa malipo kidogo kidogo, au kuwekeza kwenye mradi wa jamii?"
        : "Jambo! I am your AfriCoop Mutual Advisor. How can I help you today to expand your boutique, understand split payments, or invest in a community project?"
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync initial welcome message if language switches during open session
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([
        {
          role: 'model',
          text: language === 'fr' 
            ? "Jambo ! Je suis votre Conseiller Solidaire AfriCoop. Comment puis-je vous aider aujourd'hui à développer votre activité, comprendre nos paiements fractionnés, ou investir dans un projet local ?" 
            : language === 'sw'
            ? "Jambo ! Mimi ni Mshauri wako wa AfriCoop. Naweza kukusaidia vipi leo kukuza biashara yako, kuelewa malipo kidogo kidogo, au kuwekeza kwenye mradi wa jamii?"
            : "Jambo! I am your AfriCoop Mutual Advisor. How can I help you today to expand your boutique, understand split payments, or invest in a community project?"
        }
      ]);
    }
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Suggested quick prompts based on the context and selected language
  const suggestions = {
    fr: [
      { text: "Rédige une description pour mon miel bio de Casamance", label: "Description miel" },
      { text: "Comment fonctionne le paiement fractionné chez Orange Money ?", label: "Paiement Orange" },
      { text: "De quoi a-t-on besoin pour lever des fonds de séchoir solaire ?", label: "Crowdfunding solaire" }
    ],
    en: [
      { text: "Write a high-quality product description for Bolga baskets", label: "Bolga description" },
      { text: "How do MTN split payments secure the local seller?", label: "MTN split safety" },
      { text: "Explain Celo smart contract for local investment", label: "Smart Contracts" }
    ],
    sw: [
      { text: "Andika maelezo ya kuvutia kuhusu siagi ya Shea ya asili", label: "Maelezo ya Shea" },
      { text: "Je, malipo ya awamu ya Wave yanafanya kazi vipi hapa?", label: "Uendeshaji wa Wave" },
      { text: "Jinsi gani uwekezaji shirikishi unasaidia wakulima wa ndani?", label: "Kukuza Wakulima" }
    ]
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    const userMsg = { role: 'user' as const, text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      // Build stateless conversational history context
      const chatHistory = messages.slice(-8).map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory
        })
      });

      if (!res.ok) {
        throw new Error('Server responded with an error');
      }

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'model', text: data.text }]);
    } catch (error) {
      console.error('Error fetching chatbot response:', error);
      // Nice error message fallback locally
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: language === 'fr' 
          ? "Oups ! Une petite interruption réseau sur AfriCoop. Mais rassurez-vous, nos transactions solidaires restent sécurisées hors-ligne !" 
          : "Oops! A small network interruption occurred. Rest assured, your cooperative transactions remain safe offline!" 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const t = TRANSLATIONS[language];

  return (
    <>
      {/* Floating Action Button */}
      <button
        id="btn-open-chatbot"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-terra-600 hover:bg-terra-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center gap-2 hover:scale-115 cursor-pointer"
        style={{
          boxShadow: '0 20px 25px -5px rgba(194, 94, 45, 0.3), 0 8px 10px -6px rgba(194, 94, 45, 0.3)'
        }}
      >
        <Bot className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden md:max-w-xs transition-all duration-500 whitespace-nowrap font-medium text-sm">
          {t.aiAssistantTitle}
        </span>
        <span className="flex h-3 w-3 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safari-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-safari-green-500"></span>
        </span>
      </button>

      {/* Expandable Chat Drawer */}
      {isOpen && (
        <div
          id="chatbot-drawer"
          className="fixed bottom-24 right-4 md:right-6 w-[92vw] md:w-[420px] max-h-[80vh] h-[550px] bg-white rounded-3xl shadow-2xl flex flex-col z-50 border-2 border-terra-600/20 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-terra-600 to-terra-500 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-xl">
                <Bot className="w-5 h-5 text-safari-beige-100" />
              </div>
              <div>
                <h3 className="font-bold text-[15px] tracking-wide flex items-center gap-1">
                  AfriCoop Guide
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                </h3>
                <p className="text-xs text-safari-beige-100/90 font-medium">
                  {language === 'fr' ? 'Conseiller solidaire IA' : language === 'sw' ? 'Mshauri wako wa AI' : 'Shared AI Advisor'}
                </p>
              </div>
            </div>
            <button
              id="btn-close-chatbot"
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div 
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-safari-beige-50/50 to-white scrollbar-thin"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div className={`p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0 text-white ${msg.role === 'user' ? 'bg-terra-500' : 'bg-safari-green-600'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-terra-600 text-white rounded-tr-none'
                      : 'bg-safari-beige-100/70 text-gray-800 border border-safari-beige-200/50 rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line font-medium">{msg.text}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 max-w-[85%] mr-auto">
                <div className="p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0 text-white bg-safari-green-600">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3.5 bg-safari-beige-100/70 border border-safari-beige-200/50 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1.5 items-center py-2 px-1">
                    <span className="block w-2.5 h-2.5 bg-safari-green-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="block w-2.5 h-2.5 bg-safari-green-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="block w-2.5 h-2.5 bg-safari-green-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestions */}
          <div className="p-3 bg-safari-beige-50/30 border-t border-gray-100 space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-gray-400 font-bold px-1 flex items-center gap-1">
              <MessageSquare className="w-3 h-3 text-terra-600" />
              {language === 'fr' ? 'Suggestions d\'aide' : language === 'sw' ? 'Maswali ya kawaida' : 'Suggested Topics'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions[language].map((sub, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(sub.text)}
                  className="text-xs bg-white hover:bg-terra-50 text-terra-700 hover:text-terra-800 border border-terra-100 px-2.5 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1 cursor-pointer font-medium"
                >
                  {sub.label}
                  <ChevronRight className="w-3 h-3" />
                </button>
              ))}
            </div>
          </div>

          {/* Send Area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputMessage);
            }}
            className="p-3.5 bg-white border-t border-gray-100 flex gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t.aiPlaceholder}
              className="flex-1 border border-gray-200 focus:border-terra-600 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-terra-100 text-gray-800 font-medium transition-all"
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="bg-terra-600 hover:bg-terra-700 text-white rounded-xl px-3.5 py-2.5 transition-all text-sm shrink-0 flex items-center justify-center cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
