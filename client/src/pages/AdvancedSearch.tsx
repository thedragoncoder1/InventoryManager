import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ModernHeader } from '@/components/shared/ModernHeader';
import { 
  Search, 
  Filter, 
  Package, 
  Building2, 
  Users, 
  FileText,
  Clock,
  Star,
  Tag,
  Calendar,
  MapPin,
  TrendingUp,
  Eye,
  Download,
  Share
} from 'lucide-react';

interface SearchResult {
  type: 'asset' | 'inventory' | 'file' | 'user' | 'movement';
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  relevance: number;
  metadata?: Record<string, any>;
  tags?: string[];
  lastModified?: string;
}

interface AdvancedSearchFilters {
  query: string;
  assetTag: string; // Added assetTag filter
  type: string[];
  dateRange: { from?: string; to?: string };
  categories: string[];
  departments: string[];
  locations: string[];
  minValue?: number;
  maxValue?: number;
  status: string[];
  excludeArchived: boolean;
}

export default function AdvancedSearch() {
  const [filters, setFilters] = useState<AdvancedSearchFilters>({
    query: '',
    assetTag: '', // Initialize assetTag filter
    type: ['asset', 'inventory', 'file'],
    dateRange: {},
    categories: [],
    departments: [],
    locations: [],
    status: [],
    excludeArchived: true
  });

  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [savedSearches, setSavedSearches] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('all');

  // Advanced search query
  const { data: searchResults, isLoading, refetch } = useQuery({
    queryKey: ['advanced-search', filters],
    queryFn: async () => {
      if (!filters.query.trim() && !filters.assetTag.trim()) return { assets: [], inventory: [], files: [], users: [], movements: [] }; // Also check for assetTag

      const response = await fetch('/api/search/advanced', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query: filters.query, 
          filters: {
            assetTag: filters.assetTag, // Include assetTag in filters
            types: filters.type,
            dateRange: filters.dateRange,
            categories: filters.categories,
            departments: filters.departments,
            locations: filters.locations,
            minValue: filters.minValue,
            maxValue: filters.maxValue,
            status: filters.status,
            excludeArchived: filters.excludeArchived
          }
        })
      });

      if (!response.ok) throw new Error('Search failed');
      return response.json();
    },
    enabled: false
  });

  const handleSearch = () => {
    if (!filters.query.trim() && !filters.assetTag.trim()) return; // Also check for assetTag

    // Add to search history
    if (filters.query.trim() && !searchHistory.includes(filters.query)) {
      setSearchHistory(prev => [filters.query, ...prev].slice(0, 10));
    }

    refetch();
  };

  const saveSearch = () => {
    const searchName = prompt('Enter a name for this search:');
    if (!searchName) return;

    setSavedSearches(prev => [...prev, {
      id: Date.now().toString(),
      name: searchName,
      filters: { ...filters },
      createdAt: new Date().toISOString()
    }]);
  };

  const loadSavedSearch = (search: any) => {
    setFilters(search.filters);
    refetch();
  };

  const allResults: SearchResult[] = [
    ...(searchResults?.assets || []),
    ...(searchResults?.inventory || []),
    ...(searchResults?.files || []),
    ...(searchResults?.users || []),
    ...(searchResults?.movements || [])
  ].sort((a, b) => b.relevance - a.relevance);

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'asset': return <Package className="h-5 w-5 text-blue-500" />;
      case 'inventory': return <Building2 className="h-5 w-5 text-green-500" />;
      case 'file': return <FileText className="h-5 w-5 text-amber-500" />;
      case 'user': return <Users className="h-5 w-5 text-purple-500" />;
      case 'movement': return <TrendingUp className="h-5 w-5 text-red-500" />;
      default: return <Search className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTypeResults = (type: string) => {
    return searchResults?.[type] || [];
  };

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Advanced Search"
        subtitle="Comprehensive search across all system data"
        badges={[
          { text: "Multi-Entity Search", variant: "default" },
          { text: "Real-time Results", variant: "success" },
          { text: "KEW.PA & KEW.PS", variant: "secondary" }
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Search Filters */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Search Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Types */}
              <div>
                <label className="text-sm font-medium">Search In:</label>
                <div className="mt-2 space-y-2">
                  {[
                    { id: 'asset', label: 'Assets', icon: Package },
                    { id: 'inventory', label: 'Inventory', icon: Building2 },
                    { id: 'file', label: 'Files', icon: FileText },
                    { id: 'user', label: 'Users', icon: Users }
                  ].map(type => (
                    <div key={type.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={type.id}
                        checked={filters.type.includes(type.id)}
                        onCheckedChange={(checked) => {
                          setFilters(prev => ({
                            ...prev,
                            type: checked 
                              ? [...prev.type, type.id]
                              : prev.type.filter(t => t !== type.id)
                          }));
                        }}
                      />
                      <label htmlFor={type.id} className="text-sm flex items-center gap-2">
                        <type.icon className="h-4 w-4" />
                        {type.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date Range */}
              <div>
                <label className="text-sm font-medium">Date Range:</label>
                <div className="mt-2 space-y-2">
                  <Input 
                    type="date" 
                    placeholder="From date"
                    value={filters.dateRange.from || ''}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      dateRange: { ...prev.dateRange, from: e.target.value }
                    }))}
                  />
                  <Input 
                    type="date" 
                    placeholder="To date"
                    value={filters.dateRange.to || ''}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      dateRange: { ...prev.dateRange, to: e.target.value }
                    }))}
                  />
                </div>
              </div>

              {/* Value Range */}
              <div>
                <label className="text-sm font-medium">Value Range (RM):</label>
                <div className="mt-2 space-y-2">
                  <Input 
                    type="number" 
                    placeholder="Min value"
                    value={filters.minValue || ''}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      minValue: parseFloat(e.target.value) || undefined
                    }))}
                  />
                  <Input 
                    type="number" 
                    placeholder="Max value"
                    value={filters.maxValue || ''}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      maxValue: parseFloat(e.target.value) || undefined
                    }))}
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <label className="text-sm font-medium">Status:</label>
                <Select 
                  value={filters.status[0] || ''} 
                  onValueChange={(value) => setFilters(prev => ({
                    ...prev,
                    status: value ? [value] : []
                  }))}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="disposed">Disposed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="exclude-archived"
                  checked={filters.excludeArchived}
                  onCheckedChange={(checked) => setFilters(prev => ({
                    ...prev,
                    excludeArchived: checked as boolean
                  }))}
                />
                <label htmlFor="exclude-archived" className="text-sm">
                  Exclude archived items
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Saved Searches */}
          {savedSearches.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Saved Searches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {savedSearches.map(search => (
                    <div key={search.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <p className="text-sm font-medium">{search.name}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(search.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => loadSavedSearch(search)}
                      >
                        Load
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Search Results */}
        <div className="lg:col-span-3 space-y-4">
          {/* Search Input */}
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Enter your search query..."
                    className="pl-10"
                    value={filters.query}
                    onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                {/* Asset Tag Input */}
                <div className="flex-1 relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="assetTag"
                    placeholder="Search by Asset Tag (e.g., AST-2024-001)"
                    className="pl-10"
                    value={filters.assetTag}
                    onChange={(e) => setFilters(prev => ({ ...prev, assetTag: e.target.value }))}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} disabled={isLoading}>
                  {isLoading ? 'Searching...' : 'Search'}
                </Button>
                <Button variant="outline" onClick={saveSearch} disabled={!filters.query && !filters.assetTag}>
                  <Star className="h-4 w-4" />
                </Button>
              </div>

              {/* Search History */}
              {searchHistory.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-2">Recent searches:</p>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.slice(0, 5).map((query, index) => (
                      <Badge 
                        key={index} 
                        variant="outline" 
                        className="cursor-pointer"
                        onClick={() => setFilters(prev => ({ ...prev, query }))}
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        {query}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          {searchResults && (
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="all">All ({allResults.length})</TabsTrigger>
                <TabsTrigger value="assets">Assets ({getTypeResults('assets').length})</TabsTrigger>
                <TabsTrigger value="inventory">Inventory ({getTypeResults('inventory').length})</TabsTrigger>
                <TabsTrigger value="files">Files ({getTypeResults('files').length})</TabsTrigger>
                <TabsTrigger value="users">Users ({getTypeResults('users').length})</TabsTrigger>
                <TabsTrigger value="movements">Movements ({getTypeResults('movements').length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    {allResults.length === 0 ? (
                      <div className="text-center py-12">
                        <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">No results found</p>
                        <p className="text-sm text-gray-500">Try adjusting your search terms or filters</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {allResults.map((result, index) => (
                          <div key={`${result.type}-${result.id}-${index}`} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50">
                            <div className="mt-1">
                              {getResultIcon(result.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-medium text-lg">{result.title}</h3>
                                <Badge variant="outline">{result.type}</Badge>
                                <div className="flex items-center gap-1">
                                  {Array.from({ length: Math.min(5, Math.floor(result.relevance * 5)) }).map((_, i) => (
                                    <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                  ))}
                                </div>
                              </div>
                              {result.subtitle && (
                                <p className="text-sm text-gray-600 mb-2">{result.subtitle}</p>
                              )}
                              {result.description && (
                                <p className="text-sm text-gray-500 line-clamp-2">{result.description}</p>
                              )}
                              {result.tags && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {result.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                      <Tag className="h-2 w-2 mr-1" />
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Share className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Individual type tabs */}
              {['assets', 'inventory', 'files', 'users', 'movements'].map(type => (
                <TabsContent key={type} value={type} className="mt-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="space-y-4">
                        {getTypeResults(type).map((result: SearchResult, index: number) => (
                          <div key={index} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50">
                            <div className="mt-1">
                              {getResultIcon(result.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-medium text-lg">{result.title}</h3>
                              {result.subtitle && (
                                <p className="text-sm text-gray-600">{result.subtitle}</p>
                              )}
                              {result.description && (
                                <p className="text-sm text-gray-500 mt-1">{result.description}</p>
                              )}
                            </div>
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
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
      </div>
    </div>
  );
}