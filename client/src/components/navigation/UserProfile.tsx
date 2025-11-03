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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Settings,
  LogOut,
  Shield,
  UserCheck,
  Building,
  Clock,
  HelpCircle
} from "lucide-react";

export function UserProfile() {
  const { user, logout } = useAuth();
  
  if (!user) return null;

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleBadgeColor = (role: string) => {
    const colors = {
      admin: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      manager: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      staff: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      visitor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    };
    return colors[role as keyof typeof colors] || colors.visitor;
  };

  const getRoleDisplayName = (role: string) => {
    const names = {
      admin: "System Administrator",
      manager: "Department Manager",
      staff: "Staff Member",
      visitor: "Visitor"
    };
    return names[role as keyof typeof names] || "User";
  };

  const getRoleIcon = (role: string) => {
    const icons = {
      admin: Shield,
      manager: UserCheck,
      staff: User,
      visitor: User
    };
    const IconComponent = icons[role as keyof typeof icons] || User;
    return <IconComponent className="h-4 w-4" />;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-10 w-10 rounded-full p-0">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatarUrl} alt={user.username} />
            <AvatarFallback className="bg-primary text-primary-foreground text-sm">
              {getUserInitials(user.username)}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-64">
        {/* User Info Header */}
        <DropdownMenuLabel className="p-4">
          <div className="flex items-start space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatarUrl} alt={user.username} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {getUserInitials(user.username)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">
                {user.username}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {user.email || "No email provided"}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={getRoleBadgeColor(user.role)} variant="secondary">
                  <div className="flex items-center gap-1">
                    {getRoleIcon(user.role)}
                    <span className="text-xs">
                      {getRoleDisplayName(user.role)}
                    </span>
                  </div>
                </Badge>
              </div>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Session Info */}
        <div className="px-4 py-2 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2 mb-1">
            <Building className="h-3 w-3" />
            <span>Department: {user.department || "Not assigned"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            <span>Session: Active</span>
          </div>
        </div>

        <DropdownMenuSeparator />

        {/* Profile Actions */}
        <DropdownMenuItem className="cursor-pointer">
          <User className="h-4 w-4 mr-3" />
          <span>Profile Settings</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer">
          <Settings className="h-4 w-4 mr-3" />
          <span>Account Settings</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer">
          <HelpCircle className="h-4 w-4 mr-3" />
          <span>Help & Support</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Logout */}
        <DropdownMenuItem 
          className="cursor-pointer text-red-600 dark:text-red-400 focus:text-red-700 focus:bg-red-50 dark:focus:bg-red-900"
          onClick={logout}
        >
          <LogOut className="h-4 w-4 mr-3" />
          <span>Log Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}