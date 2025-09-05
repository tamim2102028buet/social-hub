import React, { useState } from 'react';
import { CogIcon, HomeIcon, UniversityIcon, BellIcon, FolderIcon, MessageIcon, StudyBuddyIcon, GamingIcon, UserIcon } from '../icons/Icons';

// --- Reusable Components ---

interface SettingItemProps {
    label: string;
    description: string;
    children: React.ReactNode;
}

const SettingItem: React.FC<SettingItemProps> = ({ label, description, children }) => (
    <div className="flex flex-col sm:flex-row justify-between sm:items-center py-4 gap-2">
        <div>
            <h4 className="font-semibold text-slate-800 dark:text-slate-100">{label}</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{description}</p>
        </div>
        <div className="shrink-0">{children}</div>
    </div>
);

const ToggleSwitch: React.FC<{ checked: boolean; onChange: (checked: boolean) => void; id: string }> = ({ checked, onChange, id }) => (
    <label htmlFor={id} className="flex items-center cursor-pointer">
        <div className="relative">
            <input type="checkbox" id={id} className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
            <div className="block bg-slate-200 dark:bg-slate-600 w-12 h-7 rounded-full"></div>
            <div className={`dot absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform ${checked ? 'translate-x-full bg-blue-500' : ''}`}></div>
        </div>
    </label>
);

const ActionButton: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <button className="text-sm font-semibold bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">
        {children}
    </button>
);

const RadioGroup: React.FC<{ options: string[], selected: string, onSelect: (option: string) => void }> = ({ options, selected, onSelect }) => (
    <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg">
        {options.map(option => (
            <button
                key={option}
                onClick={() => onSelect(option)}
                className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${
                    selected === option
                    ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600/50'
                }`}
            >
                {option}
            </button>
        ))}
    </div>
);

// A small, uppercase section header for settings panels
const SectionHeader: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <h4 className={`font-semibold text-sm uppercase text-slate-500 dark:text-slate-400 pt-6 pb-2 ${className}`}>
        {children}
    </h4>
);


// --- Settings Panels ---

const GeneralSettingsPanel: React.FC<{ isDarkMode: boolean; onToggleDarkMode: () => void; }> = ({ isDarkMode, onToggleDarkMode }) => {
    const [tfa, setTfa] = useState(false);
    return (
        <div>
            <h3 className="text-xl font-bold mb-2">General Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <SettingItem label="Dark Mode" description="Enable dark theme for the application.">
                    <ToggleSwitch checked={isDarkMode} onChange={onToggleDarkMode} id="darkModeToggle" />
                </SettingItem>
                <SettingItem label="Two-Factor Authentication" description="Add an extra layer of security to your account.">
                    <ToggleSwitch checked={tfa} onChange={setTfa} id="2faToggle" />
                </SettingItem>
                <SettingItem label="Change Password" description="Update your account password.">
                    <ActionButton>Change</ActionButton>
                </SettingItem>
            </div>
        </div>
    );
};

const HomeSettingsPanel: React.FC = () => {
    const [algoFeed, setAlgoFeed] = useState(true);
    const [density, setDensity] = useState('Comfortable');
    return (
        <div>
            <h3 className="text-xl font-bold mb-2">Home Feed Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <SettingItem label="Algorithmic Feed" description="Sort posts based on relevance instead of time.">
                    <ToggleSwitch checked={algoFeed} onChange={setAlgoFeed} id="algoFeedToggle" />
                </SettingItem>
                <SettingItem label="Post Density" description="Choose how much space posts take up in your feed.">
                    <RadioGroup options={['Comfortable', 'Compact']} selected={density} onSelect={setDensity} />
                </SettingItem>
            </div>
        </div>
    );
};

const UniversitySettingsPanel: React.FC = () => {
    const [eventNotifs, setEventNotifs] = useState(true);
    const [noticeNotifs, setNoticeNotifs] = useState(true);
    return (
        <div>
            <h3 className="text-xl font-bold mb-2">My University Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <SettingItem label="Event Notifications" description="Notify me about new events on campus.">
                    <ToggleSwitch checked={eventNotifs} onChange={setEventNotifs} id="eventNotifToggle" />
                </SettingItem>
                <SettingItem label="Notice Board Updates" description="Notify me about new official notices.">
                    <ToggleSwitch checked={noticeNotifs} onChange={setNoticeNotifs} id="noticeNotifToggle" />
                </SettingItem>
            </div>
        </div>
    );
};

const NotificationsSettingsPanel: React.FC = () => {
    const [likes, setLikes] = useState(true);
    const [comments, setComments] = useState(true);
    const [friendRequests, setFriendRequests] = useState(true);
    return (
        <div>
            <h3 className="text-xl font-bold mb-2">Notification Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <SettingItem label="Likes" description="Notify me when someone likes my post.">
                    <ToggleSwitch checked={likes} onChange={setLikes} id="likesToggle" />
                </SettingItem>
                <SettingItem label="Comments" description="Notify me when someone comments on my post.">
                    <ToggleSwitch checked={comments} onChange={setComments} id="commentsToggle" />
                </SettingItem>
                <SettingItem label="Friend Requests" description="Notify me when someone sends a friend request.">
                    <ToggleSwitch checked={friendRequests} onChange={setFriendRequests} id="friendRequestToggle" />
                </SettingItem>
            </div>
        </div>
    );
};

const VideosFilesSettingsPanel: React.FC = () => {
    const [autoplay, setAutoplay] = useState(true);
    return (
        <div>
            <h3 className="text-xl font-bold mb-2">Videos & Files Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <SettingItem label="Autoplay Videos" description="Play videos automatically when they appear on screen.">
                    <ToggleSwitch checked={autoplay} onChange={setAutoplay} id="autoplayToggle" />
                </SettingItem>
                <SettingItem label="Confirm Deletion" description="Ask for confirmation before deleting a file.">
                    <ToggleSwitch checked={true} onChange={() => {}} id="confirmDeleteToggle" />
                </SettingItem>
            </div>
        </div>
    );
};

const MessagingSettingsPanel: React.FC = () => {
    const [readReceipts, setReadReceipts] = useState(true);
    const [typingIndicators, setTypingIndicators] = useState(true);
    const [globalMuted, setGlobalMuted] = useState(false);
    const [whoCanMessage, setWhoCanMessage] = useState('Everyone');

    return (
        <div>
            <h3 className="text-xl font-bold mb-2">Messaging Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <div>
                    <SectionHeader>Chat Features</SectionHeader>
                    <SettingItem
                        label="Read Receipts"
                        description="Let others know you've seen their messages."
                    >
                        <ToggleSwitch checked={readReceipts} onChange={setReadReceipts} id="mainReceiptsToggle" />
                    </SettingItem>
                    <SettingItem
                        label="Typing Indicators"
                        description="Show when you're typing a message."
                    >
                        <ToggleSwitch checked={typingIndicators} onChange={setTypingIndicators} id="mainTypingToggle" />
                    </SettingItem>
                </div>

                <div>
                    <SectionHeader>Notifications</SectionHeader>
                    <SettingItem
                        label="Mute Global Chat"
                        description="Stop receiving notifications from the global chat."
                    >
                         <ToggleSwitch checked={globalMuted} onChange={setGlobalMuted} id="mainGlobalMuteToggle" />
                    </SettingItem>
                    <SettingItem
                        label="Message Preview"
                        description="Show message content in notifications."
                    >
                        <ToggleSwitch checked={true} onChange={() => {}} id="mainPreviewToggle" />
                    </SettingItem>
                </div>

                <div>
                    <SectionHeader>Privacy & Security</SectionHeader>
                    <SettingItem
                        label="Who can message you"
                        description="Control who can send you direct messages."
                    >
                        <RadioGroup options={['Everyone', 'Friends', 'Nobody']} selected={whoCanMessage} onSelect={setWhoCanMessage} />
                    </SettingItem>
                    <SettingItem
                        label="Blocked Users"
                        description="Manage users you have blocked."
                    >
                        <ActionButton>Manage</ActionButton>
                    </SettingItem>
                </div>
            </div>
        </div>
    );
};

const AISettingsPanel: React.FC = () => {
    const [studyMode, setStudyMode] = useState('Quality');
    return (
        <div>
            <h3 className="text-xl font-bold mb-2">AI Tools Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <SettingItem label="Default Study Mode" description="Choose the default mode for the Study Helper AI.">
                    <RadioGroup options={['Quality', 'Speed']} selected={studyMode} onSelect={setStudyMode} />
                </SettingItem>
            </div>
        </div>
    );
};

const GamingSettingsPanel: React.FC = () => {
    const [sounds, setSounds] = useState(true);
    const [hints, setHints] = useState(false);
    return (
        <div>
            <h3 className="text-xl font-bold mb-2">Gaming Hub Settings</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <SettingItem label="Game Sound Effects" description="Enable sound effects for games in the hub.">
                    <ToggleSwitch checked={sounds} onChange={setSounds} id="soundsToggle" />
                </SettingItem>
                <SettingItem label="In-Game Hints" description="Show helpful hints for certain games.">
                    <ToggleSwitch checked={hints} onChange={setHints} id="hintsToggle" />
                </SettingItem>
            </div>
        </div>
    );
};

const ProfilePrivacySettingsPanel: React.FC = () => (
    <div>
        <h3 className="text-xl font-bold mb-2">Profile & Privacy Settings</h3>
        <div className="divide-y divide-slate-200 dark:divide-slate-700">
            <SettingItem label="Profile Visibility" description="Control who can see your profile details.">
                <ActionButton>Public</ActionButton>
            </SettingItem>
            <SettingItem label="Data & Personalization" description="Manage how your data is used across the platform.">
                <ActionButton>Manage</ActionButton>
            </SettingItem>
        </div>
    </div>
);


const Settings: React.FC<{ isDarkMode: boolean; onToggleDarkMode: () => void; }> = ({ isDarkMode, onToggleDarkMode }) => {
    const [activeCategory, setActiveCategory] = useState('General');

    const settingCategories = [
        { id: 'General', label: 'General', icon: <CogIcon className="w-5 h-5" /> },
        { id: 'Home', label: 'Home Feed', icon: <HomeIcon className="w-5 h-5" /> },
        { id: 'University', label: 'My University', icon: <UniversityIcon className="w-5 h-5" /> },
        { id: 'Notifications', label: 'Notifications', icon: <BellIcon className="w-5 h-5" /> },
        { id: 'VideosFiles', label: 'Videos & Files', icon: <FolderIcon className="w-5 h-5" /> },
        { id: 'Messages', label: 'Messaging', icon: <MessageIcon className="w-5 h-5" /> },
        { id: 'AI', label: 'AI Tools', icon: <StudyBuddyIcon className="w-5 h-5" /> },
        { id: 'Gaming', label: 'Gaming Hub', icon: <GamingIcon className="w-5 h-5" /> },
        { id: 'Profile', label: 'Profile & Privacy', icon: <UserIcon className="w-5 h-5" /> },
    ];
    
    const renderContent = () => {
        switch (activeCategory) {
            case 'General': return <GeneralSettingsPanel isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} />;
            case 'Home': return <HomeSettingsPanel />;
            case 'University': return <UniversitySettingsPanel />;
            case 'Notifications': return <NotificationsSettingsPanel />;
            case 'VideosFiles': return <VideosFilesSettingsPanel />;
            case 'Messages': return <MessagingSettingsPanel />;
            case 'AI': return <AISettingsPanel />;
            case 'Gaming': return <GamingSettingsPanel />;
            case 'Profile': return <ProfilePrivacySettingsPanel />;
            default: return <div className="text-center py-10"><p className="text-slate-500">Select a category to view its settings.</p></div>;
        }
    };
    
    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex h-full overflow-hidden">
            <aside className="w-auto sm:w-1/3 lg:w-1/4 p-2 sm:p-4 border-r border-slate-200 dark:border-slate-700 overflow-y-auto">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 px-2 hidden sm:block">Settings</h2>
                <nav>
                    <ul className="space-y-1">
                        {settingCategories.map(cat => (
                            <li key={cat.id}>
                                <button
                                    onClick={() => setActiveCategory(cat.id)}
                                    title={cat.label}
                                    className={`w-full flex items-center justify-center sm:justify-start gap-3 p-3 sm:p-2 rounded-lg text-left transition-colors ${
                                        activeCategory === cat.id
                                        ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 font-semibold'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                                    }`}
                                >
                                    {cat.icon}
                                    <span className="hidden sm:inline">{cat.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
            <main className="flex-grow p-4 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

export default Settings;