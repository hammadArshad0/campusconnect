import React, { useState } from 'react';
// 1. Import useNavigate for redirection after login
import { useNavigate } from 'react-router-dom';

// --- MOCK API FUNCTIONS (to simulate a backend) ---

// Simulates a login API call
const mockLogin = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'student@example.com' && password === 'pass123') {
        resolve({ user: { email: email, role: 'Student' } });
      } else if (email === 'club@example.com' && password === 'pass123') {
        resolve({ user: { email: email, role: 'Club' } });
      } else {
        reject(new Error('Invalid email or password.'));
      }
    }, 1500); // 1.5 second delay
  });
};

// Simulates a signup API call
const mockSignup = (name, email, password, userType) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email.includes('taken@example.com')) {
        reject(new Error('This email is already taken.'));
      } else {
        resolve({ user: { name: name, email: email, role: userType } });
      }
    }, 1000); // 1 second delay
  });
};

// --- COMPONENT ---

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [userType, setUserType] = useState('Student');

  // 2. Add states for loading and errors
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // 3. Get the navigate function
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null); // Clear previous errors

    try {
      if (isLogin) {
        // --- Login Logic ---
        const { user } = await mockLogin(email, password);
        console.log('Login successful:', user);
        // TODO: Save user token/data to global state (Context/Redux)
        
        // 4. Redirect to dashboard on success
        navigate('/'); // Redirect to the homepage/dashboard

      } else {
        // --- Signup Logic ---
        const { user } = await mockSignup(name, email, password, userType);
        console.log('Signup successful:', user);
        
        // Switch to the login form with a "success" message
        setIsLogin(true);
        // We could also set a success message state here
      }
    } catch (err) {
      // 5. Set error message on failure
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Corrected the dark mode background class
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
        
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
          {isLogin ? 'Welcome Back!' : 'Create Your Account'}
        </h2>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          
          {/* --- Name Input (Signup only) --- */}
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Full Name
              </label>
              <input
                id="name" name="name" type="text" required
                value={name} onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="John Doe"
              />
            </div>
          )}

          {/* --- Email Input --- */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email Address
            </label>
            <input
              id="email" name="email" type="email" autoComplete="email" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="you@example.com"
            />
          </div>

          {/* --- Password Input --- */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              id="password" name="password" type="password" required
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="••••••••"
            />
          </div>

          {/* --- User Type (Signup only) --- */}
          {!isLogin && (
            <div>
              <label htmlFor="userType" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                I am a:
              </label>
              <select
                id="userType" name="userType"
                value={userType} onChange={(e) => setUserType(e.target.value)}
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option>Student</option>
                <option>Club</option>
              </select>
            </div>
          )}

          {/* 6. Beautiful Error Message Display --- */}
          {error && (
            <div className="p-3 text-sm text-red-800 bg-red-100 border border-red-400 rounded-md dark:bg-red-900 dark:text-red-200 dark:border-red-700">
              {error}
            </div>
          )}

          {/* 7. Beautiful Submit Button (with loading state) --- */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex justify-center items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                ${isLoading
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'hover:bg-indigo-700'
                }`}
            >
              {isLoading ? (
                <>
                  {/* --- Spinner SVG --- */}
                  <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {isLogin ? 'Signing In...' : 'Creating Account...'}
                </>
              ) : (
                isLogin ? 'Sign In' : 'Sign Up'
              )}
            </button>
          </div>
        </form>

        {/* --- Toggle Link --- */}
        <div className="text-sm text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError(null); // Clear errors when toggling
            }}
            disabled={isLoading} // Disable toggle when loading
            className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 focus:outline-none disabled:text-gray-400"
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : 'Already have an account? Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;