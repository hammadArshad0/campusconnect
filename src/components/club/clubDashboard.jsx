// src/components/club/ClubDashboard.jsx
// Main dashboard for a Club user

import React from 'react';
import EventForm from './eventform';
// import EventAnalytics from './EventAnalytics';

export default function ClubDashboard() {
  // TODO: Fetch this club's events
  const myEvents = [
    { id: 1, title: 'Tech Meetup', date: '2025-11-20T18:00', registrations: 45 },
    { id: 2, title: 'Art Workshop', date: '2025-11-22T14:00', registrations: 20 },
  ];

  return (
    <div className="min-h-screen p-8 bg-gray-100 dark:bg-gray-900">
      <h1 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white">Club Dashboard</h1>
      
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Event Form */}
        <div className="lg:col-span-2">
          <EventForm />
        </div>
        
        {/* My Events List & Analytics */}
        <div className="space-y-6">
          <div className="p-6 bg-white rounded-lg shadow dark:bg-gray-800">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">My Events</h2>
            <ul className="space-y-3">
              {myEvents.map(event => (
                <li key={event.id} className="flex items-center justify-between p-3 rounded-md bg-gray-50 dark:bg-gray-700">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{event.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{new Date(event.date).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">{event.registrations}</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">regs</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {/* <EventAnalytics /> */}
        </div>
      </div>
    </div>
  );
}