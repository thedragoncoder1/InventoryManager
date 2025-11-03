import React, { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { 
  LayoutDashboard, 
  Package, 
  Clipboard, 
  Search, 
  Settings,
  Menu,
  X,
  Building2,
  BarChart3,
  Users,
  Shield,
  Eye,
  Bell,
  Globe,
  Database,
  FileText,
  Truck,
  Sun,
  Moon,
  Command,
  ChevronDown,
  Home,
  Palette,
  Zap,
  Activity,
  Monitor
} from "lucide-react";

interface EnhancedLayoutProps {
  children: ReactNode;
}

interface NavItem {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  path: string;
  description?: string;
  framework?: 'kewpa' | 'kewps' | 'infot' | 'general';
  badge?: string;
  badgeVariant?: 'kewpa' | 'kewps' | 'infot' | 'success' | 'warning';
}

export default function EnhancedLayout({ children }: EnhancedLayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  // Unified navigation structure with all frameworks
  const generalNavigation: NavItem[] = [
    {
      title: "Info-T (JPVPK) Dashboard",
      subtitle: "Main Overview",
      icon: <LayoutDashboard className="h-5 w-5" />,
      path: "/",
      framework: "general"
    },
    {
      title: "Info-T Aset & iStor Integration",
      subtitle: "Unified Portal",
      icon: <Globe className="h-5 w-5" />,
      path: "/info-t-integration",
      framework: "infot",
      badge: "Integrated",
      badgeVariant: "infot"
    }
  ];

  const kewpaNavigation: NavItem[] = [
    {
      title: "Asset Management",
      subtitle: "KEW.PA Framework",
      icon: <Clipboard className="h-5 w-5" />,
      path: "/assets",
      framework: "kewpa",
      badge: "KEW.PA",
      badgeVariant: "kewpa"
    },
    {
      title: "Asset Verification",
      subtitle: "Annual Compliance",
      icon: <Shield className="h-5 w-5" />,
      path: "/asset-verification",
      framework: "kewpa"
    }
  ];

  const kewpsNavigation: NavItem[] = [
    {
      title: "Store Management",
      subtitle: "KEW.PS Framework",
      icon: <Package className="h-5 w-5" />,
      path: "/inventory",
      framework: "kewps",
      badge: "KEW.PS",
      badgeVariant: "kewps"
    },
    {
      title: "Store Management (KEW.PS)",
      subtitle: "iStor System",
      icon: <Package className="h-5 w-5" />,
      path: "/store-management-kewps",
      framework: "kewps"
    }
  ];

  const supportNavigation: NavItem[] = [
    {
      title: "Suppliers",
      subtitle: "Vendor Management",
      icon: <Truck className="h-5 w-5" />,
      path: "/suppliers",
      framework: "general"
    },
    {
      title: "Admin Control",
      subtitle: "System Administration",
      icon: <Shield className="h-5 w-5" />,
      path: "/admin-control",
      framework: "general",
      badge: "Admin",
      badgeVariant: "warning"
    },
    {
      title: "IT Admin Panel",
      subtitle: "System Management",
      icon: <Settings className="h-5 w-5" />,
      path: "/it-admin-panel",
      framework: "general",
      badge: "IT",
      badgeVariant: "warning"
    },
    {
      title: "Workspace Customizer",
      subtitle: "Layout & Themes",
      icon: <Palette className="h-5 w-5" />,
      path: "/it-workspace-customizer",
      framework: "general",
      badge: "IT",
      badgeVariant: "warning"
    },
    {
      title: "Feature Manager",
      subtitle: "Features & Integrations",
      icon: <Zap className="h-5 w-5" />,
      path: "/it-feature-manager",
      framework: "general",
      badge: "IT",
      badgeVariant: "warning"
    },
    {
      title: "System Health",
      subtitle: "Performance Monitor",
      icon: <Activity className="h-5 w-5" />,
      path: "/it-system-health",
      framework: "general",
      badge: "IT",
      badgeVariant: "warning"
    },
    {
      title: "Security Center",
      subtitle: "Security & Compliance",
      icon: <Shield className="h-5 w-5" />,
      path: "/it-security-center",
      framework: "general",
      badge: "IT",
      badgeVariant: "warning"
    },
    {
      title: "Auto UI Adjust",
      subtitle: "Responsive Interface",
      icon: <Monitor className="h-5 w-5" />,
      path: "/auto-ui-adjust",
      framework: "general",
      badge: "Auto",
      badgeVariant: "info"
    },
    {
      title: "Visitor Dashboard",
      subtitle: "Public Access",
      icon: <Eye className="h-5 w-5" />,
      path: "/visitor-dashboard",
      framework: "general"
    },
    {
      title: "Form Templates",
      subtitle: "Government Forms",
      icon: <FileText className="h-5 w-5" />,
      path: "/form-templates",
      framework: "general",
      badge: "34 Forms",
      badgeVariant: "infot"
    },
    {
      title: "Roadmap Analysis",
      subtitle: "System Planning",
      icon: <BarChart3 className="h-5 w-5" />,
      path: "/roadmap-analysis",
      framework: "general"
    }
  ];

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const NavigationSection = ({ 
    title, 
    items, 
    icon,
    framework
  }: { 
    title: string; 
    items: NavItem[]; 
    icon: ReactNode;
    framework?: 'kewpa' | 'kewps' | 'infot' | 'general';
  }) => (
    <div className="space-y-2">
      <div className={cn(
        "flex items-center gap-2 px-3 py-2 text-sm font-semibold",
        framework === 'kewpa' && "text-blue-700",
        framework === 'kewps' && "text-green-700", 
        framework === 'infot' && "text-amber-700",
        !framework && "text-gray-900"
      )}>
        {icon}
        <span>{title}</span>
      </div>
      <div className="space-y-1">
        {items.map((item) => (
          <Link key={item.path} href={item.path}>
            <Button
              variant={isActive(item.path) ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-auto py-3 px-3 text-left",
                isActive(item.path) && "itras-nav-active",
                !isActive(item.path) && "itras-nav-item",
                item.framework === 'kewpa' && "hover:bg-blue-50",
                item.framework === 'kewps' && "hover:bg-green-50",
                item.framework === 'infot' && "hover:bg-amber-50"
              )}
            >
              <div className={cn(
                "p-2 rounded-lg",
                item.framework === 'kewpa' && "bg-blue-100 text-blue-600",
                item.framework === 'kewps' && "bg-green-100 text-green-600",
                item.framework === 'infot' && "bg-amber-100 text-amber-600",
                !item.framework && "bg-gray-100 text-gray-600"
              )}>
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm truncate">{item.title}</div>
                  {item.badge && (
                    <ModernBadge variant={item.badgeVariant} size="sm">
                      {item.badge}
                    </ModernBadge>
                  )}
                </div>
                {item.subtitle && (
                  <div className="text-xs text-muted-foreground truncate">{item.subtitle}</div>
                )}
              </div>
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Enhanced Header */}
      <header className="itras-gradient-header text-white shadow-lg sticky top-0 z-50 compliance-indicator">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-white/10 lg:hidden"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-xl">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-bold text-lg">Info-T (JPVPK)</h1>
                <p className="text-xs text-blue-100">Malaysian Government Asset & Store Management</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ModernBadge variant="kewpa" size="sm">KEW.PA</ModernBadge>
            <ModernBadge variant="kewps" size="sm">KEW.PS</ModernBadge>
            <ModernBadge variant="infot" size="sm">Info-T</ModernBadge>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchOpen(true)}
              className="text-white hover:bg-white/10 hidden md:flex items-center gap-2"
            >
              <Search className="h-4 w-4" />
              <span className="text-sm">Search</span>
              <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border bg-white/20 px-1.5 font-mono text-xs text-white">
                <Command className="h-3 w-3" />K
              </kbd>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="text-white hover:bg-white/10"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 relative"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Enhanced Sidebar */}
        <aside className={cn(
          "fixed inset-y-0 left-0 z-40 w-80 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "top-[73px] lg:top-0"
        )}>
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-6">
              {/* Quick Stats */}
              <ModernCard variant="glass" className="p-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-blue-600">127</div>
                    <div className="text-xs text-gray-600">Assets</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-green-600">89</div>
                    <div className="text-xs text-gray-600">Store Items</div>
                  </div>
                </div>
              </ModernCard>

              {/* Navigation Sections */}
              <NavigationSection 
                title="General" 
                items={generalNavigation} 
                icon={<Home className="h-4 w-4" />}
                framework="general"
              />
              
              <NavigationSection 
                title="KEW.PA - Asset Management" 
                items={kewpaNavigation} 
                icon={<Clipboard className="h-4 w-4" />}
                framework="kewpa"
              />
              
              <NavigationSection 
                title="KEW.PS - Store Management" 
                items={kewpsNavigation} 
                icon={<Package className="h-4 w-4" />}
                framework="kewps"
              />
              
              <NavigationSection 
                title="System Administration" 
                items={supportNavigation} 
                icon={<Settings className="h-4 w-4" />}
                framework="general"
              />
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200">
              <ModernCard variant="kewpa" className="p-3 text-center">
                <div className="text-xs text-blue-700 font-medium">
                  Malaysian Government Compliance
                </div>
                <div className="text-xs text-blue-600 mt-1">
                  TPA & TPS Certified System
                </div>
              </ModernCard>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}