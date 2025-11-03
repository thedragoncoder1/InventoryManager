
import React, { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, 
  Download, 
  Trash2, 
  Eye, 
  Search, 
  Filter,
  FolderPlus,
  File,
  Image,
  FileText,
  Archive,
  Music,
  Video,
  Grid3X3,
  List,
  SortAsc,
  SortDesc,
  Calendar,
  HardDrive,
  RefreshCw
} from 'lucide-react';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size: number;
  mimeType: string;
  createdAt: string;
  modifiedAt: string;
  path: string;
  thumbnail?: string;
  tags?: string[];
  metadata?: Record<string, any>;
}

interface FileManagerProps {
  onFileSelect?: (file: FileItem) => void;
  allowMultiSelect?: boolean;
  fileFilter?: string[];
  maxSize?: number;
}

export default function FileManager({ onFileSelect, allowMultiSelect = false, fileFilter, maxSize }: FileManagerProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size' | 'type'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [currentPath, setCurrentPath] = useState('/');
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  // Fetch files from API
  const { data: files = [], isLoading, refetch } = useQuery({
    queryKey: ['/api/files', currentPath, sortBy, sortOrder],
    queryFn: async () => {
      const params = new URLSearchParams({
        path: currentPath,
        sortBy,
        sortOrder
      });
      const response = await fetch(`/api/files?${params}`);
      if (!response.ok) throw new Error('Failed to fetch files');
      return response.json();
    }
  });

  // Upload files mutation
  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch('/api/files/upload', {
        method: 'POST',
        body: formData
      });
      if (!response.ok) throw new Error('Failed to upload files');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: 'Success', description: 'Files uploaded successfully' });
      refetch();
      setShowUploadDialog(false);
    },
    onError: () => {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to upload files' });
    }
  });

  // Delete files mutation
  const deleteMutation = useMutation({
    mutationFn: async (fileIds: string[]) => {
      const response = await fetch('/api/files/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileIds })
      });
      if (!response.ok) throw new Error('Failed to delete files');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: 'Success', description: 'Files deleted successfully' });
      refetch();
      setSelectedFiles([]);
    }
  });

  // Create folder mutation
  const createFolderMutation = useMutation({
    mutationFn: async (folderName: string) => {
      const response = await fetch('/api/files/folder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: folderName, path: currentPath })
      });
      if (!response.ok) throw new Error('Failed to create folder');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: 'Success', description: 'Folder created successfully' });
      refetch();
    }
  });

  const filteredFiles = files.filter((file: FileItem) => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = !fileFilter || fileFilter.some(filter => 
      file.mimeType.includes(filter) || file.name.toLowerCase().includes(filter.toLowerCase())
    );
    return matchesSearch && matchesFilter;
  });

  const getFileIcon = (file: FileItem) => {
    if (file.type === 'folder') return <FolderPlus className="h-8 w-8 text-blue-500" />;
    
    if (file.mimeType.startsWith('image/')) return <Image className="h-8 w-8 text-green-500" />;
    if (file.mimeType.startsWith('video/')) return <Video className="h-8 w-8 text-purple-500" />;
    if (file.mimeType.startsWith('audio/')) return <Music className="h-8 w-8 text-orange-500" />;
    if (file.mimeType.includes('pdf') || file.mimeType.includes('document')) return <FileText className="h-8 w-8 text-red-500" />;
    if (file.mimeType.includes('zip') || file.mimeType.includes('archive')) return <Archive className="h-8 w-8 text-amber-500" />;
    
    return <File className="h-8 w-8 text-gray-500" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileUpload = useCallback((files: FileList) => {
    const formData = new FormData();
    Array.from(files).forEach(file => {
      if (maxSize && file.size > maxSize) {
        toast({ 
          variant: 'destructive', 
          title: 'File too large', 
          description: `${file.name} exceeds maximum size limit` 
        });
        return;
      }
      formData.append('files', file);
    });
    formData.append('path', currentPath);
    uploadMutation.mutate(formData);
  }, [currentPath, maxSize, uploadMutation, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">File Manager</h2>
          <p className="text-gray-600">Manage your system files and documents</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => refetch()} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')} variant="outline" size="sm">
            {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input 
                  placeholder="Search files..." 
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border rounded px-3 py-2"
            >
              <option value="name">Name</option>
              <option value="date">Date</option>
              <option value="size">Size</option>
              <option value="type">Type</option>
            </select>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            >
              {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button onClick={() => setShowUploadDialog(true)} size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Upload Files
            </Button>
            <Button 
              onClick={() => {
                const folderName = prompt('Enter folder name:');
                if (folderName) createFolderMutation.mutate(folderName);
              }}
              variant="outline" 
              size="sm"
            >
              <FolderPlus className="h-4 w-4 mr-2" />
              New Folder
            </Button>
            {selectedFiles.length > 0 && (
              <Button 
                onClick={() => deleteMutation.mutate(selectedFiles)}
                variant="destructive" 
                size="sm"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete ({selectedFiles.length})
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* File Display Area */}
      <div 
        className={`border-2 border-dashed rounded-lg p-6 transition-colors ${
          dragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="h-8 w-8 animate-spin" />
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="text-center py-12">
            <File className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No files found</p>
            <p className="text-sm text-gray-500 mt-2">Drop files here or click upload to get started</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredFiles.map((file: FileItem) => (
              <div
                key={file.id}
                className={`p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow ${
                  selectedFiles.includes(file.id) ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}
                onClick={() => {
                  if (allowMultiSelect) {
                    setSelectedFiles(prev => 
                      prev.includes(file.id) 
                        ? prev.filter(id => id !== file.id)
                        : [...prev, file.id]
                    );
                  } else {
                    onFileSelect?.(file);
                  }
                }}
              >
                <div className="flex flex-col items-center text-center">
                  {file.thumbnail ? (
                    <img src={file.thumbnail} alt={file.name} className="h-16 w-16 object-cover rounded mb-2" />
                  ) : (
                    <div className="mb-2">{getFileIcon(file)}</div>
                  )}
                  <p className="text-sm font-medium truncate w-full">{file.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                  {file.tags && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {file.tags.slice(0, 2).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFiles.map((file: FileItem) => (
              <div
                key={file.id}
                className={`flex items-center gap-4 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                  selectedFiles.includes(file.id) ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}
                onClick={() => {
                  if (allowMultiSelect) {
                    setSelectedFiles(prev => 
                      prev.includes(file.id) 
                        ? prev.filter(id => id !== file.id)
                        : [...prev, file.id]
                    );
                  } else {
                    onFileSelect?.(file);
                  }
                }}
              >
                {getFileIcon(file)}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{file.name}</p>
                  <p className="text-sm text-gray-500">
                    {formatFileSize(file.size)} • {new Date(file.modifiedAt).toLocaleDateString()}
                  </p>
                </div>
                {file.tags && (
                  <div className="flex gap-1">
                    {file.tags.slice(0, 3).map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Files</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Drop files here or click to browse</p>
              <input
                type="file"
                multiple
                className="hidden"
                id="file-upload"
                onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
              />
              <Button onClick={() => document.getElementById('file-upload')?.click()}>
                Choose Files
              </Button>
            </div>
            {maxSize && (
              <p className="text-sm text-gray-500">
                Maximum file size: {formatFileSize(maxSize)}
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
