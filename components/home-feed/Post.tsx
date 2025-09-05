import React, { useState, useRef, useEffect } from 'react';
import { HeartIcon, ThumbDownIcon, ShareIcon, RetweetIcon, FolderIcon, DocumentTextIcon, BookmarkIcon, LinkIcon, DownloadIcon, EyeIcon } from '../icons/Icons';
import { EllipsisVerticalIcon, PencilSquareIcon, TrashIcon, MapPinIcon, EyeSlashIcon, ChatBubbleLeftEllipsisIcon } from '../icons/Icons2';

export interface SharedItem {
  ownerName: string;
  ownerUsername: string;
  itemName: string;
  itemType: 'file' | 'folder';
  path: string[];
}

export interface PollOption {
  text: string;
  votes: number;
}

export interface PollData {
  question: string;
  options: PollOption[];
  totalVotes: number;
}

export interface AttachmentData {
  name: string;
  type: 'image' | 'file';
  previewUrl?: string;
  size?: string;
}

interface PostProps {
  id: number;
  name: string;
  username: string;
  avatarInitial: string;
  avatarBg: string;
  timestamp: string;
  content: string;
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  reposts: number;
  isLiked: boolean;
  edited?: boolean;
  sharedItem?: SharedItem;
  poll?: PollData;
  attachment?: AttachmentData;
  commentPermission?: 'Everyone' | 'Friends' | 'No one';
  currentUserUsername: string;
  isSaved?: boolean;
  isPinned?: boolean;
  onViewProfile: (user: { name: string; username: string; path?: string[] }) => void;
  onHidePost: (id: number) => void;
  onDeletePost: (id: number) => void;
  onEditPost: (id: number, content: string) => void;
  onToggleSave?: (id: number) => void;
  onPinPost?: (id: number) => void;
}

const Poll: React.FC<{ pollData: PollData }> = ({ pollData }) => {
    const [votedOption, setVotedOption] = useState<string | null>(null);
    const [currentPoll, setCurrentPoll] = useState(pollData);
    
    const handleVote = (optionText: string) => {
        // If the user clicks the same option again, un-vote
        if (votedOption === optionText) {
            const newOptions = currentPoll.options.map(opt => 
                opt.text === optionText ? { ...opt, votes: opt.votes - 1 } : opt
            );
            setCurrentPoll({
                ...currentPoll,
                options: newOptions,
                totalVotes: currentPoll.totalVotes - 1,
            });
            setVotedOption(null);
        } else { // If it's a new vote or changing a vote
            const newOptions = currentPoll.options.map(opt => {
                // Decrement the previously voted option if it exists
                if (votedOption && opt.text === votedOption) {
                    return { ...opt, votes: opt.votes - 1 };
                }
                // Increment the newly clicked option
                if (opt.text === optionText) {
                    return { ...opt, votes: opt.votes + 1 };
                }
                return opt;
            });
            setCurrentPoll({
                ...currentPoll,
                options: newOptions,
                // Total votes only increases if there was no previous vote
                totalVotes: votedOption ? currentPoll.totalVotes : currentPoll.totalVotes + 1,
            });
            setVotedOption(optionText);
        }
    };
    
    return (
        <div className="mt-4 space-y-3">
            <h5 className="font-semibold text-slate-800 dark:text-slate-100">{currentPoll.question}</h5>
            <div className="space-y-2">
                {currentPoll.options.map(option => {
                    const percentage = currentPoll.totalVotes > 0 ? (option.votes / currentPoll.totalVotes) * 100 : 0;
                    const hasVoted = votedOption !== null;
                    const isMyVote = votedOption === option.text;
                    return (
                        <div key={option.text} onClick={() => handleVote(option.text)} className={`relative p-2.5 rounded-md border transition-all overflow-hidden cursor-pointer hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-700/50 ${isMyVote ? 'border-blue-500 border-2' : 'border-slate-300 dark:border-slate-600'}`}>
                            {hasVoted && (<div className="absolute top-0 left-0 h-full bg-blue-100 dark:bg-blue-900/30 transition-all duration-500" style={{ width: `${percentage}%` }}></div>)}
                            <div className="relative flex justify-between items-center z-10">
                                <span className={`font-semibold text-slate-700 dark:text-slate-200 ${isMyVote ? 'font-bold' : ''}`}>{option.text}</span>
                                {hasVoted && (<span className="font-bold text-sm text-slate-600 dark:text-slate-300">{Math.round(percentage)}%</span>)}
                            </div>
                        </div>
                    );
                })}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{currentPoll.totalVotes.toLocaleString()} votes</p>
        </div>
    );
};

const EditPostModal: React.FC<{ content: string; onSave: (newContent: string) => void; onClose: () => void; }> = ({ content, onSave, onClose }) => {
    const [editedContent, setEditedContent] = useState(content);
    const handleSave = () => {
        if (editedContent.trim()) {
            onSave(editedContent);
        }
    };
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-lg w-full">
                <h2 className="text-2xl font-bold mb-4">Edit Post</h2>
                <textarea value={editedContent} onChange={(e) => setEditedContent(e.target.value)} rows={6} className="w-full p-2 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500 resize-none"></textarea>
                <div className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Cancel</button>
                    <button onClick={handleSave} disabled={!editedContent.trim()} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg disabled:bg-slate-400">Save Changes</button>
                </div>
            </div>
        </div>
    );
};

const MenuItem: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; destructive?: boolean; }> = ({ icon, label, onClick, destructive }) => (
    <li>
        <button onClick={onClick} className={`w-full text-left px-3 py-2 text-sm flex items-center gap-3 rounded-md transition-colors ${destructive ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
            {icon}
            <span>{label}</span>
        </button>
    </li>
);

const Post: React.FC<PostProps> = (props) => {
  const [liked, setLiked] = useState(props.isLiked);
  const [likeCount, setLikeCount] = useState(props.likes);
  const [disliked, setDisliked] = useState(false);
  const [dislikeCount, setDislikeCount] = useState(props.dislikes);
  const [reposted, setReposted] = useState(false);
  const [repostCount, setRepostCount] = useState(props.reposts);
  const [showComments, setShowComments] = useState(false);
  const [commentsCount, setCommentsCount] = useState(props.comments);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const commentPermission = props.commentPermission || 'Everyone';
  const canComment = commentPermission !== 'No one';
  const isOwner = props.username === props.currentUserUsername;
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
            setIsMenuOpen(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuRef]);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    if (disliked) { setDisliked(false); setDislikeCount(dislikeCount - 1); }
  };
  const handleDislike = () => {
    setDisliked(!disliked);
    setDislikeCount(disliked ? dislikeCount - 1 : dislikeCount + 1);
    if (liked) { setLiked(false); setLikeCount(likeCount - 1); }
  };
  const handleRepost = () => {
    setReposted(!reposted);
    setRepostCount(reposted ? repostCount - 1 : repostCount + 1);
  };
  const handleShare = () => alert('Share functionality is not fully implemented.');
  const handleCommentToggle = () => setShowComments(!showComments);

  const handleAddComment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCommentsCount(commentsCount + 1);
    const form = event.currentTarget;
    (form.elements.namedItem('commentInput') as HTMLInputElement).value = '';
  };

  const handleEditSave = (newContent: string) => {
    props.onEditPost(props.id, newContent);
    setIsEditing(false);
  };
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
        props.onDeletePost(props.id);
    }
    setIsMenuOpen(false);
  };

  const menuIconClasses = "w-5 h-5";

  const ownerActions = [
    { label: props.isPinned ? 'Unpin from Profile' : 'Pin to Profile', icon: <MapPinIcon className={menuIconClasses} />, onClick: () => { props.onPinPost?.(props.id); setIsMenuOpen(false); } },
    { label: 'Edit Post', icon: <PencilSquareIcon className={menuIconClasses} />, onClick: () => { setIsEditing(true); setIsMenuOpen(false); } },
    { label: 'Delete Post', icon: <TrashIcon className={menuIconClasses} />, onClick: handleDelete, destructive: true },
  ];
  
  const generalActions = [
    { label: props.isSaved ? 'Unsave Post' : 'Save Post', icon: <BookmarkIcon className={menuIconClasses} />, onClick: () => { props.onToggleSave?.(props.id); setIsMenuOpen(false); } },
    { label: 'Hide from feed', icon: <EyeSlashIcon className={menuIconClasses} />, onClick: () => { props.onHidePost(props.id); setIsMenuOpen(false); } },
    { label: 'Copy link', icon: <LinkIcon className={menuIconClasses} />, onClick: () => { navigator.clipboard.writeText(`post_url/${props.id}`); alert('Link copied!'); setIsMenuOpen(false); } },
    { label: 'Report post', icon: <ShareIcon className={menuIconClasses} />, onClick: () => { alert('Post reported.'); setIsMenuOpen(false); }, destructive: true },
  ];
  
  const iconBaseClasses = "w-5 h-5";

  return (
    <article className={`bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm transition-colors duration-300 ${props.isPinned ? 'border-2 border-blue-500' : ''}`}>
      {isEditing && <EditPostModal content={props.content} onSave={handleEditSave} onClose={() => setIsEditing(false)} />}
      {props.isPinned && (
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-semibold mb-3">
          <MapPinIcon className="w-4 h-4" />
          <span>Pinned Post</span>
        </div>
      )}
      <header className="flex items-start space-x-4">
        <div className={`w-12 h-12 rounded-full ${props.avatarBg} flex-shrink-0 flex items-center justify-center text-white font-bold text-xl`}>
          {props.avatarInitial}
        </div>
        <div className="flex-grow">
          <h4 className="font-bold">{props.name}</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">@{props.username} &bull; {props.timestamp} {props.edited && <span className="text-slate-400 dark:text-slate-500">(edited)</span>}</p>
        </div>
        <div className="relative" ref={menuRef}>
            <button onClick={() => setIsMenuOpen(prev => !prev)} className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full" aria-label="Post options" aria-haspopup="true" aria-expanded={isMenuOpen}>
                <EllipsisVerticalIcon className="w-6 h-6" />
            </button>
            {isMenuOpen && (
                 <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 z-10 p-2">
                    <ul className="space-y-1">
                       {isOwner && ownerActions.map(item => <MenuItem key={item.label} {...item} />)}
                       {isOwner && <hr className="my-1 border-slate-200 dark:border-slate-700" />}
                       {generalActions.map(item => {
                          if (!isOwner || (item.label !== 'Report post')) {
                             return <MenuItem key={item.label} {...item} />
                          }
                          return null;
                       })}
                    </ul>
                 </div>
            )}
        </div>
      </header>
      <div className="mt-4">
        {props.content && <p className="text-slate-700 dark:text-slate-300 text-lg">{props.content}</p>}
      </div>
      
      {props.attachment && (
        <div className="mt-4">
            {props.attachment.type === 'image' && props.attachment.previewUrl ? (
                <img src={props.attachment.previewUrl} alt={props.attachment.name} className="max-h-96 w-auto rounded-lg border border-slate-200 dark:border-slate-700" />
            ) : (
                <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg flex items-center justify-between border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <DocumentTextIcon className="w-10 h-10 text-slate-500 dark:text-slate-400 shrink-0" />
                        <div className="overflow-hidden">
                            <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{props.attachment.name}</p>
                            {props.attachment.size && <p className="text-sm text-slate-500 dark:text-slate-400">{props.attachment.size}</p>}
                        </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => alert(`Opening ${props.attachment.name}`)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                            <EyeIcon className="w-4 h-4" />
                            <span>Open</span>
                        </button>
                        <button onClick={() => alert(`Downloading ${props.attachment.name}`)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                            <DownloadIcon className="w-4 h-4" />
                            <span>Download</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
      )}

      {props.poll && <Poll pollData={props.poll} />}

      {props.sharedItem && (
        props.sharedItem.itemType === 'folder' ? (
            <div onClick={() => props.onViewProfile({ name: props.sharedItem.ownerName, username: props.sharedItem.ownerUsername, path: props.sharedItem.path })} className="mt-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg flex items-center gap-3 cursor-pointer border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                <FolderIcon className="w-10 h-10 text-yellow-500 shrink-0" />
                <div className="overflow-hidden">
                    <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{props.sharedItem.itemName}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Shared by @{props.sharedItem.ownerUsername}</p>
                </div>
            </div>
        ) : (
            <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg flex items-center justify-between border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3 overflow-hidden">
                    <DocumentTextIcon className="w-10 h-10 text-slate-500 dark:text-slate-400 shrink-0" />
                    <div className="overflow-hidden">
                        <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{props.sharedItem.itemName}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Shared by @{props.sharedItem.ownerUsername}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => alert(`Opening shared file: ${props.sharedItem.itemName}`)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                        <EyeIcon className="w-4 h-4" />
                        <span>Open</span>
                    </button>
                    <button onClick={() => alert(`Downloading shared file: ${props.sharedItem.itemName}`)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                        <DownloadIcon className="w-4 h-4" />
                        <span>Download</span>
                    </button>
                </div>
            </div>
        )
      )}

      <footer className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-slate-500 dark:text-slate-400">
        <div onClick={handleLike} className={`flex items-center space-x-2 cursor-pointer transition-colors p-2 rounded-lg ${liked ? 'text-red-500 bg-red-50 dark:bg-red-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
          <HeartIcon className={iconBaseClasses} />
          <span className="text-sm font-medium">{likeCount}</span>
        </div>
        <div onClick={handleDislike} className={`flex items-center space-x-2 cursor-pointer transition-colors p-2 rounded-lg ${disliked ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
          <ThumbDownIcon className={iconBaseClasses} />
          <span className="text-sm font-medium">{dislikeCount}</span>
        </div>
        <div onClick={handleCommentToggle} className={`flex items-center space-x-2 cursor-pointer transition-colors p-2 rounded-lg ${showComments ? 'text-green-500 bg-green-50 dark:bg-green-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
          <ChatBubbleLeftEllipsisIcon className={iconBaseClasses} />
          <span className="text-sm font-medium">{commentsCount}</span>
        </div>
        <div onClick={handleShare} className="flex items-center space-x-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 p-2 rounded-lg">
          <ShareIcon className={iconBaseClasses} />
          <span className="text-sm font-medium">{props.shares}</span>
        </div>
        <div onClick={handleRepost} className={`flex items-center space-x-2 cursor-pointer transition-colors p-2 rounded-lg ${reposted ? 'text-cyan-500 bg-cyan-50 dark:bg-cyan-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
          <RetweetIcon className={iconBaseClasses} />
          <span className="text-sm font-medium">{repostCount}</span>
        </div>
      </footer>
      {showComments && (
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <p className="text-sm font-semibold mb-2">Comments</p>
            <div className="text-sm text-slate-600 dark:text-slate-300 mb-4"><strong>@2005011:</strong> This is a great point!</div>
            {canComment ? (
                 <form onSubmit={handleAddComment} className="flex items-center gap-2">
                    <input name="commentInput" type="text" placeholder="Write a comment..." className="flex-grow bg-slate-100 dark:bg-slate-700 text-sm rounded-full py-2 px-4 focus:ring-0 border-transparent"/>
                    <button type="submit" className="text-sm font-semibold bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600">Post</button>
                </form>
            ) : (
                <div className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">Comments on this post have been disabled.</div>
            )}
        </div>
      )}
    </article>
  );
};

export default Post;