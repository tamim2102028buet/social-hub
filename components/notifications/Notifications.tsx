import React from 'react';
import { HeartIcon, UserIcon, ChatBubbleIcon, RetweetIcon, UsersIcon } from '../icons/Icons';

interface Handlers {
    onAcceptRequest: (userId: number) => void;
    onDeclineRequest: (userId: number) => void;
}

const notificationsData = [
    { type: 'like', user: 'Rahim Sheikh', time: '2 hours ago', id: 1, isRead: false },
    { type: 'friend_request', user: 'Ahmed Ali', time: '1 day ago', id: 8, isRead: false },
    { type: 'comment', user: 'John Doe', post: 'Finally finished my semester exams!', time: '2 days ago', id: 3, isRead: false },
    { type: 'like', user: 'John Doe', time: '3 days ago', id: 3, isRead: true },
    { type: 'repost', user: 'Salman Hossain', post: 'Loving the new features on SocialHub!', time: '3 days ago', id: 4, isRead: true },
    { type: 'friend_request', user: 'Omar Faruk', time: '4 days ago', id: 5, isRead: true },
    { type: 'like', user: 'Karim Ahmed', time: '5 days ago', id: 6, isRead: true },
    { type: 'comment', user: 'Ahmed Ali', post: 'Anyone up for a study session?', time: '5 days ago', id: 8, isRead: true },
    { type: 'friend_request', user: 'Rahim Sheikh', time: '6 days ago', id: 1, isRead: true },
    { type: 'like', user: 'Salman Hossain', time: '1 week ago', id: 4, isRead: true },
    { type: 'repost', user: 'Karim Ahmed', post: 'The quick links to course materials...', time: '1 week ago', id: 6, isRead: true },
    { type: 'friend_request', user: 'John Doe', time: '1 week ago', id: 3, isRead: true },
    { type: 'comment', user: 'Omar Faruk', post: 'Started a new project and learning React!', time: '2 weeks ago', id: 5, isRead: true },
    { type: 'like', user: 'Ahmed Ali', time: '2 weeks ago', id: 8, isRead: true },
    { type: 'friend_request', user: 'Karim Ahmed', time: '2 weeks ago', id: 6, isRead: true },
    { type: 'comment', user: 'Salman Hossain', post: 'Just witnessed an amazing sunset today.', time: '2 weeks ago', id: 4, isRead: true },
    { type: 'like', user: 'Omar Faruk', time: '3 weeks ago', id: 5, isRead: true },
    { type: 'repost', user: 'Rahim Sheikh', post: 'That math competition game is surprisingly addictive.', time: '3 weeks ago', id: 1, isRead: true },
];

const NotificationItem: React.FC<{icon: React.ReactNode, text: React.ReactNode, time: string, isRead: boolean, children?: React.ReactNode}> = ({ icon, text, time, isRead, children }) => (
  <div className={`flex items-start space-x-4 p-3 rounded-lg transition-colors duration-200 ${!isRead ? 'bg-blue-50 dark:bg-slate-700/50' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}>
    <div className="text-blue-500">{icon}</div>
    <div className="flex-grow">
      <p className={`text-slate-700 dark:text-slate-300 ${!isRead ? 'font-semibold' : 'font-normal'}`}>{text}</p>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{time}</p>
      {children && <div className="mt-2 flex items-center gap-2">{children}</div>}
    </div>
    {!isRead && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full self-center flex-shrink-0"></div>}
  </div>
);

const renderNotification = (notification: typeof notificationsData[0], handlers: Handlers) => {
    const { type, user, time, id, isRead } = notification;
    const [isHandled, setIsHandled] = React.useState(false);
    
    const handleAccept = () => {
        handlers.onAcceptRequest(id);
        setIsHandled(true);
    };

    const handleDecline = () => {
        handlers.onDeclineRequest(id);
        setIsHandled(true);
    };


    switch (type) {
        case 'like':
            return <NotificationItem 
                icon={<HeartIcon className="w-6 h-6 text-red-500" />} 
                text={<><span className="font-semibold">{user}</span> liked your post.</>}
                time={time}
                isRead={isRead}
            />;
        case 'friend_request':
            return <NotificationItem 
                icon={<UsersIcon className="w-6 h-6 text-green-500" />} 
                text={<><span className="font-semibold">{user}</span> sent you a friend request.</>}
                time={time}
                isRead={isRead}
            >
                {isHandled ? (
                    <p className="text-sm font-semibold text-slate-500">Request handled.</p>
                ) : (
                    <>
                        <button onClick={handleAccept} className="text-sm font-semibold bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-3 py-1.5 rounded-lg hover:bg-blue-200">Accept</button>
                        <button onClick={handleDecline} className="text-sm font-semibold bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-300">Decline</button>
                    </>
                )}
            </NotificationItem>;
        case 'comment':
            return <NotificationItem 
                icon={<ChatBubbleIcon className="w-6 h-6 text-blue-500" />} 
                text={<><span className="font-semibold">{user}</span> commented on your post: "{notification.post}"</>}
                time={time}
                isRead={isRead}
            />;
        case 'repost':
            return <NotificationItem 
                icon={<RetweetIcon className="w-6 h-6 text-cyan-500" />} 
                text={<><span className="font-semibold">{user}</span> reposted your update.</>}
                time={time}
                isRead={isRead}
            />;
        default:
            return null;
    }
};

const Notifications: React.FC<{ handlers: Handlers }> = ({ handlers }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm transition-colors duration-300">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Notifications</h2>
      <div className="space-y-2">
        {notificationsData.map((n, i) => <React.Fragment key={`${n.id}-${i}`}>{renderNotification(n, handlers)}</React.Fragment>)}
      </div>
    </div>
  );
};

export default Notifications;