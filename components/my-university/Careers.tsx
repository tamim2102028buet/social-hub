import React, { useState } from 'react';
import { SearchIcon } from '../icons/Icons';

const dummyJobs = [
  {
    id: 1,
    title: 'Software Engineer Intern',
    company: 'Google',
    location: 'Remote',
    type: 'Internship',
    logoUrl: 'https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png',
  },
  {
    id: 2,
    title: 'Part-Time Content Writer',
    company: '10 Minute School',
    location: 'Dhaka, Bangladesh',
    type: 'Part-Time',
    logoUrl: 'https://seeklogo.com/images/1/10-minute-school-logo-B132422513-seeklogo.com.png',
  },
  {
    id: 3,
    title: 'On-Campus Research Assistant',
    company: 'CSE Department, BUET',
    location: 'On-Campus',
    type: 'Part-Time',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/36/Buet_logo.svg/1200px-Buet_logo.svg.png',
  },
  {
    id: 4,
    title: 'Data Science Intern',
    company: 'Pathao',
    location: 'Dhaka, Bangladesh',
    type: 'Internship',
    logoUrl: 'https://cdn.cdnlogo.com/logos/p/83/pathao.svg',
  },
  {
    id: 5,
    title: 'Frontend Developer (React)',
    company: 'Brainstation 23',
    location: 'Remote',
    type: 'Full-Time',
    logoUrl: 'https://www.brainstation-23.com/wp-content/uploads/2019/02/BS_logo_2019_update_blue.svg',
  },
  {
    id: 6,
    title: 'Campus Ambassador',
    company: 'Coca-Cola',
    location: 'On-Campus',
    type: 'Part-Time',
    logoUrl: 'https://companieslogo.com/img/orig/KO-b23a2a44.png?t=1653372225',
  },
  {
    id: 7,
    title: 'Civil Engineering Intern',
    company: 'MAX Group',
    location: 'Dhaka, Bangladesh',
    type: 'Internship',
    logoUrl: 'https://maxgroup.com.bd/wp-content/uploads/2021/04/max-logo.png',
  },
  {
    id: 8,
    title: 'Graphics Design Intern',
    company: 'Daraz',
    location: 'Remote',
    type: 'Internship',
    logoUrl: 'https://logos-world.net/wp-content/uploads/2022/05/Daraz-Logo.png',
  },
];

const jobTypes = ['All', 'Full-Time', 'Part-Time', 'Internship', 'On-Campus'];

const JobCard: React.FC<{ job: typeof dummyJobs[0] }> = ({ job }) => {
    const typeColors: { [key: string]: string } = {
        'Internship': 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
        'Part-Time': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300',
        'Full-Time': 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
        'On-Campus': 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300',
    };

    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md hover:border-blue-500 border border-transparent flex items-center space-x-4">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center p-1 overflow-hidden shrink-0">
                <img src={job.logoUrl} alt={`${job.company} logo`} className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex-grow">
                <h3 className="font-bold text-slate-800 dark:text-slate-100">{job.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{job.company}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{job.location}</p>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[job.type]}`}>{job.type}</span>
                <button onClick={() => alert(`Applying for ${job.title} at ${job.company}...`)} className="text-sm font-semibold text-blue-600 dark:text-blue-300 hover:underline">
                    Apply Now
                </button>
            </div>
        </div>
    );
}

const PostJobModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Post a Job or Internship</h2>
            <p className="text-slate-600 dark:text-slate-300">This is a placeholder form for posting a new job opportunity.</p>
            <div className="mt-6 flex justify-end gap-3">
                <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg">Cancel</button>
                <button onClick={onClose} className="bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg">Post Job</button>
            </div>
        </div>
    </div>
);

const Careers: React.FC = () => {
    const [activeType, setActiveType] = React.useState('All');
    const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
    
    return (
        <div className="space-y-8">
            {isPostJobModalOpen && <PostJobModal onClose={() => setIsPostJobModalOpen(false)} />}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm transition-colors duration-300">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Job & Internship Board</h2>
                        <p className="text-slate-600 dark:text-slate-300 mt-1">Find your next career opportunity here.</p>
                    </div>
                     <button 
                        onClick={() => setIsPostJobModalOpen(true)}
                        className="bg-indigo-500 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
                        </svg>
                        <span>Post a Job</span>
                    </button>
                </div>
                 <div className="mt-6 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <input type="text" placeholder="Search by title, company, or keyword..." className="w-full p-3 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500" />
                        <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                     <div className="bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg flex items-center space-x-1 flex-wrap justify-center">
                        {jobTypes.map(type => (
                            <button
                                key={type}
                                onClick={() => setActiveType(type)}
                                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                                    activeType === type
                                    ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {dummyJobs.map(job => <JobCard key={job.id} job={job} />)}
            </div>
        </div>
    );
};

export default Careers;
