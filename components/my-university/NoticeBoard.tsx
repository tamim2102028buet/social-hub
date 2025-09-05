import React, { useState } from 'react';
import { SearchIcon, DocumentTextIcon } from '../icons/Icons';

const dummyNotices = [
  {
    id: 1,
    title: 'Final Examination Schedule for Fall 2024',
    date: 'October 25, 2024',
    department: 'Controller of Examinations',
    category: 'Exams',
    snippet: 'The final examination schedule for the Fall 2024 semester for all undergraduate programs has been published...'
  },
  {
    id: 2,
    title: 'Registration Deadline for Spring 2025',
    date: 'October 22, 2024',
    department: 'Registrar\'s Office',
    category: 'Academic',
    snippet: 'All students are hereby advised to complete their course registration for the upcoming Spring 2025 semester by...'
  },
  {
    id: 3,
    title: 'Notice Regarding University Holiday for National Day',
    date: 'October 20, 2024',
    department: 'Administrative Office',
    category: 'Administrative',
    snippet: 'The university will remain closed on [Date] to observe the National Day. All academic and administrative activities will resume...'
  },
  {
    id: 4,
    title: 'Call for Papers: International Conference on Sustainable Engineering',
    date: 'October 18, 2024',
    department: 'Directorate of Research & Extension',
    category: 'Academic',
    snippet: 'We are pleased to announce the call for papers for the upcoming ICSE 2025. Faculty and students are encouraged to submit their research...'
  },
  {
    id: 5,
    title: 'Mid-term Mark Submission for Level-3 Term-1',
    date: 'October 15, 2024',
    department: 'Controller of Examinations',
    category: 'Exams',
    snippet: 'All faculty members are requested to submit the mid-term marks for Level-3, Term-1 courses through the BIIS portal within the stipulated deadline...'
  },
  {
    id: 6,
    title: 'Campus Wi-Fi Maintenance Schedule',
    date: 'October 14, 2024',
    department: 'IT Services',
    category: 'General',
    snippet: 'The campus Wi-Fi network will be undergoing scheduled maintenance on Saturday between 2 AM and 5 AM. Intermittent connectivity issues may occur...'
  },
];

const categories = ['All', 'Exams', 'Academic', 'Administrative', 'General'];

const NoticeCard: React.FC<{ notice: typeof dummyNotices[0] }> = ({ notice }) => {
    const categoryColors: { [key: string]: string } = {
        'Exams': 'border-red-500',
        'Academic': 'border-blue-500',
        'Administrative': 'border-green-500',
        'General': 'border-slate-400',
    };

    return (
        <div className={`bg-white dark:bg-slate-800 p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 border-l-4 ${categoryColors[notice.category]}`}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{notice.title}</h3>
                    <div className="mt-1 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <span>Published: {notice.date}</span>
                        <span>By: {notice.department}</span>
                    </div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    notice.category === 'Exams' ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300' :
                    notice.category === 'Academic' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' :
                    notice.category === 'Administrative' ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300' :
                    'bg-slate-100 text-slate-700 dark:bg-slate-700/50 dark:text-slate-300'
                }`}>
                    {notice.category}
                </span>
            </div>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm">{notice.snippet}</p>
            <div className="mt-4 flex justify-end">
                <button onClick={() => alert(`Opening notice: "${notice.title}"`)} className="text-sm font-semibold text-blue-600 dark:text-blue-300 hover:underline">
                    View Details
                </button>
            </div>
        </div>
    );
};

const NoticeBoard: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredNotices = dummyNotices.filter(notice => {
        const matchesCategory = activeCategory === 'All' || notice.category === activeCategory;
        const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              notice.snippet.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm transition-colors duration-300">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Official Notice Board</h2>
                        <p className="text-slate-600 dark:text-slate-300 mt-1">Stay updated with the latest announcements from the university.</p>
                    </div>
                </div>
                <div className="mt-6 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            placeholder="Search notices..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-3 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500"
                        />
                        <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                    <div className="bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg flex items-center space-x-1 flex-wrap justify-center">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                                    activeCategory === category
                                    ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {filteredNotices.length > 0 ? (
                    filteredNotices.map(notice => <NoticeCard key={notice.id} notice={notice} />)
                ) : (
                    <div className="text-center py-10">
                        <DocumentTextIcon className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600" />
                        <h3 className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-200">No Notices Found</h3>
                        <p className="mt-1 text-slate-500 dark:text-slate-400">Try adjusting your search or filter.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NoticeBoard;
