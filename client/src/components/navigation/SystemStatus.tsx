import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Database,
  Wifi,
  Server,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Zap,
  Shield
} from "lucide-react";

interface SystemHealth {
  database: "healthy" | "warning" | "error";
  api: "healthy" | "warning" | "error";
  sync: "healthy" | "warning" | "error";
  compliance: "healthy" | "warning" | "error";
}

export function SystemStatus() {
  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    database: "healthy",
    api: "healthy", 
    sync: "healthy",
    compliance: "healthy"
  });

  const [lastSync, setLastSync] = useState<Date>(new Date());

  // Simulate system health monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate random system status updates
      setSystemHealth(prev => ({
        ...prev,
        database: Math.random() > 0.9 ? "warning" : "healthy",
        api: Math.random() > 0.95 ? "error" : "healthy",
        sync: Math.random() > 0.8 ? "warning" : "healthy"
      }));
      
      // Update last sync time occasionally
      if (Math.random() > 0.7) {
        setLastSync(new Date());
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "error":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getOverallStatus = () => {
    const statuses = Object.values(systemHealth);
    if (statuses.includes("error")) return "error";
    if (statuses.includes("warning")) return "warning";
    return "healthy";
  };

  const formatLastSync = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  const overallStatus = getOverallStatus();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Activity className="h-4 w-4 mr-2" />
          <Badge className={getStatusColor(overallStatus)} variant="secondary">
            {getStatusIcon(overallStatus)}
            <span className="ml-1 text-xs font-medium">
              {overallStatus === "healthy" ? "Operational" : 
               overallStatus === "warning" ? "Degraded" : "Down"}
            </span>
          </Badge>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Activity className="h-4 w-4" />
          System Status Monitor
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator />

        {/* System Components */}
        <div className="p-2 space-y-3">
          {/* Database Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">Database</span>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(systemHealth.database)}
              <span className="text-xs text-gray-500 capitalize">
                {systemHealth.database}
              </span>
            </div>
          </div>

          {/* API Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">API Services</span>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(systemHealth.api)}
              <span className="text-xs text-gray-500 capitalize">
                {systemHealth.api}
              </span>
            </div>
          </div>

          {/* Sync Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">Data Sync</span>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(systemHealth.sync)}
              <span className="text-xs text-gray-500 capitalize">
                {systemHealth.sync}
              </span>
            </div>
          </div>

          {/* Compliance Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">Compliance</span>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(systemHealth.compliance)}
              <span className="text-xs text-gray-500 capitalize">
                {systemHealth.compliance}
              </span>
            </div>
          </div>
        </div>

        <DropdownMenuSeparator />

        {/* Last Sync Info */}
        <div className="p-2">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3" />
              <span>Last sync</span>
            </div>
            <span>{formatLastSync(lastSync)}</span>
          </div>
        </div>

        <DropdownMenuSeparator />

        {/* Actions */}
        <DropdownMenuItem className="cursor-pointer">
          <Zap className="h-4 w-4 mr-3" />
          <span>Force Refresh</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer">
          <Activity className="h-4 w-4 mr-3" />
          <span>View Detailed Status</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer">
          <Database className="h-4 w-4 mr-3" />
          <span>System Diagnostics</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}