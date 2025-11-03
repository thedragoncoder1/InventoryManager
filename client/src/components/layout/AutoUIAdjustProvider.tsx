import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AutoUIAdjustSettings {
  // Screen size detection
  screenSize: 'mobile' | 'tablet' | 'desktop' | 'ultrawide';
  orientation: 'portrait' | 'landscape';
  
  // Auto adjustments
  autoLayout: boolean;
  autoDensity: boolean;
  autoNavigation: boolean;
  autoFontSize: boolean;
  autoSpacing: boolean;
  
  // Layout preferences
  layoutMode: 'auto' | 'compact' | 'comfortable' | 'spacious';
  navigationStyle: 'auto' | 'sidebar' | 'topbar' | 'bottom' | 'collapsed';
  densityLevel: 'auto' | 'high' | 'medium' | 'low';
  
  // Accessibility
  highContrast: boolean;
  reducedMotion: boolean;
  largeText: boolean;
  
  // Performance
  autoPerformance: boolean;
  reducedAnimations: boolean;
  lazyLoading: boolean;
}

interface AutoUIAdjustContext {
  settings: AutoUIAdjustSettings;
  updateSettings: (updates: Partial<AutoUIAdjustSettings>) => void;
  applyAutoAdjustments: () => void;
  resetToDefaults: () => void;
  
  // Computed values
  computedLayout: string;
  computedDensity: string;
  computedNavigation: string;
  computedSpacing: number;
  computedFontSize: number;
}

const defaultSettings: AutoUIAdjustSettings = {
  screenSize: 'desktop',
  orientation: 'landscape',
  autoLayout: true,
  autoDensity: true,
  autoNavigation: true,
  autoFontSize: true,
  autoSpacing: true,
  layoutMode: 'auto',
  navigationStyle: 'auto',
  densityLevel: 'auto',
  highContrast: false,
  reducedMotion: false,
  largeText: false,
  autoPerformance: true,
  reducedAnimations: false,
  lazyLoading: true
};

const AutoUIAdjustContext = createContext<AutoUIAdjustContext | null>(null);

export const useAutoUIAdjust = () => {
  const context = useContext(AutoUIAdjustContext);
  if (!context) {
    throw new Error('useAutoUIAdjust must be used within AutoUIAdjustProvider');
  }
  return context;
};

interface AutoUIAdjustProviderProps {
  children: ReactNode;
}

export const AutoUIAdjustProvider: React.FC<AutoUIAdjustProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<AutoUIAdjustSettings>(defaultSettings);

  // Detect screen size and orientation
  const detectScreenProperties = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    let screenSize: AutoUIAdjustSettings['screenSize'] = 'desktop';
    if (width < 768) screenSize = 'mobile';
    else if (width < 1024) screenSize = 'tablet';
    else if (width > 1920) screenSize = 'ultrawide';
    
    const orientation = width > height ? 'landscape' : 'portrait';
    
    setSettings(prev => ({
      ...prev,
      screenSize,
      orientation
    }));
  };

  // Auto-compute layout based on screen size and preferences
  const computedLayout = (() => {
    if (!settings.autoLayout || settings.layoutMode !== 'auto') {
      return settings.layoutMode;
    }
    
    switch (settings.screenSize) {
      case 'mobile':
        return 'compact';
      case 'tablet':
        return settings.orientation === 'portrait' ? 'compact' : 'comfortable';
      case 'desktop':
        return 'comfortable';
      case 'ultrawide':
        return 'spacious';
      default:
        return 'comfortable';
    }
  })();

  // Auto-compute navigation style
  const computedNavigation = (() => {
    if (!settings.autoNavigation || settings.navigationStyle !== 'auto') {
      return settings.navigationStyle;
    }
    
    switch (settings.screenSize) {
      case 'mobile':
        return 'bottom';
      case 'tablet':
        return settings.orientation === 'portrait' ? 'bottom' : 'sidebar';
      case 'desktop':
      case 'ultrawide':
        return 'sidebar';
      default:
        return 'sidebar';
    }
  })();

  // Auto-compute density
  const computedDensity = (() => {
    if (!settings.autoDensity || settings.densityLevel !== 'auto') {
      return settings.densityLevel;
    }
    
    switch (settings.screenSize) {
      case 'mobile':
        return 'high';
      case 'tablet':
        return 'medium';
      case 'desktop':
        return 'medium';
      case 'ultrawide':
        return 'low';
      default:
        return 'medium';
    }
  })();

  // Auto-compute spacing
  const computedSpacing = (() => {
    if (!settings.autoSpacing) return 16;
    
    const baseSpacing = {
      mobile: 8,
      tablet: 12,
      desktop: 16,
      ultrawide: 24
    };
    
    const densityMultiplier = {
      high: 0.75,
      medium: 1,
      low: 1.5
    };
    
    return baseSpacing[settings.screenSize] * densityMultiplier[computedDensity as keyof typeof densityMultiplier];
  })();

  // Auto-compute font size
  const computedFontSize = (() => {
    if (!settings.autoFontSize) return 14;
    
    const baseFontSize = {
      mobile: 14,
      tablet: 14,
      desktop: 14,
      ultrawide: 16
    };
    
    let fontSize = baseFontSize[settings.screenSize];
    
    if (settings.largeText) fontSize *= 1.2;
    if (settings.highContrast) fontSize *= 1.1;
    
    return Math.round(fontSize);
  })();

  // Apply CSS custom properties for auto adjustments
  const applyCSSProperties = () => {
    const root = document.documentElement;
    
    root.style.setProperty('--auto-spacing', `${computedSpacing}px`);
    root.style.setProperty('--auto-font-size', `${computedFontSize}px`);
    root.style.setProperty('--auto-layout-mode', computedLayout);
    root.style.setProperty('--auto-navigation-style', computedNavigation);
    root.style.setProperty('--auto-density', computedDensity);
    
    // Performance optimizations
    if (settings.autoPerformance) {
      if (settings.screenSize === 'mobile') {
        root.style.setProperty('--auto-animation-duration', '0.2s');
        root.style.setProperty('--auto-blur-amount', '2px');
      } else {
        root.style.setProperty('--auto-animation-duration', '0.3s');
        root.style.setProperty('--auto-blur-amount', '8px');
      }
    }
    
    // Accessibility
    if (settings.reducedMotion) {
      root.style.setProperty('--auto-animation-duration', '0s');
    }
    
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  };

  // Initialize and set up event listeners
  useEffect(() => {
    detectScreenProperties();
    
    const handleResize = () => {
      detectScreenProperties();
    };
    
    const handleOrientationChange = () => {
      setTimeout(detectScreenProperties, 100); // Delay to allow for orientation change
    };
    
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);
    
    // Detect user preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
    
    if (prefersReducedMotion || prefersHighContrast) {
      setSettings(prev => ({
        ...prev,
        reducedMotion: prefersReducedMotion,
        highContrast: prefersHighContrast
      }));
    }
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, []);

  // Apply CSS properties whenever computed values change
  useEffect(() => {
    applyCSSProperties();
  }, [computedLayout, computedDensity, computedNavigation, computedSpacing, computedFontSize, settings.highContrast, settings.reducedMotion]);

  const updateSettings = (updates: Partial<AutoUIAdjustSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const applyAutoAdjustments = () => {
    detectScreenProperties();
    applyCSSProperties();
  };

  const resetToDefaults = () => {
    setSettings(defaultSettings);
  };

  const contextValue: AutoUIAdjustContext = {
    settings,
    updateSettings,
    applyAutoAdjustments,
    resetToDefaults,
    computedLayout,
    computedDensity,
    computedNavigation,
    computedSpacing,
    computedFontSize
  };

  return (
    <AutoUIAdjustContext.Provider value={contextValue}>
      {children}
    </AutoUIAdjustContext.Provider>
  );
};