import React, { useState, useMemo } from 'react';
import { DocumentTextIcon, HeartIcon, UploadIcon, DownloadIcon, FolderIcon, ImageIcon, ArrowLeftIcon, PlusIcon, YoutubeIcon, SoftwareIcon, LinkIcon, ChevronRightIcon } from '../icons/Icons';
import { ArchiveIcon } from '../icons/Icons2';

// This is a global from the script tag in index.html
declare var marked: {
  parse(markdown: string): string;
};

type ResourceType = 'pdf' | 'docx' | 'png' | 'youtube' | 'software' | 'link';
type TabKey = 'official' | 'seniors' | 'classmates';

interface ResourceItem {
  id: string;
  name: string;
  type: ResourceType;
  uploader: string;
  likes: number;
  date: string;
  url?: string;
  description?: string;
}

interface Folder {
  resources: ResourceItem[];
  folders: { [name: string]: Folder };
}

const academicSubjects: { [level: number]: { [term: number]: { theory: string[]; sessional: string[] } } } = {
    1: {
        1: { theory: ['PHY 101: Mechanics, Waves, and Heat', 'CHEM 101: Inorganic Chemistry', 'MATH 101: Differential & Integral Calculus', 'HUM 101: English', 'CSE 101: Intro to Computer Systems'], sessional: ['PHY 102: Physics Lab', 'CHEM 102: Chemistry Lab', 'CSE 102: Programming Sessional'] },
        2: { theory: ['PHY 103: Electromagnetism & Optics', 'CHEM 103: Physical Chemistry', 'MATH 103: Vector Analysis & Geometry', 'HUM 103: Economics', 'EEE 101: Intro to Electrical Eng.'], sessional: ['EEE 102: Electrical Lab', 'ME 102: Workshop Practice'] },
    },
    2: {
        1: { theory: ['ChE 201: Thermodynamics', 'Math 201: Differential Equations', 'CSE 205: Data Structures', 'PHY 103: Mechanics', 'EEE 207: Electronics'], sessional: ['ChE 202: Thermodynamics Sessional', 'CSE 206: Data Structures Sessional', 'EEE 208: Electronics Sessional'] },
        2: { theory: ['ChE 203: Fluid Mechanics', 'MATH 203: Linear Algebra', 'CSE 207: Algorithms', 'HUM 201: Sociology', 'ChE 205: Chemical Engineering Principles'], sessional: ['ChE 204: Fluid Mechanics Sessional', 'CSE 208: Algorithms Sessional'] },
    },
    3: { 
        1: { theory: ['ChE 301: Heat Transfer', 'ChE 303: Mass Transfer I', 'ChE 305: Chemical Reaction Engineering I'], sessional: ['ChE 302: Heat Transfer Sessional', 'ChE 304: Mass Transfer Sessional'] }, 
        2: { theory: ['ChE 307: Process Control', 'ChE 309: Numerical Methods for Engineers'], sessional: ['ChE 308: Process Control Sessional'] } 
    },
    4: { 
        1: { theory: ['ChE 401: Plant Design', 'ChE 403: Transport Phenomena'], sessional: ['ChE 402: Plant Design Sessional'] }, 
        2: { theory: ['ChE 405: Thesis/Project', 'ChE 407: Engineering Ethics'], sessional: [] } 
    },
};

const defaultSubFolders = {
  'Lecture Slides': { resources: [], folders: {} },
  'Class Notes': { resources: [], folders: {} },
  'Term final question & answer': { resources: [], folders: {} },
  'CT question & answer': { resources: [], folders: {} },
};

const createFolderWithDefaults = (): Folder => ({
    resources: [],
    folders: { ...defaultSubFolders },
});

type ArchiveData = { [level: number]: { [term: number]: { [tab in TabKey]: { [subjectOrFolderName: string]: Folder } } } };

const createInitialData = (): ArchiveData => {
    const data: ArchiveData = {};
    for (let level = 1; level <= 4; level++) {
        data[level] = {};
        for (let term = 1; term <= 2; term++) {
            data[level][term] = { official: {}, seniors: {}, classmates: {} };
            const subjects = academicSubjects[level]?.[term];
            if (subjects) {
                [...subjects.theory, ...subjects.sessional].forEach(name => {
                    (data[level][term].official as any)[name] = createFolderWithDefaults();
                    (data[level][term].seniors as any)[name] = createFolderWithDefaults();
                    (data[level][term].classmates as any)[name] = createFolderWithDefaults();
                });
            }
        }
    }
    // Populate with some initial data for a richer experience
    data[2][1].official['ChE 201: Thermodynamics'].resources.push({ id: 'off211', name: 'Official Course Outline', type: 'pdf', uploader: 'CR, L-2/T-1', likes: 250, date: '2024-01-10', description: 'This is the official course outline provided by the department.' });
    data[2][1].seniors['EEE 207: Electronics'].folders['Lecture Slides']?.resources.push({ id: 'sen211', name: 'Summary Note by 19-Batch', type: 'docx', uploader: '2005011', likes: 189, date: '2023-11-20', description: 'This note is a lifesaver. For more details, see [this article](https://www.wikipedia.org/). Good luck!' });
    data[2][1].classmates['ChE 201: Thermodynamics'].resources.push({ id: 'cls211', name: 'My Notes on Chapter 3', type: 'pdf', uploader: '2102028', likes: 88, date: '2024-03-01' });
    data[2][1].classmates['ChE 201: Thermodynamics'].resources.push({ id: 'cls213', name: 'NPTEL Lecture Series', type: 'youtube', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', uploader: '2105033', likes: 150, date: '2024-03-05' });
    return data;
};

const userMap: { [id: string]: string } = {
  '2102028': 'Tamim Iqbal',
  '2005011': 'Rahim Sheikh',
  '2001015': 'Omar Faruk',
  '1910055': 'John Doe',
  '2105033': 'Salman Hossain',
  '2107088': 'Karim Ahmed',
  'CR, L-2/T-1': 'Class Representative'
};

const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Intl.DateTimeFormat('en-GB', options).format(date).replace(/ /g, '-');
};

const ResourceIcon: React.FC<{ type: ResourceType; className?: string }> = ({ type, className = "w-10 h-10" }) => {
    switch (type) {
        case 'pdf': return <DocumentTextIcon className={`${className} text-red-500`} />;
        case 'docx': return <DocumentTextIcon className={`${className} text-blue-500`} />;
        case 'png': return <ImageIcon className={`${className} text-green-500`} />;
        case 'youtube': return <YoutubeIcon className={`${className} text-red-500`} />;
        case 'software': return <SoftwareIcon className={`${className} text-indigo-500`} />;
        case 'link': return <LinkIcon className={`${className} text-cyan-500`} />;
        default: return <DocumentTextIcon className={className} />;
    }
};

const TabButton: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors w-full ${
            isActive
            ? 'bg-blue-500 text-white shadow'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
        }`}
        aria-pressed={isActive}
    >
        <span>{label}</span>
    </button>
);

const AddResourceModal: React.FC<{ onClose: () => void; onAdd: (resource: Omit<ResourceItem, 'id'|'uploader'|'likes'|'date'>) => void }> = ({ onClose, onAdd }) => {
    const [step, setStep] = useState(1);
    const [type, setType] = useState<'file' | 'link' | null>(null);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [link, setLink] = useState('');
    const [linkType, setLinkType] = useState<ResourceType>('link');
    const [file, setFile] = useState<File | null>(null);
    
    const getFileType = (file: File): ResourceType => {
        if (file.type.includes('pdf')) return 'pdf';
        if (file.type.includes('image')) return 'png';
        if (file.type.includes('word')) return 'docx';
        return 'pdf'; // fallback
    }

    const handleSubmit = () => {
        if (type === 'file' && file) {
            onAdd({ name: name || file.name, type: getFileType(file), description });
        } else if (type === 'link' && name && link) {
            onAdd({ name, type: linkType, url: link, description });
        }
        onClose();
    };
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-md w-full" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold mb-6">Add a New Resource</h2>
                {step === 1 && (
                    <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => { setType('file'); setStep(2); }} className="flex flex-col items-center justify-center gap-2 p-6 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 border-2 border-transparent hover:border-blue-500 transition-colors">
                            <UploadIcon className="w-8 h-8 text-slate-500 dark:text-slate-400" />
                            <span className="font-semibold">Upload File</span>
                        </button>
                         <button onClick={() => { setType('link'); setStep(2); }} className="flex flex-col items-center justify-center gap-2 p-6 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 border-2 border-transparent hover:border-blue-500 transition-colors">
                            <LinkIcon className="w-8 h-8 text-slate-500 dark:text-slate-400" />
                            <span className="font-semibold">Add a Link</span>
                        </button>
                    </div>
                )}
                {(step === 2) && (
                     <div className="space-y-4">
                        {type === 'link' && (
                            <>
                                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Resource Name (e.g., 'NPTEL Lecture Series')" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                                <input type="url" value={link} onChange={e => setLink(e.target.value)} placeholder="Paste URL here" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                                <select value={linkType} onChange={e => setLinkType(e.target.value as ResourceType)} className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500">
                                    <option value="link">General Link</option>
                                    <option value="youtube">YouTube Video</option>
                                    <option value="software">Software/Tool</option>
                                </select>
                            </>
                        )}
                         {type === 'file' && (
                            <>
                                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="File Name (Optional)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                                <input type="file" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
                            </>
                        )}
                        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Add advice... To add a link, use markdown format, for example: [Helpful Video](https://youtube.com/watch?v=...)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500 resize-none" rows={3}></textarea>
                    </div>
                )}
                <div className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Cancel</button>
                    {step > 1 && <button onClick={handleSubmit} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg">Add Resource</button>}
                </div>
            </div>
        </div>
    );
};

const NewFolderModal: React.FC<{ onClose: () => void; onCreate: (name: string) => void; }> = ({ onClose, onCreate }) => {
    const [name, setName] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) onCreate(name.trim());
    };
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Create New Folder</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Folder name (e.g. 'Personal Projects')" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" autoFocus />
                    <div className="mt-6 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Cancel</button>
                        <button type="submit" disabled={!name.trim()} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg disabled:bg-slate-400">Create</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const FolderCard: React.FC<{ name: string, count: number, onClick: () => void }> = ({ name, count, onClick }) => {
    const isSubject = name.includes(': ');
    const code = isSubject ? name.split(': ')[0] : null;
    const title = isSubject ? name.split(': ').slice(1).join(': ') : name;

    return (
        <div onClick={onClick} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 flex items-center gap-4 cursor-pointer">
            <FolderIcon className="w-10 h-10 text-yellow-500 shrink-0" />
            <div className="flex-grow overflow-hidden">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    {code && <span className="font-semibold">{code} &bull; </span>}
                    {count} resource(s)
                </p>
            </div>
            <ChevronRightIcon className="w-6 h-6 text-slate-400 shrink-0" />
        </div>
    );
};

const ResourceCard: React.FC<{ resource: ResourceItem, onLike: (id: string) => void, isLiked: boolean }> = ({ resource, onLike, isLiked }) => {
    const handleContentClick = () => {
        if (resource.url) window.open(resource.url, '_blank');
        else alert(`Opening ${resource.name}... (This is a placeholder)`);
    };
    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
            <div className="flex items-center gap-4">
                <div onClick={handleContentClick} className="flex-grow flex items-center gap-4 cursor-pointer overflow-hidden">
                    <ResourceIcon type={resource.type} />
                    <div className="overflow-hidden">
                        <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate">{resource.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          By {userMap[resource.uploader] || 'Unknown'} (@{resource.uploader}) &bull; {formatDate(resource.date)}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => onLike(resource.id)} className={`flex items-center space-x-1.5 cursor-pointer transition-colors p-2 rounded-lg ${isLiked ? 'text-red-500 bg-red-50 dark:bg-red-900/30' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                        <HeartIcon className="w-5 h-5" />
                        <span className="text-sm font-medium">{resource.likes}</span>
                    </button>
                     {!resource.url && (<a href="#" download={resource.name} onClick={(e) => { e.preventDefault(); alert(`Downloading ${resource.name}...`);}} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"><DownloadIcon className="w-5 h-5" /></a>)}
                </div>
            </div>
             {resource.description && (
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                    <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg text-sm text-slate-600 dark:text-slate-300 border-l-2 border-blue-500">
                        <div className="prose prose-sm dark:prose-invert max-w-none prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-p:my-1" dangerouslySetInnerHTML={{ __html: marked.parse(resource.description) }}></div>
                    </div>
                </div>
            )}
        </div>
    );
};

const StudyArchive: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabKey>('classmates');
    const [selectedLevel, setSelectedLevel] = useState(2);
    const [selectedTerm, setSelectedTerm] = useState(1);
    const [path, setPath] = useState<string[]>([]);
    const [likedFiles, setLikedFiles] = useState<Set<string>>(new Set(['sen211']));
    const [archiveData, setArchiveData] = useState(createInitialData());
    const [isAddResourceModalOpen, setIsAddResourceModalOpen] = useState(false);
    const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);

    const handleLevelTermChange = (level: number, term: number) => {
        setSelectedLevel(level);
        setSelectedTerm(term);
        setPath([]);
    };

    const getCurrentNode = (level: number, term: number, currentPath: string[]): Folder | { [name: string]: Folder } => {
        let node: any = archiveData[level]?.[term]?.[activeTab];
        if (!node) return { resources: [], folders: {} };
        for (const segment of currentPath) {
            node = node[segment] ?? node.folders?.[segment];
            if (!node) return { resources: [], folders: {} };
        }
        return node;
    };
    
    const currentNode = useMemo(() => {
        const node = getCurrentNode(selectedLevel, selectedTerm, path);
        if (path.length === 0) return { resources: [], folders: node as { [name: string]: Folder } };
        return node as Folder;
    }, [path, archiveData, activeTab, selectedLevel, selectedTerm]);
    
    const displayedResources = useMemo(() => [...(currentNode?.resources || [])].sort((a, b) => b.likes - a.likes), [currentNode]);
    const displayedFolders = useMemo(() => Object.entries(currentNode?.folders || {}), [currentNode]);
    
    const currentSubjects = academicSubjects[selectedLevel]?.[selectedTerm] || { theory: [], sessional: [] };
    const allRootFolderNames = Object.keys(currentNode.folders);
    const userCreatedFolderNames = allRootFolderNames.filter(name => ![...currentSubjects.theory, ...currentSubjects.sessional].includes(name));

    const handleLike = (resourceId: string) => {
        setLikedFiles(prev => {
            const newLiked = new Set(prev);
            newLiked.has(resourceId) ? newLiked.delete(resourceId) : newLiked.add(resourceId);
            return newLiked;
        });
    };
    
    const handleAddOrUpdate = (callback: (data: ArchiveData) => void) => {
        setArchiveData(prevData => {
            const newData = JSON.parse(JSON.stringify(prevData));
            callback(newData);
            return newData;
        });
    };
    
    const handleAddResource = (newResourceData: Omit<ResourceItem, 'id'|'uploader'|'likes'|'date'>) => {
        const newResource: ResourceItem = { ...newResourceData, id: `new_${Date.now()}`, uploader: '2102028', likes: 0, date: new Date().toISOString().split('T')[0] };
        handleAddOrUpdate(data => {
            let node: any = data[selectedLevel][selectedTerm][activeTab];
            path.forEach(segment => { node = node[segment] || node.folders[segment]; });
            if (node && node.resources) {
              node.resources.unshift(newResource);
            }
        });
        setIsAddResourceModalOpen(false);
    };

    const handleCreateFolder = (folderName: string) => {
        handleAddOrUpdate(data => {
            let node: any = data[selectedLevel][selectedTerm][activeTab];
            if (path.length === 0) {
                 if (node[folderName]) { alert('A folder with this name already exists.'); return; }
                node[folderName] = createFolderWithDefaults();
            } else {
                path.forEach(segment => { node = node.folders?.[segment] || node[segment]; });
                 if (node.folders[folderName]) { alert('A folder with this name already exists.'); return; }
                node.folders[folderName] = { resources: [], folders: {} };
            }
        });
        setIsNewFolderModalOpen(false);
    };
    
    const countResources = (folder: Folder): number => {
        let count = folder.resources.length;
        for (const subFolderName in folder.folders) {
            count += countResources(folder.folders[subFolderName]);
        }
        return count;
    };

    return (
        <div className="space-y-6">
            {isAddResourceModalOpen && <AddResourceModal onClose={() => setIsAddResourceModalOpen(false)} onAdd={handleAddResource} />}
            {isNewFolderModalOpen && <NewFolderModal onClose={() => setIsNewFolderModalOpen(false)} onCreate={handleCreateFolder} />}
            
            <header className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
                        <ArchiveIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Study Archive</h2>
                        <p className="text-slate-600 dark:text-slate-300">A collaborative library of academic resources.</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-center">
                    <select
                        id="level-select"
                        aria-label="Select Level"
                        value={selectedLevel}
                        onChange={(e) => handleLevelTermChange(Number(e.target.value), selectedTerm)}
                        className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-0 focus:border-blue-500 text-sm font-semibold p-2"
                    >
                        {[1, 2, 3, 4].map(l => <option key={l} value={l}>Level {l}</option>)}
                    </select>
                    <select
                        id="term-select"
                        aria-label="Select Term"
                        value={selectedTerm}
                        onChange={(e) => handleLevelTermChange(selectedLevel, Number(e.target.value))}
                        className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-0 focus:border-blue-500 text-sm font-semibold p-2"
                    >
                        {[1, 2].map(t => <option key={t} value={t}>Term {t}</option>)}
                    </select>
                </div>
            </header>

            <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm"><div className="grid grid-cols-1 sm:grid-cols-3 gap-2"><TabButton label="Official Senior Archive" isActive={activeTab === 'official'} onClick={() => { setActiveTab('official'); setPath([]); }} /><TabButton label="Seniors' Personal Files" isActive={activeTab === 'seniors'} onClick={() => { setActiveTab('seniors'); setPath([]); }} /><TabButton label="Classmates' Personal Files" isActive={activeTab === 'classmates'} onClick={() => { setActiveTab('classmates'); setPath([]); }} /></div></div>
            
            <div>
                <div className="flex justify-between items-center mb-4">
                    <nav className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 overflow-x-auto whitespace-nowrap"><span onClick={() => setPath([])} className={`px-1 rounded cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 ${path.length === 0 ? 'text-slate-700 dark:text-slate-200 font-semibold' : ''}`}>Root</span>{path.map((segment, index) => (<React.Fragment key={index}><ChevronRightIcon className="w-4 h-4 text-slate-400 shrink-0" /><span onClick={() => setPath(p => p.slice(0, index + 1))} className={`px-1 rounded cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 ${index === path.length - 1 ? 'text-slate-700 dark:text-slate-200 font-semibold' : ''}`}>{segment}</span></React.Fragment>))}</nav>
                     {path.length === 0 ? (<button onClick={() => setIsNewFolderModalOpen(true)} className="flex items-center gap-2 bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300 font-semibold py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors"><PlusIcon className="w-5 h-5" /><span>New Folder</span></button>) : (<div className="flex items-center gap-2"><button onClick={() => setIsNewFolderModalOpen(true)} className="flex items-center gap-1.5 bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300 font-semibold py-2 px-3 rounded-lg hover:bg-slate-200 transition-colors text-sm"><PlusIcon className="w-4 h-4" /><span>New Folder</span></button><button onClick={() => setIsAddResourceModalOpen(true)} className="flex items-center gap-1.5 bg-blue-500 text-white font-semibold py-2 px-3 rounded-lg hover:bg-blue-600 transition-colors text-sm"><PlusIcon className="w-4 h-4" /><span>Add Resource</span></button></div>)}
                </div>

                <div className="space-y-4">
                    {path.length === 0 ? (
                        <div className="space-y-6">
                            {currentSubjects.theory.length > 0 && <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{currentSubjects.theory.map(name => (<FolderCard key={name} name={name} count={countResources(currentNode.folders[name] || {resources:[], folders:{}})} onClick={() => setPath([name])} />))}</div>}
                            {currentSubjects.theory.length > 0 && currentSubjects.sessional.length > 0 && <hr className="border-slate-200 dark:border-slate-700" />}
                            {currentSubjects.sessional.length > 0 && <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{currentSubjects.sessional.map(name => (<FolderCard key={name} name={name} count={countResources(currentNode.folders[name] || {resources:[], folders:{}})} onClick={() => setPath([name])} />))}</div>}
                            {userCreatedFolderNames.length > 0 && (<><hr className="border-slate-200 dark:border-slate-700" /><div><h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Other Folders</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{userCreatedFolderNames.map(name => (<FolderCard key={name} name={name} count={countResources(currentNode.folders[name])} onClick={() => setPath([name])} />))}</div></div></>)}
                            {currentSubjects.theory.length === 0 && currentSubjects.sessional.length === 0 && userCreatedFolderNames.length === 0 && (
                                <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm"><ArchiveIcon className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600" /><h3 className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-200">No Subjects Found</h3><p className="mt-1 text-slate-500 dark:text-slate-400">No courses defined for this Level/Term yet.</p></div>
                            )}
                        </div>
                    ) : (
                        <>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{displayedFolders.map(([name, folder]) => (<FolderCard key={name} name={name} count={countResources(folder)} onClick={() => setPath(p => [...p, name])} />))}</div>
                            {displayedFolders.length > 0 && displayedResources.length > 0 && <hr className="border-slate-200 dark:border-slate-700"/>}
                            {displayedResources.map(res => <ResourceCard key={res.id} resource={res} onLike={handleLike} isLiked={likedFiles.has(res.id)} />)}
                            {displayedFolders.length === 0 && displayedResources.length === 0 && (<div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm"><ArchiveIcon className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600" /><h3 className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-200">This Folder is Empty</h3><p className="mt-1 text-slate-500 dark:text-slate-400">Be the first to add a resource or create a new folder here!</p></div>)}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudyArchive;
