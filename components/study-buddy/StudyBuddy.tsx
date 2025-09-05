import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { StudyBuddyIcon, UserIcon, PaperclipIcon, DocumentIcon } from '../icons/Icons';

// This is a global from the script tag in index.html
declare var marked: {
  parse(markdown: string): string;
};

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    attachment?: {
      name: string;
      isImage: boolean;
      url?: string; // data URL for image preview
    };
}

type StudyMode = 'quality' | 'speed';

interface StudyBuddyProps {
    studyMode: StudyMode;
    setStudyMode: (mode: StudyMode) => void;
}

const SendIcon: React.FC<{className?: string}> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
    </svg>
);

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};
  
const fileToDataURL = (file: File): Promise<string> => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
    });
};


const StudyBuddy: React.FC<StudyBuddyProps> = ({ studyMode, setStudyMode }) => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    // Initialize or re-initialize the chat when studyMode changes
    useEffect(() => {
        const initChat = async () => {
            setIsLoading(true);
            setChatHistory([]); // Clear history on mode change
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

                const config: { thinkingConfig?: { thinkingBudget: number } } = {};
                
                if (studyMode === 'speed') {
                    config.thinkingConfig = { thinkingBudget: 0 };
                }

                const newChat = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: config,
                });
                setChat(newChat);
                
            } catch (error) {
                console.error("Failed to initialize chat:", error);
                setChatHistory([{ role: 'model', text: 'Sorry, I am having trouble connecting right now. Please try again later.' }]);
            } finally {
                setIsLoading(false);
            }
        };
        initChat();
    }, [studyMode]);

    // Scroll to bottom of chat
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [chatHistory]);

    // Auto-focus input when not loading
    useEffect(() => {
        if (!isLoading && chatHistory.length > 1) {
            inputRef.current?.focus();
        }
    }, [isLoading]);
    
    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            if (selectedFile.type.startsWith('image/')) {
                const dataUrl = await fileToDataURL(selectedFile);
                setPreviewUrl(dataUrl);
            } else {
                setPreviewUrl(null);
            }
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if ((!userInput.trim() && !file) || !chat || isLoading) return;

        const userMessage: ChatMessage = { 
            role: 'user', 
            text: userInput, 
            attachment: file ? {
                name: file.name,
                isImage: file.type.startsWith('image/'),
                url: previewUrl ?? undefined,
            } : undefined
        };

        setIsLoading(true);
        
        const currentAttachedFile = file;
        setUserInput('');
        setFile(null);
        setPreviewUrl(null);


        // Add user message and a placeholder for the model's response
        setChatHistory(prev => [...prev, userMessage, { role: 'model', text: '' }]);

        try {
            let messageContent;
            if (currentAttachedFile) {
                const filePart = await fileToGenerativePart(currentAttachedFile);
                const textPart = { text: userInput };
                messageContent = { parts: [textPart, filePart] };
            } else {
                messageContent = userInput;
            }

            const result = await chat.sendMessageStream({ message: messageContent });
            
            let accumulatedText = "";
            for await (const chunk of result) {
                accumulatedText += chunk.text;
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    newHistory[newHistory.length - 1] = { role: 'model', text: accumulatedText };
                    return newHistory;
                });
            }
        } catch (error) {
            console.error("Error sending message:", error);
            const errorMessage = { role: 'model' as const, text: 'Oops! Something went wrong. Please try again.' };
             setChatHistory(prev => {
                const newHistory = [...prev];
                newHistory[newHistory.length - 1] = errorMessage;
                return newHistory;
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    const createMarkup = (text: string) => {
        return { __html: marked.parse(text) };
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex flex-col h-[calc(100vh-2rem)] lg:h-full overflow-hidden">
            <header className="p-3 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-full text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <StudyBuddyIcon className="w-6 h-6" />
                </div>
                <div className="flex-grow">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Study Helper AI</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Your personal academic assistant</p>
                </div>
                 <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg">
                    <button
                        onClick={() => setStudyMode('quality')}
                        className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${studyMode === 'quality' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300'}`}
                        aria-pressed={studyMode === 'quality'}
                    >
                        Quality
                    </button>
                    <button
                        onClick={() => setStudyMode('speed')}
                        className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${studyMode === 'speed' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300'}`}
                        aria-pressed={studyMode === 'speed'}
                    >
                        Speed
                    </button>
                </div>
            </header>

            <main ref={chatContainerRef} className="flex-grow p-6 overflow-y-auto space-y-6 bg-slate-50/50 dark:bg-slate-900/50">
                {chatHistory.length === 0 && !isLoading ? (
                     <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 dark:text-slate-400">
                        <StudyBuddyIcon className="w-16 h-16 mb-4" />
                        <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200">Study Helper AI</h3>
                        <p>Ask me to explain a concept, summarize a file, or solve a problem.</p>
                        <p className="mt-2 text-xs">Currently in <span className="font-semibold capitalize">{studyMode} mode</span>.</p>
                    </div>
                ) : (
                    chatHistory.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'model' && (
                                <div className="w-9 h-9 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-white">
                                    <StudyBuddyIcon className="w-5 h-5"/>
                                </div>
                            )}
                            <div className={`prose prose-sm dark:prose-invert max-w-xl p-3 rounded-2xl break-words ${
                                msg.role === 'user' 
                                ? 'bg-blue-500 text-white rounded-br-none' 
                                : 'bg-slate-200 dark:bg-slate-700 rounded-bl-none'
                            }`}>
                                {msg.attachment && (
                                    <div className="mb-2">
                                        {msg.attachment.isImage && msg.attachment.url ? (
                                            <img src={msg.attachment.url} alt={msg.attachment.name} className="max-w-xs max-h-48 rounded-md" />
                                        ) : (
                                            <div className="flex items-center gap-2 p-2 bg-slate-100 dark:bg-slate-600/50 rounded-md border border-slate-300 dark:border-slate-500">
                                                <DocumentIcon className="w-5 h-5 text-slate-500 dark:text-slate-300 flex-shrink-0" />
                                                <span className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{msg.attachment.name}</span>
                                            </div>
                                        )}
                                    </div>
                                )}
                                {(msg.role === 'model' && !msg.text && index === chatHistory.length - 1) ? (
                                    <div className="flex items-center space-x-2">
                                        <span className="h-2 w-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                        <span className="h-2 w-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                        <span className="h-2 w-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce"></span>
                                    </div>
                                ) : (
                                    <div dangerouslySetInnerHTML={createMarkup(msg.text)}></div>
                                )}
                            </div>
                            {msg.role === 'user' && (
                                <div className="w-9 h-9 rounded-full bg-slate-300 dark:bg-slate-600 flex-shrink-0 flex items-center justify-center text-slate-600 dark:text-slate-300">
                                    <UserIcon className="w-5 h-5" />
                                </div>
                            )}
                        </div>
                    ))
                )}
            </main>

            <footer className="p-2 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                {file && (
                     <div className="mb-2 px-2">
                        <div className="relative inline-flex items-center gap-3 p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                             {previewUrl ? (
                                <img src={previewUrl} alt="Preview" className="h-12 w-12 object-cover rounded-md" />
                             ) : (
                                <div className="w-12 h-12 bg-slate-200 dark:bg-slate-600 rounded-md flex items-center justify-center flex-shrink-0">
                                    <DocumentIcon className="w-6 h-6 text-slate-500" />
                                </div>
                             )}
                             <div className="text-sm overflow-hidden">
                                <p className="font-semibold text-slate-800 dark:text-slate-200 truncate" title={file.name}>{file.name}</p>
                                <p className="text-slate-500 dark:text-slate-400">{(file.size / 1024).toFixed(2)} KB</p>
                            </div>
                             <button
                                onClick={() => { setFile(null); setPreviewUrl(null); }}
                                className="absolute -top-2 -right-2 bg-slate-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold hover:bg-black"
                                aria-label="Remove file"
                             >&times;</button>
                        </div>
                     </div>
                )}
                <form onSubmit={handleSendMessage}>
                    <div className="flex items-center space-x-2">
                         <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-slate-500 dark:text-slate-400 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            disabled={isLoading || !chat}
                            aria-label="Attach a file"
                        >
                            <PaperclipIcon className="w-5 h-5"/>
                        </button>
                        <input 
                            ref={inputRef}
                            type="text" 
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            placeholder="Ask a question..." 
                            className="flex-grow bg-slate-100 dark:bg-slate-700 rounded-full py-2 px-4 text-sm focus:ring-0 border border-slate-200 dark:border-slate-600 focus:border-blue-500 disabled:opacity-50"
                            disabled={isLoading || !chat}
                            aria-label="Your message to Study Helper AI"
                        />
                        <button 
                            type="submit" 
                            className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed flex-shrink-0"
                            disabled={isLoading || (!userInput.trim() && !file) || !chat}
                            aria-label="Send message"
                        >
                            <SendIcon className="w-5 h-5"/>
                        </button>
                    </div>
                </form>
            </footer>
        </div>
    );
};

export default StudyBuddy;
