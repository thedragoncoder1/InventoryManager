import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ModernButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'primary' | 'secondary' | 'kewpa' | 'kewps' | 'infot';
  size?: 'sm' | 'md' | 'lg';
  modern?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export function ModernButton({ 
  children, 
  className, 
  variant = 'default',
  size = 'md',
  modern = true,
  disabled = false,
  onClick,
  type = 'button'
}: ModernButtonProps) {
  const modernClasses = modern ? "btn-modern" : "";
  
  const variantClasses = {
    default: "",
    primary: "btn-itras-primary",
    secondary: "btn-itras-secondary", 
    kewpa: "btn-kewpa",
    kewps: "btn-kewps",
    infot: "bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold hover:from-amber-600 hover:to-orange-600"
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <Button
      className={cn(
        modernClasses,
        variantClasses[variant],
        sizeClasses[size],
        "relative overflow-hidden transition-all duration-200",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </Button>
  );
}

export default ModernButton;