import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface InputAreaProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSend, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input);
      setInput('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
  };

  return (
    <div className="border-t border-gray-700 bg-gray-900/90 backdrop-blur-md p-4 sticky bottom-0 z-10">
      <div className="max-w-4xl mx-auto relative flex items-end gap-2 bg-gray-800/50 p-2 rounded-xl border border-gray-700 focus-within:border-indigo-500/50 transition-colors shadow-lg shadow-black/20">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Konu girin (Yazar) veya metin yapıştırın (Düzenle ve Düzelt)..."
          className="w-full bg-transparent text-gray-100 placeholder-gray-400 focus:outline-none resize-none py-3 px-3 min-h-[50px] max-h-[150px] font-sans"
          rows={1}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className={`p-3 rounded-lg mb-0.5 transition-all duration-200 flex items-center justify-center
            ${input.trim() && !isLoading 
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20' 
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
        >
          {isLoading ? (
            <Sparkles className="w-5 h-5 animate-pulse" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </button>
      </div>
      <div className="max-w-4xl mx-auto mt-2 flex justify-between text-xs text-gray-500 font-mono px-1">
        <span>ARVA v9.0 // Academic Architect & Editor</span>
        <span className="hidden sm:inline">Shift + Enter for new line</span>
      </div>
    </div>
  );
};

export default InputArea;