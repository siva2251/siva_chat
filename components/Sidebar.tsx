
import React from 'react';
import { 
  SquarePen, 
  Search, 
  Image as ImageIcon, 
  LayoutGrid, 
  FolderOpen,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onNewChat: () => void;
  onSelectSession: (id: string) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  sessions, 
  activeSessionId, 
  onNewChat, 
  onSelectSession,
  isOpen
}) => {
  return (
    <aside className={`${isOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-[#f9f9f9] h-screen flex flex-col border-r border-gray-200 overflow-hidden shrink-0`}>
      <div className="p-4 space-y-2">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <SquarePen size={18} />
          <span className="font-medium">New chat</span>
        </button>
        
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
          <Search size={18} />
          <span>Search chats</span>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
          <ImageIcon size={18} />
          <div className="flex items-center gap-2">
            <span>Images</span>
            <span className="text-[10px] font-bold bg-gray-200 px-1.5 py-0.5 rounded text-gray-500">NEW</span>
          </div>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
          <LayoutGrid size={18} />
          <span>Apps</span>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
          <FolderOpen size={18} />
          <span>Projects</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2">
        <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
          Your chats
        </div>
        <div className="space-y-1">
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectSession(session.id)}
              className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors truncate ${
                activeSessionId === session.id ? 'bg-gray-200' : 'hover:bg-gray-200 text-gray-600'
              }`}
            >
              {session.title || 'Untitled Chat'}
            </button>
          ))}
          {sessions.length === 0 && (
            <div className="px-3 py-4 text-xs text-gray-400 italic">
              No recent chats
            </div>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200">
        <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-[10px] text-white font-bold">U</div>
            <span className="font-medium">Upgrade plan</span>
          </div>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
