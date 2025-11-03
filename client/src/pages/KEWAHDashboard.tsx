
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AppLayout from "@/components/SeparatedAppLayout";
import { 
  Copyright, 
  FileText, 
  Shield, 
  Award,
  Gavel,
  TrendingUp,
  Calendar,
  DollarSign
} from "lucide-react";

const KEWAHDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const kewahModules = [
    {
      title: "Intellectual Property",
      description: "KEW.AH-1 to KEW.AH-9",
      icon: <Copyright className="h-6 w-6" />,
      path: "/rights-management-kewah?tab=ip",
      color: "bg-purple-500",
      forms: ["KEW.AH-1", "KEW.AH-2", "KEW.AH-3"]
    },
    {
      title: "Licenses & Patents",
      description: "KEW.AH-10 to KEW.AH-18",
      icon: <Shield className="h-6 w-6" />,
      path: "/rights-management-kewah?tab=licenses",
      color: "bg-indigo-500",
      forms: ["KEW.AH-10", "KEW.AH-11", "KEW.AH-12"]
    },
    {
      title: "Rights Valuation",
      description: "KEW.AH-19 to KEW.AH-27",
      icon: <TrendingUp className="h-6 w-6" />,
      path: "/rights-management-kewah?tab=valuation",
      color: "bg-pink-500",
      forms: ["KEW.AH-19", "KEW.AH-20", "KEW.AH-21"]
    },
    {
      title: "Rights Transfer",
      description: "KEW.AH-28 to KEW.AH-36",
      icon: <Gavel className="h-6 w-6" />,
      path: "/rights-management-kewah?tab=transfer",
      color: "bg-cyan-500",
      forms: ["KEW.AH-28", "KEW.AH-29", "KEW.AH-30"]
    }
  ];

  return (
    <AppLayout>
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Copyright className="h-8 w-8 text-purple-600" />
            <h1 className="text-3xl font-bold">KEW.AH Rights Management</h1>
            <Badge className="bg-purple-100 text-purple-800">Kewangan Aset Hak</Badge>
          </div>
          <p className="text-muted-foreground text-lg">
            Malaysian Government Rights-based Asset Management Framework
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="modules">KEW.AH Modules</TabsTrigger>
            <TabsTrigger value="portfolio">Rights Portfolio</TabsTrigger>
            <TabsTrigger value="reports">Compliance Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Rights</CardTitle>
                  <Copyright className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">24</div>
                  <p className="text-xs text-muted-foreground">Registered rights</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Licenses</CardTitle>
                  <Shield className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">Current licenses</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                  <Calendar className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">Within 90 days</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                  <DollarSign className="h-4 w-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">RM 2.4M</div>
                  <p className="text-xs text-muted-foreground">Rights portfolio value</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Rights Categories</CardTitle>
                  <CardDescription>
                    Distribution of intangible assets by type
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded">
                      <div>
                        <div className="font-medium">Software Licenses</div>
                        <div className="text-sm text-muted-foreground">8 active licenses</div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-800">33%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
                      <div>
                        <div className="font-medium">Copyrights</div>
                        <div className="text-sm text-muted-foreground">6 registered works</div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">25%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                      <div>
                        <div className="font-medium">Trademarks</div>
                        <div className="text-sm text-muted-foreground">5 registered marks</div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">21%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded">
                      <div>
                        <div className="font-medium">Patents</div>
                        <div className="text-sm text-muted-foreground">5 patent applications</div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">21%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>KEW.AH Compliance Status</CardTitle>
                  <CardDescription>
                    Rights management framework compliance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Rights Registration</span>
                      <Badge className="bg-green-100 text-green-800">Complete</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Valuation Updates</span>
                      <Badge className="bg-green-100 text-green-800">Current</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Renewal Tracking</span>
                      <Badge className="bg-yellow-100 text-yellow-800">Action Needed</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Annual Review</span>
                      <Badge className="bg-green-100 text-green-800">On Schedule</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="modules" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {kewahModules.map((module) => (
                <Card key={module.path} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${module.color} text-white`}>
                          {module.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{module.title}</CardTitle>
                          <CardDescription>{module.description}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3">
                      <div className="text-sm text-muted-foreground mb-2">Available Forms:</div>
                      <div className="flex flex-wrap gap-1">
                        {module.forms.map((form) => (
                          <Badge key={form} variant="outline" className="text-xs">
                            {form}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full">
                      Access Module
                      <FileText className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Rights Portfolio Management</CardTitle>
                <CardDescription>Manage and track all intangible assets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Copyright className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Rights Portfolio</h3>
                  <p className="text-muted-foreground mb-4">
                    Comprehensive management of intellectual property, licenses, and intangible assets
                  </p>
                  <Button>
                    <Award className="h-4 w-4 mr-2" />
                    Manage Rights Portfolio
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">KEW.AH-36</CardTitle>
                  <CardDescription>Annual Rights Report</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Valuation Summary</CardTitle>
                  <CardDescription>Rights Portfolio Valuation</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Valuation
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Compliance Status</CardTitle>
                  <CardDescription>KEW.AH Framework Compliance</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <Shield className="h-4 w-4 mr-2" />
                    Check Compliance
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default KEWAHDashboard;
