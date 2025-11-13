// src/components/student/StudentDashboard.jsx
// Main dashboard for a Student, showing the event feed

import React from 'react';
import EventCard from '../shared/eventCard';

// Mock data
const mockEvents = [
  { id: 1, title: 'Tech Meetup', date: '2025-11-20T18:00', description: 'Join us for a talk on the future of AI.', venue: 'Online', clubName: 'Coding Club', bannerUrl: null },
  { id: 2, title: 'Art Workshop', date: '2025-11-22T14:00', description: 'Learn watercolor painting basics.', venue: 'Art Room 101', clubName: 'Art Society', bannerUrl: null },
  { id: 3, title: 'Startup Pitch Night', date: '2025-11-25T19:00', description: 'Pitch your next big idea.', venue: 'Auditorium', clubName: 'BizTech', bannerUrl: null },
];


export default function StudentDashboard() {
  // TODO: Add state for search and filters
  
  return (
    <div className="min-h-screen p-8 bg-gray-100 dark:bg-gray-900">
      <h1 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white">Find Your Next Event</h1>
      
      {/* Search and Filter Bar (Feature 4) */}
      <div className="p-4 mb-8 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <input 
            type="text" 
            placeholder="Search events..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md md:col-span-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
          <select className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            <option value="">All Categories</option>
            {/* TODO: Populate categories */}
          </select>
          <select className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            <option value="">All Clubs</option>
            {/* TODO: Populate clubs */}
          </select>
        </div>
      </div>
      
      {/* Event Feed (Feature 4) */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {mockEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}