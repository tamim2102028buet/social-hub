
import React from 'react';
import { CalendarIcon, DocumentTextIcon } from '../icons/Icons';
import { PencilSquareIcon, TrophyIcon } from '../icons/Icons2';

const iconMap: { [key: string]: React.FC<{className?: string}> } = {
  CalendarIcon: CalendarIcon,
  DocumentTextIcon: DocumentTextIcon,
  PencilSquareIcon: PencilSquareIcon,
  TrophyIcon: TrophyIcon,
};

const timelineEvents = [
  {
    date: 'August 15, 2024',
    title: 'Course Registration Begins',
    description: 'Online course registration portal opens. Consult your advisor.',
    status: 'past',
    icon: 'DocumentTextIcon',
    iconBg: 'bg-indigo-500',
  },
  {
    date: 'August 25, 2024',
    title: 'Classes Start',
    description: 'First day of classes for the Fall 2024 semester. Welcome back!',
    status: 'past',
    icon: 'CalendarIcon',
    iconBg: 'bg-teal-500',
  },
  {
    date: 'September 5, 2024',
    title: 'Last Day for Course Withdrawal',
    description: 'Last day to add or drop courses without penalty.',
    status: 'past',
    icon: 'DocumentTextIcon',
    iconBg: 'bg-indigo-500',
  },
  {
    date: 'October 14-21, 2024',
    title: 'Mid-term Examinations',
    description: 'Mid-term exams for all courses. Check your department schedule.',
    status: 'current',
    icon: 'PencilSquareIcon',
    iconBg: 'bg-blue-500',
  },
  {
    date: 'December 16, 2024',
    title: 'Victory Day Holiday',
    description: 'The university will be closed in observance of Victory Day.',
    status: 'upcoming',
    icon: 'TrophyIcon',
    iconBg: 'bg-red-500',
  },
  {
    date: 'December 20-28, 2024',
    title: 'Final Examinations',
    description: 'Final exams for the Fall 2024 semester. Good luck!',
    status: 'upcoming',
    icon: 'PencilSquareIcon',
    iconBg: 'bg-green-500',
  },
  {
    date: 'December 29, 2024',
    title: 'Semester Ends',
    description: 'Official end of the Fall 2024 semester. Enjoy your break!',
    status: 'upcoming',
    icon: 'CalendarIcon',
    iconBg: 'bg-green-500',
  },
];

const TimelineItem: React.FC<{ event: typeof timelineEvents[0]; isLeft: boolean }> = ({ event, isLeft }) => {
  const IconComponent = iconMap[event.icon];
  const statusClasses = {
    past: {
      bg: 'bg-slate-50 dark:bg-slate-700/50',
      dateText: 'text-slate-500 dark:text-slate-400',
      border: 'border-slate-300 dark:border-slate-600',
    },
    current: {
      bg: 'bg-blue-50 dark:bg-blue-900/30',
      dateText: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-500',
    },
    upcoming: {
      bg: 'bg-white dark:bg-slate-800',
      dateText: 'text-green-600 dark:text-green-400',
      border: 'border-slate-200 dark:border-slate-700',
    },
  };
  const classes = statusClasses[event.status as keyof typeof statusClasses];

  const content = (
    <div className={`p-4 rounded-lg shadow-sm ${classes.bg} border ${classes.border}`}>
      <p className={`font-bold text-sm ${classes.dateText}`}>{event.date}</p>
      <h3 className="font-bold text-md mt-1 text-slate-800 dark:text-slate-100">{event.title}</h3>
      <p className="text-sm mt-1 text-slate-600 dark:text-slate-300">{event.description}</p>
    </div>
  );

  return (
    <div className="relative">
      <div className="flex items-center">
        <div className={`w-1/2 ${isLeft ? 'pr-8' : ''}`}>{isLeft && content}</div>
        <div className={`absolute w-10 h-10 rounded-full flex items-center justify-center text-white ring-4 ring-slate-100 dark:ring-slate-900 z-10 ${event.iconBg}`} style={{ left: '50%', transform: 'translateX(-50%)' }}>
          {IconComponent && <IconComponent className="w-5 h-5" />}
        </div>
        <div className={`w-1/2 ${!isLeft ? 'pl-8' : ''}`}>{!isLeft && content}</div>
      </div>
    </div>
  );
};


const AcademicTimeline: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Academic Timeline</h2>
                <p className="text-slate-600 dark:text-slate-300 mt-1">Key dates and deadlines for the Fall 2024 semester.</p>
            </div>
            <div className="relative p-4">
                <div className="absolute border-r-2 border-slate-200 dark:border-slate-700 h-full top-0" style={{ left: '50%' }}></div>
                <div className="space-y-8">
                    {timelineEvents.map((event, index) => (
                        <TimelineItem key={index} event={event} isLeft={index % 2 === 0} />
                    ))}
                </div>
            </div>
        </div>
    );
};
export default AcademicTimeline;
