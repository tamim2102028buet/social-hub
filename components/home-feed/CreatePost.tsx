import React, { useState, useRef, useEffect } from 'react';
import { ChartBarIcon, PaperclipIcon, DocumentTextIcon } from '../icons/Icons';
import { ChatBubbleLeftEllipsisIcon } from '../icons/Icons2';

interface CreatePostProps {
  onAddPost: (content: string, poll?: { question: string; options: string[] }, commentPermission?: 'Everyone' | 'Friends' | 'No one', attachment?: File) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onAddPost }) => {
  const [content, setContent] = useState('');
  const [isCreatingPoll, setIsCreatingPoll] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [commentPermission, setCommentPermission] = useState<'Everyone' | 'Friends' | 'No one'>('Everyone');
  const [isPermissionMenuOpen, setIsPermissionMenuOpen] = useState(false);
  const permissionMenuRef = useRef<HTMLDivElement>(null);
  
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (permissionMenuRef.current && !permissionMenuRef.current.contains(event.target as Node)) {
            setIsPermissionMenuOpen(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [permissionMenuRef]);


  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...pollOptions];
    newOptions[index] = value;
    setPollOptions(newOptions);
  };

  const addOption = () => {
    if (pollOptions.length < 4) {
      setPollOptions([...pollOptions, '']);
    }
  };

  const removeOption = (index: number) => {
    if (pollOptions.length > 2) {
      const newOptions = pollOptions.filter((_, i) => i !== index);
      setPollOptions(newOptions);
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
        setFile(selectedFile);
        if (selectedFile.type.startsWith('image/')) {
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
        } else {
            setPreviewUrl(null);
        }
    }
    e.target.value = '';
  };
  
  const removeFile = () => {
    setFile(null);
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
    }
  };

  const handlePost = () => {
    const postAction = (pollData?: { question: string; options: string[] }) => {
        onAddPost(content, pollData, commentPermission, file);
        setContent('');
        setIsCreatingPoll(false);
        setPollQuestion('');
        setPollOptions(['', '']);
        setCommentPermission('Everyone');
        removeFile();
    };

    if (isCreatingPoll) {
      const validOptions = pollOptions.map(o => o.trim()).filter(o => o);
      if (pollQuestion.trim() && validOptions.length >= 2) {
        postAction({ question: pollQuestion.trim(), options: validOptions });
      } else {
        alert("A poll must have a question and at least two options.");
      }
    } else {
      if (content.trim() || file) {
        postAction(undefined);
      }
    }
  };
  
  const isPostButtonDisabled = isCreatingPoll
    ? !pollQuestion.trim() || pollOptions.filter(o => o.trim()).length < 2
    : !content.trim() && !file;

  const permissionOptions: ('Everyone' | 'Friends' | 'No one')[] = ['Everyone', 'Friends', 'No one'];

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm transition-colors duration-300">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-white font-bold text-xl">
          T
        </div>
        <div className="flex-grow">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-16 p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 dark:placeholder-slate-400 rounded-lg border border-slate-200 dark:border-slate-600 focus:border-blue-500 focus:ring-0 resize-none transition-colors duration-300"
            placeholder={isCreatingPoll ? "What is your poll about? (optional)" : file ? "Add a caption..." : "What's on your mind?"}
          ></textarea>
        </div>
      </div>
      
      {file && (
        <div className="mt-4 pl-16">
            <div className="relative p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex items-center gap-3">
                {previewUrl ? (
                    <img src={previewUrl} alt="Preview" className="h-12 w-12 object-cover rounded-md" />
                ) : (
                    <div className="w-12 h-12 bg-slate-200 dark:bg-slate-600 rounded-md flex items-center justify-center flex-shrink-0">
                        <DocumentTextIcon className="w-6 h-6 text-slate-500" />
                    </div>
                )}
                <div className="overflow-hidden">
                    <p className="font-semibold text-slate-800 dark:text-slate-200 truncate" title={file.name}>{file.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{(file.size / 1024).toFixed(2)} KB</p>
                </div>
                <button
                    onClick={removeFile}
                    className="absolute -top-2 -right-2 bg-slate-700 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-slate-900 dark:bg-slate-600 dark:hover:bg-slate-500 transition-colors"
                    aria-label="Remove file"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                        <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                    </svg>
                </button>
            </div>
        </div>
      )}

      {isCreatingPoll && (
        <div className="mt-4 pl-16 space-y-3">
          <input
            type="text"
            value={pollQuestion}
            onChange={(e) => setPollQuestion(e.target.value)}
            placeholder="Poll Question"
            className="w-full p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500"
          />
          {pollOptions.map((option, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
                className="w-full p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500"
              />
              {pollOptions.length > 2 && (
                <button onClick={() => removeOption(index)} className="p-2 text-slate-400 hover:text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              )}
            </div>
          ))}
          {pollOptions.length < 4 && (
            <button onClick={addOption} className="w-full text-sm font-semibold text-blue-600 dark:text-blue-400 p-2 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50">
              + Add Option
            </button>
          )}
        </div>
      )}

      <div className="flex justify-end items-center mt-3 gap-2">
        <div className="relative" ref={permissionMenuRef}>
            <button
                type="button"
                onClick={() => setIsPermissionMenuOpen(prev => !prev)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-sm text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                title="Who can comment?"
            >
                <ChatBubbleLeftEllipsisIcon className="w-5 h-5" />
                <span className="hidden sm:inline">{commentPermission} can comment</span>
            </button>
            {isPermissionMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 z-10">
                    <div className="p-2">
                        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase px-2 mb-1">Who can comment?</p>
                        {permissionOptions.map(option => (
                        <button
                            key={option}
                            onClick={() => { setCommentPermission(option); setIsPermissionMenuOpen(false); }}
                            className={`w-full text-left px-3 py-1.5 text-sm rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 font-medium ${commentPermission === option ? 'text-blue-600 dark:text-blue-400' : ''}`}
                        >
                            {option}
                        </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
        <button
          onClick={() => fileInputRef.current?.click()}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
            file
              ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400'
              : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
          title={file ? "Change file" : "Attach file"}
        >
          <PaperclipIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Attach</span>
        </button>
        <button
          onClick={() => setIsCreatingPoll(!isCreatingPoll)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
            isCreatingPoll
              ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400'
              : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
          title={isCreatingPoll ? "Remove Poll" : "Add Poll"}
        >
          <ChartBarIcon className="w-5 h-5" />
          <span className="hidden sm:inline">{isCreatingPoll ? 'Remove' : 'Add'} Poll</span>
        </button>
        <button
          onClick={handlePost}
          disabled={isPostButtonDisabled}
          className="bg-green-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 transition-colors disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:cursor-not-allowed"
        >
          Post
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
