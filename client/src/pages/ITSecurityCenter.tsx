import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { 
  Shield, 
  Lock, 
  Unlock, 
  Key, 
  Eye, 
  EyeOff, 
  AlertTriangle, 
  CheckCircle, 
  Users, 
  Activity, 
  Clock, 
  Globe, 
  Database, 
  FileText, 
  Download,
  Upload,
  Scan,
  Zap,
  Settings,
  Bell
} from "lucide-react";

interface SecurityEvent {
  id: string;
  type: 'login' | 'failed_login' | 'permission_change' | 'security_scan' | 'data_access';
  user: string;
  action: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'resolved' | 'investigating' | 'open';
}

interface SecurityPolicy {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  severity: 'low' | 'medium' | 'high';
  lastUpdated: string;
}

export default function ITSecurityCenter() {
  const [activeTab, setActiveTab] = useState("overview");
  
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>([
    {
      id: "1",
      type: "failed_login",
      user: "external_user",
      action: "Multiple failed login attempts from IP 192.168.1.100",
      timestamp: "2025-07-07 23:15:32",
      severity: "high",
      status: "investigating"
    },
    {
      id: "2",
      type: "permission_change",
      user: "admin@company.com",
      action: "User role changed from Staff to Manager",
      timestamp: "2025-07-07 22:45:15",
      severity: "medium",
      status: "resolved"
    },
    {
      id: "3",
      type: "data_access",
      user: "user@company.com",
      action: "Bulk data export of asset records",
      timestamp: "2025-07-07 21:30:00",
      severity: "medium",
      status: "open"
    },
    {
      id: "4",
      type: "security_scan",
      user: "system",
      action: "Automated security scan completed - 2 vulnerabilities found",
      timestamp: "2025-07-07 20:00:00",
      severity: "high",
      status: "open"
    }
  ]);

  const [securityPolicies, setSecurityPolicies] = useState<SecurityPolicy[]>([
    {
      id: "password_policy",
      name: "Password Policy",
      description: "Enforce strong password requirements and rotation",
      enabled: true,
      severity: "high",
      lastUpdated: "2025-07-01"
    },
    {
      id: "session_timeout",
      name: "Session Timeout",
      description: "Automatic logout after 30 minutes of inactivity",
      enabled: true,
      severity: "medium",
      lastUpdated: "2025-07-01"
    },
    {
      id: "2fa_enforcement",
      name: "Two-Factor Authentication",
      description: "Require 2FA for all administrative accounts",
      enabled: false,
      severity: "high",
      lastUpdated: "2025-06-15"
    },
    {
      id: "api_rate_limiting",
      name: "API Rate Limiting",
      description: "Prevent API abuse with request rate limits",
      enabled: true,
      severity: "medium",
      lastUpdated: "2025-07-01"
    },
    {
      id: "audit_logging",
      name: "Audit Logging",
      description: "Log all user actions and system events",
      enabled: true,
      severity: "high",
      lastUpdated: "2025-07-01"
    }
  ]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-700 bg-red-100 border-red-200';
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-50 border-green-200';
      case 'investigating': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'open': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const togglePolicy = (id: string) => {
    setSecurityPolicies(prev => prev.map(policy => 
      policy.id === id ? { ...policy, enabled: !policy.enabled } : policy
    ));
  };

  const criticalEvents = securityEvents.filter(e => e.severity === 'critical' || e.severity === 'high').length;
  const openEvents = securityEvents.filter(e => e.status === 'open').length;
  const enabledPolicies = securityPolicies.filter(p => p.enabled).length;

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Security Center"
        subtitle="Monitor security events, manage policies, and maintain system security"
        badges={[
          { text: "IT Security", variant: "warning" },
          { text: `${criticalEvents} Critical`, variant: criticalEvents > 0 ? "destructive" : "success" },
          { text: `${openEvents} Open`, variant: openEvents > 0 ? "warning" : "success" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="events">Security Events</TabsTrigger>
          <TabsTrigger value="policies">Policies</TabsTrigger>
          <TabsTrigger value="users">User Access</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        {/* Security Overview */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Shield className="h-4 w-4 text-green-600" />
                  Security Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">87%</div>
                <p className="text-xs text-gray-500">Good security posture</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  Critical Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{criticalEvents}</div>
                <p className="text-xs text-gray-500">Require immediate attention</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Eye className="h-4 w-4 text-blue-600" />
                  Active Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">24</div>
                <p className="text-xs text-gray-500">Users currently online</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Lock className="h-4 w-4 text-green-600" />
                  Policies Active
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{enabledPolicies}/{securityPolicies.length}</div>
                <p className="text-xs text-gray-500">Security policies enabled</p>
              </CardContent>
            </ModernCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Recent Security Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {securityEvents.slice(0, 5).map((event) => (
                    <div key={event.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className={`w-2 h-2 rounded-full ${
                        event.severity === 'critical' ? 'bg-red-600' :
                        event.severity === 'high' ? 'bg-red-500' :
                        event.severity === 'medium' ? 'bg-amber-500' : 'bg-green-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{event.action}</p>
                        <p className="text-xs text-gray-500">by {event.user} • {event.timestamp}</p>
                      </div>
                      <Badge className={getSeverityColor(event.severity)} size="sm">
                        {event.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="h-5 w-5" />
                  Security Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Shield className="h-6 w-6 mb-2" />
                    <span>Security Scan</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Key className="h-6 w-6 mb-2" />
                    <span>Password Audit</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Users className="h-6 w-6 mb-2" />
                    <span>Access Review</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <FileText className="h-6 w-6 mb-2" />
                    <span>Compliance Report</span>
                  </Button>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* Security Events */}
        <TabsContent value="events" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Security Events
                  </CardTitle>
                  <CardDescription>Monitor and investigate security incidents</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        event.severity === 'critical' ? 'bg-red-600' :
                        event.severity === 'high' ? 'bg-red-500' :
                        event.severity === 'medium' ? 'bg-amber-500' : 'bg-green-500'
                      }`} />
                      <div>
                        <h4 className="font-medium">{event.action}</h4>
                        <p className="text-sm text-gray-500">
                          {event.user} • {event.timestamp}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(event.severity)} size="sm">
                        {event.severity}
                      </Badge>
                      <Badge className={getStatusColor(event.status)} size="sm">
                        {event.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Security Policies */}
        <TabsContent value="policies" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Security Policies
                  </CardTitle>
                  <CardDescription>Configure and manage security policies</CardDescription>
                </div>
                <Button>
                  <Settings className="h-4 w-4 mr-2" />
                  New Policy
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityPolicies.map((policy) => (
                  <div key={policy.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        policy.enabled ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                      <div>
                        <h4 className="font-medium">{policy.name}</h4>
                        <p className="text-sm text-gray-500">{policy.description}</p>
                        <p className="text-xs text-gray-400">Last updated: {policy.lastUpdated}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getSeverityColor(policy.severity)} size="sm">
                        {policy.severity}
                      </Badge>
                      <Switch
                        checked={policy.enabled}
                        onCheckedChange={() => togglePolicy(policy.id)}
                      />
                      <Button variant="outline" size="sm">
                        <Settings className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* User Access */}
        <TabsContent value="users" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Access Management
              </CardTitle>
              <CardDescription>Monitor user permissions and access patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Ahmad Ali", role: "Admin", lastLogin: "5 min ago", status: "online", sessions: 2 },
                  { name: "Siti Nurhaliza", role: "Manager", lastLogin: "1 hour ago", status: "online", sessions: 1 },
                  { name: "Muhammad Farid", role: "Staff", lastLogin: "2 hours ago", status: "offline", sessions: 0 },
                  { name: "Fatimah Hassan", role: "Visitor", lastLogin: "1 day ago", status: "offline", sessions: 0 }
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        user.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                      <div>
                        <h4 className="font-medium">{user.name}</h4>
                        <p className="text-sm text-gray-500">
                          {user.role} • Last login: {user.lastLogin}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">{user.sessions} sessions</span>
                      <Badge className={user.status === 'online' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                        {user.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Audit Logs */}
        <TabsContent value="audit" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Audit Logs
                  </CardTitle>
                  <CardDescription>Complete audit trail of system activities</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export Logs
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { action: "User login", user: "admin@company.com", timestamp: "2025-07-07 23:15:32", ip: "192.168.1.100" },
                  { action: "Asset created", user: "staff@company.com", timestamp: "2025-07-07 23:10:15", ip: "192.168.1.101" },
                  { action: "Permission modified", user: "admin@company.com", timestamp: "2025-07-07 22:45:30", ip: "192.168.1.100" },
                  { action: "Report generated", user: "manager@company.com", timestamp: "2025-07-07 22:30:45", ip: "192.168.1.102" },
                  { action: "Database backup", user: "system", timestamp: "2025-07-07 22:00:00", ip: "localhost" }
                ].map((log, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg text-sm">
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="font-medium">{log.action}</span>
                        <span className="text-gray-500"> by {log.user}</span>
                      </div>
                    </div>
                    <div className="text-gray-500">
                      {log.timestamp} • {log.ip}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}