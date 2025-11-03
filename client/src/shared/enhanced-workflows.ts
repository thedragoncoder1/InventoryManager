/**
 * Enhanced Workflow Definitions for KEW.PA and KEW.PS
 * Based on Info-T-Aset and iStor comprehensive analysis
 * 
 * This module defines complete workflows for Malaysian Government
 * asset and store management compliance processes
 */

import { z } from "zod";
import { FormCategories, WorkflowStatus } from "./form-generator";

// Workflow Step Types
export const WorkflowStepTypes = {
  INITIATION: 'initiation',
  DATA_ENTRY: 'data_entry',
  VERIFICATION: 'verification',
  APPROVAL: 'approval',
  NOTIFICATION: 'notification',
  EXECUTION: 'execution',
  COMPLETION: 'completion',
  ARCHIVAL: 'archival'
} as const;

export type WorkflowStepType = typeof WorkflowStepTypes[keyof typeof WorkflowStepTypes];

// User Roles as per Malaysian Government structure
export const GovernmentRoles = {
  ASSET_OFFICER: 'asset_officer',           // Pegawai Aset
  STORE_OFFICER: 'store_officer',           // Pegawai Stor
  TECHNICAL_OFFICER: 'technical_officer',   // Pegawai Teknikal
  INSPECTOR: 'inspector',                   // Pegawai Pemeriksa
  DEPARTMENT_HEAD: 'department_head',       // Ketua Jabatan
  DISPOSAL_BOARD: 'disposal_board',         // Lembaga Pemeriksa Pelupusan
  INVESTIGATION_COMMITTEE: 'investigation_committee', // Jawatankuasa Penyiasat
  RECEIVING_OFFICER: 'receiving_officer',   // Pegawai Penerima
  CUSTODIAN: 'custodian'                   // Penjaga Aset/Stor
} as const;

export type GovernmentRole = typeof GovernmentRoles[keyof typeof GovernmentRoles];

// Workflow Step Definition
export const WorkflowStepSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.enum(Object.values(WorkflowStepTypes) as [string, ...string[]]),
  assignedRole: z.enum(Object.values(GovernmentRoles) as [string, ...string[]]),
  requiredFields: z.array(z.string()).optional(),
  validations: z.array(z.string()).optional(),
  timeLimit: z.number().optional(), // in hours
  autoAdvance: z.boolean().default(false),
  conditions: z.record(z.any()).optional()
});

export type WorkflowStep = z.infer<typeof WorkflowStepSchema>;

// Complete KEW.PA Workflow Definitions
export const KEW_PA_WORKFLOWS = {
  // Asset Reception & Registration Workflow (KEW.PA-1 → KEW.PA-2/3)
  ASSET_RECEPTION_REGISTRATION: {
    id: 'asset_reception_registration',
    name: 'Asset Reception & Registration',
    description: 'Complete workflow from asset receipt to registration',
    category: FormCategories.KEW_PA,
    triggerForms: ['KEW.PA-1'],
    outputForms: ['KEW.PA-2', 'KEW.PA-3'],
    steps: [
      {
        id: 'receive_delivery',
        name: 'Receive Asset Delivery',
        description: 'Physical receipt and verification of asset delivery',
        type: WorkflowStepTypes.INITIATION,
        assignedRole: GovernmentRoles.RECEIVING_OFFICER,
        requiredFields: ['deliveryDate', 'supplierName', 'deliveryOrder', 'transportDetails'],
        timeLimit: 4, // 4 hours from delivery arrival
        validations: ['verifyDeliveryDocuments', 'inspectPhysicalCondition']
      },
      {
        id: 'technical_verification',
        name: 'Technical Verification',
        description: 'Technical officer verification of asset specifications',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.TECHNICAL_OFFICER,
        requiredFields: ['specifications', 'serialNumbers', 'functionalTest'],
        timeLimit: 24,
        conditions: { requiresTechnicalVerification: true }
      },
      {
        id: 'complete_reception_form',
        name: 'Complete KEW.PA-1',
        description: 'Generate and complete asset reception form',
        type: WorkflowStepTypes.DATA_ENTRY,
        assignedRole: GovernmentRoles.ASSET_OFFICER,
        requiredFields: ['assetDetails', 'quantityReceived', 'conditionAssessment'],
        autoAdvance: true
      },
      {
        id: 'determine_asset_category',
        name: 'Determine Asset Category',
        description: 'Classify as capital asset or low-value asset',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.ASSET_OFFICER,
        requiredFields: ['originalPrice', 'maintenanceRequirement'],
        autoAdvance: true,
        conditions: {
          capitalAsset: 'originalPrice >= 1000 || requiresScheduledMaintenance',
          lowValueAsset: 'originalPrice < 1000 && !requiresScheduledMaintenance'
        }
      },
      {
        id: 'generate_asset_registration',
        name: 'Generate Asset Registration',
        description: 'Auto-generate KEW.PA-2 or KEW.PA-3 based on category',
        type: WorkflowStepTypes.EXECUTION,
        assignedRole: GovernmentRoles.ASSET_OFFICER,
        autoAdvance: true
      },
      {
        id: 'department_head_approval',
        name: 'Department Head Verification',
        description: 'Department head verification and approval',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['verificationSignature', 'approvalDate'],
        timeLimit: 72
      },
      {
        id: 'asset_tagging',
        name: 'Asset Tagging & QR Code',
        description: 'Generate QR codes and apply asset tags',
        type: WorkflowStepTypes.EXECUTION,
        assignedRole: GovernmentRoles.ASSET_OFFICER,
        requiredFields: ['assetTag', 'qrCode', 'physicalTagging'],
        autoAdvance: true
      },
      {
        id: 'registration_completion',
        name: 'Registration Completion',
        description: 'Finalize asset registration and update registry',
        type: WorkflowStepTypes.COMPLETION,
        assignedRole: GovernmentRoles.ASSET_OFFICER,
        autoAdvance: true
      }
    ]
  },

  // Asset Inspection Workflow (KEW.PA-10, KEW.PA-11, KEW.PA-12)
  ASSET_INSPECTION: {
    id: 'asset_inspection',
    name: 'Asset Inspection Process',
    description: 'Annual/periodic asset inspection workflow',
    category: FormCategories.KEW_PA,
    triggerForms: ['KEW.PA-10', 'KEW.PA-11'],
    outputForms: ['KEW.PA-12'],
    steps: [
      {
        id: 'assign_inspector',
        name: 'Assign Inspector',
        description: 'Assign certified inspector for asset inspection',
        type: WorkflowStepTypes.INITIATION,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['inspectorName', 'inspectorPosition', 'assignmentDate'],
        timeLimit: 48
      },
      {
        id: 'physical_inspection',
        name: 'Conduct Physical Inspection',
        description: '100% physical verification of assets',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.INSPECTOR,
        requiredFields: ['assetLocation', 'physicalCondition', 'operationalStatus'],
        timeLimit: 168 // 1 week
      },
      {
        id: 'record_findings',
        name: 'Record Inspection Findings',
        description: 'Document inspection results and discrepancies',
        type: WorkflowStepTypes.DATA_ENTRY,
        assignedRole: GovernmentRoles.INSPECTOR,
        requiredFields: ['inspectionFindings', 'discrepancies', 'recommendations'],
        autoAdvance: true
      },
      {
        id: 'inspection_report_generation',
        name: 'Generate Inspection Report',
        description: 'Auto-generate KEW.PA-10 or KEW.PA-11',
        type: WorkflowStepTypes.EXECUTION,
        assignedRole: GovernmentRoles.INSPECTOR,
        autoAdvance: true
      },
      {
        id: 'department_certification',
        name: 'Department Head Certification',
        description: 'Generate annual inspection certificate (KEW.PA-12)',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['certificationDate', 'certificateNumber'],
        timeLimit: 72
      }
    ]
  },

  // Asset Disposal Workflow (KEW.PA-19 to KEW.PA-23)
  ASSET_DISPOSAL: {
    id: 'asset_disposal',
    name: 'Asset Disposal Process',
    description: 'Complete asset disposal from proposal to completion',
    category: FormCategories.KEW_PA,
    triggerForms: ['KEW.PA-19'],
    outputForms: ['KEW.PA-20', 'KEW.PA-21', 'KEW.PA-22', 'KEW.PA-23'],
    steps: [
      {
        id: 'disposal_proposal',
        name: 'Submit Disposal Proposal',
        description: 'Submit asset disposal proposal with justification',
        type: WorkflowStepTypes.INITIATION,
        assignedRole: GovernmentRoles.ASSET_OFFICER,
        requiredFields: ['disposalReason', 'assetCondition', 'estimatedValue'],
        timeLimit: 24
      },
      {
        id: 'technical_assessment',
        name: 'Technical Assessment (PEP)',
        description: 'Technical evaluation for disposal eligibility',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.TECHNICAL_OFFICER,
        requiredFields: ['technicalAssessment', 'pepCertificate'],
        timeLimit: 72,
        conditions: { requiresTechnicalAssessment: true }
      },
      {
        id: 'appoint_disposal_board',
        name: 'Appoint Disposal Board',
        description: 'Establish disposal examination board (KEW.PA-20)',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['boardMembers', 'appointmentDate'],
        timeLimit: 48
      },
      {
        id: 'board_inspection',
        name: 'Board Inspection & Recommendation',
        description: 'Board physical inspection and disposal recommendation',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.DISPOSAL_BOARD,
        requiredFields: ['boardInspection', 'disposalMethod', 'estimatedValue'],
        timeLimit: 168
      },
      {
        id: 'disposal_approval',
        name: 'Disposal Approval',
        description: 'Final approval for asset disposal',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['approvalReference', 'approvedMethod'],
        timeLimit: 72
      },
      {
        id: 'execute_disposal',
        name: 'Execute Disposal',
        description: 'Carry out approved disposal method',
        type: WorkflowStepTypes.EXECUTION,
        assignedRole: GovernmentRoles.ASSET_OFFICER,
        requiredFields: ['disposalDate', 'disposalLocation', 'executionDetails'],
        timeLimit: 720 // 30 days
      },
      {
        id: 'witness_destruction',
        name: 'Witness Destruction (if applicable)',
        description: 'Witness and certify physical destruction (KEW.PA-22)',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.DISPOSAL_BOARD,
        requiredFields: ['witnessSignatures', 'destructionMethod'],
        conditions: { disposalMethod: 'destruction' }
      },
      {
        id: 'disposal_certification',
        name: 'Disposal Certification',
        description: 'Generate disposal certificate (KEW.PA-23)',
        type: WorkflowStepTypes.COMPLETION,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['certificateNumber', 'finalConfirmation'],
        autoAdvance: true
      }
    ]
  }
};

// Complete KEW.PS Workflow Definitions
export const KEW_PS_WORKFLOWS = {
  // Stock Receipt & Registration Workflow (KEW.PS-1 → KEW.PS-3)
  STOCK_RECEPTION_REGISTRATION: {
    id: 'stock_reception_registration',
    name: 'Stock Reception & Registration',
    description: 'Complete workflow from stock receipt to registration',
    category: FormCategories.KEW_PS,
    triggerForms: ['KEW.PS-1'],
    outputForms: ['KEW.PS-2', 'KEW.PS-3'],
    steps: [
      {
        id: 'receive_stock_delivery',
        name: 'Receive Stock Delivery',
        description: 'Physical receipt and inspection of stock delivery',
        type: WorkflowStepTypes.INITIATION,
        assignedRole: GovernmentRoles.RECEIVING_OFFICER,
        requiredFields: ['deliveryDate', 'supplierName', 'deliveryOrder'],
        timeLimit: 4
      },
      {
        id: 'quality_inspection',
        name: 'Quality Inspection',
        description: 'Inspect received stock for quality and quantity',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['quantityVerification', 'qualityAssessment'],
        timeLimit: 8
      },
      {
        id: 'handle_rejections',
        name: 'Handle Rejections (if applicable)',
        description: 'Process rejected items and generate KEW.PS-2',
        type: WorkflowStepTypes.DATA_ENTRY,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['rejectionReason', 'rejectedQuantity'],
        conditions: { hasRejections: true },
        autoAdvance: true
      },
      {
        id: 'complete_receipt_form',
        name: 'Complete KEW.PS-1',
        description: 'Generate stock receipt form',
        type: WorkflowStepTypes.DATA_ENTRY,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['stockDetails', 'receivedQuantity'],
        autoAdvance: true
      },
      {
        id: 'verify_receipt',
        name: 'Verify Receipt',
        description: 'Verify stock receipt in Supply and Control Module',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['receiptVerification'],
        autoAdvance: true
      },
      {
        id: 'register_storage',
        name: 'Register Storage',
        description: 'Register stock in storage and generate KEW.PS-3',
        type: WorkflowStepTypes.EXECUTION,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['storageLocation', 'stockCard'],
        autoAdvance: true
      },
      {
        id: 'confirm_storage',
        name: 'Confirm Storage',
        description: 'Confirm stock storage and update KEW.PS-3',
        type: WorkflowStepTypes.COMPLETION,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        autoAdvance: true
      }
    ]
  },

  // Stock Verification Workflow (KEW.PS-10 to KEW.PS-13)
  STOCK_VERIFICATION: {
    id: 'stock_verification',
    name: 'Annual Stock Verification',
    description: 'Complete annual stock verification process',
    category: FormCategories.KEW_PS,
    triggerForms: ['KEW.PS-10'],
    outputForms: ['KEW.PS-11', 'KEW.PS-12', 'KEW.PS-13'],
    steps: [
      {
        id: 'register_verification_task',
        name: 'Register Verification Task',
        description: 'Register new verification task in Store Verification Module',
        type: WorkflowStepTypes.INITIATION,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['verificationYear', 'storeName'],
        timeLimit: 48
      },
      {
        id: 'appoint_verifier',
        name: 'Appoint Store Verifier',
        description: 'Appoint qualified store verification officer',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['verifierName', 'verifierPosition', 'appointmentDate'],
        timeLimit: 24
      },
      {
        id: 'conduct_verification',
        name: 'Conduct Physical Verification',
        description: '100% physical stock count vs records',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.INSPECTOR,
        requiredFields: ['physicalCount', 'recordCount', 'discrepancies'],
        timeLimit: 240 // 10 days
      },
      {
        id: 'generate_verification_form',
        name: 'Generate KEW.PS-10',
        description: 'Generate store verification form with findings',
        type: WorkflowStepTypes.DATA_ENTRY,
        assignedRole: GovernmentRoles.INSPECTOR,
        requiredFields: ['verificationFindings', 'obsoleteStock', 'damagedStock'],
        autoAdvance: true
      },
      {
        id: 'assess_performance',
        name: 'Assess Store Performance',
        description: 'Generate performance assessment (KEW.PS-11)',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.INSPECTOR,
        requiredFields: ['performanceCriteria', 'performanceScore'],
        autoAdvance: true
      },
      {
        id: 'generate_report',
        name: 'Generate Verification Report',
        description: 'Comprehensive verification report (KEW.PS-13)',
        type: WorkflowStepTypes.EXECUTION,
        assignedRole: GovernmentRoles.INSPECTOR,
        autoAdvance: true
      },
      {
        id: 'department_head_confirmation',
        name: 'Department Head Confirmation',
        description: 'Confirm verification and generate certificate (KEW.PS-12)',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['confirmationDate', 'certificateNumber'],
        timeLimit: 72
      }
    ]
  },

  // Stock Disposal Workflow (KEW.PS-19 to KEW.PS-22)
  STOCK_DISPOSAL: {
    id: 'stock_disposal',
    name: 'Stock Disposal Process',
    description: 'Complete stock disposal from proposal to completion',
    category: FormCategories.KEW_PS,
    triggerForms: ['KEW.PS-20'],
    outputForms: ['KEW.PS-19', 'KEW.PS-21', 'KEW.PS-22'],
    steps: [
      {
        id: 'identify_disposal_stock',
        name: 'Identify Stock for Disposal',
        description: 'Identify obsolete, damaged, expired, or surplus stock',
        type: WorkflowStepTypes.INITIATION,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['stockIdentification', 'disposalReason'],
        timeLimit: 24
      },
      {
        id: 'register_disposal',
        name: 'Register Disposal Process',
        description: 'Register disposal in Disposal Module',
        type: WorkflowStepTypes.DATA_ENTRY,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['disposalRegistration'],
        autoAdvance: true
      },
      {
        id: 'appoint_examination_board',
        name: 'Appoint Examination Board',
        description: 'Generate KEW.PS-19 board appointment',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['boardMembers', 'examinationDate'],
        timeLimit: 48
      },
      {
        id: 'complete_disposal_form',
        name: 'Complete Disposal Form',
        description: 'Generate KEW.PS-20 with disposal details',
        type: WorkflowStepTypes.DATA_ENTRY,
        assignedRole: GovernmentRoles.DISPOSAL_BOARD,
        requiredFields: ['disposalMethod', 'estimatedValue'],
        timeLimit: 72
      },
      {
        id: 'execute_disposal_method',
        name: 'Execute Disposal Method',
        description: 'Carry out approved disposal method',
        type: WorkflowStepTypes.EXECUTION,
        assignedRole: GovernmentRoles.STORE_OFFICER,
        requiredFields: ['executionDetails', 'disposalDate'],
        timeLimit: 240
      },
      {
        id: 'witness_destruction',
        name: 'Witness Destruction (if applicable)',
        description: 'Generate destruction certificate (KEW.PS-21)',
        type: WorkflowStepTypes.VERIFICATION,
        assignedRole: GovernmentRoles.DISPOSAL_BOARD,
        requiredFields: ['witnessSignatures', 'destructionDetails'],
        conditions: { disposalMethod: 'destruction' }
      },
      {
        id: 'department_head_confirmation',
        name: 'Department Head Confirmation',
        description: 'Confirm disposal completion',
        type: WorkflowStepTypes.APPROVAL,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['confirmationDate'],
        timeLimit: 72
      },
      {
        id: 'generate_disposal_certificate',
        name: 'Generate Disposal Certificate',
        description: 'Generate final disposal certificate (KEW.PS-22)',
        type: WorkflowStepTypes.COMPLETION,
        assignedRole: GovernmentRoles.DEPARTMENT_HEAD,
        requiredFields: ['certificateNumber'],
        autoAdvance: true
      }
    ]
  }
};

// Combined workflow definitions
export const ALL_WORKFLOWS = {
  ...KEW_PA_WORKFLOWS,
  ...KEW_PS_WORKFLOWS
} as const;

export type WorkflowId = keyof typeof ALL_WORKFLOWS;
export type WorkflowDefinition = typeof ALL_WORKFLOWS[WorkflowId];

// Workflow execution schema
export const WorkflowExecutionSchema = z.object({
  workflowId: z.string(),
  instanceId: z.string(),
  currentStepId: z.string(),
  status: z.enum(Object.values(WorkflowStatus) as [string, ...string[]]),
  assignedTo: z.string(),
  dueDate: z.string().optional(),
  executionData: z.record(z.any()),
  stepHistory: z.array(z.object({
    stepId: z.string(),
    completedAt: z.string(),
    completedBy: z.string(),
    data: z.record(z.any()).optional()
  })),
  notifications: z.array(z.object({
    type: z.string(),
    recipient: z.string(),
    sentAt: z.string(),
    message: z.string()
  })).optional()
});

export type WorkflowExecution = z.infer<typeof WorkflowExecutionSchema>;

// Workflow management utilities
export class WorkflowManager {
  static getWorkflowsByCategory(category: FormCategories): WorkflowDefinition[] {
    return Object.values(ALL_WORKFLOWS).filter(workflow => workflow.category === category);
  }

  static getNextStep(workflowId: WorkflowId, currentStepId: string): WorkflowStep | null {
    const workflow = ALL_WORKFLOWS[workflowId];
    const currentIndex = workflow.steps.findIndex(step => step.id === currentStepId);
    
    if (currentIndex === -1 || currentIndex >= workflow.steps.length - 1) {
      return null;
    }
    
    return workflow.steps[currentIndex + 1];
  }

  static canAdvanceStep(step: WorkflowStep, executionData: any): boolean {
    if (!step.requiredFields) return true;
    
    return step.requiredFields.every(field => 
      executionData[field] !== undefined && 
      executionData[field] !== null && 
      executionData[field] !== ''
    );
  }

  static isStepOverdue(step: WorkflowStep, startTime: Date): boolean {
    if (!step.timeLimit) return false;
    
    const now = new Date();
    const deadline = new Date(startTime.getTime() + (step.timeLimit * 60 * 60 * 1000));
    
    return now > deadline;
  }

  static getAssignableRoles(stepId: string, workflowId: WorkflowId): GovernmentRole[] {
    const workflow = ALL_WORKFLOWS[workflowId];
    const step = workflow.steps.find(s => s.id === stepId);
    
    return step ? [step.assignedRole] : [];
  }
}

// Notification templates for workflow steps
export const NotificationTemplates = {
  STEP_ASSIGNED: {
    subject: 'New workflow step assigned: {stepName}',
    body: 'You have been assigned a new step in workflow {workflowName}. Please complete by {dueDate}.'
  },
  STEP_OVERDUE: {
    subject: 'Overdue workflow step: {stepName}',
    body: 'The workflow step {stepName} in {workflowName} is overdue. Please complete immediately.'
  },
  APPROVAL_REQUIRED: {
    subject: 'Approval required: {stepName}',
    body: 'Your approval is required for {stepName} in workflow {workflowName}.'
  },
  WORKFLOW_COMPLETED: {
    subject: 'Workflow completed: {workflowName}',
    body: 'The workflow {workflowName} has been successfully completed.'
  }
};