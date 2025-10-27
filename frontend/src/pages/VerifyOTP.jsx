import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const VerifyOTP = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userData, setUserData] = useState(null);
  const [countdown, setCountdown] = useState(600); // 10 minutes in seconds
  const [resendAvailable, setResendAvailable] = useState(false);
  
  const { verifyOTP, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state) {
      setUserData(location.state);
    } else {
      navigate('/signup');
    }
  }, [location, navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setResendAvailable(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      if (otp[index] === '' && e.target.previousSibling) {
        e.target.previousSibling.focus();
      }
      setOtp([...otp.map((d, idx) => (idx === index ? '' : d))]);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const pastedOtp = pastedData.slice(0, 6).split('');
    if (pastedOtp.every(char => !isNaN(char))) {
      const newOtp = [...otp];
      pastedOtp.forEach((char, index) => {
        if (index < 6) newOtp[index] = char;
      });
      setOtp(newOtp);
      
      // Focus the last input
      const inputs = document.querySelectorAll('.otp-input');
      const lastFilledIndex = newOtp.findIndex(char => char === '');
      const focusIndex = lastFilledIndex === -1 ? 5 : Math.min(lastFilledIndex, 5);
      inputs[focusIndex]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const otpString = otp.join('');
    
    if (otpString.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      setLoading(false);
      return;
    }

    if (!userData) {
      setError('Session expired. Please sign up again.');
      setLoading(false);
      return;
    }

    try {
      const result = await verifyOTP({
        email: userData.email,
        otp: otpString,
        name: userData.name,
        password: userData.password
      });
      
      if (result.success) {
        navigate('/dashboard');
      }
    } catch (error) {
      setError(error.message || 'OTP verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    setError('');
    setResendAvailable(false);
    setCountdown(600);
    setOtp(['', '', '', '', '', '']);

    try {
      const result = await signup({
        name: userData.name,
        email: userData.email,
        password: userData.password
      });
      
      if (result.success) {
        setUserData(prev => ({ ...prev, otp: result.otp }));
      }
    } catch (error) {
      setError(error.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 px-6 py-8">
          <h1 className="text-2xl font-bold text-white text-center">Verify Your Email</h1>
          <p className="text-blue-100 text-center mt-2">
            Enter the 6-digit code sent to your email
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          {/* Email Display */}
          <div className="text-center mb-6">
            <p className="text-sm text-gray-600">We sent a code to</p>
            <p className="text-lg font-semibold text-gray-900">{userData.email}</p>
          </div>

          {/* Countdown Timer */}
          <div className="text-center mb-6">
            <div className={`text-sm font-medium ${
              countdown > 60 ? 'text-green-600' : 'text-orange-600'
            }`}>
              {countdown > 0 ? (
                `Code expires in ${formatTime(countdown)}`
              ) : (
                <span className="text-red-600">Code has expired</span>
              )}
            </div>
          </div>

          {/* Development OTP Hint */}
          {userData.otp && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800 text-center">
                <strong>Development Mode:</strong> Use OTP{' '}
                <span className="font-mono bg-yellow-100 px-2 py-1 rounded">
                  {userData.otp}
                </span>
              </p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* OTP Inputs */}
            <div className="flex justify-center space-x-3">
              {otp.map((data, index) => (
                <input
                  key={index}
                  className="otp-input w-12 h-12 border-2 border-gray-300 rounded-lg text-center text-xl font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-colors"
                  type="text"
                  name="otp"
                  maxLength="1"
                  value={data}
                  onChange={e => handleOtpChange(e.target, index)}
                  onKeyDown={e => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  onFocus={e => e.target.select()}
                  autoComplete="one-time-code"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={loading || countdown === 0}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Verifying...
                </div>
              ) : countdown === 0 ? (
                'OTP Expired'
              ) : (
                'Verify OTP'
              )}
            </button>

            {/* Resend OTP */}
            <div className="text-center">
              {resendAvailable ? (
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={loading}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Resend OTP
                </button>
              ) : (
                <p className="text-gray-500 text-sm">
                  Didn't receive the code?{' '}
                  <span className="text-gray-400">
                    Resend available in {formatTime(countdown)}
                  </span>
                </p>
              )}
            </div>

            {/* Back to Signup */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="text-gray-600 hover:text-gray-700 text-sm transition-colors"
              >
                ← Back to Signup
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;