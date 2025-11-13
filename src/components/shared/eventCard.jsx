// src/components/shared/EventCard.jsx
// A beautiful, responsive card for displaying an event

export default function EventCard({ event }) {
  const { title, date, description, venue, clubName, bannerUrl } = event;

  return (
    <div className="overflow-hidden bg-white rounded-lg shadow-lg dark:bg-gray-800">
      <img 
        className="object-cover w-full h-48" 
        src={bannerUrl || 'https://via.placeholder.com/400x200'} 
        // alt={${title} banner} 
      />
      
      <div className="p-6">
        <div className="mb-4">
          <p className="text-sm font-semibold text-indigo-600 uppercase dark:text-indigo-400">{clubName}</p>
          <h3 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
        </div>
        
        <div className="space-y-2 text-gray-700 dark:text-gray-400">
          <p><strong>Date:</strong> {new Date(date).toLocaleString()}</p>
          <p><strong>Venue:</strong> {venue}</p>
          <p className="mt-2">{description.substring(0, 100)}...</p>
        </div>
        
        <div className="mt-6">
          <button className="w-full px-4 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
            Register
          </button>
          {/* TODO: Add logic for "Unregister" if already registered */}
        </div>
      </div>
    </div>
  );
}