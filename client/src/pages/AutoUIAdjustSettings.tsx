import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { useAutoUIAdjust } from "@/components/layout/AutoUIAdjustProvider";
import { 
  Monitor, 
  Smartphone, 
  Tablet, 
  Settings, 
  Eye, 
  Zap, 
  Layout, 
  Type, 
  Spacing, 
  Navigation,
  RefreshCw,
  Save,
  RotateCcw,
  Activity,
  Accessibility,
  Zap as Performance
} from "lucide-react";

export default function AutoUIAdjustSettings() {
  const { 
    settings, 
    updateSettings, 
    applyAutoAdjustments, 
    resetToDefaults,
    computedLayout,
    computedDensity,
    computedNavigation,
    computedSpacing,
    computedFontSize
  } = useAutoUIAdjust();
  
  const [activeTab, setActiveTab] = useState("overview");

  const getScreenIcon = () => {
    switch (settings.screenSize) {
      case 'mobile': return <Smartphone className="h-4 w-4" />;
      case 'tablet': return <Tablet className="h-4 w-4" />;
      case 'desktop': return <Monitor className="h-4 w-4" />;
      case 'ultrawide': return <Monitor className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };

  const getAutoFeatureStatus = () => {
    const autoFeatures = [
      settings.autoLayout,
      settings.autoDensity,
      settings.autoNavigation,
      settings.autoFontSize,
      settings.autoSpacing
    ];
    const enabledCount = autoFeatures.filter(Boolean).length;
    return `${enabledCount}/5 Auto Features`;
  };

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Auto UI Adjust Settings"
        subtitle="Automatic interface adaptation for optimal user experience"
        badges={[
          { text: getAutoFeatureStatus(), variant: "info" },
          { text: settings.screenSize, variant: "secondary" },
          { text: settings.orientation, variant: "outline" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="layout">Layout</TabsTrigger>
          <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="manual">Manual</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  {getScreenIcon()}
                  Current Device
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold capitalize">{settings.screenSize}</div>
                  <div className="text-sm text-gray-500">
                    {settings.orientation} • {window.innerWidth}x{window.innerHeight}
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Layout className="h-4 w-4" />
                  Active Layout
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold capitalize">{computedLayout}</div>
                  <div className="text-sm text-gray-500">
                    {settings.autoLayout ? 'Auto-computed' : 'Manual override'}
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  Navigation Style
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold capitalize">{computedNavigation}</div>
                  <div className="text-sm text-gray-500">
                    {settings.autoNavigation ? 'Auto-adapted' : 'Custom setting'}
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          </div>

          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Auto-Adjustment Status
              </CardTitle>
              <CardDescription>Overview of automatic UI adjustments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {[
                    { name: "Auto Layout", enabled: settings.autoLayout, computed: computedLayout },
                    { name: "Auto Density", enabled: settings.autoDensity, computed: computedDensity },
                    { name: "Auto Navigation", enabled: settings.autoNavigation, computed: computedNavigation }
                  ].map((feature) => (
                    <div key={feature.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{feature.name}</h4>
                        <p className="text-sm text-gray-500">
                          Current: <span className="capitalize">{feature.computed}</span>
                        </p>
                      </div>
                      <Badge variant={feature.enabled ? "default" : "secondary"}>
                        {feature.enabled ? "Auto" : "Manual"}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  {[
                    { name: "Auto Font Size", enabled: settings.autoFontSize, computed: `${computedFontSize}px` },
                    { name: "Auto Spacing", enabled: settings.autoSpacing, computed: `${computedSpacing}px` },
                    { name: "Auto Performance", enabled: settings.autoPerformance, computed: settings.screenSize === 'mobile' ? "Optimized" : "Standard" }
                  ].map((feature) => (
                    <div key={feature.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{feature.name}</h4>
                        <p className="text-sm text-gray-500">
                          Current: {feature.computed}
                        </p>
                      </div>
                      <Badge variant={feature.enabled ? "default" : "secondary"}>
                        {feature.enabled ? "Auto" : "Manual"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </ModernCard>

          <div className="flex gap-4">
            <Button onClick={applyAutoAdjustments} className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              Refresh Auto-Adjustments
            </Button>
            <Button variant="outline" onClick={resetToDefaults}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
          </div>
        </TabsContent>

        {/* Layout Controls */}
        <TabsContent value="layout" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layout className="h-5 w-5" />
                  Layout Settings
                </CardTitle>
                <CardDescription>Configure automatic layout adjustments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-layout">Auto Layout</Label>
                    <p className="text-sm text-gray-500">Automatically adjust layout based on screen size</p>
                  </div>
                  <Switch
                    id="auto-layout"
                    checked={settings.autoLayout}
                    onCheckedChange={(checked) => updateSettings({ autoLayout: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="layout-mode">Layout Mode</Label>
                  <Select 
                    value={settings.layoutMode} 
                    onValueChange={(value: any) => updateSettings({ layoutMode: value })}
                    disabled={settings.autoLayout}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto</SelectItem>
                      <SelectItem value="compact">Compact</SelectItem>
                      <SelectItem value="comfortable">Comfortable</SelectItem>
                      <SelectItem value="spacious">Spacious</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-density">Auto Density</Label>
                    <p className="text-sm text-gray-500">Adjust content density automatically</p>
                  </div>
                  <Switch
                    id="auto-density"
                    checked={settings.autoDensity}
                    onCheckedChange={(checked) => updateSettings({ autoDensity: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="density-level">Density Level</Label>
                  <Select 
                    value={settings.densityLevel} 
                    onValueChange={(value: any) => updateSettings({ densityLevel: value })}
                    disabled={settings.autoDensity}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5" />
                  Navigation & Typography
                </CardTitle>
                <CardDescription>Configure navigation and text settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-navigation">Auto Navigation</Label>
                    <p className="text-sm text-gray-500">Adapt navigation style to screen size</p>
                  </div>
                  <Switch
                    id="auto-navigation"
                    checked={settings.autoNavigation}
                    onCheckedChange={(checked) => updateSettings({ autoNavigation: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="navigation-style">Navigation Style</Label>
                  <Select 
                    value={settings.navigationStyle} 
                    onValueChange={(value: any) => updateSettings({ navigationStyle: value })}
                    disabled={settings.autoNavigation}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto</SelectItem>
                      <SelectItem value="sidebar">Sidebar</SelectItem>
                      <SelectItem value="topbar">Top Bar</SelectItem>
                      <SelectItem value="bottom">Bottom</SelectItem>
                      <SelectItem value="collapsed">Collapsed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-font">Auto Font Size</Label>
                    <p className="text-sm text-gray-500">Adjust font size for readability</p>
                  </div>
                  <Switch
                    id="auto-font"
                    checked={settings.autoFontSize}
                    onCheckedChange={(checked) => updateSettings({ autoFontSize: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-spacing">Auto Spacing</Label>
                    <p className="text-sm text-gray-500">Adjust spacing based on screen size</p>
                  </div>
                  <Switch
                    id="auto-spacing"
                    checked={settings.autoSpacing}
                    onCheckedChange={(checked) => updateSettings({ autoSpacing: checked })}
                  />
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* Accessibility */}
        <TabsContent value="accessibility" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Accessibility className="h-5 w-5" />
                Accessibility Options
              </CardTitle>
              <CardDescription>Accessibility and user preference settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="high-contrast">High Contrast</Label>
                      <p className="text-sm text-gray-500">Increase contrast for better visibility</p>
                    </div>
                    <Switch
                      id="high-contrast"
                      checked={settings.highContrast}
                      onCheckedChange={(checked) => updateSettings({ highContrast: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="large-text">Large Text</Label>
                      <p className="text-sm text-gray-500">Increase text size for readability</p>
                    </div>
                    <Switch
                      id="large-text"
                      checked={settings.largeText}
                      onCheckedChange={(checked) => updateSettings({ largeText: checked })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="reduced-motion">Reduced Motion</Label>
                      <p className="text-sm text-gray-500">Minimize animations and transitions</p>
                    </div>
                    <Switch
                      id="reduced-motion"
                      checked={settings.reducedMotion}
                      onCheckedChange={(checked) => updateSettings({ reducedMotion: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="reduced-animations">Reduced Animations</Label>
                      <p className="text-sm text-gray-500">Disable decorative animations</p>
                    </div>
                    <Switch
                      id="reduced-animations"
                      checked={settings.reducedAnimations}
                      onCheckedChange={(checked) => updateSettings({ reducedAnimations: checked })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Performance */}
        <TabsContent value="performance" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Performance className="h-5 w-5" />
                Performance Optimization
              </CardTitle>
              <CardDescription>Automatic performance adjustments based on device capabilities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-performance">Auto Performance</Label>
                      <p className="text-sm text-gray-500">Optimize performance based on device</p>
                    </div>
                    <Switch
                      id="auto-performance"
                      checked={settings.autoPerformance}
                      onCheckedChange={(checked) => updateSettings({ autoPerformance: checked })}
                    />
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-medium text-blue-900">Current Optimizations</h4>
                    <ul className="text-sm text-blue-800 mt-2 space-y-1">
                      {settings.screenSize === 'mobile' && (
                        <>
                          <li>• Reduced animation duration</li>
                          <li>• Simplified blur effects</li>
                          <li>• Optimized image loading</li>
                        </>
                      )}
                      {settings.lazyLoading && <li>• Lazy loading enabled</li>}
                      {settings.reducedAnimations && <li>• Animations disabled</li>}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="lazy-loading">Lazy Loading</Label>
                      <p className="text-sm text-gray-500">Load content as needed</p>
                    </div>
                    <Switch
                      id="lazy-loading"
                      checked={settings.lazyLoading}
                      onCheckedChange={(checked) => updateSettings({ lazyLoading: checked })}
                    />
                  </div>

                  <div className="p-4 bg-gray-50 border rounded-lg">
                    <h4 className="font-medium">Performance Metrics</h4>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Animation Duration:</span>
                        <span>{settings.reducedMotion ? '0s' : settings.screenSize === 'mobile' ? '0.2s' : '0.3s'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Font Size:</span>
                        <span>{computedFontSize}px</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Spacing:</span>
                        <span>{computedSpacing}px</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Manual Override */}
        <TabsContent value="manual" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Manual Override Controls
              </CardTitle>
              <CardDescription>Override automatic settings with manual controls</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Layout Override</h4>
                  <div className="space-y-3">
                    <Button 
                      variant={computedLayout === 'compact' ? 'default' : 'outline'} 
                      className="w-full justify-start"
                      onClick={() => updateSettings({ autoLayout: false, layoutMode: 'compact' })}
                    >
                      Compact Layout
                    </Button>
                    <Button 
                      variant={computedLayout === 'comfortable' ? 'default' : 'outline'} 
                      className="w-full justify-start"
                      onClick={() => updateSettings({ autoLayout: false, layoutMode: 'comfortable' })}
                    >
                      Comfortable Layout
                    </Button>
                    <Button 
                      variant={computedLayout === 'spacious' ? 'default' : 'outline'} 
                      className="w-full justify-start"
                      onClick={() => updateSettings({ autoLayout: false, layoutMode: 'spacious' })}
                    >
                      Spacious Layout
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Navigation Override</h4>
                  <div className="space-y-3">
                    <Button 
                      variant={computedNavigation === 'sidebar' ? 'default' : 'outline'} 
                      className="w-full justify-start"
                      onClick={() => updateSettings({ autoNavigation: false, navigationStyle: 'sidebar' })}
                    >
                      Sidebar Navigation
                    </Button>
                    <Button 
                      variant={computedNavigation === 'topbar' ? 'default' : 'outline'} 
                      className="w-full justify-start"
                      onClick={() => updateSettings({ autoNavigation: false, navigationStyle: 'topbar' })}
                    >
                      Top Bar Navigation
                    </Button>
                    <Button 
                      variant={computedNavigation === 'bottom' ? 'default' : 'outline'} 
                      className="w-full justify-start"
                      onClick={() => updateSettings({ autoNavigation: false, navigationStyle: 'bottom' })}
                    >
                      Bottom Navigation
                    </Button>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button 
                  onClick={() => updateSettings({ 
                    autoLayout: true, 
                    autoNavigation: true, 
                    autoDensity: true, 
                    autoFontSize: true, 
                    autoSpacing: true 
                  })}
                  className="w-full"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Enable All Auto Features
                </Button>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>

      <div className="flex gap-4">
        <Button onClick={applyAutoAdjustments}>
          <Save className="h-4 w-4 mr-2" />
          Apply Changes
        </Button>
        <Button variant="outline" onClick={resetToDefaults}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset All
        </Button>
      </div>
    </div>
  );
}