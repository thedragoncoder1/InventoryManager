
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  CheckCircle, 
  AlertCircle, 
  RefreshCw, 
  Database, 
  Package, 
  Shield,
  Activity,
  Globe,
  Zap
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SystemStatus {
  name: string;
  status: 'connected' | 'connecting' | 'disconnected' | 'error';
  lastSync: string;
  dataCount: number;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export default function GVetSystemConnector() {
  const [systems, setSystems] = useState<SystemStatus[]>([
    {
      name: 'Info-T Asset System',
      status: 'connected',
      lastSync: new Date().toLocaleTimeString(),
      dataCount: 1247,
      description: 'Government asset management system connectivity',
      icon: <Database className="h-5 w-5" />,
      color: 'blue'
    },
    {
      name: 'iStor Inventory System',
      status: 'connected',
      lastSync: new Date().toLocaleTimeString(),
      dataCount: 856,
      description: 'Store inventory management system integration',
      icon: <Package className="h-5 w-5" />,
      color: 'green'
    },
    {
      name: 'G-VET Asset Portal',
      status: 'connected',
      lastSync: new Date().toLocaleTimeString(),
      dataCount: 2103,
      description: 'Unified G-VET Asset & iSTOR system portal',
      icon: <Globe className="h-5 w-5" />,
      color: 'purple'
    },
    {
      name: 'KEW.PA Compliance',
      status: 'connected',
      lastSync: new Date().toLocaleTimeString(),
      dataCount: 45,
      description: 'Asset management compliance framework',
      icon: <Shield className="h-5 w-5" />,
      color: 'orange'
    },
    {
      name: 'KEW.PS Framework',
      status: 'connected',
      lastSync: new Date().toLocaleTimeString(),
      dataCount: 23,
      description: 'Store management compliance framework',
      icon: <Activity className="h-5 w-5" />,
      color: 'teal'
    }
  ]);

  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'connecting':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'disconnected':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSystemColor = (color: string) => {
    const colors = {
      blue: 'from-blue-50 to-blue-100 border-blue-200',
      green: 'from-green-50 to-green-100 border-green-200',
      purple: 'from-purple-50 to-purple-100 border-purple-200',
      orange: 'from-orange-50 to-orange-100 border-orange-200',
      teal: 'from-teal-50 to-teal-100 border-teal-200'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const handleConnectAll = async () => {
    setIsConnecting(true);
    
    // Simulate connection process
    try {
      setSystems(prev => prev.map(system => ({ ...system, status: 'connecting' })));
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSystems(prev => prev.map(system => ({ 
        ...system, 
        status: 'connected',
        lastSync: new Date().toLocaleTimeString()
      })));
      
      toast({
        title: "G-VET Systems Connected",
        description: "All systems are now connected and synchronized",
      });
    } catch (error) {
      setSystems(prev => prev.map(system => ({ ...system, status: 'error' })));
      toast({
        title: "Connection Error",
        description: "Failed to connect to G-VET systems",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleTestConnection = (systemName: string) => {
    toast({
      title: "Testing Connection",
      description: `Testing connectivity to ${systemName}`,
    });
    
    setSystems(prev => prev.map(system => 
      system.name === systemName 
        ? { ...system, status: 'connecting' }
        : system
    ));
    
    setTimeout(() => {
      setSystems(prev => prev.map(system => 
        system.name === systemName 
          ? { ...system, status: 'connected', lastSync: new Date().toLocaleTimeString() }
          : system
      ));
    }, 1500);
  };

  const connectedSystems = systems.filter(s => s.status === 'connected').length;
  const totalSystems = systems.length;

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-indigo-800">G-VET System Integration Hub</CardTitle>
              <CardDescription className="text-indigo-600">
                Centralized connectivity management for Info-T Asset, iStor, and G-VET systems
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-indigo-700">
                {connectedSystems}/{totalSystems}
              </div>
              <p className="text-sm text-indigo-600">Systems Connected</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {connectedSystems === totalSystems ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                )}
                <span className="font-medium">
                  {connectedSystems === totalSystems 
                    ? 'All Systems Operational' 
                    : `${totalSystems - connectedSystems} Systems Need Attention`
                  }
                </span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                onClick={handleConnectAll}
                disabled={isConnecting}
                className="bg-gradient-to-r from-indigo-600 to-purple-600"
              >
                {isConnecting ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Zap className="h-4 w-4 mr-2" />
                )}
                {isConnecting ? 'Connecting...' : 'Connect All'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {systems.map((system, index) => (
          <Card 
            key={index} 
            className={`bg-gradient-to-br ${getSystemColor(system.color)} hover:shadow-lg transition-shadow`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 bg-white rounded-lg text-${system.color}-600`}>
                    {system.icon}
                  </div>
                  <div>
                    <CardTitle className="text-base">{system.name}</CardTitle>
                    <Badge className={getStatusColor(system.status)} size="sm">
                      {system.status === 'connecting' ? (
                        <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                      ) : system.status === 'connected' ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : (
                        <AlertCircle className="h-3 w-3 mr-1" />
                      )}
                      {system.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">{system.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-gray-500">Last Sync:</span>
                    <p className="font-medium">{system.lastSync}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Records:</span>
                    <p className="font-medium">{system.dataCount.toLocaleString()}</p>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => handleTestConnection(system.name)}
                  disabled={system.status === 'connecting'}
                >
                  <Activity className="h-3 w-3 mr-2" />
                  Test Connection
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Integration Health Alert */}
      {connectedSystems === totalSystems ? (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">All G-VET Systems Connected</AlertTitle>
          <AlertDescription className="text-green-700">
            Info-T Asset system, iStor inventory system, and all G-VET components are successfully integrated and operational.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertCircle className="h-4 w-4 text-orange-600" />
          <AlertTitle className="text-orange-800">System Integration Check Required</AlertTitle>
          <AlertDescription className="text-orange-700">
            Some G-VET systems may require attention. Please check connectivity status and resolve any issues.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
