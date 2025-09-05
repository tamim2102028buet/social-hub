
import React, { useState } from 'react';
import { CalendarIcon, UsersIcon } from '../icons/Icons';

// The Event interface is now defined directly in this file.
export interface Event {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
    organizer: string;
    description: string;
}

// The EventCard component is now defined locally within this file.
const EventCard: React.FC<{ event: Event }> = ({ event }) => (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 flex flex-col">
        <div className="flex-grow">
            <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400">{event.title}</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-slate-400" />
                    <span>{event.date} &bull; {event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                    <UsersIcon className="w-4 h-4 text-slate-400" />
                    <span>Organized by: <span className="font-semibold">{event.organizer}</span></span>
                </div>
            </div>
            <p className="mt-3 text-slate-500 dark:text-slate-400 text-sm">{event.description}</p>
        </div>
        
        <div className="mt-4 flex justify-between items-end">
            <p className="text-xs text-slate-400 dark:text-slate-500">Location: {event.location}</p>
            <button 
                onClick={() => alert(`Viewing details for "${event.title}"`)}
                className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-semibold px-4 py-2 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900 transition-colors text-sm"
            >
                See Details
            </button>
        </div>
    </div>
);

const dummyEvents: Event[] = [
    {
        id: 1,
        title: 'Annual Robotics Competition 2024',
        date: 'October 28, 2024',
        time: '10:00 AM - 4:00 PM',
        location: 'Central Auditorium',
        organizer: 'BUET Robotics Club',
        description: 'Witness the future of technology as teams from various departments compete with their innovative robots.'
    },
    {
        id: 2,
        title: 'Workshop on Machine Learning with Python',
        date: 'November 5, 2024',
        time: '2:00 PM - 5:00 PM',
        location: 'CSE Building, Room 301',
        organizer: 'Computer Science Department',
        description: 'A hands-on workshop for beginners to get started with the fundamentals of Machine Learning and Python.'
    },
    {
        id: 3,
        title: 'Career Fair 2024',
        date: 'November 15-16, 2024',
        time: '9:00 AM - 5:00 PM',
        location: 'University Gymnasium',
        organizer: 'Placement and Training Cell',
        description: 'Meet representatives from top companies, explore internship and job opportunities, and get career advice.'
    },
    {
        id: 4,
        title: 'Inter-Department Football Tournament Final',
        date: 'November 22, 2024',
        time: '3:00 PM onwards',
        location: 'University Sports Ground',
        organizer: 'Athletics Council',
        description: 'The final showdown! Come and support your department in the most anticipated sports event of the year.'
    },
    {
        id: 5,
        title: 'BUET Photographic Society Exhibition',
        date: 'December 1, 2024',
        time: 'All Day',
        location: 'Cafeteria premises',
        organizer: 'BUETPS',
        description: 'Explore stunning photographs captured by our talented students throughout the year.'
    },
    {
        id: 6,
        title: 'Annual Drama Night',
        date: 'December 10, 2024',
        time: '7:00 PM - 9:00 PM',
        location: 'Central Auditorium',
        organizer: 'BUET Drama Society',
        description: 'Experience an evening of captivating performances and theatrical brilliance.'
    }
];

const CreateEventModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Create New Event</h2>
            <p className="text-slate-600 dark:text-slate-300">This is a placeholder form for creating a new event.</p>
            <div className="mt-6 flex justify-end gap-3">
                <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg">Cancel</button>
                <button onClick={onClose} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg">Create</button>
            </div>
        </div>
    </div>
);


const EventPage: React.FC = () => {
    const [isCreateEventModalOpen, setIsCreateEventModalOpen] = useState(false);

    return (
        <>
            {isCreateEventModalOpen && <CreateEventModal onClose={() => setIsCreateEventModalOpen(false)} />}
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Campus Events</h2>
                    <button 
                        onClick={() => setIsCreateEventModalOpen(true)}
                        className="bg-blue-500 text-white font-bold py-2 px-5 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        <span>Create Event</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {dummyEvents.map(event => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default EventPage;
