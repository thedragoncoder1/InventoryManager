
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { 
  FileText, 
  Workflow, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Users, 
  Settings, 
  Eye, 
  Edit, 
  Download,
  Plus,
  ArrowRight,
  Building2,
  Package
} from "lucide-react";

interface WorkflowStep {
  id: string;
  name: string;
  description: string;
  assigneeRole: string;
  requiredActions: string[];
  estimatedTime: string;
  isOptional: boolean;
}

interface FormWorkflow {
  formId: string;
  formName: string;
  framework: 'kewpa' | 'kewps';
  category: string;
  steps: WorkflowStep[];
  currentStep: number;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  submissionId: string;
  submittedBy: string;
  submittedDate: string;
  estimatedCompletion: string;
}

export default function UnifiedFormWorkflow() {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedFramework, setSelectedFramework] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Sample workflow data
  const workflows: FormWorkflow[] = [
    {
      formId: "KEW.PA-1",
      formName: "Asset Reception Form",
      framework: "kewpa",
      category: "reception",
      steps: [
        {
          id: "step1",
          name: "Initial Submission",
          description: "Form submitted by receiving officer",
          assigneeRole: "Receiving Officer",
          requiredActions: ["Complete form", "Verify asset condition", "Upload photos"],
          estimatedTime: "30 minutes",
          isOptional: false
        },
        {
          id: "step2",
          name: "Verification",
          description: "Asset verification and validation",
          assigneeRole: "Asset Verifier",
          requiredActions: ["Physical verification", "Documentation check", "Compliance review"],
          estimatedTime: "1 hour",
          isOptional: false
        },
        {
          id: "step3",
          name: "Approval",
          description: "Department head approval",
          assigneeRole: "Department Head",
          requiredActions: ["Review submission", "Approve/reject", "Add comments if needed"],
          estimatedTime: "15 minutes",
          isOptional: false
        },
        {
          id: "step4",
          name: "Registration",
          description: "Auto-generate KEW.PA-2 or KEW.PA-3",
          assigneeRole: "System",
          requiredActions: ["Determine asset value", "Generate appropriate form", "Update registers"],
          estimatedTime: "5 minutes",
          isOptional: false
        }
      ],
      currentStep: 2,
      status: "active",
      submissionId: "PA-2025-001",
      submittedBy: "Ahmad Ali",
      submittedDate: "2025-01-08",
      estimatedCompletion: "2025-01-10"
    },
    {
      formId: "KEW.PS-1",
      formName: "Store Receipt Voucher",
      framework: "kewps",
      category: "receipt",
      steps: [
        {
          id: "step1",
          name: "Receipt Recording",
          description: "Record stock receipt from supplier",
          assigneeRole: "Store Keeper",
          requiredActions: ["Record receipt details", "Verify quantities", "Check condition"],
          estimatedTime: "20 minutes",
          isOptional: false
        },
        {
          id: "step2",
          name: "Quality Check",
          description: "Quality inspection of received items",
          assigneeRole: "Quality Inspector",
          requiredActions: ["Inspect items", "Test samples", "Document findings"],
          estimatedTime: "45 minutes",
          isOptional: false
        },
        {
          id: "step3",
          name: "Storage",
          description: "Store items in appropriate locations",
          assigneeRole: "Store Assistant",
          requiredActions: ["Assign storage locations", "Update stock cards", "Generate labels"],
          estimatedTime: "30 minutes",
          isOptional: false
        },
        {
          id: "step4",
          name: "Registration",
          description: "Auto-update KEW.PS-3 stock register",
          assigneeRole: "System",
          requiredActions: ["Update stock levels", "Generate stock cards", "Update registers"],
          estimatedTime: "2 minutes",
          isOptional: false
        }
      ],
      currentStep: 3,
      status: "active",
      submissionId: "PS-2025-015",
      submittedBy: "Siti Nurhaliza",
      submittedDate: "2025-01-07",
      estimatedCompletion: "2025-01-08"
    },
    {
      formId: "KEW.PA-12",
      formName: "Asset Inspection Report",
      framework: "kewpa",
      category: "inspection",
      steps: [
        {
          id: "step1",
          name: "Inspection Planning",
          description: "Schedule and assign inspections",
          assigneeRole: "Inspection Coordinator",
          requiredActions: ["Create inspection schedule", "Assign inspectors", "Prepare checklists"],
          estimatedTime: "2 hours",
          isOptional: false
        },
        {
          id: "step2",
          name: "Physical Inspection",
          description: "Conduct asset inspection",
          assigneeRole: "Asset Inspector",
          requiredActions: ["Physical examination", "Condition assessment", "Photo documentation"],
          estimatedTime: "4 hours",
          isOptional: false
        },
        {
          id: "step3",
          name: "Report Generation",
          description: "Generate inspection report",
          assigneeRole: "Inspector",
          requiredActions: ["Complete report", "Include findings", "Add recommendations"],
          estimatedTime: "1 hour",
          isOptional: false
        },
        {
          id: "step4",
          name: "Certification",
          description: "Issue KEW.PA-13 certificate",
          assigneeRole: "Department Head",
          requiredActions: ["Review report", "Sign certificate", "Archive documents"],
          estimatedTime: "30 minutes",
          isOptional: false
        }
      ],
      currentStep: 4,
      status: "completed",
      submissionId: "PA-2025-045",
      submittedBy: "Fatimah Hassan",
      submittedDate: "2025-01-05",
      estimatedCompletion: "2025-01-06"
    }
  ];

  const getFrameworkColor = (framework: string) => {
    switch (framework) {
      case "kewpa": return "text-blue-600 bg-blue-50 border-blue-200";
      case "kewps": return "text-green-600 bg-green-50 border-green-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-blue-600 bg-blue-50 border-blue-200";
      case "completed": return "text-green-600 bg-green-50 border-green-200";
      case "cancelled": return "text-red-600 bg-red-50 border-red-200";
      case "draft": return "text-amber-600 bg-amber-50 border-amber-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStepIcon = (stepIndex: number, currentStep: number, status: string) => {
    if (status === "completed" || stepIndex < currentStep) {
      return <CheckCircle className="h-5 w-5 text-green-600" />;
    } else if (stepIndex === currentStep) {
      return <Clock className="h-5 w-5 text-blue-600" />;
    } else {
      return <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white" />;
    }
  };

  const filteredWorkflows = workflows.filter(workflow => {
    const matchesFramework = selectedFramework === "all" || workflow.framework === selectedFramework;
    const matchesStatus = selectedStatus === "all" || workflow.status === selectedStatus;
    return matchesFramework && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Form Workflow Management"
        subtitle="Track and manage government form approval workflows"
        badges={[
          { text: "KEW.PA/KEW.PS", variant: "info" },
          { text: "Multi-Step Approval", variant: "success" },
          { text: "Auto-Integration", variant: "warning" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="active">Active Workflows</TabsTrigger>
          <TabsTrigger value="templates">Workflow Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Active Workflows */}
        <TabsContent value="active" className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <Select value={selectedFramework} onValueChange={setSelectedFramework}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Framework" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Frameworks</SelectItem>
                  <SelectItem value="kewpa">KEW.PA</SelectItem>
                  <SelectItem value="kewps">KEW.PS</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <ModernButton>
              <Plus className="h-4 w-4 mr-2" />
              Start New Workflow
            </ModernButton>
          </div>

          <div className="space-y-4">
            {filteredWorkflows.map((workflow, index) => (
              <ModernCard key={index} variant={workflow.framework}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {workflow.framework === 'kewpa' ? (
                        <Building2 className="h-6 w-6 text-blue-600" />
                      ) : (
                        <Package className="h-6 w-6 text-green-600" />
                      )}
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {workflow.formId}: {workflow.formName}
                          <ModernBadge variant={workflow.framework}>
                            {workflow.framework.toUpperCase()}
                          </ModernBadge>
                        </CardTitle>
                        <CardDescription>
                          Submitted by {workflow.submittedBy} on {workflow.submittedDate}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(workflow.status)}>
                        {workflow.status}
                      </Badge>
                      <span className="text-sm text-gray-500">ID: {workflow.submissionId}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Workflow Steps */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-gray-900">Progress</h4>
                      <span className="text-sm text-gray-500">
                        Step {workflow.currentStep + 1} of {workflow.steps.length}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {workflow.steps.map((step, stepIndex) => (
                        <React.Fragment key={step.id}>
                          <div className="flex flex-col items-center min-w-0 flex-shrink-0">
                            {getStepIcon(stepIndex, workflow.currentStep, workflow.status)}
                            <div className="mt-2 text-center min-w-24">
                              <p className="text-xs font-medium text-gray-900 leading-tight">
                                {step.name}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {step.assigneeRole}
                              </p>
                              {stepIndex === workflow.currentStep && workflow.status === "active" && (
                                <Badge size="sm" className="mt-1 text-blue-600 bg-blue-50">
                                  Current
                                </Badge>
                              )}
                            </div>
                          </div>
                          {stepIndex < workflow.steps.length - 1 && (
                            <ArrowRight className="h-4 w-4 text-gray-400 flex-shrink-0 mx-2" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Current Step Details */}
                  {workflow.status === "active" && (
                    <div className="p-4 bg-blue-50 rounded-lg mb-4">
                      <h5 className="font-medium text-blue-900 mb-2">
                        Current Step: {workflow.steps[workflow.currentStep]?.name}
                      </h5>
                      <p className="text-sm text-blue-700 mb-3">
                        {workflow.steps[workflow.currentStep]?.description}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-blue-600 font-medium mb-1">Assigned to:</p>
                          <p className="text-sm text-blue-900">
                            {workflow.steps[workflow.currentStep]?.assigneeRole}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-blue-600 font-medium mb-1">Estimated Time:</p>
                          <p className="text-sm text-blue-900">
                            {workflow.steps[workflow.currentStep]?.estimatedTime}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="text-xs text-blue-600 font-medium mb-1">Required Actions:</p>
                        <ul className="text-sm text-blue-900 list-disc list-inside">
                          {workflow.steps[workflow.currentStep]?.requiredActions.map((action, idx) => (
                            <li key={idx}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    <ModernButton variant={workflow.framework} size="sm">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </ModernButton>
                    {workflow.status === "active" && (
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Take Action
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Download className="h-3 w-3 mr-1" />
                      Export
                    </Button>
                  </div>
                </CardContent>
              </ModernCard>
            ))}
          </div>
        </TabsContent>

        {/* Workflow Templates */}
        <TabsContent value="templates" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Workflow className="h-5 w-5" />
                Workflow Templates
              </CardTitle>
              <CardDescription>
                Pre-configured workflow templates for different form types
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Building2 className="h-5 w-5 text-blue-600" />
                    <h4 className="font-semibold">KEW.PA Asset Forms</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• 4-step approval process</li>
                    <li>• Auto-registration trigger</li>
                    <li>• Value-based routing</li>
                    <li>• Integration with Info-T Aset</li>
                  </ul>
                  <ModernButton variant="kewpa" size="sm" className="mt-4">
                    Configure Template
                  </ModernButton>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="h-5 w-5 text-green-600" />
                    <h4 className="font-semibold">KEW.PS Store Forms</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• 4-step validation process</li>
                    <li>• Quality control checks</li>
                    <li>• Auto-stock updates</li>
                    <li>• Integration with iStor</li>
                  </ul>
                  <ModernButton variant="kewps" size="sm" className="mt-4">
                    Configure Template
                  </ModernButton>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ModernCard>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Workflows</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {workflows.filter(w => w.status === 'active').length}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Completed Today</p>
                    <p className="text-2xl font-bold text-green-600">
                      {workflows.filter(w => w.status === 'completed').length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Avg. Processing Time</p>
                    <p className="text-2xl font-bold text-amber-600">2.5 days</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-amber-600" />
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Users</p>
                    <p className="text-2xl font-bold text-purple-600">24</p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* Settings */}
        <TabsContent value="settings" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Workflow Configuration
              </CardTitle>
              <CardDescription>
                Configure workflow rules, notifications, and automation settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Notification Settings</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Email notifications for pending approvals</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">SMS alerts for urgent forms</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Daily workflow summary reports</span>
                    </label>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Automation Rules</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Auto-route based on asset value</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Auto-generate dependent forms</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Auto-approve low-value transactions</span>
                    </label>
                  </div>
                </div>

                <ModernButton>
                  <Settings className="h-4 w-4 mr-2" />
                  Save Configuration
                </ModernButton>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
