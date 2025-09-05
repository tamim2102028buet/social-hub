import React, { useState, useMemo } from 'react';
import { SearchIcon, MessageIcon, PlusIcon, UsersIcon } from '../icons/Icons';

interface User {
    id: number;
    name: string;
    username: string;
    avatar: string;
    bg: string;
}

interface Friendships {
    friends: number[];
    requests: number[];
    sentRequests: number[];
}

interface Handlers {
    onAddFriend: (userId: number) => void;
    onCancelRequest: (userId: number) => void;
    onAcceptRequest: (userId: number) => void;
    onDeclineRequest: (userId: number) => void;
    onRemoveFriend: (userId: number) => void;
}

interface FriendsProps {
    onNavigateToChat: (userId: number) => void;
    currentUser: User;
    allUsers: User[];
    friendships: Friendships;
    handlers: Handlers;
}

const Friends: React.FC<FriendsProps> = ({ onNavigateToChat, currentUser, allUsers, friendships, handlers }) => {
    const [friendsTab, setFriendsTab] = useState('friends');
    const [searchTerm, setSearchTerm] = useState('');

    const { friends, requests, sentRequests } = friendships;
    const { onAcceptRequest, onDeclineRequest, onAddFriend, onCancelRequest, onRemoveFriend } = handlers;

    const friendsList = useMemo(() => allUsers.filter(u => friends.includes(u.id)), [allUsers, friends]);
    const requestsList = useMemo(() => allUsers.filter(u => requests.includes(u.id)), [allUsers, requests]);
    const sentRequestsList = useMemo(() => allUsers.filter(u => sentRequests.includes(u.id)), [allUsers, sentRequests]);
    const suggestionsList = useMemo(() => allUsers.filter(u => 
        u.id !== currentUser.id &&
        !friends.includes(u.id) &&
        !requests.includes(u.id) &&
        !sentRequests.includes(u.id)
    ), [allUsers, currentUser.id, friends, requests, sentRequests]);


    const tabs = [
        { id: 'friends', label: 'My Friends', count: friendsList.length },
        { id: 'requests', label: 'Requests', count: requestsList.length },
        { id: 'sent', label: 'Sent', count: sentRequestsList.length },
        { id: 'suggestions', label: 'Suggestions', count: suggestionsList.length }
    ];

    const UserCard = ({ user, children }: { user: any; children: React.ReactNode }) => (
        <div className="flex items-center space-x-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
          <div className={`w-10 h-10 rounded-full ${user.bg} flex-shrink-0 flex items-center justify-center text-white font-bold`}>{user.avatar}</div>
          <div className="flex-grow overflow-hidden">
            <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{user.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">@{user.username}</p>
          </div>
          <div className="ml-auto flex items-center gap-2 shrink-0">{children}</div>
        </div>
    );

    const renderContent = () => {
        const lowercasedFilter = searchTerm.toLowerCase();
        const getFilteredList = (list: User[]) => list.filter(u => u.name.toLowerCase().includes(lowercasedFilter));

        switch (friendsTab) {
            case 'friends': return getFilteredList(friendsList).map(user => (
                <UserCard key={user.id} user={user}>
                    <button onClick={() => onNavigateToChat(user.id)} title="Message" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors text-slate-500 dark:text-slate-400"><MessageIcon className="w-5 h-5"/></button>
                    <button onClick={() => onRemoveFriend(user.id)} className="text-sm font-semibold bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600">Remove</button>
                </UserCard>
            ));
            case 'requests': return getFilteredList(requestsList).map(user => (
                <UserCard key={user.id} user={user}>
                    <button onClick={() => onAcceptRequest(user.id)} className="text-sm font-semibold bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-3 py-1.5 rounded-lg hover:bg-blue-200">Accept</button>
                    <button onClick={() => onDeclineRequest(user.id)} className="text-sm font-semibold bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-300">Decline</button>
                </UserCard>
            ));
            case 'sent': return getFilteredList(sentRequestsList).map(user => (
                <UserCard key={user.id} user={user}>
                    <button onClick={() => onCancelRequest(user.id)} className="text-sm font-semibold bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-300">Cancel Request</button>
                </UserCard>
            ));
            case 'suggestions': return getFilteredList(suggestionsList).map(user => (
                <UserCard key={user.id} user={user}>
                    <button onClick={() => onAddFriend(user.id)} className="text-sm font-semibold bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-3 py-1.5 rounded-lg hover:bg-blue-200 flex items-center gap-1.5"><PlusIcon className="w-4 h-4" /> Add Friend</button>
                </UserCard>
            ));
            default: return null;
        }
    };
    
    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex flex-col h-full overflow-hidden">
            <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex-shrink-0 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div className="flex items-center gap-3">
                    <UsersIcon className="w-6 h-6 text-blue-500" />
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Friends</h2>
                </div>
                <div className="relative w-full sm:max-w-xs">
                    <input 
                        type="text" 
                        placeholder="Search friends..." 
                        value={searchTerm} 
                        onChange={e => setSearchTerm(e.target.value)} 
                        className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-full py-2.5 pl-10 pr-4 border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500"
                    />
                    <SearchIcon 
                        className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                </div>
            </header>
            <nav className="p-2 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
                <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-900/50 p-1 rounded-lg">
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setFriendsTab(tab.id)} className={`flex-1 px-3 py-1.5 text-sm font-semibold rounded-md transition-colors flex justify-center items-center gap-2 ${friendsTab === tab.id ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600/50'}`}>
                            {tab.label}
                            {tab.count > 0 && <span className={`text-xs font-bold rounded-full px-2 py-0.5 ${friendsTab === tab.id ? 'bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-300' : 'bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-200'}`}>{tab.count}</span>}
                        </button>
                    ))}
                </div>
            </nav>
            <main className="flex-grow overflow-y-auto p-4 space-y-3">
                {renderContent()}
            </main>
        </div>
    );
};

export default Friends;
