import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-full text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-500 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        default: 'bg-amber-500 text-black font-semibold hover:bg-amber-400 shadow-amber-glow',
        amber: 'bg-amber-500 text-black font-semibold hover:bg-amber-400 shadow-amber-glow',
        violet: 'bg-violet-600 text-white font-semibold hover:bg-violet-500 shadow-violet-glow',
        outline: 'border border-[#334155] bg-transparent text-[#94a3b8] hover:border-[#94a3b8] hover:text-[#e8ecf1]',
        secondary: 'bg-[#151b24] text-[#e8ecf1] border border-[#232d3a] hover:bg-[#1e2630] hover:border-[#334155]',
        ghost: 'hover:bg-[#151b24] text-[#94a3b8] hover:text-[#e8ecf1]',
        link: 'text-amber-500 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-7 px-3 text-xs',
        lg: 'h-11 px-6 text-sm',
        icon: 'h-8 w-8 rounded-full p-0 flex items-center justify-center',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
