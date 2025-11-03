
import React from "react";
import { Bell, Search, Settings, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Header() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getPageTitle = () => {
    const path = window.location.pathname;
    const titles: Record<string, string> = {
      "/": "Dashboard Overview",
      "/dashboard": "Dashboard Overview",
      "/kewpa-dashboard": "KEW.PA Asset Dashboard",
      "/kewps-dashboard": "KEW.PS Store Dashboard",
      "/assets": "Asset Management",
      "/asset-registration": "Asset Registration",
      "/asset-inspection": "Asset Inspection",
      "/asset-maintenance": "Asset Maintenance", 
      "/asset-movement": "Asset Movement",
      "/asset-search": "Asset Search",
      "/inventory": "Inventory Management",
      "/store-management": "Store Management",
      "/suppliers": "Supplier Management",
      "/admin": "Administration",
      "/visitor-dashboard": "Visitor Dashboard"
    };
    return titles[path] || "G-Vet Asset Management";
  };

  const getComplianceFramework = () => {
    const path = window.location.pathname;
    if (path.includes("kewpa") || path.includes("asset")) {
      return { framework: "KEW.PA", color: "bg-blue-500" };
    }
    if (path.includes("kewps") || path.includes("inventory") || path.includes("store")) {
      return { framework: "KEW.PS", color: "bg-green-500" };
    }
    return { framework: "UNIFIED", color: "bg-purple-500" };
  };

  const compliance = getComplianceFramework();

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/20 dark:border-slate-700/20 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left Section - Logo and Title */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                {getPageTitle()}
              </h1>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className={`${compliance.color} text-white text-xs`}>
                  {compliance.framework}
                </Badge>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Malaysian Government Compliance
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="search"
              placeholder="Search assets, inventory, or forms..."
              className="pl-10 bg-slate-100/50 dark:bg-slate-800/50 border-slate-200/50 dark:border-slate-700/50 focus:bg-white dark:focus:bg-slate-800"
            />
          </div>
        </div>

        {/* Right Section - Actions and User */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <ThemeToggle />
          
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-red-500 text-white">
              3
            </Badge>
          </Button>

          {/* Settings */}
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 pl-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/api/placeholder/32/32" alt={user?.fullName} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                    {user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-sm font-medium">{user?.fullName || 'User'}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                    {user?.role || 'staff'}
                  </p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Preferences
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600 dark:text-red-400">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Compliance Status Bar */}
      <div className="mt-3 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-4 text-slate-600 dark:text-slate-400">
          <span className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            System Online
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            KEW.PA Compliant
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            KEW.PS Compliant
          </span>
        </div>
        
        <div className="text-slate-500 dark:text-slate-400">
          Last Updated: {new Date().toLocaleDateString('en-MY', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
      </div>
    </header>
  );
}
