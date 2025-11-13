// src/pages/WelcomePage.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import img from '../../assets/biit.jpg';

export default function WelcomePage() {
  const navigate = useNavigate();

  const goToLogin = () => navigate('/login');
  const goToSignup = () => navigate('/signup');

  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${img})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      {/* Centered Content */}
      <div className="relative z-10 text-center text-white p-8">
        <h1 className="text-6xl font-extrabold drop-shadow-md">
          EventHub
        </h1>
        <p className="mt-4 text-2xl font-light drop-shadow-sm">
          Your campus, your events, all in one place.
        </p>

        <div className="mt-12 flex justify-center gap-4">
          <button
            onClick={goToLogin}
            className="px-8 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-105"
          >
            Login
          </button>

          <button
            onClick={goToSignup}
            className="px-8 py-3 text-lg font-semibold text-indigo-700 bg-white rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
