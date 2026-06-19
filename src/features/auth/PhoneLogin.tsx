import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ROUTES } from '@/constants';

export function PhoneLogin() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length < 10) {
      setError('Please enter a valid phone number');
      return;
    }
    setError('');
    // Store phone login details temporarily or in app state if needed
    // Navigate to OTP page
    navigate(ROUTES.OTP_VERIFICATION, { state: { phone: `${countryCode} ${phone}` } });
  };

  return (
    <div className="min-h-screen bg-white px-6 py-6 flex flex-col justify-between">
      {/* Top Section */}
      <div className="flex-1 max-w-md w-full mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 p-2 -ml-2 text-text-primary hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Enter your mobile number
        </h2>
        <p className="text-sm text-text-secondary mb-10">
          We will send you a verification code to this number.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-text-secondary">Mobile Number</span>
            <div className="flex items-center gap-3 border-b border-border pb-2 focus-within:border-primary transition-colors">
              {/* Country Code Picker Select */}
              <div className="flex items-center gap-1.5">
                <span className="text-xl">🇺🇸</span>
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-transparent text-base font-medium text-text-primary focus:outline-none cursor-pointer"
                >
                  <option value="+1">+1</option>
                  <option value="+91">+91</option>
                  <option value="+880">+880</option>
                  <option value="+44">+44</option>
                </select>
              </div>

              {/* Line Separator */}
              <span className="text-border">|</span>

              {/* Number Input */}
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, ''));
                  setError('');
                }}
                placeholder="Phone Number"
                className="flex-1 bg-transparent text-base font-medium text-text-primary focus:outline-none placeholder:text-text-tertiary"
                autoFocus
              />
            </div>
            {error && <span className="text-sm text-error">{error}</span>}
          </div>
        </form>
      </div>

      {/* Floating Action/Next Button */}
      <div className="max-w-md w-full mx-auto flex justify-end">
        <button
          onClick={handleSubmit}
          className="w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
