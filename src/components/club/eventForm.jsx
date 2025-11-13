// src/components/club/EventForm.jsx
// A form for creating and editing events

import React, { useState } from 'react';

export default function EventForm({ eventToEdit }) {
  const [title, setTitle] = useState(eventToEdit?.title || '');
  const [date, setDate] = useState(eventToEdit?.date || '');
  const [description, setDescription] = useState(eventToEdit?.description || '');
  const [venue, setVenue] = useState(eventToEdit?.venue || '');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: API call to create or update event
    console.log({ title, date, description, venue });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-white rounded-lg shadow dark:bg-gray-800">
      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
        {eventToEdit ? 'Edit Event' : 'Create New Event'}
      </h3>
      
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Event Title</label>
        <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date and Time</label>
        <input type="datetime-local" id="date" value={date} onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      
      <div>
        <label htmlFor="venue" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Venue</label>
        <input type="text" id="venue" value={venue} onChange={(e) => setVenue(e.target.value)}
          className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
        <textarea id="description" rows="4" value={description} onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"></textarea>
      </div>
      
      {/* TODO: Add banner image upload */}
      
      <button type="submit" className="px-4 py-2 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
        {eventToEdit ? 'Save Changes' : 'Publish Event'}
      </button>
    </form>
  );
}