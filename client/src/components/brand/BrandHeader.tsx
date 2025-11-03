import { Building2, Shield, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandHeaderProps {
  className?: string;
  showTagline?: boolean;
  variant?: "full" | "compact" | "minimal";
}

export function BrandHeader({ className, showTagline = true, variant = "full" }: BrandHeaderProps) {
  const logoSize = variant === "minimal" ? "h-8 w-8" : variant === "compact" ? "h-10 w-10" : "h-12 w-12";
  const textSize = variant === "minimal" ? "text-lg" : variant === "compact" ? "text-xl" : "text-2xl";

  return (
    <div className={cn("flex items-center space-x-3", className)}>
      {/* Logo */}
      <div className="relative">
        <div className={cn(
          "rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 p-2 shadow-lg",
          logoSize
        )}>
          <Building2 className="h-full w-full text-white" />
        </div>
        <div className="absolute -top-1 -right-1">
          <Shield className="h-4 w-4 text-yellow-500 fill-current" />
        </div>
      </div>

      {/* Brand Name */}
      <div className="flex flex-col">
        <div className="flex items-center space-x-2">
          <h1 className={cn(
            "font-bold bg-gradient-to-r from-blue-700 to-emerald-700 bg-clip-text text-transparent",
            textSize
          )}>
            G-VET ASSET & iSTOR SYSTEM
          </h1>
          <div className="flex items-center space-x-1">
            <Star className="h-3 w-3 text-yellow-500 fill-current" />
            <span className="text-xs font-medium text-gray-600">Gov</span>
          </div>
        </div>

        {showTagline && variant !== "minimal" && (
          <p className={cn(
            "text-gray-600 font-medium",
            variant === "compact" ? "text-xs" : "text-sm"
          )}>
            KEW.PA Asset Management & KEW.PS Store Operations
          </p>
        )}

        {showTagline && variant === "full" && (
          <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span>KEW.PA Asset Framework</span>
            </span>
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span>KEW.PS Store Framework</span>
            </span>
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
              <span>G-VET Certified</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function BrandLogo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12"
  };

  return (
    <div className={cn("relative", className)}>
      <div className={cn(
        "rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 p-2 shadow-lg",
        sizeClasses[size]
      )}>
        <Building2 className="h-full w-full text-white" />
      </div>
      <div className="absolute -top-1 -right-1">
        <Shield className="h-4 w-4 text-yellow-500 fill-current" />
      </div>
    </div>
  );
}