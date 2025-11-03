import React from 'react';
import { cn } from '@/lib/utils';
import { ModernBadge } from './ModernBadge';

interface ModernHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  framework?: 'kewpa' | 'kewps' | 'infot';
  badges?: Array<{
    text: string;
    variant?: 'kewpa' | 'kewps' | 'infot' | 'success' | 'warning' | 'error';
  }>;
  children?: React.ReactNode;
}

export function ModernHeader({
  title,
  subtitle,
  className,
  framework,
  badges = [],
  children
}: ModernHeaderProps) {
  const frameworkClasses = {
    kewpa: "bg-gradient-to-r from-blue-600 to-blue-700 text-white",
    kewps: "bg-gradient-to-r from-green-600 to-green-700 text-white",
    infot: "bg-gradient-to-r from-amber-600 to-amber-700 text-white"
  };

  return (
    <div className={cn(
      "p-6 rounded-xl mb-6",
      framework ? frameworkClasses[framework] : "bg-gradient-to-r from-gray-800 to-gray-900 text-white",
      "compliance-indicator",
      className
    )}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>
          {subtitle && (
            <p className="text-sm md:text-base opacity-90 mt-1">{subtitle}</p>
          )}
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          {badges.map((badge, index) => (
            <ModernBadge key={index} variant={badge.variant} size="md">
              {badge.text}
            </ModernBadge>
          ))}
          {children}
        </div>
      </div>
    </div>
  );
}

export default ModernHeader;