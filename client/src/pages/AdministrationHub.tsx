import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/tables/DataTable";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { ModernButton } from "@/components/shared/ModernButton";
import { CustomPageBuilder } from "@/components/admin/CustomPageBuilder";
import { AddOnManager } from "@/components/admin/AddOnManager";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Users, 
  Settings, 
  Shield, 
  Database, 
  Monitor, 
  Zap, 
  Palette, 
  Activity, 
  Eye, 
  Lock, 
  Key, 
  Bell, 
  Globe, 
  FileText, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  CheckCircle,
  AlertTriangle,
  Building2,
  UserPlus,
  UserCheck,
  UserX
} from "lucide-react";

interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  role: string;
  permissions: string;
  isActive: boolean;
  lastLogin: string;
  createdAt: string;
}

interface SystemSetting {
  id: string;
  category: string;
  name: string;
  value: string;
  description: string;
  type: "text" | "number" | "boolean" | "select";
  options?: string[];
}

export default function AdministrationHub() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const queryClient = useQueryClient();

  // Check if user has admin access
  const isAdmin = user?.role === "admin";

  // Fetch users
  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ["/api/users"],
    queryFn: () => apiRequest("/api/users"),
    enabled: isAdmin
  });

  // System settings mock data
  const [systemSettings, setSystemSettings] = useState<SystemSetting[]>([
    {
      id: "site_name",
      category: "General",
      name: "Site Name",
      value: "Info-T (JPVPK)",
      description: "System display name",
      type: "text"
    },
    {
      id: "session_timeout",
      category: "Security",
      name: "Session Timeout",
      value: "30",
      description: "Session timeout in minutes",
      type: "number"
    },
    {
      id: "enable_2fa",
      category: "Security",
      name: "Enable 2FA",
      value: "false",
      description: "Require two-factor authentication",
      type: "boolean"
    },
    {
      id: "backup_frequency",
      category: "System",
      name: "Backup Frequency",
      value: "daily",
      description: "Automatic backup frequency",
      type: "select",
      options: ["hourly", "daily", "weekly", "monthly"]
    }
  ]);

  // Update user status mutation
  const updateUserStatusMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) => 
      apiRequest(`/api/users/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ isActive })
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
    }
  });

  // Update user role mutation
  const updateUserRoleMutation = useMutation({
    mutationFn: ({ id, role, permissions }: { id: number; role: string; permissions: string }) => 
      apiRequest(`/api/users/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role, permissions })
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
    }
  });

  const handleUserStatusToggle = (userId: number, currentStatus: boolean) => {
    updateUserStatusMutation.mutate({ id: userId, isActive: !currentStatus });
  };

  const handleRoleChange = (userId: number, newRole: string) => {
    const permissions = getRolePermissions(newRole);
    updateUserRoleMutation.mutate({ id: userId, role: newRole, permissions });
  };

  const getRolePermissions = (role: string) => {
    switch (role) {
      case "admin": return "all";
      case "manager": return "read,write,approve";
      case "staff": return "read,write";
      case "visitor": return "read";
      default: return "read";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin": return "text-red-600 bg-red-50 border-red-200";
      case "manager": return "text-blue-600 bg-blue-50 border-blue-200";
      case "staff": return "text-green-600 bg-green-50 border-green-200";
      case "visitor": return "text-gray-600 bg-gray-50 border-gray-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const userColumns = [
    {
      accessorKey: "name",
      header: "User",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium">{row.getValue("name")}</div>
          <div className="text-sm text-gray-500">{row.original.email}</div>
        </div>
      )
    },
    {
      accessorKey: "username",
      header: "Username",
      cell: ({ row }: any) => (
        <span className="font-mono text-sm">{row.getValue("username")}</span>
      )
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }: any) => (
        <Badge className={getRoleColor(row.getValue("role"))} size="sm">
          {row.getValue("role")}
        </Badge>
      )
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            row.getValue("isActive") ? 'bg-green-500' : 'bg-red-500'
          }`} />
          <span className="text-sm">
            {row.getValue("isActive") ? 'Active' : 'Inactive'}
          </span>
        </div>
      )
    },
    {
      accessorKey: "lastLogin",
      header: "Last Login",
      cell: ({ row }: any) => (
        <span className="text-sm">{row.getValue("lastLogin") || "Never"}</span>
      )
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleUserStatusToggle(row.original.id, row.original.isActive)}
          >
            {row.original.isActive ? <UserX className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setSelectedUser(row.original)}>
            <Edit className="h-3 w-3" />
          </Button>
        </div>
      )
    }
  ];

  if (!isAdmin) {
    return (
      <div className="space-y-6">
        <ModernHeader
          title="Access Restricted"
          subtitle="Administrator privileges required to access this section"
          badges={[
            { text: "Access Denied", variant: "destructive" }
          ]}
        />
        
        <ModernCard>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-600" />
              Administrator Access Required
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
              <p className="text-gray-600">
                You need administrator privileges to access the administration hub.
                Please contact your system administrator for assistance.
              </p>
            </div>
          </CardContent>
        </ModernCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Administration Hub"
        subtitle="System administration, user management, and IT tools"
        badges={[
          { text: "Administrator", variant: "destructive" },
          { text: `${users?.length || 0} Users`, variant: "secondary" },
          { text: "Full Access", variant: "success" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-9">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="settings">System Settings</TabsTrigger>
          <TabsTrigger value="security">Security Center</TabsTrigger>
          <TabsTrigger value="monitoring">System Health</TabsTrigger>
          <TabsTrigger value="workspace">Workspace</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="custom-pages">Custom Pages</TabsTrigger>
          <TabsTrigger value="addons">Add-ons</TabsTrigger>
        </TabsList>

        {/* Administration Overview */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-600" />
                  Total Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{users?.length || 0}</div>
                <p className="text-xs text-gray-500">Registered users</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Activity className="h-4 w-4 text-green-600" />
                  Active Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {users?.filter((u: User) => u.isActive).length || 0}
                </div>
                <p className="text-xs text-gray-500">Currently online</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Shield className="h-4 w-4 text-amber-600" />
                  Security Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">87%</div>
                <p className="text-xs text-gray-500">System security</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Database className="h-4 w-4 text-purple-600" />
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">98%</div>
                <p className="text-xs text-gray-500">All systems operational</p>
              </CardContent>
            </ModernCard>
          </div>

          {/* Quick Admin Actions */}
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Quick Administrative Actions
              </CardTitle>
              <CardDescription>Common administrative tasks and operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Add User", description: "Create new user account", icon: <UserPlus className="h-5 w-5" />, action: "users" },
                  { title: "System Settings", description: "Configure system parameters", icon: <Settings className="h-5 w-5" />, action: "settings" },
                  { title: "Security Audit", description: "Review security logs", icon: <Shield className="h-5 w-5" />, action: "security" },
                  { title: "System Monitor", description: "Check system health", icon: <Monitor className="h-5 w-5" />, action: "monitoring" },
                  { title: "Backup System", description: "Create system backup", icon: <Database className="h-5 w-5" />, action: "backup" },
                  { title: "User Permissions", description: "Manage user access", icon: <Key className="h-5 w-5" />, action: "users" },
                  { title: "Feature Toggles", description: "Enable/disable features", icon: <Zap className="h-5 w-5" />, action: "features" },
                  { title: "Workspace Config", description: "Customize interface", icon: <Palette className="h-5 w-5" />, action: "workspace" }
                ].map((action, index) => (
                  <div 
                    key={index} 
                    className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setActiveTab(action.action)}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        {action.icon}
                      </div>
                    </div>
                    <h4 className="font-medium text-sm">{action.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{action.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>

          {/* System Status */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Recent Admin Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { action: "User role updated", user: "System Admin", time: "5 min ago", type: "user" },
                    { action: "Security scan completed", user: "Automated", time: "1 hour ago", type: "security" },
                    { action: "System backup created", user: "System", time: "2 hours ago", type: "system" },
                    { action: "Feature toggle changed", user: "Admin User", time: "3 hours ago", type: "feature" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'user' ? 'bg-blue-500' :
                        activity.type === 'security' ? 'bg-red-500' :
                        activity.type === 'system' ? 'bg-green-500' : 'bg-amber-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-gray-500">by {activity.user} • {activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: "warning", message: "Disk space usage at 85%", time: "2 hours ago" },
                    { type: "info", message: "Weekly backup completed successfully", time: "1 day ago" },
                    { type: "success", message: "Security update applied", time: "2 days ago" }
                  ].map((alert, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className={`w-2 h-2 rounded-full ${
                        alert.type === 'warning' ? 'bg-amber-500' :
                        alert.type === 'info' ? 'bg-blue-500' : 'bg-green-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm">{alert.message}</p>
                        <p className="text-xs text-gray-500">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* User Management */}
        <TabsContent value="users" className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Search users..." className="pl-10 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                  <SelectItem value="visitor">Visitor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <ModernButton>
              <UserPlus className="h-4 w-4 mr-2" />
              Add User
            </ModernButton>
          </div>

          <ModernCard>
            <CardContent>
              <DataTable
                columns={userColumns}
                data={users || []}
                isLoading={usersLoading}
              />
            </CardContent>
          </ModernCard>

          {/* User Role Editor Modal */}
          {selectedUser && (
            <ModernCard>
              <CardHeader>
                <CardTitle>Edit User: {selectedUser.name}</CardTitle>
                <CardDescription>Update user role and permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Select 
                      value={selectedUser.role} 
                      onValueChange={(value) => handleRoleChange(selectedUser.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Administrator</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="staff">Staff</SelectItem>
                        <SelectItem value="visitor">Visitor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={selectedUser.isActive}
                      onCheckedChange={(checked) => handleUserStatusToggle(selectedUser.id, !checked)}
                    />
                    <Label>Active User</Label>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={() => setSelectedUser(null)}>Close</Button>
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          )}
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="settings" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                System Configuration
              </CardTitle>
              <CardDescription>Configure system-wide settings and parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {systemSettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{setting.name}</h4>
                      <p className="text-sm text-gray-500">{setting.description}</p>
                      <Badge variant="outline" size="sm">{setting.category}</Badge>
                    </div>
                    <div className="w-48">
                      {setting.type === "boolean" ? (
                        <Switch checked={setting.value === "true"} />
                      ) : setting.type === "select" ? (
                        <Select value={setting.value}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {setting.options?.map((option) => (
                              <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Input 
                          type={setting.type === "number" ? "number" : "text"} 
                          value={setting.value} 
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Security Center */}
        <TabsContent value="security" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Center
              </CardTitle>
              <CardDescription>Monitor security events and manage policies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900">Security Overview</h4>
                <p className="text-sm text-blue-700 mt-2">
                  System security is operating normally. No critical alerts detected.
                </p>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* System Health Monitoring */}
        <TabsContent value="monitoring" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                System Health Monitor
              </CardTitle>
              <CardDescription>Real-time system performance and status monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-900">System Status</h4>
                <p className="text-sm text-green-700 mt-2">
                  All systems operational. Performance metrics within normal parameters.
                </p>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Workspace Customization */}
        <TabsContent value="workspace" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Workspace Customization
              </CardTitle>
              <CardDescription>Customize the interface layout, themes, and components</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="font-medium text-purple-900">Workspace Configuration</h4>
                <p className="text-sm text-purple-700 mt-2">
                  Customize themes, layouts, and interface components for optimal user experience.
                </p>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Feature Management */}
        <TabsContent value="features" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Feature Management
              </CardTitle>
              <CardDescription>Enable/disable system features and integrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <h4 className="font-medium text-amber-900">Feature Toggles</h4>
                <p className="text-sm text-amber-700 mt-2">
                  Manage system features, marketplace integrations, and development tools.
                </p>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Custom Page Builder */}
        <TabsContent value="custom-pages" className="space-y-6">
          <CustomPageBuilder />
        </TabsContent>

        {/* Add-on Manager */}
        <TabsContent value="addons" className="space-y-6">
          <AddOnManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}