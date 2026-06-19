export function Splash() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary">
      <div className="flex flex-col items-center animate-scale-in">
        {/* Carrot Icon SVG */}
        <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm shadow-inner">
          <svg
            width="56"
            height="56"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white transform -rotate-12"
          >
            <path d="M22 2c-3 0-8.5 4-11.5 7L3 16c-1.5 1.5-1.5 4 0 5.5s4 1.5 5.5 0l7-7.5c3-3 7-8.5 7-11.5z" />
            <path d="M12 9l3 3" />
            <path d="M9 12l3 3" />
            <path d="M19 5c.5-1.5 1.5-2.5 3-3-1 .5-2 1.5-2.5 3z" />
          </svg>
        </div>

        {/* Brand Text */}
        <h1 className="text-4xl font-extrabold text-white tracking-wider mb-2">
          FreshKart
        </h1>
        <p className="text-white/80 text-sm font-medium tracking-widest uppercase">
          Online Grocery
        </p>

        {/* Loading Spinner */}
        <div className="mt-12 flex items-center gap-1">
          <span className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
