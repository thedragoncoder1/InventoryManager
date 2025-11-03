import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ModernBadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'kewpa' | 'kewps' | 'infot' | 'success' | 'warning' | 'error' | 'info';
  status?: 'completed' | 'pending' | 'in-progress' | 'error';
  size?: 'sm' | 'md' | 'lg';
}

export function ModernBadge({ 
  children, 
  className, 
  variant = 'default',
  status,
  size = 'md'
}: ModernBadgeProps) {
  const variantClasses = {
    default: "",
    kewpa: "kew-pa-badge",
    kewps: "kew-ps-badge",
    infot: "info-t-badge",
    success: "bg-green-100 text-green-800 border-green-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
    error: "bg-red-100 text-red-800 border-red-200",
    info: "bg-blue-100 text-blue-800 border-blue-200"
  };

  const statusClasses = status ? {
    completed: "status-completed",
    pending: "status-pending",
    'in-progress': "status-in-progress",
    error: "status-error"
  }[status] : "";

  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-2"
  };

  return (
    <Badge className={cn(
      variantClasses[variant],
      statusClasses,
      sizeClasses[size],
      "font-medium transition-all duration-200",
      className
    )}>
      {children}
    </Badge>
  );
}

export default ModernBadge;