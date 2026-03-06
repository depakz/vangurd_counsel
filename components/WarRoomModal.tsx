import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Cpu, Terminal } from 'lucide-react';
import { createChatSession, sendMessage } from '../services/geminiService';
import { ChatMessage } from '../types';

interface WarRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WarRoomModal: React.FC<WarRoomModalProps> = ({ isOpen, onClose }) => {
  const [chatSession, setChatSession] = useState<any>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatSession) {
      const session = createChatSession();
      setChatSession(session);
      // Initial greeting
      setMessages([{
        role: 'model',
        text: "I am The Architect. State the nature of your legal conflict for tactical assessment.",
        timestamp: Date.now()
      }]);
    }
  }, [isOpen, chatSession]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const responseText = await sendMessage(chatSession, input);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'model', text: responseText, timestamp: Date.now() }]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[60] bg-obsidian flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-50 p-2 bg-slate hover:bg-cobalt transition-colors group"
          >
            <X className="w-6 h-6 text-cloud" />
          </button>

          {/* Left: Contact Info */}
          <div className="w-full md:w-1/3 bg-slate border-r border-slate-light p-12 flex flex-col justify-between">
            <div>
              <h2 className="font-syne font-bold text-4xl text-cloud mb-2">THE WAR ROOM</h2>
              <p className="font-inter text-cobalt text-sm uppercase tracking-wider mb-12">Encrypted Channel Active</p>
              
              <div className="space-y-8 font-inter text-gray-400">
                <div>
                  <h4 className="text-cloud font-bold mb-1">Direct Line</h4>
                  <p>+1 (212) 555-0199</p>
                </div>
                <div>
                  <h4 className="text-cloud font-bold mb-1">Secure Drop</h4>
                  <p>intel@vanguard.counsel</p>
                </div>
                <div>
                  <h4 className="text-cloud font-bold mb-1">HQ</h4>
                  <p>4400 Innovation Drive,<br/>Palo Alto, CA 94304</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
               <div className="text-[10px] text-gray-600 font-mono">
                 SERVER_STATUS: ONLINE<br/>
                 ENCRYPTION: AES-256<br/>
                 LATENCY: 12ms
               </div>
            </div>
          </div>

          {/* Right: AI Interface */}
          <div className="w-full md:w-2/3 bg-obsidian relative flex flex-col">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
            
            {/* Chat Header */}
            <div className="h-16 border-b border-slate-light flex items-center px-8 bg-obsidian/90 backdrop-blur">
              <Cpu className="w-5 h-5 text-cobalt mr-3" />
              <span className="font-inter text-sm font-bold text-cloud tracking-widest">TACTICAL ASSESSMENT AI</span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 ${
                    msg.role === 'user' 
                      ? 'bg-cobalt text-cloud' 
                      : 'bg-slate border border-slate-light text-gray-300'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      {msg.role === 'model' ? <Terminal size={12} className="text-cobalt"/> : null}
                      <span className="font-mono text-[10px] uppercase opacity-50">
                        {msg.role === 'user' ? 'Client' : 'System'} // {new Date(msg.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="font-inter text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                   <div className="bg-slate border border-slate-light p-3 flex gap-1">
                     <span className="w-2 h-2 bg-cobalt rounded-full animate-bounce"></span>
                     <span className="w-2 h-2 bg-cobalt rounded-full animate-bounce delay-75"></span>
                     <span className="w-2 h-2 bg-cobalt rounded-full animate-bounce delay-150"></span>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="h-24 border-t border-slate-light p-4 bg-slate/20">
              <div className="relative h-full">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Enter briefing parameters..."
                  className="w-full h-full bg-obsidian border border-slate-light text-cloud p-4 pr-12 font-inter text-sm focus:outline-none focus:border-cobalt transition-colors resize-none placeholder-gray-700"
                />
                <button 
                  onClick={handleSend}
                  className="absolute bottom-4 right-4 p-2 text-cobalt hover:text-cloud transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WarRoomModal;
