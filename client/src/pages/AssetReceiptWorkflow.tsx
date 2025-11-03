
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { 
  Package, 
  FileText, 
  CheckCircle, 
  Clock, 
  User, 
  Truck, 
  AlertTriangle,
  ArrowRight,
  Download,
  Eye
} from 'lucide-react';

interface WorkflowStep {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  assignedTo: string;
  dueDate: string;
  completedDate?: string;
  notes?: string;
}

interface AssetReceiptWorkflow {
  id: string;
  referenceNumber: string;
  formType: 'KEW.PA-1' | 'KEW.PA-2';
  supplierName: string;
  totalAssets: number;
  currentStep: number;
  progress: number;
  status: 'active' | 'completed' | 'rejected' | 'on-hold';
  createdDate: string;
  steps: WorkflowStep[];
}

export default function AssetReceiptWorkflow() {
  const [workflows, setWorkflows] = useState<AssetReceiptWorkflow[]>([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState<AssetReceiptWorkflow | null>(null);
  const [activeTab, setActiveTab] = useState('active');

  useEffect(() => {
    // Initialize with sample workflow data
    const sampleWorkflows: AssetReceiptWorkflow[] = [
      {
        id: '1',
        referenceNumber: '001/2024',
        formType: 'KEW.PA-1',
        supplierName: 'Syarikat Daya Maju S/B',
        totalAssets: 20,
        currentStep: 2,
        progress: 60,
        status: 'active',
        createdDate: '2024-01-15',
        steps: [
          {
            id: 'receive',
            name: 'Asset Receipt',
            description: 'Initial receipt and verification of delivered assets',
            status: 'completed',
            assignedTo: 'Roslan b. Aziz',
            dueDate: '2024-01-16',
            completedDate: '2024-01-16',
            notes: 'All assets received in good condition'
          },
          {
            id: 'verify',
            name: 'Technical Verification',
            description: 'Technical officer verification of asset specifications',
            status: 'in-progress',
            assignedTo: 'Ahmad bin Hassan',
            dueDate: '2024-01-18'
          },
          {
            id: 'approve',
            name: 'Department Approval',
            description: 'Final approval from department head',
            status: 'pending',
            assignedTo: 'Puan Siti Hajar',
            dueDate: '2024-01-20'
          },
          {
            id: 'register',
            name: 'Asset Registration',
            description: 'Register assets in official asset register',
            status: 'pending',
            assignedTo: 'Unit Asset',
            dueDate: '2024-01-22'
          }
        ]
      },
      {
        id: '2',
        referenceNumber: '002/2024',
        formType: 'KEW.PA-2',
        supplierName: 'SAI S/B',
        totalAssets: 15,
        currentStep: 3,
        progress: 75,
        status: 'active',
        createdDate: '2024-01-10',
        steps: [
          {
            id: 'receive',
            name: 'Asset Receipt',
            description: 'Initial receipt with identified issues',
            status: 'completed',
            assignedTo: 'Kamal b. Azlee',
            dueDate: '2024-01-11',
            completedDate: '2024-01-11',
            notes: '3 units rejected due to damage'
          },
          {
            id: 'rejection',
            name: 'Rejection Documentation',
            description: 'Document reasons for asset rejection',
            status: 'completed',
            assignedTo: 'Kamal b. Azlee',
            dueDate: '2024-01-12',
            completedDate: '2024-01-12'
          },
          {
            id: 'supplier_ack',
            name: 'Supplier Acknowledgment',
            description: 'Obtain supplier acknowledgment of rejection',
            status: 'in-progress',
            assignedTo: 'Unit Pembelian',
            dueDate: '2024-01-19'
          },
          {
            id: 'replacement',
            name: 'Replacement Request',
            description: 'Request replacement for rejected assets',
            status: 'pending',
            assignedTo: 'Unit Pembelian',
            dueDate: '2024-01-25'
          }
        ]
      }
    ];
    setWorkflows(sampleWorkflows);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'on-hold': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'pending': return <AlertTriangle className="w-5 h-5 text-gray-400" />;
      case 'rejected': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const advanceWorkflowStep = (workflowId: string, stepId: string) => {
    setWorkflows(prev => prev.map(workflow => {
      if (workflow.id === workflowId) {
        const updatedSteps = workflow.steps.map(step => {
          if (step.id === stepId) {
            return {
              ...step,
              status: 'completed' as const,
              completedDate: new Date().toISOString().split('T')[0]
            };
          }
          return step;
        });

        const nextStepIndex = workflow.steps.findIndex(s => s.id === stepId) + 1;
        if (nextStepIndex < workflow.steps.length) {
          updatedSteps[nextStepIndex].status = 'in-progress';
        }

        const completedSteps = updatedSteps.filter(s => s.status === 'completed').length;
        const progress = (completedSteps / updatedSteps.length) * 100;

        return {
          ...workflow,
          steps: updatedSteps,
          currentStep: nextStepIndex,
          progress,
          status: nextStepIndex >= workflow.steps.length ? 'completed' as const : workflow.status
        };
      }
      return workflow;
    }));
  };

  const activeWorkflows = workflows.filter(w => w.status === 'active');
  const completedWorkflows = workflows.filter(w => w.status === 'completed');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Asset Receipt Workflow</h1>
              <p className="text-gray-600">Track and manage KEW.PA form workflows</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Workflow List */}
          <div className="lg:col-span-1">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">Active ({activeWorkflows.length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({completedWorkflows.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="active" className="space-y-4 mt-6">
                {activeWorkflows.map((workflow) => (
                  <Card 
                    key={workflow.id} 
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      selectedWorkflow?.id === workflow.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => setSelectedWorkflow(workflow)}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold">{workflow.formType} - {workflow.referenceNumber}</h3>
                            <p className="text-sm text-gray-600">{workflow.supplierName}</p>
                          </div>
                          <Badge className={getStatusColor(workflow.status)}>
                            {workflow.status.toUpperCase()}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{Math.round(workflow.progress)}%</span>
                          </div>
                          <Progress value={workflow.progress} className="h-2" />
                        </div>

                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{workflow.totalAssets} assets</span>
                          <span>Step {workflow.currentStep + 1}/{workflow.steps.length}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="completed" className="space-y-4 mt-6">
                {completedWorkflows.map((workflow) => (
                  <Card 
                    key={workflow.id} 
                    className="cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => setSelectedWorkflow(workflow)}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold">{workflow.formType} - {workflow.referenceNumber}</h3>
                            <p className="text-sm text-gray-600">{workflow.supplierName}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            COMPLETED
                          </Badge>
                        </div>
                        
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{workflow.totalAssets} assets</span>
                          <span>Completed</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Workflow Details */}
          <div className="lg:col-span-2">
            {selectedWorkflow ? (
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>{selectedWorkflow.formType} - {selectedWorkflow.referenceNumber}</CardTitle>
                      <p className="text-gray-600 mt-1">{selectedWorkflow.supplierName}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View Form
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Progress Overview */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">Overall Progress</span>
                      <span className="font-semibold">{Math.round(selectedWorkflow.progress)}%</span>
                    </div>
                    <Progress value={selectedWorkflow.progress} className="h-3" />
                    <div className="flex justify-between text-sm text-gray-600 mt-2">
                      <span>Step {selectedWorkflow.currentStep + 1} of {selectedWorkflow.steps.length}</span>
                      <span>{selectedWorkflow.totalAssets} assets</span>
                    </div>
                  </div>

                  {/* Workflow Steps */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Workflow Steps</h3>
                    {selectedWorkflow.steps.map((step, index) => (
                      <div key={step.id} className="relative">
                        {index < selectedWorkflow.steps.length - 1 && (
                          <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200"></div>
                        )}
                        
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0 mt-1">
                            {getStepIcon(step.status)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <Card className={`${
                              step.status === 'in-progress' ? 'border-blue-500 bg-blue-50' : ''
                            }`}>
                              <CardContent className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                  <div>
                                    <h4 className="font-semibold">{step.name}</h4>
                                    <p className="text-sm text-gray-600">{step.description}</p>
                                  </div>
                                  <Badge className={getStatusColor(step.status)}>
                                    {step.status.replace('-', ' ').toUpperCase()}
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <span className="text-gray-500">Assigned to:</span>
                                    <p className="font-medium">{step.assignedTo}</p>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Due date:</span>
                                    <p className="font-medium">{step.dueDate}</p>
                                  </div>
                                </div>
                                
                                {step.completedDate && (
                                  <div className="mt-2 text-sm">
                                    <span className="text-gray-500">Completed:</span>
                                    <span className="font-medium ml-1">{step.completedDate}</span>
                                  </div>
                                )}
                                
                                {step.notes && (
                                  <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
                                    <span className="text-gray-500">Notes:</span>
                                    <p className="mt-1">{step.notes}</p>
                                  </div>
                                )}
                                
                                {step.status === 'in-progress' && (
                                  <div className="mt-3 flex gap-2">
                                    <Button 
                                      size="sm" 
                                      onClick={() => advanceWorkflowStep(selectedWorkflow.id, step.id)}
                                      className="bg-gradient-to-r from-green-600 to-green-700"
                                    >
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      Complete Step
                                    </Button>
                                    <Button variant="outline" size="sm">
                                      Add Note
                                    </Button>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center h-96">
                  <div className="text-center text-gray-500">
                    <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Select a workflow to view details</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
