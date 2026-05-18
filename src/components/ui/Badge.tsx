import { cn } from '@/lib/utils';

interface BadgeProps {
  variant?: 'hit' | 'new' | 'sale' | 'default';
  children: React.ReactNode;
  className?: string;
}

const variants = {
  hit:     'bg-[#1B6978] text-white',
  new:     'bg-emerald-500 text-white',
  sale:    'bg-[#E63946] text-white',
  default: 'bg-gray-200 text-gray-700',
};

export default function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span className={cn('inline-block px-2 py-0.5 text-xs font-semibold rounded', variants[variant], className)}>
      {children}
    </span>
  );
}
