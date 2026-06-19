import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { useAuthStore, useAppStore } from '@/stores';
import { Button, Input } from '@/components/ui';
import { isValidEmail } from '@/utils';

export function EmailLogin() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const errorStore = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);
  const addToast = useAppStore((s) => s.addToast);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    let hasError = false;
    const newErrors = { email: '', password: '' };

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
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    await login(email, password);

    // If no error, check auth status and navigate
    const currentUser = useAuthStore.getState().user;
    if (currentUser) {
      addToast({
        type: 'success',
        message: `Welcome back, ${currentUser.displayName}!`,
      });
      navigate(ROUTES.HOME);
    } else {
      const err = useAuthStore.getState().error;
      addToast({
        type: 'error',
        message: err ?? 'Authentication failed',
      });
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-12 flex flex-col justify-between">
      <div className="max-w-md w-full mx-auto">
        {/* Carrot Brand Icon */}
        <div className="flex justify-center mb-8">
          <span className="text-5xl animate-bounce">🥕</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Loging</h2>
          <p className="text-sm text-text-secondary">Enter your emails and password</p>
        </div>

        {/* Input Fields */}
        <form onSubmit={handleSubmit} className="space-y-6">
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

          {/* Forgot Password Link */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => addToast({ type: 'info', message: 'Password reset links sent to email.' })}
              className="text-xs font-semibold text-text-primary hover:text-primary transition-colors"
            >
              Forgot Password?
            </button>
          </div>

          {errorStore && <p className="text-sm text-error text-center">{errorStore}</p>}

          {/* Submit Button */}
          <div className="pt-4">
            <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
              Log In
            </Button>
          </div>
        </form>
      </div>

      {/* Switch to SignUp Link */}
      <div className="max-w-md w-full mx-auto text-center mt-8 text-sm text-text-primary font-medium">
        Don’t have an account?{' '}
        <Link to={ROUTES.REGISTER} className="text-primary font-bold hover:underline">
          Signup
        </Link>
      </div>
    </div>
  );
}
