import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import MarkdownRenderer from './components/MarkdownRenderer';
import { sendMessageToGemini } from './services/geminiService';
import { Message } from './types';
import { Bot, User, Trash2, AlertTriangle, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      content: `### 🏛️ ARVA 9.0: Akademik Mimar ve Editör (Final)

Mühendislik disipliniyle çalışan hibrit bir akademik sisteme hoş geldiniz.

1.  **Sıfırdan Yazar (Mod 1):** Sadece konu verin, Word'e yapıştırılmaya hazır, temiz ve akademik bir metin oluşturayım. (Analizsiz, doğrudan çıktı).
2.  **Denetle ve Düzelt (Mod 2):** Metninizi yapıştırın. Önce **Stress Test** raporu sunayım, ardından tespit edilen tüm hataları giderip metnin **kusursuz nihai halini** yazayım.

*Yeni bir taslak için konu yazın veya mevcut bir metni düzeltmem için buraya yapıştırın.*`,
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (input: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      const history = messages
        .filter(m => m.id !== 'welcome')
        .map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        }));

      const responseText = await sendMessageToGemini(input, history);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error: any) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: `**⚠️ Sistem Hatası:** ${error.message}`,
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([messages[0]]); 
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#0f172a] text-slate-200">
      <Header />

      {/* Main Chat Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col relative">
        <div className="flex-1 p-4 space-y-6 pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-1
                ${msg.role === 'user' 
                  ? 'bg-blue-600' 
                  : msg.isError ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'}`}
              >
                {msg.role === 'user' ? <User size={18} /> : msg.isError ? <AlertTriangle size={18} /> : <Sparkles size={18} />}
              </div>

              {/* Message Content */}
              <div className={`flex-1 overflow-hidden rounded-2xl p-4 shadow-sm
                ${msg.role === 'user' 
                  ? 'bg-blue-600/10 border border-blue-500/20 text-blue-50' 
                  : 'bg-slate-800/50 border border-slate-700/50'}`}
              >
                 <MarkdownRenderer content={msg.content} />
                 <div className="mt-2 text-[10px] text-gray-500 text-right opacity-70">
                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
             <div className="flex gap-4">
               <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
                 <Bot size={18} />
               </div>
               <div className="bg-slate-800/50 border border-slate-700/50 px-4 py-3 rounded-2xl flex items-center gap-2">
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                 <span className="text-xs text-gray-400 ml-2 font-mono">ARVA 9.0 Derliyor...</span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Floating Clear Button */}
      {messages.length > 1 && (
        <button
          onClick={handleClearChat}
          className="fixed top-20 right-4 lg:right-10 p-2 bg-gray-800/50 hover:bg-red-900/50 text-gray-400 hover:text-red-200 rounded-lg border border-gray-700 transition-all z-30 group"
          title="Sohbeti Temizle"
        >
          <Trash2 size={16} />
          <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-gray-900 text-xs px-2 py-1 rounded border border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Sohbeti Temizle
          </span>
        </button>
      )}

      <InputArea onSend={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;