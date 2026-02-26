import { cn } from '../../lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Loader({ size = 'md', className }: LoaderProps) {
  const sizeClass = {
    sm: 'w-4 h-4 border-2',
    md: 'w-7 h-7 border-2',
    lg: 'w-10 h-10 border-[3px]',
  }[size];

  return (
    <div
      className={cn(
        'rounded-full border-gray-200 border-t-gray-600 animate-spin',
        sizeClass,
        className
      )}
    />
  );
}
