import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface ModernTableProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'modern';
  framework?: 'kewpa' | 'kewps' | 'infot';
}

interface ModernTableHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface ModernTableBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface ModernTableRowProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

interface ModernTableCellProps {
  children: React.ReactNode;
  className?: string;
}

export function ModernTable({ 
  children, 
  className, 
  variant = 'modern',
  framework 
}: ModernTableProps) {
  const variantClasses = {
    default: "",
    glass: "table-modern",
    modern: "itras-card overflow-hidden"
  };

  const frameworkClasses = framework ? {
    kewpa: "kewpa-theme",
    kewps: "kewps-theme",
    infot: "infot-theme"
  }[framework] : "";

  return (
    <div className={cn(variantClasses[variant], frameworkClasses, className)}>
      <Table>
        {children}
      </Table>
    </div>
  );
}

export function ModernTableHeader({ children, className }: ModernTableHeaderProps) {
  return (
    <TableHeader className={cn("bg-gradient-to-r from-gray-50 to-gray-100", className)}>
      {children}
    </TableHeader>
  );
}

export function ModernTableBody({ children, className }: ModernTableBodyProps) {
  return (
    <TableBody className={className}>
      {children}
    </TableBody>
  );
}

export function ModernTableRow({ children, className, interactive = true }: ModernTableRowProps) {
  return (
    <TableRow className={cn(
      interactive && "hover:bg-gray-50 transition-colors cursor-pointer",
      className
    )}>
      {children}
    </TableRow>
  );
}

export function ModernTableCell({ children, className }: ModernTableCellProps) {
  return (
    <TableCell className={cn("font-medium", className)}>
      {children}
    </TableCell>
  );
}

export function ModernTableHeadCell({ children, className }: ModernTableCellProps) {
  return (
    <TableHead className={cn("font-semibold text-gray-700", className)}>
      {children}
    </TableHead>
  );
}

export default ModernTable;