import { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui';
import { ROUTES } from '@/constants';

/** Decorative floating particle */
function Particle({
  color,
  size,
  top,
  left,
  delay,
}: {
  color: string;
  size: number;
  top: string;
  left: string;
  delay: string;
}) {
  return (
    <span
      className="absolute rounded-full opacity-70"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        top,
        left,
        animation: `float-particle 4s ease-in-out ${delay} infinite`,
      }}
    />
  );
}

export function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const stateOrderId = location.state?.orderId;

  // Stable values that don't change on re-render
  const orderNumber = useMemo(
    () => (stateOrderId ? stateOrderId.replace('FK-', '') : `${Math.floor(100000 + Math.random() * 900000)}`),
    [stateOrderId]
  );

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6 animate-fade-in">
        {/* Decorative Success Icon with Confetti */}
        <div className="relative mx-auto w-40 h-40">
          {/* Confetti particles */}
          <Particle color="#53B175" size={10} top="5%" left="10%" delay="0s" />
          <Particle color="#F2994A" size={8} top="15%" left="85%" delay="0.4s" />
          <Particle color="#2F80ED" size={6} top="75%" left="90%" delay="0.8s" />
          <Particle color="#53B175" size={12} top="80%" left="5%" delay="1.2s" />
          <Particle color="#F2994A" size={7} top="10%" left="55%" delay="0.6s" />
          <Particle color="#2F80ED" size={9} top="65%" left="15%" delay="1s" />
          <Particle color="#27AE60" size={5} top="30%" left="92%" delay="1.4s" />

          {/* Squiggle SVG decoration */}
          <svg
            className="absolute top-2 right-0 w-8 h-8 text-secondary opacity-60"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ animation: 'confetti-float 3s ease-in-out 0.5s infinite' }}
          >
            <path d="M4 12c2-4 6 4 8 0s6 4 8 0" />
          </svg>

          {/* Outer pulse ring */}
          <div
            className="absolute inset-0 rounded-full bg-success/10"
            style={{ animation: 'pulse-ring 2s ease-in-out infinite' }}
          />

          {/* Middle ring */}
          <div className="absolute inset-4 rounded-full bg-success/8" />

          {/* Inner check circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-success rounded-full flex items-center justify-center shadow-xl shadow-success/30 animate-bounce-in">
              <Check size={48} className="text-white" strokeWidth={3} />
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-3 animate-slide-up">
          <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary leading-tight">
            Your Order has been
            <br />
            accepted
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed max-w-xs mx-auto">
            Your items have been placed and are on their way to being processed.
            You will receive a confirmation email shortly.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-background-secondary rounded-2xl p-5 space-y-3 animate-slide-up">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Order Number</span>
            <span className="font-bold text-text-primary">#{orderNumber}</span>
          </div>
          <div className="h-px bg-border/60" />
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Estimated Delivery</span>
            <span className="font-bold text-primary">30 – 45 mins</span>
          </div>
          <div className="h-px bg-border/60" />
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Payment</span>
            <span className="font-bold text-success">Confirmed ✓</span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-2">
          <Button
            fullWidth
            size="lg"
            onClick={() => navigate(ROUTES.ORDERS, { replace: true })}
            className="py-4 font-bold text-lg"
          >
            Track Order
          </Button>
          <button
            onClick={() => navigate(ROUTES.HOME, { replace: true })}
            className="w-full text-sm font-semibold text-text-secondary hover:text-primary transition-colors py-2"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
