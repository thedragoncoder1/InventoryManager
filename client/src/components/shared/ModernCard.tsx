import React from 'react';
import { cn } from '@/lib/utils';

interface ModernCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'kewpa' | 'kewps' | 'infot' | 'metric';
  framework?: 'kewpa' | 'kewps' | 'infot';
  priority?: 'high' | 'medium' | 'low';
  interactive?: boolean;
}

export function ModernCard({ 
  children, 
  className, 
  variant = 'default',
  framework,
  priority,
  interactive = false 
}: ModernCardProps) {
  const baseClasses = "transition-all duration-200";
  
  const variantClasses = {
    default: "itras-card",
    glass: "glass-card",
    kewpa: "kewpa-card",
    kewps: "kewps-card", 
    infot: "infot-card",
    metric: "metric-card"
  };

  const frameworkClasses = framework ? {
    kewpa: "kewpa-theme",
    kewps: "kewps-theme",
    infot: "infot-theme"
  }[framework] : "";

  const priorityClasses = priority ? {
    high: "priority-high",
    medium: "priority-medium", 
    low: "priority-low"
  }[priority] : "";

  const interactiveClasses = interactive ? "cursor-pointer hover:scale-[1.02]" : "";

  return (
    <div className={cn(
      baseClasses,
      variantClasses[variant],
      frameworkClasses,
      priorityClasses,
      interactiveClasses,
      className
    )}>
      {children}
    </div>
  );
}

export default ModernCard;