import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { Button } from '@/components/ui';
import { ROUTES } from '@/constants';

/** Inline SVG grocery bag illustration for the error screen */
function GroceryBagIllustration() {
  return (
    <svg
      width="140"
      height="160"
      viewBox="0 0 140 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto"
    >
      {/* Bag body */}
      <rect x="25" y="55" width="90" height="85" rx="8" fill="#F5DEB3" />
      <rect x="25" y="55" width="90" height="85" rx="8" stroke="#D2B48C" strokeWidth="2" />

      {/* Bag top fold */}
      <path d="M25 63 L25 55 Q25 47 33 47 L107 47 Q115 47 115 55 L115 63" fill="#E8D5A3" stroke="#D2B48C" strokeWidth="2" />

      {/* Bag handles */}
      <path d="M50 47 Q50 25 70 25 Q90 25 90 47" fill="none" stroke="#D2B48C" strokeWidth="3" strokeLinecap="round" />

      {/* Carrot */}
      <rect x="40" y="30" width="8" height="30" rx="4" fill="#F2994A" transform="rotate(-10 44 45)" />
      <path d="M40 28 L44 18 L48 28" fill="#53B175" />

      {/* Apple */}
      <circle cx="75" cy="38" r="12" fill="#EB5757" />
      <path d="M75 26 L77 20" stroke="#53B175" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="78" cy="25" rx="4" ry="3" fill="#53B175" />

      {/* Bread/baguette sticking out */}
      <rect x="88" y="28" width="10" height="32" rx="5" fill="#F5DEB3" stroke="#D2B48C" strokeWidth="1.5" transform="rotate(12 93 44)" />

      {/* Leaf on bag */}
      <ellipse cx="60" cy="90" rx="10" ry="6" fill="#53B175" opacity="0.3" transform="rotate(-20 60 90)" />

      {/* Bag seam lines */}
      <line x1="70" y1="55" x2="70" y2="140" stroke="#D2B48C" strokeWidth="1" opacity="0.3" />

      {/* Bottle */}
      <rect x="48" y="60" width="12" height="25" rx="3" fill="#56CCF2" opacity="0.6" />
      <rect x="50" y="55" width="8" height="8" rx="2" fill="#56CCF2" opacity="0.6" />
    </svg>
  );
}

export function OrderFailure() {
  const navigate = useNavigate();

  // Stable error code
  const errorCode = useMemo(
    () => `ERR_PAY_${Math.floor(1000 + Math.random() * 9000)}`,
    []
  );

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6 animate-scale-in">
        {/* Close button */}
        <div className="flex justify-start -mb-2">
          <button
            onClick={() => navigate(ROUTES.HOME, { replace: true })}
            className="p-2 -ml-2 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        {/* Grocery Bag Illustration */}
        <div className="animate-bounce-in">
          <GroceryBagIllustration />
        </div>

        {/* Text Content */}
        <div className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary">
            Oops! Order Failed
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed max-w-xs mx-auto">
            Something went terribly wrong. Your items are still in your cart —
            please try again or use a different payment method.
          </p>
        </div>

        {/* Error Details */}
        <div className="bg-error/5 border border-error/15 rounded-2xl px-5 py-4 space-y-1.5">
          <p className="text-xs text-text-secondary">
            Error Code: <span className="font-mono font-semibold">{errorCode}</span>
          </p>
          <p className="text-xs text-text-tertiary">
            If the problem persists, please contact support.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-2">
          <Button
            fullWidth
            size="lg"
            variant="danger"
            onClick={() => navigate(ROUTES.CHECKOUT)}
            className="py-4 font-bold text-lg"
          >
            Please Try Again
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
