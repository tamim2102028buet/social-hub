
import React, { useState } from 'react';
import { ArrowLeftIcon } from '../icons/Icons';

// --- Reusable Components (mirrored from Settings.tsx for consistency) ---

const SectionHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h4 className="font-semibold text-sm uppercase text-slate-500 dark:text-slate-400 pt-6 pb-2">
        {children}
    </h4>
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

const ActionButton: React.FC<{ children: React.ReactNode; onClick: () => void; }> = ({ children, onClick }) => (
    <button onClick={onClick} className="text-sm font-semibold bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">
        {children}
    </button>
);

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


interface MessagingSettingsProps {
    onGoBack?: () => void;
}

const MessagingSettings: React.FC<MessagingSettingsProps> = ({ onGoBack }) => {
    // Dummy state for toggles
    const [readReceipts, setReadReceipts] = useState(true);
    const [typingIndicators, setTypingIndicators] = useState(true);
    const [globalMuted, setGlobalMuted] = useState(false);
    const [messagePreview, setMessagePreview] = useState(true);
    const [whoCanMessage, setWhoCanMessage] = useState('Everyone');

    return (
        <div className="space-y-6">
             {onGoBack && (
                <button
                    onClick={onGoBack}
                    className="flex items-center gap-2 text-base font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                >
                    <ArrowLeftIcon className="w-6 h-6" />
                    <span>Back to Messages</span>
                </button>
            )}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm transition-colors duration-300">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Messaging Settings</h2>
                <div className="divide-y divide-slate-200 dark:divide-slate-700">
                    <div>
                        <SectionHeader>Chat Features</SectionHeader>
                        <SettingItem
                            label="Read Receipts"
                            description="Let others know you've seen their messages."
                        >
                            <ToggleSwitch checked={readReceipts} onChange={setReadReceipts} id="msg-receipts" />
                        </SettingItem>
                        <SettingItem
                            label="Typing Indicators"
                            description="Show when you're typing a message."
                        >
                            <ToggleSwitch checked={typingIndicators} onChange={setTypingIndicators} id="msg-typing" />
                        </SettingItem>
                    </div>

                    <div>
                        <SectionHeader>Notifications</SectionHeader>
                        <SettingItem
                            label="Mute Global Chat"
                            description="Stop receiving notifications from the global chat."
                        >
                           <ToggleSwitch checked={globalMuted} onChange={setGlobalMuted} id="msg-global-mute" />
                        </SettingItem>
                        <SettingItem
                            label="Message Preview"
                            description="Show message content in notifications."
                        >
                            <ToggleSwitch checked={messagePreview} onChange={setMessagePreview} id="msg-preview" />
                        </SettingItem>
                    </div>

                    <div>
                        <SectionHeader>Privacy & Security</SectionHeader>
                        <SettingItem
                            label="Who can message you"
                            description="Control who can send you direct messages."
                        >
                            <RadioGroup 
                                options={['Everyone', 'Friends', 'Nobody']} 
                                selected={whoCanMessage} 
                                onSelect={setWhoCanMessage} 
                            />
                        </SettingItem>
                        <SettingItem
                            label="Blocked Users"
                            description="Manage users you have blocked."
                        >
                            <ActionButton onClick={() => alert('Blocked user list would appear here.')}>
                                Manage
                            </ActionButton>
                        </SettingItem>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MessagingSettings;
