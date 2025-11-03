import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLocation } from "wouter";
import {
  Plus,
  FileText,
  Package,
  Building2,
  Scan,
  Download,
  Upload,
  ClipboardList,
  Search,
  Zap
} from "lucide-react";

export function QuickActions() {
  const { user, hasPermission } = useAuth();
  const [, setLocation] = useLocation();

  const quickActions = [
    // Asset Management Quick Actions
    {
      icon: Building2,
      label: "Register New Asset",
      description: "Add new asset (KEW.PA-2/3)",
      href: "/asset-registration-kewpa",
      requiredPermission: "write",
      category: "asset"
    },
    {
      icon: ClipboardList,
      label: "Asset Inspection",
      description: "Conduct asset inspection",
      href: "/asset-inspection",
      requiredRole: ["admin", "manager"],
      category: "asset"
    },
    
    // Store Management Quick Actions
    {
      icon: Package,
      label: "Store Management",
      description: "Manage store operations",
      href: "/store-management-kewps",
      category: "store"
    },
    {
      icon: FileText,
      label: "Generate KEW.PS Forms",
      description: "Create store compliance forms",
      href: "/inventory",
      requiredPermission: "write",
      category: "store"
    },

    // Search & Reports
    {
      icon: Search,
      label: "Global Search",
      description: "Search across all systems",
      action: () => {
        // Trigger global search modal
        const event = new KeyboardEvent('keydown', {
          key: 'k',
          ctrlKey: true,
          bubbles: true
        });
        document.dispatchEvent(event);
      },
      category: "search"
    },
    {
      icon: Download,
      label: "Export Reports",
      description: "Download compliance reports",
      href: "/reports",
      requiredRole: ["admin", "manager"],
      category: "reports"
    },

    // Integration Actions
    {
      icon: Scan,
      label: "QR Code Scanner",
      description: "Scan asset/inventory QR codes",
      href: "/info-t-integration",
      category: "integration"
    }
  ];

  const canAccessAction = (action: any) => {
    // Check role requirements
    if (action.requiredRole && (!user || !action.requiredRole.includes(user.role))) {
      return false;
    }

    // Check permission requirements
    if (action.requiredPermission && !hasPermission(action.requiredPermission)) {
      return false;
    }

    return true;
  };

  const accessibleActions = quickActions.filter(canAccessAction);

  const handleActionClick = (action: any) => {
    if (action.action) {
      action.action();
    } else if (action.href) {
      setLocation(action.href);
    }
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      asset: Building2,
      store: Package,
      search: Search,
      reports: FileText,
      integration: Scan
    };
    const IconComponent = icons[category as keyof typeof icons] || Plus;
    return <IconComponent className="h-4 w-4" />;
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      asset: "Asset Management",
      store: "Store Management",
      search: "Search & Navigation",
      reports: "Reports & Analytics",
      integration: "System Integration"
    };
    return labels[category as keyof typeof labels] || category;
  };

  // Group actions by category
  const groupedActions = accessibleActions.reduce((groups, action) => {
    const category = action.category || "general";
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(action);
    return groups;
  }, {} as Record<string, any[]>);

  if (accessibleActions.length === 0) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="hidden sm:flex">
          <Zap className="h-4 w-4 mr-2" />
          Quick Actions
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Zap className="h-4 w-4" />
          Quick Actions
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator />

        {Object.entries(groupedActions).map(([category, actions]) => (
          <div key={category}>
            <DropdownMenuLabel className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
              {getCategoryIcon(category)}
              {getCategoryLabel(category)}
            </DropdownMenuLabel>
            
            {actions.map((action) => (
              <DropdownMenuItem
                key={action.label}
                className="cursor-pointer py-3"
                onClick={() => handleActionClick(action)}
              >
                <div className="flex items-start gap-3">
                  <action.icon className="h-4 w-4 mt-0.5 text-gray-500" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      {action.label}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {action.description}
                    </div>
                  </div>
                </div>
              </DropdownMenuItem>
            ))}
            
            <DropdownMenuSeparator />
          </div>
        ))}

        <div className="p-2 text-xs text-gray-500 dark:text-gray-400 text-center">
          Press <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">Ctrl+K</kbd> for global search
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}