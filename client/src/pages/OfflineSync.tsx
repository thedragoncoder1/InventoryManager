
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from "@/hooks/use-toast";
import { 
  Wifi, 
  WifiOff, 
  Download, 
  Upload, 
  Database,
  Sync,
  CheckCircle,
  AlertTriangle,
  Clock,
  HardDrive,
  CloudOff,
  RefreshCw
} from 'lucide-react';

interface SyncStatus {
  isOnline: boolean;
  lastSync: string | null;
  pendingUploads: number;
  pendingDownloads: number;
  totalOfflineRecords: number;
  syncInProgress: boolean;
}

const OfflineSync: React.FC = () => {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    isOnline: navigator.onLine,
    lastSync: localStorage.getItem('lastSync'),
    pendingUploads: parseInt(localStorage.getItem('pendingUploads') || '0'),
    pendingDownloads: parseInt(localStorage.getItem('pendingDownloads') || '0'),
    totalOfflineRecords: parseInt(localStorage.getItem('totalOfflineRecords') || '0'),
    syncInProgress: false
  });
  const [syncProgress, setSyncProgress] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const handleOnlineStatus = () => {
      setSyncStatus(prev => ({
        ...prev,
        isOnline: navigator.onLine
      }));
    };

    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);

    // Simulate checking for offline data
    checkOfflineData();

    return () => {
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);

  const checkOfflineData = () => {
    // Mock checking localStorage for offline data
    const offlineAssets = JSON.parse(localStorage.getItem('offlineAssets') || '[]');
    const offlineForms = JSON.parse(localStorage.getItem('offlineForms') || '[]');
    const pendingSync = JSON.parse(localStorage.getItem('pendingSync') || '[]');

    setSyncStatus(prev => ({
      ...prev,
      totalOfflineRecords: offlineAssets.length + offlineForms.length,
      pendingUploads: pendingSync.filter((item: any) => item.action === 'upload').length,
      pendingDownloads: pendingSync.filter((item: any) => item.action === 'download').length
    }));
  };

  const performSync = async () => {
    if (!syncStatus.isOnline) {
      toast({
        title: "Tiada Sambungan",
        description: "Sila sambung ke internet untuk memulakan sinkronisasi"
      });
      return;
    }

    setSyncStatus(prev => ({ ...prev, syncInProgress: true }));
    setSyncProgress(0);

    try {
      // Simulate sync process
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setSyncProgress(i);
      }

      // Update sync status
      const now = new Date().toISOString();
      localStorage.setItem('lastSync', now);
      localStorage.setItem('pendingUploads', '0');
      localStorage.setItem('pendingDownloads', '0');

      setSyncStatus(prev => ({
        ...prev,
        lastSync: now,
        pendingUploads: 0,
        pendingDownloads: 0,
        syncInProgress: false
      }));

      toast({
        title: "Sinkronisasi Berjaya",
        description: "Semua data telah disinkronkan dengan pelayan"
      });

    } catch (error) {
      console.error('Sync error:', error);
      setSyncStatus(prev => ({ ...prev, syncInProgress: false }));
      
      toast({
        title: "Sinkronisasi Gagal",
        description: "Ralat berlaku semasa sinkronisasi. Sila cuba lagi."
      });
    }
  };

  const exportOfflineData = () => {
    const offlineData = {
      assets: JSON.parse(localStorage.getItem('offlineAssets') || '[]'),
      forms: JSON.parse(localStorage.getItem('offlineForms') || '[]'),
      exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(offlineData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gvet-offline-data-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);

    toast({
      title: "Eksport Berjaya",
      description: "Data offline telah diekspot ke fail JSON"
    });
  };

  const importOfflineData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        
        // Merge with existing offline data
        const existingAssets = JSON.parse(localStorage.getItem('offlineAssets') || '[]');
        const existingForms = JSON.parse(localStorage.getItem('offlineForms') || '[]');
        
        const mergedAssets = [...existingAssets, ...data.assets];
        const mergedForms = [...existingForms, ...data.forms];
        
        localStorage.setItem('offlineAssets', JSON.stringify(mergedAssets));
        localStorage.setItem('offlineForms', JSON.stringify(mergedForms));
        
        checkOfflineData();
        
        toast({
          title: "Import Berjaya",
          description: "Data offline telah diimport dan digabungkan"
        });

      } catch (error) {
        console.error('Import error:', error);
        toast({
          title: "Import Gagal",
          description: "Fail yang dipilih tidak sah atau rosak"
        });
      }
    };
    
    reader.readAsText(file);
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Sinkronisasi Offline</h1>
          <p className="text-muted-foreground mt-2">
            Urus data offline dan sinkronisasi dengan pelayan
          </p>
        </div>
        <div className="flex items-center gap-2">
          {syncStatus.isOnline ? (
            <Badge variant="success" className="flex items-center gap-1">
              <Wifi className="h-3 w-3" />
              Dalam Talian
            </Badge>
          ) : (
            <Badge variant="error" className="flex items-center gap-1">
              <WifiOff className="h-3 w-3" />
              Luar Talian
            </Badge>
          )}
        </div>
      </div>

      {/* Connection Status Alert */}
      {!syncStatus.isOnline && (
        <Alert className="border-orange-200 bg-orange-50">
          <CloudOff className="h-4 w-4" />
          <AlertTitle>Mode Offline</AlertTitle>
          <AlertDescription>
            Anda sedang bekerja dalam mod offline. Data akan disimpan secara tempatan dan 
            akan disinkronkan apabila sambungan internet tersedia.
          </AlertDescription>
        </Alert>
      )}

      {/* Sync Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Status Terakhir</CardTitle>
            <Clock className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">
              {syncStatus.lastSync 
                ? new Date(syncStatus.lastSync).toLocaleString('ms-MY')
                : 'Belum Pernah'
              }
            </div>
            <p className="text-xs text-gray-600">Sinkronisasi terakhir</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Menunggu Upload</CardTitle>
            <Upload className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {syncStatus.pendingUploads}
            </div>
            <p className="text-xs text-gray-600">Rekod menunggu upload</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Menunggu Download</CardTitle>
            <Download className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {syncStatus.pendingDownloads}
            </div>
            <p className="text-xs text-gray-600">Rekod menunggu download</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Data Offline</CardTitle>
            <HardDrive className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {syncStatus.totalOfflineRecords}
            </div>
            <p className="text-xs text-gray-600">Jumlah rekod offline</p>
          </CardContent>
        </Card>
      </div>

      {/* Sync Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sync className="h-5 w-5" />
            Kawalan Sinkronisasi
          </CardTitle>
          <CardDescription>
            Sinkronkan data antara peranti dan pelayan
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {syncStatus.syncInProgress && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Menyinkronkan data...</span>
                <span>{syncProgress}%</span>
              </div>
              <Progress value={syncProgress} className="h-2" />
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={performSync}
              disabled={!syncStatus.isOnline || syncStatus.syncInProgress}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${syncStatus.syncInProgress ? 'animate-spin' : ''}`} />
              {syncStatus.syncInProgress ? 'Sedang Sinkron...' : 'Mulakan Sinkronisasi'}
            </Button>
            
            <Button 
              variant="outline"
              onClick={exportOfflineData}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Eksport Data Offline
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => document.getElementById('importFile')?.click()}
              className="flex items-center gap-2"
            >
              <Upload className="h-4 w-4" />
              Import Data Offline
            </Button>
            
            <input
              id="importFile"
              type="file"
              accept=".json"
              onChange={importOfflineData}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* Offline Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Pengurusan Data Offline
          </CardTitle>
          <CardDescription>
            Maklumat mengenai data yang disimpan secara tempatan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="h-4 w-4 text-blue-600" />
                  <span className="font-medium">Aset Offline</span>
                </div>
                <div className="text-2xl font-bold text-blue-600">
                  {JSON.parse(localStorage.getItem('offlineAssets') || '[]').length}
                </div>
                <p className="text-xs text-gray-600">Rekod aset yang disimpan offline</p>
              </div>
              
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Borang Offline</span>
                </div>
                <div className="text-2xl font-bold text-green-600">
                  {JSON.parse(localStorage.getItem('offlineForms') || '[]').length}
                </div>
                <p className="text-xs text-gray-600">Borang yang disimpan offline</p>
              </div>
            </div>

            {!syncStatus.isOnline && (
              <Alert className="border-blue-200 bg-blue-50">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Mode Offline Aktif</AlertTitle>
                <AlertDescription>
                  Semua data input akan disimpan secara tempatan dan disinkronkan 
                  apabila sambungan internet kembali tersedia.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OfflineSync;
