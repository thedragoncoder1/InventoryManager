import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  Building2,
  FileText,
  Search,
  Shield,
  Settings,
  BarChart3,
  Users,
  ClipboardCheck,
  Truck,
  Wrench,
  Archive,
  FileBarChart,
  Scan,
  Globe,
  Eye,
  UserCog,
  HelpCircle,
  Workflow // Import Workflow icon
} from "lucide-react";
import { ThemeToggle } from '../ui/theme-toggle';

// Assume BrandHeader component exists and accepts variant and showTagline props
// For example:
// const BrandHeader = ({ variant, showTagline }: { variant: string; showTagline: boolean }) => (
//   <div className="flex items-center">
//     <h1 className={`text-xl font-bold ${variant === 'compact' ? 'text-gray-900 dark:text-gray-100' : 'text-primary dark:text-primary-foreground'}`}>
//       G-VET ASSET & iSTOR SYSTEM (KEW.PAS AND KEW.PS)
//     </h1>
//     {showTagline && <p className="text-sm text-gray-600 dark:text-gray-300 ml-2">Your reliable asset and store management solution</p>}
//   </div>
// );

interface NavItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  badge?: string;
  badgeColor?: "blue" | "green" | "red" | "yellow";
  requiredRole?: string[];
  requiredPermission?: string;
  section?: string;
}

const navigationItems: NavItem[] = [
  // Dashboard Section
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/",
    section: "main"
  },

  // Asset Management (KEW.PA) Section
  {
    icon: Building2,
    label: "Asset Management",
    href: "/assets",
    section: "kewpa",
    badge: "KEW.PA"
  },
  {
    icon: ClipboardCheck,
    label: "Asset Registration",
    href: "/asset-registration-kewpa",
    section: "kewpa",
    requiredPermission: "write"
  },
  {
    icon: Search,
    label: "Asset Search",
    href: "/asset-search",
    section: "kewpa"
  },
  {
    icon: FileText,
    label: "Asset Inspection",
    href: "/asset-inspection",
    section: "kewpa",
    requiredRole: ["admin", "manager"]
  },
  {
    icon: Wrench,
    label: "Asset Maintenance",
    href: "/asset-maintenance",
    section: "kewpa",
    requiredRole: ["admin", "manager"]
  },
  {
    icon: Shield,
    label: "Asset Verification",
    href: "/asset-verification",
    section: "kewpa",
    requiredRole: ["admin", "manager"]
  },
  {
    icon: Truck,
    label: "Asset Movement",
    href: "/asset-movement",
    section: "kewpa",
    requiredRole: ["admin", "manager", "staff"]
  },

  // Store Management (KEW.PS) Section
  {
    icon: Package,
    label: "Store Management",
    href: "/store-management-kewps",
    section: "kewps",
    badge: "KEW.PS"
  },
  {
    icon: BarChart3,
    label: "Inventory",
    href: "/inventory",
    section: "kewps"
  },

  // Supplier Management
  {
    icon: Building2,
    label: "Suppliers",
    href: "/suppliers",
    section: "main"
  },

  // Form Management Section
  {
    icon: FileText,
    label: "Form Templates",
    href: "/form-templates",
    section: "forms",
    description: "KEW.PA and KEW.PS form templates"
  },
  {
    icon: Workflow,
    label: "Form Workflow",
    href: "/form-workflow",
    section: "forms",
    description: "Approval workflows and tracking"
  },
  {
    icon: Globe,
    label: "Forms & Integration",
    href: "/forms-integration",
    section: "forms",
    badge: "NEW",
    badgeColor: "green",
    description: "System integration and compliance"
  },

  // Info-T Integration
  // Removed Info-T Integration as Forms & Integration covers similar aspects
  // {
  //   icon: Globe,
  //   label: "Info-T Integration",
  //   href: "/info-t-integration",
  //   section: "integration",
  //   badge: "NEW",
  //   badgeColor: "green"
  // },

  // Admin Section
  {
    icon: Users,
    label: "User Management",
    href: "/admin-control",
    section: "admin",
    requiredRole: ["admin"]
  },
  {
    icon: Settings,
    label: "System Settings",
    href: "/system-settings",
    section: "admin",
    requiredRole: ["admin"]
  },
  {
    icon: BarChart3,
    label: "Reports & Analytics",
    href: "/reports",
    section: "admin",
    requiredRole: ["admin", "manager"]
  },

  // Help & Support
  {
    icon: HelpCircle,
    label: "Help & Support",
    href: "/help",
    section: "support"
  }
];

export function MainNavigation() {
  const [location] = useLocation();
  const { user, hasPermission } = useAuth();

  const canAccessItem = (item: NavItem) => {
    // Check role requirements
    if (item.requiredRole && (!user || !item.requiredRole.includes(user.role))) {
      return false;
    }

    // Check permission requirements
    if (item.requiredPermission && !hasPermission(item.requiredPermission)) {
      return false;
    }

    return true;
  };

  const getSectionLabel = (section: string) => {
    const labels = {
      main: "Main Navigation",
      kewpa: "KEW.PA - Asset Management",
      kewps: "KEW.PS - Store Management",
      forms: "Forms Management", // Updated section label
      integration: "System Integration",
      admin: "Administration",
      support: "Help & Support"
    };
    return labels[section as keyof typeof labels] || section;
  };

  const getSectionIcon = (section: string) => {
    const icons = {
      main: LayoutDashboard,
      kewpa: Building2,
      kewps: Package,
      forms: FileText, // Updated icon for forms section
      integration: Globe,
      admin: Shield,
      support: HelpCircle
    };
    const IconComponent = icons[section as keyof typeof icons] || LayoutDashboard;
    return <IconComponent className="h-4 w-4" />;
  };

  // Group items by section
  const groupedItems = navigationItems.reduce((groups, item) => {
    const section = item.section || "main";
    if (!groups[section]) {
      groups[section] = [];
    }
    groups[section].push(item);
    return groups;
  }, {} as Record<string, NavItem[]>);

  const getBadgeStyles = (color?: string) => {
    const styles = {
      blue: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      green: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      red: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      yellow: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    };
    return styles[color as keyof typeof styles] || styles.blue;
  };

  return (
    <div className="space-y-6">
      {/* This is where the BrandHeader would typically be placed in a layout component */}
      {/* For demonstration, assuming a placeholder for BrandHeader in a relevant section */}
      {/* If this component is the primary navigation, the BrandHeader might be in a parent layout */}
      {/* Example: <BrandHeader variant="compact" showTagline={true} /> */}
      {Object.entries(groupedItems).map(([section, items]) => {
        // Filter accessible items
        const accessibleItems = items.filter(canAccessItem);

        if (accessibleItems.length === 0) return null;

        return (
          <div key={section}>
            {/* Section Header */}
            <div className="flex items-center gap-2 px-2 mb-3">
              {getSectionIcon(section)}
              <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                {getSectionLabel(section)}
              </h3>
            </div>

            {/* Section Items */}
            <div className="space-y-1">
              {accessibleItems.map((item) => {
                const isActive = location === item.href ||
                  (item.href !== "/" && location.startsWith(item.href));

                return (
                  <Button
                    key={item.href}
                    variant={isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start h-10 px-3",
                      isActive && "bg-primary/10 text-primary font-medium border-r-2 border-primary"
                    )}
                    onClick={() => window.location.href = item.href}
                  >
                    <item.icon className="h-4 w-4 mr-3 flex-shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className={cn(
                        "ml-2 px-2 py-0.5 text-xs font-medium rounded-full",
                        getBadgeStyles(item.badgeColor)
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </Button>
                );
              })}
            </div>
          </div>
        );
      })}
      {/* Theme Toggle */}
      <div className="px-2 mt-6">
        <ThemeToggle variant="premium" showLabel={false} />
      </div>
    </div>
  );
}