

import React from 'react';
import { UsersIcon, MessageIcon, CogIcon, UserIcon, UsersGroupIcon, LibraryIcon } from '../icons/Icons';

const ActionTooltip = ({ text, children }: { text: string; children: React.ReactNode }) => (
    <div className="relative group flex justify-center">
        {children}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-800 dark:bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
            {text}
        </span>
    </div>
);

type ListType = 'all' | 'dm' | 'group' | 'university';

// FIX: Updated currentUser prop type to use `avatar` and `bg` for consistency.
interface MessageActionsProps {
  onNavigate: (view: string) => void;
  activeListType: ListType;
  setActiveListType: (type: ListType) => void;
  activeConversation: { id: number; type: 'global' | 'dm' | 'group' };
  setActiveConversation: (conversation: { id: number; type: 'global' | 'dm' | 'group' }) => void;
  setMessageView: (view: 'chat' | 'settings') => void;
  initialPrivateChats: any[];
  initialGroupChats: any[];
  currentUser: {
    avatar: string;
    bg: string;
  };
}

const MessageActions: React.FC<MessageActionsProps> = ({ onNavigate, activeListType, setActiveListType, activeConversation, setActiveConversation, setMessageView, initialPrivateChats, initialGroupChats, currentUser }) => {

    const ProfileAvatar = () => (
        // FIX: Updated to use `currentUser.bg` and `currentUser.avatar`
        <div className={`w-6 h-6 rounded-full ${currentUser.bg} flex items-center justify-center text-white text-xs font-bold`}>
            {currentUser.avatar}
        </div>
    );

    const allActions = [
        { name: 'Global Chat', icon: <UsersIcon className="w-6 h-6" />, type: 'conversation', conversationType: 'global' },
        { name: 'All Chats', icon: <MessageIcon className="w-6 h-6" />, type: 'list', conversationType: 'all' },
        { name: 'Direct Messages', icon: <UserIcon className="w-6 h-6" />, type: 'list', conversationType: 'dm' },
        { name: 'Group Messages', icon: <UsersGroupIcon className="w-6 h-6" />, type: 'list', conversationType: 'group' },
        { name: 'University Groups', icon: <LibraryIcon className="w-6 h-6" />, type: 'list', conversationType: 'university' },
        { name: 'Profile', icon: <ProfileAvatar />, type: 'nav', view: 'Profile' },
        { name: 'Settings', icon: <CogIcon className="w-6 h-6" />, type: 'view_change', view: 'settings' },
    ];
    
    const handleClick = (action: any) => {
        if (action.type === 'conversation' && action.conversationType === 'global') {
            setMessageView('chat');
            setActiveConversation({ id: 0, type: 'global' });
        } else if (action.type === 'list') {
            const type = action.conversationType as ListType;
            setMessageView('chat');
            setActiveListType(type);
            
            const currentConvIsInNewList = () => {
                if (activeConversation.type === 'global') return false;
                if (type === 'all') return true;
                if (type === 'dm') return activeConversation.type === 'dm';
                if (type === 'group') return activeConversation.type === 'group';
                if (type === 'university') {
                    if (activeConversation.type !== 'group') return false;
                    const group = initialGroupChats.find(g => g.id === activeConversation.id);
                    return group?.isUniversity;
                }
                return false;
            };

            if (!currentConvIsInNewList()) {
                const allChats = [
                    ...initialPrivateChats.map(c => ({...c, type: 'dm'})),
                    ...initialGroupChats.map(c => ({...c, type: 'group'}))
                ];
                allChats.sort((a, b) => (b.timestamp as Date).getTime() - (a.timestamp as Date).getTime());

                let potentialNewChats = allChats;
                 if (type === 'dm') potentialNewChats = allChats.filter(c => c.type === 'dm');
                 else if (type === 'group') potentialNewChats = allChats.filter(c => c.type === 'group');
                 else if (type === 'university') potentialNewChats = allChats.filter(c => c.type === 'group' && (c as any).isUniversity);

                if (potentialNewChats.length > 0) {
                    const mostRecentChat = potentialNewChats[0];
                    setActiveConversation({ type: mostRecentChat.type as 'dm' | 'group', id: mostRecentChat.id });
                }
            }
        } else if (action.type === 'nav' && action.view) {
            onNavigate(action.view);
        } else if (action.type === 'view_change' && action.view === 'settings') {
            setMessageView('settings');
        }
    };

    const isActive = (action: any) => {
        if (action.type === 'conversation') {
             return activeConversation.type === 'global';
        }
        if (action.type === 'list') {
            if (activeConversation.type === 'global') return false;
            return action.conversationType === activeListType;
        }
        return false;
    };

    return (
        <aside className="h-full flex flex-col items-center py-4">
            <nav>
                <ul className="flex flex-col items-center space-y-3">
                    {allActions.map(action => (
                         <li key={action.name}>
                            <ActionTooltip text={action.name}>
                                <button
                                    onClick={() => handleClick(action)}
                                    className={`w-12 h-12 rounded-full transition-all duration-200 flex items-center justify-center ${
                                        isActive(action)
                                            ? 'bg-blue-500 text-white shadow-md'
                                            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:scale-110'
                                    }`}
                                    aria-label={action.name}
                                    aria-pressed={isActive(action)}
                                >
                                    {action.icon}
                                </button>
                            </ActionTooltip>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default MessageActions;
