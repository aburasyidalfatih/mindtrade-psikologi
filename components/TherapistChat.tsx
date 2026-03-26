import React, { useState, useRef, useEffect } from 'react';
import { createTherapistChat } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, BrainCircuit, RefreshCcw } from 'lucide-react';
import { Chat } from "@google/genai";

const TherapistChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Halo. Saya Dr. Candle. Bagaimana kondisi psikologis trading Anda hari ini? Apakah Anda sedang merasa cemas, serakah, atau baru saja mengalami loss?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize chat session on mount
    chatSessionRef.current = createTherapistChat();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || !chatSessionRef.current) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const result = await chatSessionRef.current.sendMessage({ message: userMsg.text });
      const responseText = result.text;

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || "Maaf, saya sedang merenung. Bisakah ulangi?",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Koneksi terputus. Mohon periksa internet Anda.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const resetChat = () => {
     chatSessionRef.current = createTherapistChat();
     setMessages([
        {
            id: 'welcome-reset',
            role: 'model',
            text: "Sesi baru dimulai. Apa yang sedang membebani pikiran Anda saat ini terkait pasar?",
            timestamp: new Date()
        }
     ]);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col bg-slate-900 md:bg-slate-800 md:border border-slate-700 md:rounded-2xl overflow-hidden mt-4">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="bg-trading-accent/20 p-2 rounded-full">
             <BrainCircuit className="w-6 h-6 text-trading-accent" />
          </div>
          <div>
            <h2 className="font-bold text-white">Dr. Candle (AI)</h2>
            <p className="text-xs text-slate-400">Psikolog Trading Pribadi</p>
          </div>
        </div>
        <button 
            onClick={resetChat}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            title="Reset Sesi"
        >
            <RefreshCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-900">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[70%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1
                ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-trading-accent'}
              `}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
              </div>
              
              <div className={`
                p-4 rounded-2xl text-sm md:text-base leading-relaxed shadow-lg
                ${msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'}
              `}>
                {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                ))}
                <span className="text-[10px] opacity-50 block mt-2 text-right">
                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start w-full">
            <div className="flex gap-3 max-w-[70%]">
              <div className="w-8 h-8 rounded-full bg-trading-accent flex items-center justify-center shrink-0 mt-1">
                 <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700 flex gap-1 items-center">
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-800 border-t border-slate-700">
        <div className="relative max-w-4xl mx-auto flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ceritakan masalah trading Anda (cth: Saya baru saja loss besar karena FOMO)..."
            className="w-full bg-slate-900 text-white border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-trading-accent focus:ring-1 focus:ring-trading-accent resize-none min-h-[50px] max-h-[120px]"
            rows={1}
            style={{ minHeight: '52px' }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`
              p-3 rounded-xl flex items-center justify-center transition-all
              ${!input.trim() || isTyping 
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                : 'bg-trading-accent text-white hover:bg-blue-600 shadow-lg shadow-blue-500/20'}
            `}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TherapistChat;