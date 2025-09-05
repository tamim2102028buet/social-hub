import React, { useState, useEffect } from 'react';
import Sidebar from './components/sidebar.tsx';
import Feed from './components/home-feed/Feed';
import UniversityWidget from './components/sidebar-right/UniversityWidget';
import Search from './components/search/Search';
import Notifications from './components/notifications/Notifications';
import Profile from './components/profile/Profile';
import Settings from './components/settings/Settings';
import MyUniversityPage from './components/my-university/MyUniversityPage';
import StudentStore from './components/student-store/StudentStore';
import Messages from './components/messages/Messages';
import Gaming from './components/gaming/Gaming';
import StudyBuddy from './components/study-buddy/StudyBuddy';
import Tuition from './components/tuition/Tuition';
import Videos from './components/videos/Videos';
import { Video, dummyVideos } from './components/videos/types';
import MessageActions from './components/messages/MessageActions';
import VideoDetailsWidget from './components/sidebar-right/VideoDetailsWidget';
import FileManager from './components/sidebar-right/FileManager';
import Friends from './components/friends/Friends';
import ResourcesPage from './components/files-archive/ResourcesPage';
import PromotionsWidget from './components/sidebar-right/PromotionsWidget';
import Groups from './components/groups/Groups';
import MessagingSettings from './components/messages/MessagingSettings';
import RelatedVideosWidget from './components/sidebar-right/RelatedVideosWidget';
import SearchWidget from './components/sidebar-right/SearchWidget';
import { initialPostsData } from './components/home-feed/initialPostsData';

const now = new Date();

// Helper to create dates for sorting
const createDate = (dayOffset: number, hour: number, minute: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() - dayOffset);
    d.setHours(hour, minute, 0, 0);
    return d;
};

const initialPrivateChatsData = [
    { id: 1, name: 'Rahim Sheikh', message: 'Hey, are we still on for lunch?', time: '10:42 AM', unread: 2, avatar: 'R', bg: 'bg-indigo-500', timestamp: createDate(0, 10, 42) },
    { id: 2, name: 'Tamim Iqbal', message: 'Just sent you the project files.', time: '9:30 AM', unread: 0, avatar: 'T', bg: 'bg-blue-500', timestamp: createDate(0, 9, 30) },
    { id: 3, name: 'John Doe', message: 'See you in class!', time: 'Yesterday', unread: 0, avatar: 'J', bg: 'bg-green-500', timestamp: createDate(1, 14, 0) },
    { id: 4, name: 'Salman Hossain', message: 'Can you help me with the assignment?', time: 'Yesterday', unread: 1, avatar: 'S', bg: 'bg-pink-500', timestamp: createDate(1, 11, 0) },
    { id: 5, name: 'Omar Faruk', message: 'Thanks for the notes!', time: '2 days ago', unread: 0, avatar: 'O', bg: 'bg-yellow-500', timestamp: createDate(2, 17, 0) },
];

const initialGroupChatsData = [
    { id: 101, name: 'CSE \'21 Hub', message: 'Salman: See you at the event!', time: '11:15 AM', unread: 3, avatar: 'CSE', bg: 'bg-cyan-500', members: [1, 2, 3, 4, 5, 6, 7], adminId: 4, isUniversity: true, timestamp: createDate(0, 11, 15) },
    { id: 102, name: 'Robotics Enthusiasts', message: 'Project deadline is tomorrow.', time: 'Yesterday', unread: 0, avatar: 'R', bg: 'bg-red-500', members: [1, 3, 5, 7], adminId: 1, isUniversity: true, timestamp: createDate(1, 18, 0) },
    { id: 103, name: 'Startup Brainstorming', message: 'Great idea! Let\'s discuss.', time: '3 days ago', unread: 1, avatar: 'SB', bg: 'bg-orange-500', members: [2, 4, 6], adminId: 2, isUniversity: false, timestamp: createDate(3, 10, 0) },
    { id: 104, name: 'CSE L2/T1 - Section A1', message: 'CR: New announcement from your CR.', time: 'Just now', unread: 1, avatar: 'A1', bg: 'bg-teal-500', members: [2, 3], adminId: 2, isUniversity: true, timestamp: new Date() },
];

const allUsers = [
    { id: 1, name: 'Rahim Sheikh', username: '2005011', avatar: 'R', bg: 'bg-indigo-500' },
    { id: 2, name: 'Tamim Iqbal', username: '2102028', avatar: 'T', bg: 'bg-blue-500' },
    { id: 3, name: 'John Doe', username: '1910055', avatar: 'J', bg: 'bg-green-500' },
    { id: 4, name: 'Salman Hossain', username: '2105033', avatar: 'S', bg: 'bg-pink-500' },
    { id: 5, name: 'Omar Faruk', username: '2001015', avatar: 'O', bg: 'bg-yellow-500' },
    { id: 6, name: 'Karim Ahmed', username: '2107088', avatar: 'K', bg: 'bg-teal-500' },
    { id: 7, name: 'Arif Khan', username: '2105034', avatar: 'A', bg: 'bg-red-500' },
];

const currentUser = {
  id: 2,
  name: 'Tamim Iqbal',
  username: '2102028',
  avatar: 'T',
  bg: 'bg-blue-500',
};

const initialMessagesByChatId = {
    dm: {
      1: [
        {id: 1, text: 'Hey, are we still on for lunch?', sender: 'other', time: '10:42 AM', pinned: false},
        {id: 2, text: 'Yes, absolutely! I am on my way.', sender: 'me', time: '10:43 AM', pinned: false},
        {id: 3, text: 'Great! See you at the usual spot.', sender: 'other', time: '10:43 AM', pinned: false},
      ],
    },
    group: {
      101: [
         {id: 1, text: 'Hey everyone, reminder about the department picnic tomorrow!', sender: 'other', senderName: 'Salman Hossain', senderUsername: '2105033', senderAvatar: 'S', senderBg: 'bg-pink-500', pinned: false},
         {id: 2, text: 'I\'ll be there! Can I bring a friend?', sender: 'other', senderName: 'Rahim Sheikh', senderUsername: '2005011', senderAvatar: 'R', senderBg: 'bg-indigo-500', pinned: false},
         {id: 3, text: 'Of course! The more the merrier.', sender: 'other', senderName: 'Salman Hossain', senderUsername: '2105033', senderAvatar: 'S', senderBg: 'bg-pink-500', pinned: true},
         {id: 4, text: 'Awesome, thanks!', sender: 'me', pinned: false},
      ],
      104: [],
    },
    global: [
        {id: 1, text: 'Hello everyone! How is the exam prep going?', sender: 'other', senderName: 'Tamim Iqbal', senderUsername: '2102028', senderAvatar: 'T', senderBg: 'bg-blue-500', pinned: false},
        {id: 2, text: 'It\'s going okay, that last lecture was tough though!', sender: 'other', senderName: 'Rahim Sheikh', senderUsername: '2005011', senderAvatar: 'R', senderBg: 'bg-indigo-500', pinned: false},
        {id: 3, text: 'I know right! I am so lost on the last topic.', sender: 'me', pinned: false},
    ]
};

type StudyMode = 'quality' | 'speed';
type ListType = 'all' | 'dm' | 'group' | 'university';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('Home');
  const [previousView, setPreviousView] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeListType, setActiveListType] = useState<ListType>('all');
  const [activeConversation, setActiveConversation] = useState<{ id: number; type: 'global' | 'dm' | 'group' }>({ id: 1, type: 'dm' });
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [viewingProfile, setViewingProfile] = useState<{ name: string; username: string; path?: string[] } | null>(null);
  const [universityTab, setUniversityTab] = useState('Events');
  const [messageView, setMessageView] = useState<'chat' | 'settings'>('chat');
  const [studyMode, setStudyMode] = useState<StudyMode>('quality');
  const [posts, setPosts] = useState(initialPostsData);
  const [savedPostIds, setSavedPostIds] = useState(new Set<number>([101]));
  const [privateChats, setPrivateChats] = useState(initialPrivateChatsData);
  const [groupChats, setGroupChats] = useState(initialGroupChatsData);
  const [messagesByChatId, setMessagesByChatId] = useState(initialMessagesByChatId);

  const [friendships, setFriendships] = useState({
    friends: [1, 3], // User IDs
    requests: [6], // User IDs who sent requests to current user
    sentRequests: [4], // User IDs to whom current user sent requests
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleToggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleAddFriend = (userId: number) => setFriendships(prev => ({...prev, sentRequests: [...prev.sentRequests, userId]}));
  const handleCancelRequest = (userId: number) => setFriendships(prev => ({...prev, sentRequests: prev.sentRequests.filter(id => id !== userId)}));
  const handleAcceptRequest = (userId: number) => setFriendships(prev => ({...prev, requests: prev.requests.filter(id => id !== userId), friends: [...prev.friends, userId]}));
  const handleDeclineRequest = (userId: number) => setFriendships(prev => ({...prev, requests: prev.requests.filter(id => id !== userId)}));
  const handleRemoveFriend = (userId: number) => setFriendships(prev => ({...prev, friends: prev.friends.filter(id => id !== userId)}));
  
  const friendshipHandlers = { onAddFriend: handleAddFriend, onCancelRequest: handleCancelRequest, onAcceptRequest: handleAcceptRequest, onDeclineRequest: handleDeclineRequest, onRemoveFriend: handleRemoveFriend };

  const handleToggleSavePost = (postId: number) => {
    setSavedPostIds(prev => {
        const newSet = new Set(prev);
        if (newSet.has(postId)) {
            newSet.delete(postId);
        } else {
            newSet.add(postId);
        }
        return newSet;
    });
  };

  const handleAddGroupMessage = (groupId: number, text: string) => {
    // 1. Update the chat list preview
    setGroupChats(prev => prev.map(gc => {
        if (gc.id === groupId) {
            return { ...gc, message: `CR: ${text}`, time: 'Just now', unread: gc.unread + 1, timestamp: new Date() };
        }
        return gc;
    }));

    // 2. Add the new message to the chat history and pin it
    const newMessage = {
        id: Date.now(),
        text: `Announcement from CR: ${text}`,
        sender: 'other' as const,
        senderName: 'Class Representative',
        senderUsername: 'CR',
        senderAvatar: 'CR',
        senderBg: 'bg-blue-500',
        pinned: true,
    };
    
    setMessagesByChatId(prev => {
        const currentGroupMessages = prev.group[groupId as keyof typeof prev.group] || [];
        return {
            ...prev,
            group: {
                ...prev.group,
                [groupId]: [...currentGroupMessages, newMessage]
            }
        }
    });
  };

  const handleGroupMemberChange = (groupId: number, newMembers: number[]) => {
    setGroupChats(prev => prev.map(gc => gc.id === groupId ? { ...gc, members: newMembers } : gc));
  };


  const handleNavigation = (view: string) => {
    setPreviousView(activeView);
    if (activeView === 'Messages' && view !== 'Messages') {
      setActiveListType('all');
      setActiveConversation({ id: 1, type: 'dm' });
      setMessageView('chat');
    }
    if (activeView === 'Videos' && view !== 'Videos') setSelectedVideo(null);
    if (activeView === 'Profile' && view !== 'Profile') setViewingProfile(null);
    setActiveView(view);
  };
  
  const handleViewUserProfile = (user: { name: string; username: string; path?: string[] }) => {
    setPreviousView(activeView);
    setViewingProfile(user);
    setActiveView('Profile');
  };
  
  const handleNavigateToChat = (userId: number) => {
    handleNavigation('Messages');
    setActiveListType('all');
    setActiveConversation({ id: userId, type: 'dm' });
  };

  const renderContent = () => {
    switch (activeView) {
      case 'Home':
        return <Feed onViewProfile={handleViewUserProfile} posts={posts} setPosts={setPosts} savedPostIds={savedPostIds} onToggleSave={handleToggleSavePost} />;
      case 'Search':
        return <Search currentUser={currentUser} allUsers={allUsers} friendships={friendships} handlers={friendshipHandlers} onViewProfile={handleViewUserProfile} />;
      case 'Notifications':
        return <Notifications handlers={friendshipHandlers} />;
      case 'Videos':
        return <Videos selectedVideo={selectedVideo} setSelectedVideo={setSelectedVideo} />;
      case 'Files & Archive':
        return <ResourcesPage />;
      case 'Friends':
        return <Friends onNavigateToChat={handleNavigateToChat} currentUser={currentUser} allUsers={allUsers} friendships={friendships} handlers={friendshipHandlers} />;
      case 'Group':
        return <Groups />;
      case 'Profile':
        const profileUser = allUsers.find(u => u.username === viewingProfile?.username);
        return <Profile user={viewingProfile} onGoBack={() => handleNavigation(previousView || 'Home')} goBackText={`Back to ${previousView}`} currentUser={currentUser} friendships={friendships} handlers={friendshipHandlers} viewedUser={profileUser} allPosts={posts} savedPostIds={savedPostIds} onToggleSave={handleToggleSavePost}/>;
      case 'Settings':
        return <Settings isDarkMode={isDarkMode} onToggleDarkMode={handleToggleDarkMode} />;
      case 'My University':
        return <MyUniversityPage onTabChange={setUniversityTab} onAddGroupMessage={handleAddGroupMessage} />;
      case 'Student Store':
        return <StudentStore />;
      case 'Gaming':
        return <Gaming />;
      case 'Study Helper AI':
        return <StudyBuddy studyMode={studyMode} setStudyMode={setStudyMode} />;
      case 'Tuition':
        return <Tuition />;
      default:
        return <Feed onViewProfile={handleViewUserProfile} posts={posts} setPosts={setPosts} savedPostIds={savedPostIds} onToggleSave={handleToggleSavePost} />;
    }
  };

  const isStudyHelperView = activeView === 'Study Helper AI';

  return (
    <div className="bg-slate-100 dark:bg-slate-900 h-full font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300 px-4 lg:px-8 py-2">
      <main className="max-w-screen-xl mx-auto h-full">
        {activeView === 'Messages' ? (
           <div className="grid grid-cols-1 lg:grid-cols-[auto,1fr] gap-8 h-full">
              <div className="overflow-y-auto hide-scrollbar">
                <Sidebar activeView={activeView} onNavigate={handleNavigation} currentUser={currentUser} />
              </div>
              <div className="flex gap-2 h-full min-h-0">
                  {messageView === 'chat' && (
                    <div className="h-full">
                      <MessageActions onNavigate={handleNavigation} activeListType={activeListType} setActiveListType={setActiveListType} activeConversation={activeConversation} setActiveConversation={setActiveConversation} setMessageView={setMessageView} initialPrivateChats={privateChats} initialGroupChats={groupChats} currentUser={currentUser} />
                    </div>
                  )}
                  <div className="flex-grow min-w-0">
                    {messageView === 'chat' ? (
                        <Messages activeListType={activeListType} setActiveListType={setActiveListType} activeConversation={activeConversation} setActiveConversation={setActiveConversation} privateChats={privateChats} groupChats={groupChats} onGroupMemberChange={handleGroupMemberChange} allUsers={allUsers} currentUser={currentUser} messagesByChatId={messagesByChatId} setMessagesByChatId={setMessagesByChatId} />
                    ) : (
                        <div className="overflow-y-auto h-full hide-scrollbar">
                           <MessagingSettings onGoBack={() => setMessageView('chat')} />
                        </div>
                    )}
                  </div>
              </div>
            </div>
        ) : (
          <div className={`grid grid-cols-1 ${isStudyHelperView ? 'lg:grid-cols-[auto,1fr]' : 'lg:grid-cols-[auto,1fr,auto]'} gap-8 h-full`}>
            <div className="overflow-y-auto hide-scrollbar">
              <Sidebar activeView={activeView} onNavigate={handleNavigation} currentUser={currentUser} />
            </div>
            <div className="overflow-y-auto min-w-0">
              {renderContent()}
            </div>
            {!isStudyHelperView && (
              <div className="hidden lg:block overflow-y-auto hide-scrollbar w-80">
                <div className="space-y-4">
                  { activeView !== 'Search' && <SearchWidget onNavigate={handleNavigation} /> }
                  {activeView === 'Profile' && viewingProfile ? (
                    <FileManager userName={viewingProfile.name} isWidget={true} />
                  ) : activeView === 'Videos' && selectedVideo ? (
                    <RelatedVideosWidget allVideos={dummyVideos} currentVideo={selectedVideo} onVideoSelect={setSelectedVideo} />
                  ) : activeView === 'Videos' ? (
                    <VideoDetailsWidget />
                  ) : activeView === 'My University' && universityTab === 'Marketplace' ? (
                    <PromotionsWidget />
                  ) : (
                    <UniversityWidget />
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;