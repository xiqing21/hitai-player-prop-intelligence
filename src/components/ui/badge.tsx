import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
        amber: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
        violet: 'bg-violet-500/15 text-violet-300 border border-violet-500/30',
        emerald: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
        crimson: 'bg-crimson-500/15 text-red-400 border border-red-500/30',
        outline: 'border border-[#334155] text-[#94a3b8]',
        secondary: 'bg-[#151b24] text-[#e8ecf1] border border-[#232d3a]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
