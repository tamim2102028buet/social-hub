import React, { useState, useEffect, useMemo, useRef } from 'react';
import { SearchIcon, UsersIcon, UsersGroupIcon, CogIcon, PaperclipIcon, DocumentIcon, DownloadIcon, DocumentTextIcon, EyeIcon } from '../icons/Icons';
import { PinIcon } from '../icons/Icons2';
import GroupSettingsModal from './GroupSettingsModal';

const MenuIcon: React.FC<{onClick: () => void}> = ({onClick}) => (
    <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 cursor-pointer text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200" fill="none" viewBox="0 0 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const BackIcon: React.FC<{onClick: () => void}> = ({onClick}) => (
    <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 cursor-pointer text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200" fill="none" viewBox="0 0 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const SendIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
    </svg>
);

interface IconProps {
  className?: string;
}

const globalChatInfo = { id: 0, name: 'Global Chat', message: 'Public discussion room', avatar: 'G', bg: 'bg-purple-500' };

type ListType = 'all' | 'dm' | 'group' | 'university';

type Attachment = {
    name: string;
    type: 'image' | 'file';
    url: string;
    size: string;
};

interface Message {
    id: number;
    text: string;
    sender: 'me' | 'other';
    time?: string;
    pinned: boolean;
    senderName?: string;
    senderUsername?: string;
    senderAvatar?: string;
    senderBg?: string;
    attachment?: Attachment;
}

interface MessagesProps {
    activeListType: ListType;
    setActiveListType: (type: ListType) => void;
    activeConversation: { id: number; type: 'global' | 'dm' | 'group' };
    setActiveConversation: (conversation: { id: number; type: 'global' | 'dm' | 'group' }) => void;
    privateChats: any[];
    groupChats: any[];
    onGroupMemberChange: (groupId: number, newMembers: number[]) => void;
    allUsers: any[];
    currentUser: any;
    messagesByChatId: any;
    setMessagesByChatId: React.Dispatch<React.SetStateAction<any>>;
}

const Messages: React.FC<MessagesProps> = ({ activeListType, setActiveListType, activeConversation, setActiveConversation, privateChats, groupChats, onGroupMemberChange, allUsers, currentUser, messagesByChatId, setMessagesByChatId }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [messageInput, setMessageInput] = useState('');
    const [fileToSend, setFileToSend] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isGroupSettingsOpen, setIsGroupSettingsOpen] = useState(false);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileToSend(file);
            if (file.type.startsWith('image/')) {
                const url = URL.createObjectURL(file);
                setPreviewUrl(url);
            } else {
                setPreviewUrl(null);
            }
        }
        e.target.value = ''; // Reset file input to allow selecting the same file again
    };
    
    const removeFileToSend = () => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }
        setFileToSend(null);
        setPreviewUrl(null);
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!messageInput.trim() && !fileToSend) return;

        let attachmentData: Attachment | undefined = undefined;
        if (fileToSend) {
            const isImage = fileToSend.type.startsWith('image/');
            const url = isImage && previewUrl ? previewUrl : URL.createObjectURL(fileToSend);
            attachmentData = {
                name: fileToSend.name,
                type: isImage ? 'image' : 'file',
                url: url,
                size: `${(fileToSend.size / 1024).toFixed(1)} KB`
            };
        }

        const baseMessage = {
            id: Date.now(),
            text: messageInput,
            sender: 'me' as const,
            pinned: false,
            attachment: attachmentData,
        };

        setMessagesByChatId((prev: any) => {
            const newMessages = { ...prev };
            const { type, id } = activeConversation;
            
            if (type === 'global') {
                newMessages.global = [...newMessages.global, baseMessage];
            } else if (type === 'dm') {
                const updatedDm = { ...baseMessage, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) };
                newMessages.dm[id] = [...(newMessages.dm[id] || []), updatedDm];
            } else if (type === 'group') {
                const updatedGroup = { ...baseMessage, senderName: currentUser.name, senderUsername: currentUser.username, senderAvatar: currentUser.avatar, senderBg: currentUser.bg };
                newMessages.group[id] = [...(newMessages.group[id] || []), updatedGroup];
            }
            return newMessages;
        });

        setMessageInput('');
        setFileToSend(null);
        setPreviewUrl(null);
    };
    
    const handlePinToggle = (messageId: number) => {
         setMessagesByChatId((prev: any) => {
            const newMessages = { ...prev };
            const { type, id } = activeConversation;
            const chatMessages = newMessages[type][id];
            
            if (chatMessages) {
                newMessages[type][id] = chatMessages.map((msg: Message) => 
                    msg.id === messageId ? { ...msg, pinned: !msg.pinned } : msg
                );
            }
            return newMessages;
        });
    }

    const chatListToDisplay = useMemo(() => {
        const allChats = [
            ...privateChats.map(c => ({ ...c, type: 'dm' as const })),
            ...groupChats.map(c => ({ ...c, type: 'group' as const })),
        ];

        allChats.sort((a, b) => (b.timestamp as Date).getTime() - (a.timestamp as Date).getTime());

        let filteredChats = allChats;
        if (activeListType === 'dm') {
            filteredChats = allChats.filter(chat => chat.type === 'dm');
        } else if (activeListType === 'group') {
            filteredChats = allChats.filter(chat => chat.type === 'group');
        } else if (activeListType === 'university') {
            filteredChats = allChats.filter(chat => chat.type === 'group' && (chat as any).isUniversity);
        }

        return filteredChats.filter(chat => chat.name.toLowerCase().includes(searchTerm.toLowerCase()));

    }, [activeListType, searchTerm, privateChats, groupChats]);

    const searchPlaceholder = useMemo(() => {
        switch(activeListType) {
            case 'dm': return "Search direct messages...";
            case 'group': return "Search group messages...";
            case 'university': return "Search university groups...";
            case 'all':
            default:
                return "Search all chats...";
        }
    }, [activeListType]);


    const activeChat = useMemo(() => {
        switch (activeConversation.type) {
            case 'global':
                return globalChatInfo;
            case 'dm':
                return privateChats.find(c => c.id === activeConversation.id) || privateChats[0];
            case 'group':
                return groupChats.find(c => c.id === activeConversation.id) || groupChats[0];
            default:
                return globalChatInfo;
        }
    }, [activeConversation, privateChats, groupChats]);
    
    const currentMessages: Message[] = useMemo(() => {
        const { type, id } = activeConversation;
        const messages = messagesByChatId[type]?.[id] || [];
        return [...messages].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    }, [activeConversation, messagesByChatId]);

    const isCurrentUserAdmin = activeConversation.type === 'group' && (activeChat as any)?.adminId === currentUser.id;

    const ChatList = () => (
        <>
            <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center space-x-4">
                    <MenuIcon onClick={() => setIsMenuOpen(true)} />
                    <div className="relative flex-grow">
                        <input 
                            type="text" 
                            placeholder={searchPlaceholder} 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-100 dark:bg-slate-700 rounded-full py-2.5 pl-10 pr-4 focus:ring-0 border border-slate-200 dark:border-slate-600 focus:border-blue-500" />
                        <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                </div>
            </div>
            <div className="overflow-y-auto">
                {chatListToDisplay.map(chat => (
                    <div key={`${chat.type}-${chat.id}`} onClick={() => setActiveConversation({ id: chat.id, type: chat.type })} className={`flex items-center p-4 cursor-pointer border-l-4 ${activeConversation.id === chat.id && activeConversation.type === chat.type ? 'border-blue-500 bg-slate-50 dark:bg-slate-700/50' : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}>
                        <div className={`w-12 h-12 rounded-full ${chat.bg} flex-shrink-0 flex items-center justify-center text-white font-bold text-xl mr-4`}>
                            {chat.avatar}
                        </div>
                        <div className="flex-grow overflow-hidden">
                            <div className="flex justify-between items-center">
                                <p className="font-semibold">{chat.name}</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500">{chat.time}</p>
                            </div>
                            <div className="flex justify-between items-start">
                                <p className="text-sm text-slate-500 dark:text-slate-400 truncate pr-2">{chat.message}</p>
                                {chat.unread > 0 && (
                                    <span className="bg-blue-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                        {chat.unread}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );

    const SettingsMenu = () => (
        <>
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-4">
                <BackIcon onClick={() => setIsMenuOpen(false)} />
                <h2 className="text-xl font-semibold">Settings</h2>
            </div>
            <div className="p-4 space-y-4">
                <button onClick={() => alert('Navigating to Contacts...')} className="w-full text-left cursor-pointer hover:text-blue-500">Contacts</button>
                <button onClick={() => alert('Navigating to Privacy and Security...')} className="w-full text-left cursor-pointer hover:text-blue-500">Privacy and Security</button>
                <button onClick={() => alert('Navigating to Chat Settings...')} className="w-full text-left cursor-pointer hover:text-blue-500">Chat Settings</button>
                <button onClick={() => alert('Navigating to Help...')} className="w-full text-left cursor-pointer hover:text-blue-500">Help</button>
            </div>
        </>
    );
    
    return (
        <>
        {isGroupSettingsOpen && activeChat && activeConversation.type === 'group' && (
            <GroupSettingsModal 
                group={activeChat as any} 
                onClose={() => setIsGroupSettingsOpen(false)}
                allUsers={allUsers}
                onMemberChange={onGroupMemberChange}
            />
        )}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex overflow-hidden h-full">
            {/* Left Pane */}
            <div className="w-full lg:w-1/3 border-r border-slate-200 dark:border-slate-700 flex flex-col">
               {isMenuOpen ? <SettingsMenu /> : <ChatList />}
            </div>

            {/* Right Pane */}
            <div className="hidden lg:flex w-2/3 flex-col">
                {/* Header */}
                <div className="p-3 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-4">
                     <div className={`w-10 h-10 rounded-full ${activeChat?.bg} flex-shrink-0 flex items-center justify-center text-white font-bold text-lg`}>
                        {activeConversation.type === 'global' ? <UsersIcon className="w-6 h-6"/> : activeConversation.type === 'group' ? <UsersGroupIcon className="w-6 h-6" /> : activeChat?.avatar}
                    </div>
                    <div className="flex-grow">
                        <h3 className="font-semibold">{activeChat?.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {activeConversation.type === 'global' ? 'Public discussion room' : activeConversation.type === 'group' ? `${(activeChat as any).members.length} members` : 'online'}
                        </p>
                    </div>
                    {isCurrentUserAdmin && (
                        <button onClick={() => setIsGroupSettingsOpen(true)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">
                            <CogIcon className="w-6 h-6" />
                        </button>
                    )}
                </div>

                {/* Messages */}
                <div className="flex-grow p-6 overflow-y-auto bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="space-y-4">
                        {currentMessages.map(msg => (
                            <div key={msg.id} className={`flex items-end gap-2 group ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'other' && <div className={`w-8 h-8 rounded-full ${msg.senderBg || activeChat?.bg} flex-shrink-0 flex items-center justify-center text-white font-bold`}>{msg.senderAvatar || activeChat?.avatar}</div>}
                                <div className={`relative max-w-md p-3 rounded-2xl ${msg.sender === 'me' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-slate-200 dark:bg-slate-700 rounded-bl-none'}`}>
                                    {msg.pinned && <div className="absolute -top-2 left-2 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1"><PinIcon className="w-3 h-3"/> Pinned</div>}
                                    {msg.sender === 'other' && msg.senderName && (<div className="flex items-baseline space-x-2 mb-1"><p className="font-bold text-sm text-blue-500 dark:text-blue-400">{msg.senderName}</p><p className="text-xs text-slate-500 dark:text-slate-400">@{msg.senderUsername}</p></div>)}
                                    
                                    {msg.attachment && (
                                        <div className={`mt-1 ${msg.text ? 'mb-2' : ''}`}>
                                            {msg.attachment.type === 'image' ? (
                                                <a href={msg.attachment.url} target="_blank" rel="noopener noreferrer">
                                                    <img src={msg.attachment.url} alt={msg.attachment.name} className="max-w-xs max-h-64 rounded-lg cursor-pointer object-cover" />
                                                </a>
                                            ) : (
                                                <div className={`p-3 rounded-lg max-w-xs ${msg.sender === 'me' ? 'bg-blue-400' : 'bg-slate-300 dark:bg-slate-600'}`}>
                                                    <div className="flex items-center gap-3">
                                                        <DocumentTextIcon className={`w-8 h-8 flex-shrink-0 ${msg.sender === 'me' ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`} />
                                                        <div className="overflow-hidden">
                                                            <p className={`font-semibold truncate text-sm ${msg.sender === 'me' ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>{msg.attachment.name}</p>
                                                            <p className={`text-xs ${msg.sender === 'me' ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{msg.attachment.size}</p>
                                                        </div>
                                                    </div>
                                                    <div className={`mt-2 pt-2 border-t flex items-center justify-end gap-2 ${msg.sender === 'me' ? 'border-blue-300' : 'border-slate-400 dark:border-slate-500'}`}>
                                                        <button onClick={() => alert(`Opening ${msg.attachment.name}`)} className={`flex items-center gap-1 text-xs font-semibold p-1 rounded ${msg.sender === 'me' ? 'text-white hover:bg-blue-300' : 'text-slate-600 dark:text-slate-200 hover:bg-slate-400 dark:hover:bg-slate-500'}`}>
                                                            <EyeIcon className="w-3 h-3" />
                                                            Open
                                                        </button>
                                                        <a href={msg.attachment.url} download={msg.attachment.name} className={`flex items-center gap-1 text-xs font-semibold p-1 rounded ${msg.sender === 'me' ? 'text-white hover:bg-blue-300' : 'text-slate-600 dark:text-slate-200 hover:bg-slate-400 dark:hover:bg-slate-500'}`}>
                                                            <DownloadIcon className="w-3 h-3" />
                                                            Download
                                                        </a>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    {msg.text && <p className="break-words">{msg.text}</p>}
                                    
                                    <button onClick={() => handlePinToggle(msg.id)} className={`absolute top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity ${msg.sender === 'me' ? '-left-4' : '-right-4'}`}>
                                      <PinIcon className={`w-4 h-4 transition-colors ${msg.pinned ? 'text-yellow-500' : 'text-slate-500'}`} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Input */}
                <form onSubmit={handleSendMessage} className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                    {fileToSend && (
                        <div className="mb-2">
                            <div className="relative inline-flex items-center gap-3 p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                                {previewUrl ? (
                                   <img src={previewUrl} alt="Preview" className="h-12 w-12 object-cover rounded-md" />
                                ) : (
                                   <div className="w-12 h-12 bg-slate-200 dark:bg-slate-600 rounded-md flex items-center justify-center flex-shrink-0">
                                       <DocumentIcon className="w-6 h-6 text-slate-500" />
                                   </div>
                                )}
                                <div className="text-sm overflow-hidden">
                                   <p className="font-semibold text-slate-800 dark:text-slate-200 truncate" title={fileToSend.name}>{fileToSend.name}</p>
                                   <p className="text-slate-500 dark:text-slate-400">{(fileToSend.size / 1024).toFixed(2)} KB</p>
                               </div>
                                <button type="button" onClick={removeFileToSend} className="absolute -top-2 -right-2 bg-slate-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold hover:bg-black" aria-label="Remove file">&times;</button>
                            </div>
                        </div>
                    )}
                    <div className="flex items-center space-x-2">
                        <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />
                        <button type="button" onClick={() => fileInputRef.current?.click()} className="p-3 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
                            <PaperclipIcon className="w-6 h-6"/>
                        </button>
                        <input 
                            type="text" 
                            placeholder="Type a message..." 
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            className="flex-grow bg-slate-100 dark:bg-slate-700 rounded-full py-3 px-5 focus:ring-0 border border-slate-200 dark:border-slate-600 focus:border-blue-500" />
                        <button type="submit" className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 transition-colors disabled:bg-slate-400 dark:disabled:bg-slate-600" disabled={!messageInput.trim() && !fileToSend}>
                            <SendIcon className="w-6 h-6"/>
                        </button>
                    </div>
                </form>
            </div>
        </div>
        </>
    );
};

export default Messages;