import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { 
  Activity, 
  Server, 
  Database, 
  Wifi, 
  HardDrive, 
  Cpu, 
  MemoryStick, 
  AlertTriangle, 
  CheckCircle, 
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Shield,
  Globe,
  Zap
} from "lucide-react";

interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  icon: React.ReactNode;
}

interface ServiceStatus {
  name: string;
  status: 'online' | 'offline' | 'maintenance';
  uptime: string;
  responseTime: number;
  lastCheck: string;
}

export default function ITSystemHealth() {
  const [metrics, setMetrics] = useState<SystemMetric[]>([
    { name: "CPU Usage", value: 45, unit: "%", status: "good", trend: "stable", icon: <Cpu className="h-4 w-4" /> },
    { name: "Memory Usage", value: 67, unit: "%", status: "warning", trend: "up", icon: <MemoryStick className="h-4 w-4" /> },
    { name: "Disk Usage", value: 23, unit: "%", status: "good", trend: "stable", icon: <HardDrive className="h-4 w-4" /> },
    { name: "Network Latency", value: 45, unit: "ms", status: "good", trend: "down", icon: <Wifi className="h-4 w-4" /> },
    { name: "Active Users", value: 24, unit: "users", status: "good", trend: "up", icon: <Users className="h-4 w-4" /> },
    { name: "Database Load", value: 78, unit: "%", status: "warning", trend: "up", icon: <Database className="h-4 w-4" /> }
  ]);

  const [services, setServices] = useState<ServiceStatus[]>([
    { name: "Web Server", status: "online", uptime: "99.9%", responseTime: 120, lastCheck: "2 min ago" },
    { name: "Database", status: "online", uptime: "99.8%", responseTime: 45, lastCheck: "1 min ago" },
    { name: "API Gateway", status: "online", uptime: "99.9%", responseTime: 89, lastCheck: "30 sec ago" },
    { name: "File Storage", status: "online", uptime: "100%", responseTime: 67, lastCheck: "1 min ago" },
    { name: "Email Service", status: "maintenance", uptime: "98.5%", responseTime: 234, lastCheck: "5 min ago" },
    { name: "Backup System", status: "online", uptime: "99.7%", responseTime: 156, lastCheck: "3 min ago" }
  ]);

  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: Math.max(0, Math.min(100, metric.value + (Math.random() - 0.5) * 5))
      })));
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
      case 'online':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'warning':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'critical':
      case 'offline':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'maintenance':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3 text-red-500" />;
      case 'down': return <TrendingDown className="h-3 w-3 text-green-500" />;
      default: return <div className="w-3 h-3" />;
    }
  };

  const overallHealth = metrics.filter(m => m.status === 'good').length / metrics.length * 100;

  return (
    <div className="space-y-6">
      <ModernHeader
        title="System Health Monitor"
        subtitle="Real-time system performance and service status monitoring"
        badges={[
          { text: "IT Tools", variant: "warning" },
          { text: "Live Data", variant: "success" },
          { text: `${Math.round(overallHealth)}% Healthy`, variant: overallHealth > 80 ? "success" : "warning" }
        ]}
      />

      {/* Overall System Health */}
      <ModernCard>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-600" />
                Overall System Health
              </CardTitle>
              <CardDescription>System performance at a glance</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">{Math.round(overallHealth)}%</div>
              <div className="text-sm text-gray-500">Last updated: {lastUpdate.toLocaleTimeString()}</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={overallHealth} className="h-3" />
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Critical Issues: 0</span>
            <span>Warnings: {metrics.filter(m => m.status === 'warning').length}</span>
            <span>All Good: {metrics.filter(m => m.status === 'good').length}</span>
          </div>
        </CardContent>
      </ModernCard>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <ModernCard key={metric.name}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {metric.icon}
                  <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                </div>
                <div className="flex items-center gap-1">
                  {getTrendIcon(metric.trend)}
                  <Badge className={getStatusColor(metric.status)} size="sm">
                    {metric.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-2xl font-bold">
                  {metric.value.toFixed(1)}{metric.unit}
                </div>
                <Progress 
                  value={metric.value} 
                  className={`h-2 ${
                    metric.status === 'critical' ? 'bg-red-100' :
                    metric.status === 'warning' ? 'bg-amber-100' : 'bg-green-100'
                  }`}
                />
                <div className="text-xs text-gray-500">
                  Target: {metric.name.includes('Usage') ? '< 80%' : 'Optimal'}
                </div>
              </div>
            </CardContent>
          </ModernCard>
        ))}
      </div>

      {/* Service Status */}
      <ModernCard>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Service Status
              </CardTitle>
              <CardDescription>Status of all system services and components</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.name} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${
                    service.status === 'online' ? 'bg-green-500' :
                    service.status === 'maintenance' ? 'bg-blue-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <h4 className="font-medium">{service.name}</h4>
                    <p className="text-sm text-gray-500">
                      Uptime: {service.uptime} • Response: {service.responseTime}ms
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={getStatusColor(service.status)} size="sm">
                    {service.status}
                  </Badge>
                  <div className="text-xs text-gray-500 mt-1">{service.lastCheck}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </ModernCard>

      {/* System Alerts */}
      <ModernCard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            Recent Alerts & Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { type: "warning", message: "Memory usage approaching 70% threshold", time: "5 min ago", resolved: false },
              { type: "info", message: "Database optimization completed successfully", time: "1 hour ago", resolved: true },
              { type: "warning", message: "Email service scheduled maintenance starting", time: "2 hours ago", resolved: false },
              { type: "success", message: "All backup processes completed", time: "3 hours ago", resolved: true }
            ].map((alert, index) => (
              <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  alert.type === 'warning' ? 'bg-amber-500' :
                  alert.type === 'success' ? 'bg-green-500' :
                  alert.type === 'info' ? 'bg-blue-500' : 'bg-red-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm">{alert.message}</p>
                  <p className="text-xs text-gray-500">{alert.time}</p>
                </div>
                {alert.resolved && (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </ModernCard>

      {/* Quick Actions */}
      <ModernCard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col">
              <Database className="h-6 w-6 mb-2" />
              <span>Restart DB</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col">
              <Server className="h-6 w-6 mb-2" />
              <span>Clear Cache</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col">
              <Shield className="h-6 w-6 mb-2" />
              <span>Security Scan</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col">
              <RefreshCw className="h-6 w-6 mb-2" />
              <span>Full Restart</span>
            </Button>
          </div>
        </CardContent>
      </ModernCard>
    </div>
  );
}