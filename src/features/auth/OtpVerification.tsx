import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useAppStore } from '@/stores';

export function OtpVerification() {
  const navigate = useNavigate();
  const locationState = useLocation().state as { phone?: string } | null;
  const phone = locationState?.phone ?? '+1 (555) 000-0000';
  const addToast = useAppStore((s) => s.addToast);

  const [code, setCode] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState('');
  
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, val: string) => {
    const cleanVal = val.replace(/\D/g, '');
    if (!cleanVal) {
      const newCode = [...code];
      newCode[index] = '';
      setCode(newCode);
      return;
    }

    const newCode = [...code];
    newCode[index] = cleanVal[0];
    setCode(newCode);
    setError('');

    // Focus next input
    if (index < 3 && inputRefs[index + 1].current) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const newCode = [...code];
      newCode[index - 1] = '';
      setCode(newCode);
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleResend = () => {
    if (timer > 0) return;
    setTimer(30);
    addToast({ type: 'success', message: 'Verification code resent!' });
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length < 4) {
      setError('Please enter the complete 4-digit code');
      return;
    }

    // Simulate validation
    if (fullCode === '1234' || fullCode.length === 4) {
      addToast({ type: 'success', message: 'Phone verified successfully!' });
      // Forward to location selection
      navigate(ROUTES.LOCATION_SELECTION);
    } else {
      setError('Invalid verification code');
    }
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
          Enter your 4-digit code
        </h2>
        <p className="text-sm text-text-secondary mb-10">
          We sent a code to <span className="font-semibold text-text-primary">{phone}</span>
        </p>

        {/* OTP Input Fields */}
        <div className="flex gap-4 justify-between mb-8">
          {code.map((digit, idx) => (
            <input
              key={idx}
              ref={inputRefs[idx]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-16 h-16 border-b-2 border-border text-center text-2xl font-bold text-text-primary focus:outline-none focus:border-primary focus:scale-105 transition-all duration-200"
            />
          ))}
        </div>

        {error && <p className="text-sm text-error mb-4">{error}</p>}

        {/* Resend Timer */}
        <div className="flex items-center justify-between text-sm">
          <button
            onClick={handleResend}
            disabled={timer > 0}
            className={`font-semibold transition-colors ${
              timer > 0 ? 'text-text-tertiary cursor-not-allowed' : 'text-primary hover:text-primary-dark'
            }`}
          >
            Resend Code
          </button>
          {timer > 0 && (
            <span className="text-text-secondary font-medium">
              0:{timer < 10 ? `0${timer}` : timer}
            </span>
          )}
        </div>
      </div>

      {/* Action/Next Button */}
      <div className="max-w-md w-full mx-auto flex justify-between items-center">
        <span className="text-xs text-text-tertiary">
          Tip: Enter any 4 digits to proceed.
        </span>
        <button
          onClick={() => handleSubmit()}
          className="w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
