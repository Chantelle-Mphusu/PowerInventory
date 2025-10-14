import { Link } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';


const Register = () => {

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [signupMessage, setSignupMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(prev => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSignupMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      await axios.post('http://localhost:3000/api/auth/register', { name,email, password, address });

      setSignupMessage('Signup successful! You can now log in.');
      setEmail('');
      setName('');
      setAddress
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="grid grid-cols-2 h-screen">
      <div className="flex justify-center items-center bg-gray-100">
        <div className="w-full max-w-md p-8 rounded-2xl bg-white/30 backdrop-blur-md shadow-lg">
          <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">REGISTER</h1>
         {error && (
            <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">{error}</div>
          )}

          {signupMessage && (
            <div className="bg-cyan-100 text-cyan-900 p-2 rounded mb-3 text-sm font-semibold">
              {signupMessage}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                placeholder="Enter your full names"
                required
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/50"
              />
            </div>
             <div>
              <input
                type="email"
                placeholder="Enter your email"
                required
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/50"
              />
            </div>
             <div>
              <input
                type="text"
                placeholder="Enter your physical address"
                required
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/50"
              />
            </div>
            <div className="relative">
              <input
                type={isPasswordVisible ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-black focus:outline-none border text-sm"
                required
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-2 top-2 text-gray-600"
                aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
              >
                {isPasswordVisible ? '👁' : '👁️‍🗨️'}
              </button>
            </div>

            {/* Confirm password input */}
            <div className="relative">
              <input
                type={isPasswordVisible ? 'text' : 'password'}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border border-white rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none bg-white/70 text-sm"
                required
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-2 top-2 text-gray-600"
                aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
              >
                {isPasswordVisible ? '👁' : '👁️‍🗨️'}
              </button>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
            {/* Login link */}
            <p className="mt-2 text-center text-m text-blue-600">
              Already have an account?{' '}
              <Link to="/login" className="text-red-600 font-semibold hover:underline">
                Log In
              </Link>
            </p>
          </form>
        </div>
      </div>
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <h2 className="text-white text-4xl font-extrabold">Smart Inventory System</h2>
      </div>
    </div>
  )
}

export default Register