import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { useAppStore } from '@/stores';
import { Button } from '@/components/ui';

export function Onboarding() {
  const navigate = useNavigate();
  const setOnboardingSeen = useAppStore((s) => s.setOnboardingSeen);

  const handleGetStarted = () => {
    setOnboardingSeen();
    navigate(ROUTES.PHONE_LOGIN);
  };

  return (
    <div 
      className="relative min-h-screen flex flex-col justify-end items-center bg-cover bg-center px-6 pb-16"
      style={{
        backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 80%), url("/src/assets/hero.png")',
        backgroundColor: '#1E1E1E'
      }}
    >
      {/* Visual Content wrapper */}
      <div className="w-full max-w-md flex flex-col items-center text-center animate-slide-up">
        {/* Carrot Icon SVG */}
        <div className="mb-6 text-white text-5xl">
          🥕
        </div>

        {/* Headlines */}
        <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
          Welcome<br />to our store
        </h2>
        
        <p className="text-white/70 text-sm font-medium mb-10 max-w-[280px]">
          Get your groceries in as fast as one hour
        </p>

        {/* Action Button */}
        <Button
          fullWidth
          size="lg"
          onClick={handleGetStarted}
          className="py-4 text-lg font-bold"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
}
