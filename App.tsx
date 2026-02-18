
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import MessageInput from './components/MessageInput';
import { ChatSession, Message } from './types';
import { geminiService } from './services/geminiService';
import { 
  PanelLeft, 
  ChevronDown, 
  Gift, 
  Settings, 
  RefreshCcw, 
  UserCircle 
} from 'lucide-react';

const App: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  // Initialize first session if none exists
  useEffect(() => {
    const saved = localStorage.getItem('chat_sessions');
    if (saved) {
      const parsed = JSON.parse(saved);
      setSessions(parsed);
      if (parsed.length > 0) setActiveSessionId(parsed[0].id);
    }
  }, []);

  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem('chat_sessions', JSON.stringify(sessions));
    }
  }, [sessions]);

  const activeSession = sessions.find(s => s.id === activeSessionId);

  const handleNewChat = useCallback(() => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: '',
      messages: [],
      createdAt: Date.now(),
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
  }, []);

  const handleSendMessage = async (content: string) => {
    let currentSessionId = activeSessionId;
    
    // Create new session if none is active
    if (!currentSessionId) {
      const newId = Date.now().toString();
      const newSession: ChatSession = {
        id: newId,
        title: content.slice(0, 30),
        messages: [],
        createdAt: Date.now(),
      };
      setSessions(prev => [newSession, ...prev]);
      setActiveSessionId(newId);
      currentSessionId = newId;
    }

    const userMessage: Message = { role: 'user', content };
    
    // Update UI with user message immediately
    setSessions(prev => prev.map(s => {
      if (s.id === currentSessionId) {
        return { 
          ...s, 
          messages: [...s.messages, userMessage],
          title: s.title || content.slice(0, 40)
        };
      }
      return s;
    }));

    setIsTyping(true);

    try {
      const currentMessages = [...(activeSession?.messages || []), userMessage];
      const stream = geminiService.sendMessageStream(currentMessages);
      
      let fullResponse = '';
      
      // Update with model placeholder
      setSessions(prev => prev.map(s => {
        if (s.id === currentSessionId) {
          return { ...s, messages: [...s.messages, { role: 'model', content: '' }] };
        }
        return s;
      }));

      for await (const chunk of stream) {
        if (chunk) {
          fullResponse += chunk;
          setSessions(prev => prev.map(s => {
            if (s.id === currentSessionId) {
              const newMsgs = [...s.messages];
              newMsgs[newMsgs.length - 1].content = fullResponse;
              return { ...s, messages: newMsgs };
            }
            return s;
          }));
        }
      }
    } catch (error) {
      console.error(error);
      // Optional: Add error message to UI
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      <Sidebar 
        sessions={sessions}
        activeSessionId={activeSessionId}
        onNewChat={handleNewChat}
        onSelectSession={setActiveSessionId}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header */}
        <header className="h-14 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-2">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
              >
                <PanelLeft size={20} />
              </button>
            )}
            <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-colors group">
              <span className="text-lg font-semibold text-gray-700">ChatGPT</span>
              <ChevronDown size={16} className="text-gray-400 group-hover:text-gray-600" />
            </button>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
            <button className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold hover:bg-blue-100 transition-colors">
              <Gift size={14} />
              Free offer
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
              <RefreshCcw size={18} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
              <UserCircle size={22} />
            </button>
          </div>
        </header>

        {/* Content */}
        {!activeSession || activeSession.messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <h1 className="text-3xl font-semibold text-gray-800 mb-12">What can I help with?</h1>
            <div className="w-full">
              <MessageInput onSendMessage={handleSendMessage} isLoading={isTyping} />
            </div>
            
            {/* Quick Actions/Suggested Grid */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl w-full px-4">
              {['Summarize text', 'Write code', 'Explain concept', 'Create image'].map(text => (
                <button 
                  key={text}
                  onClick={() => handleSendMessage(text)}
                  className="px-4 py-3 text-sm text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 text-left transition-all"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <ChatArea messages={activeSession.messages} isTyping={isTyping} />
            <div className="shrink-0 border-t border-gray-100 bg-white md:bg-transparent">
               <MessageInput onSendMessage={handleSendMessage} isLoading={isTyping} />
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default App;
