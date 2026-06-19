import { Minus, Plus } from 'lucide-react';
import { cn } from '@/utils';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
}

const sizeConfig = {
  sm: {
    button: 'w-7 h-7',
    icon: 16,
    text: 'text-sm min-w-[28px]',
  },
  md: {
    button: 'w-10 h-10',
    icon: 20,
    text: 'text-lg min-w-[36px] font-semibold',
  },
};

export function QuantitySelector({
  quantity,
  onIncrement,
  onDecrement,
  min = 0,
  max = 10,
  size = 'md',
  className,
}: QuantitySelectorProps) {
  const config = sizeConfig[size];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <button
        onClick={onDecrement}
        disabled={quantity <= min}
        className={cn(
          'flex items-center justify-center rounded-xl border-2 border-border',
          'text-text-secondary hover:border-primary hover:text-primary',
          'transition-all duration-200',
          'disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-text-secondary',
          config.button
        )}
      >
        <Minus size={config.icon} />
      </button>

      <span
        className={cn(
          'text-center text-text-primary tabular-nums',
          config.text
        )}
      >
        {quantity}
      </span>

      <button
        onClick={onIncrement}
        disabled={quantity >= max}
        className={cn(
          'flex items-center justify-center rounded-xl border-2 border-primary bg-primary',
          'text-white hover:bg-primary-dark',
          'transition-all duration-200',
          'disabled:opacity-30 disabled:cursor-not-allowed',
          config.button
        )}
      >
        <Plus size={config.icon} />
      </button>
    </div>
  );
}
