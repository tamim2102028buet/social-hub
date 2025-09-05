import React, { useState, useMemo, useRef, useEffect } from 'react';
import { UserIcon, DocumentTextIcon } from '../icons/Icons';

// Define types here for clarity, or import them if they are in a central types file.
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

interface SearchProps {
  currentUser: { id: number; };
  allUsers: User[];
  friendships: Friendships;
  handlers: Handlers;
  onViewProfile: (user: { name: string; username: string; }) => void;
}

const FriendshipButton: React.FC<{ user: User, friendships: Friendships, handlers: Handlers }> = ({ user, friendships, handlers }) => {
  const { friends, requests, sentRequests } = friendships;
  const { onAddFriend, onCancelRequest, onAcceptRequest, onDeclineRequest, onRemoveFriend } = handlers;
  
  const status = useMemo(() => {
    if (friends.includes(user.id)) return 'FRIENDS';
    if (sentRequests.includes(user.id)) return 'SENT';
    if (requests.includes(user.id)) return 'REQUESTED_YOU';
    return 'NONE';
  }, [user.id, friends, requests, sentRequests]);

  switch (status) {
    case 'FRIENDS':
      return <button onClick={() => onRemoveFriend(user.id)} className="ml-auto font-semibold px-4 py-1.5 rounded-lg text-sm transition-colors bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/50">Friends</button>;
    case 'SENT':
      return <button onClick={() => onCancelRequest(user.id)} className="ml-auto font-semibold px-4 py-1.5 rounded-lg text-sm transition-colors bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200">Request Sent</button>;
    case 'REQUESTED_YOU':
      return (
        <div className="ml-auto flex gap-2">
            <button onClick={() => onAcceptRequest(user.id)} className="font-semibold px-4 py-1.5 rounded-lg text-sm bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">Accept</button>
            <button onClick={() => onDeclineRequest(user.id)} className="font-semibold px-4 py-1.5 rounded-lg text-sm bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200">Decline</button>
        </div>
      );
    default:
      return <button onClick={() => onAddFriend(user.id)} className="ml-auto font-semibold px-4 py-1.5 rounded-lg text-sm transition-colors bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 hover:bg-blue-200">Add Friend</button>;
  }
};

const dummyPosts = [
    { content: 'Just witnessed an amazing sunset today. Life is beautiful! 🌅', author: 'Ahmed Ali' },
    { content: 'Started a new project and learning React! Anyone knows good tutorials?', author: 'Rahim Sheikh' },
    { content: 'Finally finished my semester exams! Time for a break.', author: 'John Doe' },
    { content: 'Loving the new features on SocialHub! The gaming section is so cool. 🎮', author: 'Salman Hossain' },
    { content: 'Anyone up for a study session for the upcoming finals?', author: 'Omar Faruk' },
    { content: 'Sharing my CV for anyone who wants a template. Good luck with the job applications!', author: 'Rahim Sheikh' },
    { content: 'Hey everyone, check out my lecture notes for PHY 103! Hope it helps with the finals prep.', author: 'Karim Ahmed' },
    { content: 'The Robotics Club is looking for new members for an upcoming competition.', author: 'BUET Robotics Club' },
    { content: 'Looking for summer internship opportunities in software engineering.', author: 'Arif Khan'}
];

const recentActivitySuggestions = [
    { 
        type: 'post', 
        id: 1,
        user: 'Rahim Sheikh', 
        content: 'Sharing my CV for anyone who wants a template...', 
        query: 'Rahim Sheikh',
        icon: <DocumentTextIcon className="w-5 h-5 text-indigo-500" />
    },
    { 
        type: 'post', 
        id: 2,
        user: 'Karim Ahmed', 
        content: 'Hey everyone, check out my lecture notes for PHY 103!', 
        query: 'Karim Ahmed',
        icon: <DocumentTextIcon className="w-5 h-5 text-teal-500" />
    },
    { 
        type: 'post', 
        id: 4,
        user: 'BUET Robotics Club', 
        content: 'The Robotics Club is looking for new members for an upcoming competition.', 
        query: 'Robotics Club',
        icon: <DocumentTextIcon className="w-5 h-5 text-red-500" />
    },
];

const Search: React.FC<SearchProps> = ({ currentUser, allUsers, friendships, handlers, onViewProfile }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSuggestionClick = (suggestion: string) => {
    setSearchTerm(suggestion);
  };

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return [];
    return allUsers.filter(user =>
      user.id !== currentUser.id &&
      (user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.includes(searchTerm))
    );
  }, [searchTerm, allUsers, currentUser.id]);

  const filteredPosts = useMemo(() => {
    if (!searchTerm) return [];
    return dummyPosts.filter(post =>
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm transition-colors duration-300 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Search</h2>
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for posts, people, or topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 dark:placeholder-slate-400 rounded-lg border border-slate-200 dark:border-slate-600 focus:border-blue-500 focus:ring-0"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
          </div>
        </div>
      </div>
      
      {!searchTerm ? (
        <div>
          <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-100">Recent Activity</h3>
           <div className="space-y-3">
            {recentActivitySuggestions.map(item => (
              <div 
                key={item.id}
                onClick={() => handleSuggestionClick(item.query)}
                className="flex items-start space-x-4 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors duration-200 cursor-pointer"
              >
                <div className="flex-shrink-0 mt-1">{item.icon}</div>
                <div className="flex-grow">
                    {item.type === 'post' && (
                        <p className="text-slate-700 dark:text-slate-300">
                            <span className="font-semibold">{item.user}</span> posted: "{item.content}"
                        </p>
                    )}
                     <span className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold">{item.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-100">People</h3>
            <div className="space-y-3">
              {filteredUsers.map(user => (
                <div key={user.id} className="flex items-center space-x-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div onClick={() => onViewProfile(user)} className="flex items-center space-x-4 cursor-pointer flex-grow">
                    <div className={`w-10 h-10 rounded-full ${user.bg} flex-shrink-0 flex items-center justify-center text-white font-bold`}>
                      {user.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">@{user.username}</p>
                    </div>
                  </div>
                  <FriendshipButton user={user} friendships={friendships} handlers={handlers} />
                </div>
              ))}
              {filteredUsers.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">No people found.</p>}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-100">Posts</h3>
            <div className="space-y-3">
              {filteredPosts.map((post, index) => (
                <div key={index} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <p className="text-slate-700 dark:text-slate-300">"{post.content}"</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">- {post.author}</p>
                </div>
              ))}
              {filteredPosts.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">No posts found.</p>}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Search;
