
import React from 'react';

const FindingMatch: React.FC = () => {
    return (
        <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-lg text-slate-700 dark:text-slate-200">Searching for an opponent...</p>
        </div>
    );
};

export default FindingMatch;
