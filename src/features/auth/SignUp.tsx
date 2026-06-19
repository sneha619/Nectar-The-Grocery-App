import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { useAuthStore, useAppStore } from '@/stores';
import { Button, Input } from '@/components/ui';
import { isValidEmail } from '@/utils';

export function SignUp() {
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const isLoading = useAuthStore((s) => s.isLoading);
  const errorStore = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);
  const addToast = useAppStore((s) => s.addToast);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({ username: '', email: '', password: '', terms: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    let hasError = false;
    const newErrors = { username: '', email: '', password: '', terms: '' };

    if (!username.trim()) {
      newErrors.username = 'Username is required';
      hasError = true;
    }

    if (!email) {
      newErrors.email = 'Email is required';
      hasError = true;
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
      hasError = true;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      hasError = true;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      hasError = true;
    }

    if (!agreeTerms) {
      newErrors.terms = 'You must accept our terms & conditions';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    await register(email, password, username);

    const currentUser = useAuthStore.getState().user;
    if (currentUser) {
      addToast({
        type: 'success',
        message: `Welcome, ${currentUser.displayName}! Account created.`,
      });
      // Navigate to location selection page for location setup, then home
      navigate(ROUTES.LOCATION_SELECTION);
    } else {
      const err = useAuthStore.getState().error;
      addToast({
        type: 'error',
        message: err ?? 'Registration failed',
      });
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-12 flex flex-col justify-between">
      <div className="max-w-md w-full mx-auto">
        {/* Carrot Icon */}
        <div className="flex justify-center mb-8">
          <span className="text-5xl">🥕</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Sign Up</h2>
          <p className="text-sm text-text-secondary">Enter your credentials to continue</p>
        </div>

        {/* Form fields */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Username"
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setErrors((prev) => ({ ...prev, username: '' }));
            }}
            error={errors.username}
            placeholder="Enter your display name"
          />

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: '' }));
            }}
            error={errors.email}
            placeholder="Enter your email address"
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((prev) => ({ ...prev, password: '' }));
            }}
            error={errors.password}
            placeholder="Enter your password"
          />

          {/* Terms & Conditions Checkbox */}
          <div className="flex flex-col gap-1.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => {
                  setAgreeTerms(e.target.checked);
                  setErrors((prev) => ({ ...prev, terms: '' }));
                }}
                className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary border-border"
              />
              <span className="text-xs text-text-secondary leading-tight">
                By continuing you agree to our{' '}
                <span className="text-primary font-semibold hover:underline">Terms of Service</span> and{' '}
                <span className="text-primary font-semibold hover:underline">Privacy Policy</span>.
              </span>
            </label>
            {errors.terms && <span className="text-sm text-error">{errors.terms}</span>}
          </div>

          {errorStore && <p className="text-sm text-error text-center">{errorStore}</p>}

          {/* Submit Button */}
          <div className="pt-4">
            <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
              Sign Up
            </Button>
          </div>
        </form>
      </div>

      {/* Switch to SignIn Link */}
      <div className="max-w-md w-full mx-auto text-center mt-8 text-sm text-text-primary font-medium">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-primary font-bold hover:underline">
          Signin
        </Link>
      </div>
    </div>
  );
}
