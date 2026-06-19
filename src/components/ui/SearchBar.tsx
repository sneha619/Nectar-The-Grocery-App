import { useState, useEffect, useRef, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/utils';

interface SearchBarProps {
  value?: string;
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
}

export function SearchBar({
  value: controlledValue,
  onSearch,
  placeholder = 'Search products...',
  className,
  autoFocus = false,
}: SearchBarProps) {
  const [inputValue, setInputValue] = useState(controlledValue ?? '');
  const timeoutRef = useRef<number | null>(null);

  // Sync state with controlled value when it changes from outside
  useEffect(() => {
    if (controlledValue !== undefined) {
      setInputValue(controlledValue);
    }
  }, [controlledValue]);

  const triggerSearch = (val: string) => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    onSearch(val);
  };

  const handleChange = (newValue: string) => {
    setInputValue(newValue);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    // Debounce the onSearch call by 400ms
    timeoutRef.current = window.setTimeout(() => {
      onSearch(newValue);
    }, 400);
  };

  const handleClear = () => {
    setInputValue('');
    triggerSearch('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    triggerSearch(inputValue);
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <form onSubmit={handleSubmit} className={cn('relative', className)}>
      <Search
        size={20}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
      />
      <input
        type="text"
        value={inputValue}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={cn(
          'w-full pl-11 pr-10 py-3 rounded-2xl',
          'bg-background-secondary border-none',
          'text-base text-text-primary placeholder:text-text-tertiary',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white'
        )}
      />
      {inputValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-text-tertiary hover:text-text-secondary hover:bg-gray-200 transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </form>
  );
}
