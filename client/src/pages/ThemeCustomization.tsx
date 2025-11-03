
import React from 'react';
import { ArrowLeft, Sparkles, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ThemeSelector } from '../components/ui/theme-selector';
import { Badge } from '../components/ui/badge';

export default function ThemeCustomization() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild className="btn-modern">
              <Link to="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Dashboard</span>
              </Link>
            </Button>
            
            <div className="h-8 w-px bg-gray-300" />
            
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">Theme Studio</h1>
                <p className="text-muted-foreground">G-VET ASSET & iSTOR SYSTEM</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Badge variant="outline" className="animate-pulse border-purple-300">
              <Sparkles className="h-3 w-3 mr-1" />
              Premium Feature
            </Badge>
          </div>
        </div>

        {/* Theme Selector */}
        <Card className="glass-premium">
          <CardContent className="p-8">
            <ThemeSelector />
          </CardContent>
        </Card>

        {/* Feature Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                  <Palette className="h-4 w-4 text-white" />
                </div>
                <span>Color Customization</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Create your perfect color scheme with advanced color picker tools and real-time preview.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <span>Animated Effects</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Enhance your experience with smooth gradient animations and premium visual effects.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-white" />
                </div>
                <span>Compliance Ready</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                All themes maintain government compliance standards while providing modern aesthetics.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
