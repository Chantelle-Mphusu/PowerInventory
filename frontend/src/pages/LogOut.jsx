import { useEffect } from 'react';

const LogOut = () => {
  
  useEffect(() => {
    const clearTokenCookie = () => {
      document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=http://localhost:5173';
    };

    // Call clearTokenCookie when the component mounts
    clearTokenCookie();

    // Clear session storage associated with the user's session
    sessionStorage.clear();

    // Redirect to the login page
    window.location.href = '/login'; // Adjust the URL as needed
  }, []);

  return null;
};

export default LogOut