
import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { useTheme } from './theme-provider';
import { Button } from './button';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { Badge } from './badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Palette, Sun, Moon, Monitor, Sparkles, Zap, Paintbrush } from 'lucide-react';

interface ThemeConfig {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
  };
  gradient: string;
  animated: boolean;
}

const predefinedThemes: ThemeConfig[] = [
  {
    id: 'kewpa-blue',
    name: 'KEW.PA Professional',
    description: 'Professional blue theme for asset management',
    colors: {
      primary: '#2563eb',
      secondary: '#3b82f6',
      accent: '#60a5fa',
      background: '#ffffff',
      foreground: '#1e293b'
    },
    gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
    animated: true
  },
  {
    id: 'kewps-green',
    name: 'KEW.PS Inventory',
    description: 'Green theme optimized for store management',
    colors: {
      primary: '#10b981',
      secondary: '#34d399',
      accent: '#6ee7b7',
      background: '#ffffff',
      foreground: '#1e293b'
    },
    gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    animated: true
  },
  {
    id: 'infot-amber',
    name: 'Info-T Integration',
    description: 'Amber theme for system integration',
    colors: {
      primary: '#f59e0b',
      secondary: '#fbbf24',
      accent: '#fcd34d',
      background: '#ffffff',
      foreground: '#1e293b'
    },
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
    animated: true
  },
  {
    id: 'malaysia-gov',
    name: 'Malaysia Government',
    description: 'Official Malaysian government colors',
    colors: {
      primary: '#dc2626',
      secondary: '#1d4ed8',
      accent: '#f59e0b',
      background: '#ffffff',
      foreground: '#1e293b'
    },
    gradient: 'linear-gradient(135deg, #dc2626 0%, #1d4ed8 50%, #f59e0b 100%)',
    animated: true
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Dark',
    description: 'Futuristic dark theme with neon accents',
    colors: {
      primary: '#00ffff',
      secondary: '#ff00ff',
      accent: '#ffff00',
      background: '#0a0a0f',
      foreground: '#ffffff'
    },
    gradient: 'linear-gradient(135deg, #00ffff 0%, #ff00ff 50%, #ffff00 100%)',
    animated: true
  },
  {
    id: 'sunset',
    name: 'Tropical Sunset',
    description: 'Warm gradient inspired by Malaysian sunsets',
    colors: {
      primary: '#f97316',
      secondary: '#ec4899',
      accent: '#8b5cf6',
      background: '#fef7ff',
      foreground: '#1e293b'
    },
    gradient: 'linear-gradient(135deg, #f97316 0%, #ec4899 50%, #8b5cf6 100%)',
    animated: true
  }
];

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const [activeTheme, setActiveTheme] = useState<ThemeConfig>(predefinedThemes[0]);
  const [customColors, setCustomColors] = useState({
    primary: '#2563eb',
    secondary: '#3b82f6',
    accent: '#60a5fa',
    background: '#ffffff',
    foreground: '#1e293b'
  });
  const [animatedGradients, setAnimatedGradients] = useState(true);

  // Apply theme to CSS variables
  const applyTheme = (themeConfig: ThemeConfig) => {
    const root = document.documentElement;
    
    root.style.setProperty('--theme-primary', themeConfig.colors.primary);
    root.style.setProperty('--theme-secondary', themeConfig.colors.secondary);
    root.style.setProperty('--theme-accent', themeConfig.colors.accent);
    root.style.setProperty('--theme-background', themeConfig.colors.background);
    root.style.setProperty('--theme-foreground', themeConfig.colors.foreground);
    root.style.setProperty('--theme-gradient', themeConfig.gradient);
    
    // Store in localStorage
    localStorage.setItem('gvet-theme-config', JSON.stringify(themeConfig));
    localStorage.setItem('gvet-animated-gradients', JSON.stringify(animatedGradients));
  };

  // Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('gvet-theme-config');
    const savedAnimated = localStorage.getItem('gvet-animated-gradients');
    
    if (savedTheme) {
      const themeConfig = JSON.parse(savedTheme);
      setActiveTheme(themeConfig);
      applyTheme(themeConfig);
    }
    
    if (savedAnimated) {
      setAnimatedGradients(JSON.parse(savedAnimated));
    }
  }, []);

  const handleThemeSelect = (themeConfig: ThemeConfig) => {
    setActiveTheme(themeConfig);
    applyTheme(themeConfig);
  };

  const handleCustomColorChange = (colorKey: string, color: string) => {
    const newColors = { ...customColors, [colorKey]: color };
    setCustomColors(newColors);
    
    const customTheme: ThemeConfig = {
      id: 'custom',
      name: 'Custom Theme',
      description: 'Your personalized color scheme',
      colors: newColors,
      gradient: `linear-gradient(135deg, ${newColors.primary} 0%, ${newColors.secondary} 100%)`,
      animated: true
    };
    
    setActiveTheme(customTheme);
    applyTheme(customTheme);
  };

  const toggleAnimations = () => {
    const newAnimated = !animatedGradients;
    setAnimatedGradients(newAnimated);
    localStorage.setItem('gvet-animated-gradients', JSON.stringify(newAnimated));
    
    const root = document.documentElement;
    if (newAnimated) {
      root.classList.add('animated-gradients');
    } else {
      root.classList.remove('animated-gradients');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
            <Palette className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold gradient-text">Theme Customization</h2>
            <p className="text-sm text-muted-foreground">G-VET ASSET & iSTOR SYSTEM Appearance</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="animate-pulse">
            <Sparkles className="h-3 w-3 mr-1" />
            Premium
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="themes" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="themes" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Themes
          </TabsTrigger>
          <TabsTrigger value="mode" className="flex items-center gap-2">
            <Monitor className="h-4 w-4" />
            Mode
          </TabsTrigger>
          <TabsTrigger value="colors" className="flex items-center gap-2">
            <Paintbrush className="h-4 w-4" />
            Colors
          </TabsTrigger>
          <TabsTrigger value="effects" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Effects
          </TabsTrigger>
        </TabsList>

        {/* Predefined Themes */}
        <TabsContent value="themes" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {predefinedThemes.map((themeConfig) => (
              <Card 
                key={themeConfig.id}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 card-hover ${
                  activeTheme.id === themeConfig.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => handleThemeSelect(themeConfig)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{themeConfig.name}</CardTitle>
                    {themeConfig.animated && (
                      <Badge variant="secondary" className="animate-pulse">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Animated
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{themeConfig.description}</p>
                </CardHeader>
                
                <CardContent>
                  {/* Theme Preview */}
                  <div className="space-y-3">
                    <div 
                      className="h-20 rounded-lg animate-gradient-x"
                      style={{ 
                        background: themeConfig.gradient,
                        backgroundSize: '400% 400%'
                      }}
                    />
                    
                    {/* Color Palette */}
                    <div className="flex space-x-2">
                      {Object.entries(themeConfig.colors).slice(0, 3).map(([key, color]) => (
                        <div
                          key={key}
                          className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                          style={{ backgroundColor: color }}
                          title={`${key}: ${color}`}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Dark/Light Mode */}
        <TabsContent value="mode" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>System Theme Mode</CardTitle>
              <p className="text-sm text-muted-foreground">
                Choose how the system should appear based on your preference or system settings.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-20 btn-modern"
                  onClick={() => setTheme('light')}
                >
                  <Sun className="h-6 w-6" />
                  <span>Light</span>
                </Button>
                
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-20 btn-modern"
                  onClick={() => setTheme('dark')}
                >
                  <Moon className="h-6 w-6" />
                  <span>Dark</span>
                </Button>
                
                <Button
                  variant={theme === 'system' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-20 btn-modern"
                  onClick={() => setTheme('system')}
                >
                  <Monitor className="h-6 w-6" />
                  <span>System</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Custom Colors */}
        <TabsContent value="colors" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Custom Color Picker</CardTitle>
              <p className="text-sm text-muted-foreground">
                Create your own color scheme for G-VET ASSET & iSTOR SYSTEM.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(customColors).map(([colorKey, colorValue]) => (
                  <div key={colorKey} className="space-y-2">
                    <label className="text-sm font-medium capitalize">
                      {colorKey.replace(/([A-Z])/g, ' $1')}
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={colorValue}
                        onChange={(e) => handleCustomColorChange(colorKey, e.target.value)}
                        className="w-12 h-12 rounded-lg border-2 border-gray-200 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={colorValue}
                        onChange={(e) => handleCustomColorChange(colorKey, e.target.value)}
                        className="flex-1 px-3 py-2 border rounded-md text-sm"
                        placeholder="#000000"
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Live Preview */}
              <div className="mt-6 p-4 rounded-lg border-2 border-dashed border-gray-200">
                <h4 className="font-medium mb-3">Live Preview</h4>
                <div 
                  className="h-24 rounded-lg animate-gradient-x"
                  style={{ 
                    background: `linear-gradient(135deg, ${customColors.primary} 0%, ${customColors.secondary} 100%)`,
                    backgroundSize: '400% 400%'
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Effects and Animations */}
        <TabsContent value="effects" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Visual Effects</CardTitle>
              <p className="text-sm text-muted-foreground">
                Configure animations and visual effects for enhanced user experience.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Animated Gradients */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Animated Gradients</h4>
                  <p className="text-sm text-muted-foreground">
                    Enable smooth gradient animations throughout the system
                  </p>
                </div>
                <Button
                  variant={animatedGradients ? 'default' : 'outline'}
                  size="sm"
                  onClick={toggleAnimations}
                  className="btn-modern"
                >
                  {animatedGradients ? 'Enabled' : 'Disabled'}
                </Button>
              </div>

              {/* Effect Previews */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h5 className="font-medium text-sm">Glass Effects</h5>
                  <div className="h-16 rounded-lg glass relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20" />
                    <div className="relative h-full flex items-center justify-center text-sm font-medium">
                      Glass Morphism
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h5 className="font-medium text-sm">Hover Effects</h5>
                  <div className="h-16 rounded-lg border-2 border-gray-200 card-hover bg-white flex items-center justify-center text-sm font-medium cursor-pointer">
                    Hover Animation
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h5 className="font-medium text-sm">Gradient Animation</h5>
                  <div className="h-16 rounded-lg bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient-x flex items-center justify-center text-sm font-medium text-white">
                    Animated Background
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h5 className="font-medium text-sm">Glow Effects</h5>
                  <div className="h-16 rounded-lg bg-blue-500 glow-pulse flex items-center justify-center text-sm font-medium text-white">
                    Glowing Element
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Active Theme Info */}
      <Card className="glass-premium">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Currently Active</CardTitle>
              <p className="text-sm text-muted-foreground">{activeTheme.description}</p>
            </div>
            <Badge variant="default" className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
              {activeTheme.name}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {Object.entries(activeTheme.colors).map(([key, color]) => (
              <Badge key={key} variant="outline" className="text-xs">
                <div 
                  className="w-3 h-3 rounded-full mr-2 border"
                  style={{ backgroundColor: color }}
                />
                {key}: {color}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
