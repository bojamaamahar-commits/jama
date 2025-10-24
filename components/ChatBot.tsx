
import React, { useState, useRef, useEffect } from 'react';
import { createChat } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send } from 'lucide-react';
import type { Chat } from '@google/genai';
import { useLanguage } from '../contexts/LanguageContext';

const ChatBot: React.FC = () => {
  const { language, translations } = useLanguage();
  const t = translations.chatBot;

  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChat(createChat(language));
    setMessages([
        {
            role: 'model',
            parts: [{text: t.initialMessage}]
        }
    ]);
  }, [language, t.initialMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chat) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const result = await chat.sendMessage(input);
        const modelMessage: ChatMessage = { role: 'model', parts: [{ text: result.text }] };
        setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
        console.error('Error sending message:', error);
        const errorMessage: ChatMessage = { role: 'model', parts: [{ text: t.errorMessage }] };
        setMessages((prev) => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-800/50 border border-slate-700 rounded-2xl shadow-lg flex flex-col h-[70vh]">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-xl font-bold text-center text-cyan-400">{t.title}</h2>
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${msg.role === 'user' 
                ? 'bg-cyan-600 text-white rounded-br-none rtl:rounded-br-2xl rtl:rounded-bl-none' 
                : 'bg-slate-700 text-slate-200 rounded-bl-none rtl:rounded-bl-2xl rtl:rounded-br-none'}`}>
                {msg.parts[0].text}
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="bg-slate-700 text-slate-200 rounded-2xl rounded-bl-none px-4 py-3">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                       <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-75"></span>
                       <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-150"></span>
                       <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-300"></span>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSend} className="p-4 border-t border-slate-700">
        <div className="flex items-center bg-slate-700 rounded-lg">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.placeholder}
            className="flex-grow p-3 bg-transparent text-slate-200 placeholder-slate-400 focus:outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-3 text-slate-400 hover:text-cyan-400 disabled:text-slate-600 disabled:cursor-not-allowed transition"
            aria-label="Send message"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

// Dummy export for lucide-react
const Send = ({ size }: { size: number }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;


export default ChatBot;
