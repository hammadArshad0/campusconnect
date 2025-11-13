// src/components/shared/Navbar.jsx

import React from 'react';
// 1. Import 'Link' from react-router-dom
import { Link } from 'react-router-dom'; 
// import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  // TODO: Add logic to show/hide links based on user role
  return (
    <nav className="flex items-center justify-between p-4 bg-white shadow-md dark:bg-gray-800">
      
      {/* 2. Changed this from <div> to a <Link> to go home */}
      <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
        EventHub
      </Link>
      
      <div className="flex items-center space-x-4">
        
        {/* 3. Changed this from <a> to <Link> */}
        <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600">
          Home
        </Link>
        
        {/* 4. This is the key change you asked for */}
        <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600">
          Login
        </Link>
        
        {/* <ThemeToggle /> */}
      </div>
    </nav>
  );
}