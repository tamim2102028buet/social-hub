import React, { useState } from 'react';
import { UserIcon, PlusIcon } from '../icons/Icons';
import { BriefcaseIcon } from '../icons/Icons2';

// Dummy tutor data for the interested list
const dummyTutors = [
    { id: 101, name: 'Farhan Ahmed', avatar: 'F', avatarBg: 'bg-cyan-500' },
    { id: 102, name: 'Nabila Rahman', avatar: 'N', avatarBg: 'bg-rose-500' },
    { id: 103, name: 'Zayn Hasan', avatar: 'Z', avatarBg: 'bg-lime-500' },
];
// Current User as a Tutor
const currentTutor = { id: 2, name: 'Tamim Iqbal', avatar: 'T', avatarBg: 'bg-blue-500' };

type TuitionPost = {
  id: number;
  studentName: string;
  studentHscYear: string;
  studentAvatar: string;
  studentAvatarBg: string;
  subjects: string[];
  level: string;
  location: string;
  mode: 'Online' | 'Offline';
  tutorGender: 'Male' | 'Female' | 'Any';
  tutorUniversity: string;
  salary: string;
  description: string;
  interestedTutors: { id: number; name: string; avatar: string; avatarBg: string }[];
};

const dummyTuitionPosts: TuitionPost[] = [
  { id: 1, studentName: 'Ahmed Ali', studentHscYear: "'25", studentAvatar: 'A', studentAvatarBg: 'bg-green-500', subjects: ['Physics', 'Higher Math'], level: 'HSC 1st Year', location: 'Dhanmondi, Dhaka', mode: 'Offline', tutorGender: 'Male', tutorUniversity: 'BUET', salary: '৳8,000/month', description: 'Need a patient and experienced tutor for my son. He is struggling with mechanics and calculus. Must be from BUET CSE/ME/EEE.', interestedTutors: [dummyTutors[0], dummyTutors[1], dummyTutors[2]] },
  { id: 2, studentName: 'Sadia Islam', studentHscYear: "'24", studentAvatar: 'S', studentAvatarBg: 'bg-pink-500', subjects: ['Admission Test (Ka Unit)'], level: 'Admission Test', location: 'Online', mode: 'Online', tutorGender: 'Any', tutorUniversity: 'Any Public University', salary: 'Negotiable', description: 'Looking for a dedicated admission coach for DU Ka-unit. Daily mock tests and problem-solving sessions are required.', interestedTutors: [dummyTutors[0], dummyTutors[2]] },
  { id: 3, studentName: 'John Doe', studentHscYear: "'26", studentAvatar: 'J', studentAvatarBg: 'bg-teal-500', subjects: ['English Language', 'IELTS'], level: 'University Level', location: 'Uttara, Dhaka', mode: 'Offline', tutorGender: 'Female', tutorUniversity: 'Dhaka University (English Dept.)', salary: '৳10,000/month', description: 'I need to improve my academic writing and speaking skills for IELTS. Preferably looking for a tutor from DU English department.', interestedTutors: [dummyTutors[1]] },
  { id: 4, studentName: 'Karim Ahmed', studentHscYear: "N/A", studentAvatar: 'K', studentAvatarBg: 'bg-orange-500', subjects: ['C++', 'Data Structures'], level: 'University Level 1', location: 'Online', mode: 'Online', tutorGender: 'Any', tutorUniversity: 'BUET/DU CSE', salary: '৳5,000/month', description: 'Need help with my university programming courses. Must have strong competitive programming background.', interestedTutors: [] },
];

const PostTuitionRequestModal: React.FC<{ onClose: () => void; onPost: (post: Omit<TuitionPost, 'id' | 'studentName' | 'studentAvatar' | 'studentAvatarBg' | 'interestedTutors'>) => void; }> = ({ onClose, onPost }) => {
    const [formData, setFormData] = useState({
        subjects: '', level: '', studentHscYear: '', location: '', mode: 'Offline' as 'Online' | 'Offline', tutorGender: 'Any' as 'Male' | 'Female' | 'Any', tutorUniversity: 'BUET', salary: '', description: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        if (!formData.subjects || !formData.level || !formData.salary) {
            alert('Please fill in all required fields.');
            return;
        }
        onPost({ ...formData, subjects: formData.subjects.split(',').map(s => s.trim()) });
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-lg w-full max-h-[90vh] flex flex-col">
                <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100">Post a Tuition Request</h2>
                <div className="space-y-4 overflow-y-auto pr-2">
                    <input name="subjects" value={formData.subjects} onChange={handleChange} placeholder="Subjects (e.g., Physics, Math)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                    <input name="level" value={formData.level} onChange={handleChange} placeholder="Class/Level (e.g., HSC 1st Year)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                    <input name="studentHscYear" value={formData.studentHscYear} onChange={handleChange} placeholder="HSC Year (e.g., '25)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                    <input name="location" value={formData.location} onChange={handleChange} placeholder="Location (e.g., Dhanmondi or Online)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                    <select name="mode" value={formData.mode} onChange={handleChange} className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500"><option>Offline</option><option>Online</option></select>
                    <select name="tutorGender" value={formData.tutorGender} onChange={handleChange} className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500"><option>Any</option><option>Male</option><option>Female</option></select>
                    <input name="tutorUniversity" value={formData.tutorUniversity} onChange={handleChange} placeholder="Preferred University (e.g., BUET)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                    <input name="salary" value={formData.salary} onChange={handleChange} placeholder="Salary (e.g., ৳8,000/month)" className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500" />
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="More details..." rows={4} className="w-full p-2 bg-slate-100 dark:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 focus:ring-0 focus:border-blue-500 resize-none"></textarea>
                </div>
                <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Cancel</button>
                    <button onClick={handleSubmit} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg">Post Request</button>
                </div>
            </div>
        </div>
    );
};

const InterestedTutorsModal: React.FC<{ post: TuitionPost; onClose: () => void; }> = ({ post, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-md w-full max-h-[90vh] flex flex-col">
                <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100">Interested Tutors</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Tutors are listed in the order they showed interest.</p>
                <div className="space-y-3 overflow-y-auto pr-2">
                    {post.interestedTutors.length > 0 ? (
                        post.interestedTutors.map((tutor, index) => (
                            <div key={tutor.id} className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                <span className="font-bold text-slate-500 dark:text-slate-400">{index + 1}.</span>
                                <div className={`w-10 h-10 rounded-full ${tutor.avatarBg} flex-shrink-0 flex items-center justify-center text-white font-bold`}>{tutor.avatar}</div>
                                <p className="font-semibold text-slate-800 dark:text-slate-100 flex-grow">{tutor.name}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-slate-500 py-8">No one has shown interest yet.</p>
                    )}
                </div>
                <div className="mt-6 flex justify-end pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Close</button>
                </div>
            </div>
        </div>
    );
};


const TuitionRequestCard: React.FC<{ 
    post: TuitionPost; 
    onShowInterest: (postId: number) => void;
    onViewInterested: (post: TuitionPost) => void;
    currentTutorId: number;
}> = ({ post, onShowInterest, onViewInterested, currentTutorId }) => {
    const hasShownInterest = post.interestedTutors.some(t => t.id === currentTutorId);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-4 space-y-3 flex flex-col">
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400">{post.subjects.join(', ')}</h3>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{post.level}</p>
                </div>
                <div className="flex items-center gap-2 text-right">
                    <div>
                        <p className="font-semibold text-sm">{post.studentName}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">HSC {post.studentHscYear}</p>
                    </div>
                    <div className={`w-9 h-9 rounded-full ${post.studentAvatarBg} flex items-center justify-center text-white font-bold`}>{post.studentAvatar}</div>
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs pt-2 border-t border-slate-100 dark:border-slate-700">
                <div><span className="font-semibold text-slate-500">Salary:</span> {post.salary}</div>
                <div><span className="font-semibold text-slate-500">Mode:</span> {post.mode}</div>
                <div><span className="font-semibold text-slate-500">Tutor Gender:</span> {post.tutorGender}</div>
                <div><span className="font-semibold text-slate-500">University:</span> {post.tutorUniversity}</div>
            </div>
            
            <div className="flex justify-between items-center pt-3 mt-auto">
                <button 
                    onClick={() => onViewInterested(post)}
                    className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500"
                >
                    <UserIcon className="w-4 h-4" />
                    <span>{post.interestedTutors.length} Interested</span>
                </button>

                <button
                    onClick={() => onShowInterest(post.id)}
                    disabled={hasShownInterest}
                    className={`font-bold py-2 px-4 rounded-lg transition-colors text-sm ${
                        hasShownInterest 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300 cursor-not-allowed' 
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                >
                    {hasShownInterest ? "Interest Shown" : "I'm Interested"}
                </button>
            </div>
        </div>
    );
};


const MyTuitionPostCard: React.FC<{ post: TuitionPost }> = ({ post }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-4 flex items-center justify-between">
        <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{post.subjects.join(', ')} - {post.level}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Posted on {new Date().toLocaleDateString()}</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300">
            Active
        </span>
    </div>
);

const Tuition = () => {
    const [userRole, setUserRole] = useState<'student' | 'tutor'>('tutor');
    const [tuitionPosts, setTuitionPosts] = useState<TuitionPost[]>(dummyTuitionPosts);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [viewingInterested, setViewingInterested] = useState<TuitionPost | null>(null);
    const myPosts = tuitionPosts.filter(p => p.studentName === 'Tamim Iqbal'); // Simulated

    const handlePostRequest = (newPostData: Omit<TuitionPost, 'id' | 'studentName' | 'studentAvatar' | 'studentAvatarBg' | 'interestedTutors'>) => {
        const newPost: TuitionPost = {
            id: Date.now(),
            studentName: 'Tamim Iqbal',
            studentAvatar: 'T',
            studentAvatarBg: 'bg-blue-500',
            interestedTutors: [],
            ...newPostData
        };
        setTuitionPosts(prev => [newPost, ...prev]);
        setIsModalOpen(false);
    };

    const handleShowInterest = (postId: number) => {
        setTuitionPosts(prevPosts =>
            prevPosts.map(post => {
                if (post.id === postId) {
                    if (!post.interestedTutors.some(t => t.id === currentTutor.id)) {
                        return {
                            ...post,
                            interestedTutors: [...post.interestedTutors, currentTutor]
                        };
                    }
                }
                return post;
            })
        );
    };

    return (
        <div className="space-y-6">
            {isModalOpen && <PostTuitionRequestModal onClose={() => setIsModalOpen(false)} onPost={handlePostRequest} />}
            {viewingInterested && <InterestedTutorsModal post={viewingInterested} onClose={() => setViewingInterested(null)} />}
            <header className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                 <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Tuition Board</h2>
                        <p className="text-slate-600 dark:text-slate-300 mt-1">Connect with students and tutors for academic opportunities.</p>
                    </div>
                     <div className="bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg flex items-center space-x-1 self-start">
                         <button onClick={() => setUserRole('student')} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${userRole === 'student' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800' : 'text-slate-600 dark:text-slate-300'}`}>Find a Tutor</button>
                         <button onClick={() => setUserRole('tutor')} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${userRole === 'tutor' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800' : 'text-slate-600 dark:text-slate-300'}`}>Find Students</button>
                     </div>
                 </div>
            </header>
            
            {userRole === 'student' && (
                <div className="space-y-4">
                    <button onClick={() => setIsModalOpen(true)} className="w-full bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 text-lg">
                        <PlusIcon className="w-6 h-6"/> Post a New Tuition Request
                    </button>
                    <h3 className="text-xl font-bold pt-4">Your Active Posts</h3>
                    {myPosts.length > 0 ? myPosts.map(p => <MyTuitionPostCard key={p.id} post={p} />) : <p className="text-center text-slate-500">You haven't posted any tuition requests yet.</p>}
                </div>
            )}
            
            {userRole === 'tutor' && (
                <div className="space-y-4">
                     <button onClick={() => alert('Tutor registration is not yet implemented.')} className="w-full bg-green-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 text-lg">
                        <BriefcaseIcon className="w-6 h-6"/> Become a Verified Tutor
                    </button>
                    <h3 className="text-xl font-bold pt-4">Available Tuitions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tuitionPosts.map(post => (
                            <TuitionRequestCard 
                                key={post.id} 
                                post={post}
                                onShowInterest={handleShowInterest}
                                onViewInterested={setViewingInterested}
                                currentTutorId={currentTutor.id}
                            />
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
};

export default Tuition;
