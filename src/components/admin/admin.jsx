// src/components/admin/AdminPanel.jsx
// Dashboard for an Admin to approve/reject events

import React from 'react';

// Mock data for pending events
const pendingEvents = [
  { id: 3, title: 'Startup Pitch Night', clubName: 'BizTech', date: '2025-11-25T19:00' },
  { id: 4, title: 'Guest Lecture', clubName: 'Coding Club', date: '2025-11-26T17:00' },
];

export default function AdminPanel() {

  const handleApprove = (id) => {
    // TODO: API call to approve event
    // console.log(Approving event ${id});
  };

  const handleReject = (id) => {
    // TODO: API call to reject event
    // console.log(Rejecting event ${id});
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100 dark:bg-gray-900">
      <h1 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white">Admin Panel</h1>
      
      <div className="p-6 bg-white rounded-lg shadow dark:bg-gray-800">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Pending Event Submissions</h2>
        <div className="space-y-4">
          {pendingEvents.map(event => (
            <div key={event.id} className="flex flex-col p-4 border rounded-lg md:flex-row md:items-center md:justify-between dark:border-gray-700">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{event.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">Submitted by: {event.clubName}</p>
                <p className="text-sm text-gray-500 dark:text-gray-500">{new Date(event.date).toLocaleString()}</p>
              </div>
              <div className="flex mt-4 space-x-2 md:mt-0">
                <button 
                  onClick={() => handleApprove(event.id)}
                  className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
                >
                  Approve
                </button>
                <button 
                  onClick={() => handleReject(event.id)}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* TODO: Add platform activity and analytics section */}
    </div>
  );
}