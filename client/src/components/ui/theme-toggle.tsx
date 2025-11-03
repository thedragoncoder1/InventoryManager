
import React from 'react';
import { Moon, Sun, Monitor, Palette } from 'lucide-react';
import { useTheme } from './theme-provider';
import { Button } from './button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './dropdown-menu';

interface ThemeToggleProps {
  showLabel?: boolean;
  variant?: 'default' | 'minimal' | 'premium';
}

export function ThemeToggle({ showLabel = false, variant = 'default' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="h-4 w-4 rotate-0 scale-100 transition-all" />;
      case 'dark':
        return <Moon className="h-4 w-4 rotate-0 scale-100 transition-all" />;
      default:
        return <Monitor className="h-4 w-4 rotate-0 scale-100 transition-all" />;
    }
  };

  const getButtonClass = () => {
    switch (variant) {
      case 'minimal':
        return "btn-modern w-9 h-9";
      case 'premium':
        return "btn-modern glass-premium hover:glow";
      default:
        return "btn-modern";
    }
  };

  if (variant === 'premium') {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className={getButtonClass()}>
            <div className="flex items-center space-x-2">
              {getThemeIcon()}
              {showLabel && <span className="capitalize">{theme}</span>}
              <Palette className="h-3 w-3 opacity-60" />
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="glass-card">
          <DropdownMenuItem 
            onClick={() => setTheme('light')}
            className="flex items-center space-x-2"
          >
            <Sun className="h-4 w-4" />
            <span>Light Mode</span>
            {theme === 'light' && (
              <div className="ml-auto w-2 h-2 rounded-full bg-green-500" />
            )}
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => setTheme('dark')}
            className="flex items-center space-x-2"
          >
            <Moon className="h-4 w-4" />
            <span>Dark Mode</span>
            {theme === 'dark' && (
              <div className="ml-auto w-2 h-2 rounded-full bg-green-500" />
            )}
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => setTheme('system')}
            className="flex items-center space-x-2"
          >
            <Monitor className="h-4 w-4" />
            <span>System</span>
            {theme === 'system' && (
              <div className="ml-auto w-2 h-2 rounded-full bg-green-500" />
            )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={getButtonClass()}>
          <div className="flex items-center space-x-2">
            {getThemeIcon()}
            {showLabel && <span className="capitalize">{theme}</span>}
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme('light')}>
          <Sun className="mr-2 h-4 w-4" />
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')}>
          <Moon className="mr-2 h-4 w-4" />
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('system')}>
          <Monitor className="mr-2 h-4 w-4" />
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
