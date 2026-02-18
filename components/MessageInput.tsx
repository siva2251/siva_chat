
import React, { useState, useRef, useEffect } from 'react';
import { Plus, Mic, AudioLines, ArrowUp } from 'lucide-react';

interface MessageInputProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  return (
    <div className="max-w-3xl mx-auto w-full px-4 pb-8 pt-4">
      <div className="relative flex items-center bg-[#f4f4f4] rounded-[28px] p-2 pr-3 shadow-sm border border-gray-100 focus-within:ring-1 focus-within:ring-gray-300 transition-all">
        <button className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
          <Plus size={20} />
        </button>
        
        <textarea
          ref={textareaRef}
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything"
          className="flex-1 bg-transparent border-none focus:ring-0 text-base py-2.5 px-2 resize-none max-h-48"
        />

        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
            <Mic size={20} />
          </button>
          
          <button 
            onClick={handleSubmit}
            disabled={!input.trim() || isLoading}
            className={`p-2 rounded-full transition-all ${
              input.trim() && !isLoading 
                ? 'bg-black text-white' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
               <div className="w-5 h-5 flex items-center justify-center">
                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
               </div>
            ) : (
              <ArrowUp size={20} />
            )}
          </button>
        </div>
      </div>
      <p className="text-center text-[10px] text-gray-400 mt-3 font-medium">
        Gemini can make mistakes. Check important info.
      </p>
    </div>
  );
};

export default MessageInput;
