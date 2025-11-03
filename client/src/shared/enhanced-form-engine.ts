
/**
 * Enhanced Form Generation Engine
 * Integrates KEW.PA and KEW.PS forms with workflow automation
 * Supports digital signatures, QR codes, and compliance tracking
 */

import { z } from "zod";

// Enhanced Form Categories
export const EnhancedFormCategories = {
  KEW_PA: 'KEW.PA',
  KEW_PS: 'KEW.PS',
  CUSTOM: 'CUSTOM'
} as const;

export type EnhancedFormCategory = typeof EnhancedFormCategories[keyof typeof EnhancedFormCategories];

// Digital Form Features
export const DigitalFeatures = {
  DIGITAL_SIGNATURE: 'digital_signature',
  QR_CODE: 'qr_code',
  BARCODE: 'barcode',
  WATERMARK: 'watermark',
  ENCRYPTION: 'encryption',
  AUDIT_TRAIL: 'audit_trail'
} as const;

// Form Processing Status
export const ProcessingStatus = {
  DRAFT: 'draft',
  SUBMITTED: 'submitted',
  IN_REVIEW: 'in_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  ARCHIVED: 'archived',
  CANCELLED: 'cancelled'
} as const;

export type ProcessingStatusType = typeof ProcessingStatus[keyof typeof ProcessingStatus];

// Enhanced Form Definition Schema
export const EnhancedFormSchema = z.object({
  formId: z.string(),
  formCode: z.string(),
  title: z.string(),
  titleEn: z.string().optional(),
  category: z.enum([EnhancedFormCategories.KEW_PA, EnhancedFormCategories.KEW_PS, EnhancedFormCategories.CUSTOM]),
  version: z.string().default('1.0'),
  isOfficial: z.boolean().default(false),
  digitalFeatures: z.array(z.string()).default([]),
  
  // Form Structure
  sections: z.array(z.object({
    id: z.string(),
    title: z.string(),
    fields: z.array(z.object({
      id: z.string(),
      type: z.enum(['text', 'number', 'date', 'select', 'textarea', 'checkbox', 'radio', 'file']),
      label: z.string(),
      required: z.boolean().default(false),
      validation: z.object({
        min: z.number().optional(),
        max: z.number().optional(),
        pattern: z.string().optional(),
        custom: z.string().optional()
      }).optional(),
      options: z.array(z.string()).optional() // for select/radio fields
    }))
  })),
  
  // Workflow Configuration
  workflow: z.object({
    steps: z.array(z.object({
      id: z.string(),
      name: z.string(),
      assigneeRole: z.string(),
      requiredActions: z.array(z.string()),
      isOptional: z.boolean().default(false),
      estimatedTime: z.string(),
      autoComplete: z.boolean().default(false)
    })),
    autoTriggers: z.array(z.string()).default([]),
    notifications: z.object({
      email: z.boolean().default(true),
      sms: z.boolean().default(false),
      system: z.boolean().default(true)
    })
  }),
  
  // Integration Settings
  integration: z.object({
    infoTAset: z.boolean().default(false),
    iStor: z.boolean().default(false),
    externalAPIs: z.array(z.string()).default([]),
    syncRules: z.array(z.object({
      trigger: z.string(),
      action: z.string(),
      target: z.string()
    })).default([])
  }),
  
  // Output Configuration
  output: z.object({
    formats: z.array(z.enum(['PDF', 'Excel', 'Word', 'JSON'])).default(['PDF']),
    templates: z.array(z.string()).default([]),
    distribution: z.object({
      email: z.boolean().default(false),
      print: z.boolean().default(true),
      archive: z.boolean().default(true)
    })
  }),
  
  // Compliance & Security
  compliance: z.object({
    retentionPeriod: z.number().default(7), // years
    accessLevel: z.enum(['public', 'internal', 'confidential', 'secret']).default('internal'),
    auditRequired: z.boolean().default(true),
    digitalSignatureRequired: z.boolean().default(false),
    encryptionRequired: z.boolean().default(false)
  })
});

export type EnhancedFormDefinition = z.infer<typeof EnhancedFormSchema>;

// Form Submission Schema
export const FormSubmissionSchema = z.object({
  submissionId: z.string(),
  formId: z.string(),
  submittedBy: z.string(),
  submittedDate: z.string(),
  currentStep: z.number().default(0),
  status: z.enum(Object.values(ProcessingStatus) as [string, ...string[]]),
  
  // Form Data
  data: z.record(z.any()),
  attachments: z.array(z.object({
    id: z.string(),
    filename: z.string(),
    type: z.string(),
    size: z.number(),
    url: z.string()
  })).default([]),
  
  // Digital Features
  digitalSignature: z.object({
    signed: z.boolean().default(false),
    signerName: z.string().optional(),
    signedDate: z.string().optional(),
    certificate: z.string().optional()
  }).optional(),
  
  qrCode: z.string().optional(),
  barcode: z.string().optional(),
  
  // Workflow Tracking
  workflowHistory: z.array(z.object({
    stepId: z.string(),
    stepName: z.string(),
    assignee: z.string(),
    action: z.string(),
    timestamp: z.string(),
    comments: z.string().optional(),
    attachments: z.array(z.string()).default([])
  })).default([]),
  
  // System Metadata
  metadata: z.object({
    createdAt: z.string(),
    updatedAt: z.string(),
    version: z.string(),
    source: z.string(),
    ipAddress: z.string().optional(),
    userAgent: z.string().optional()
  })
});

export type FormSubmission = z.infer<typeof FormSubmissionSchema>;

// Enhanced Form Generator Class
export class EnhancedFormGenerator {
  private static forms: Map<string, EnhancedFormDefinition> = new Map();
  private static submissions: Map<string, FormSubmission> = new Map();
  
  // Register form definition
  static registerForm(form: EnhancedFormDefinition): void {
    this.forms.set(form.formId, form);
  }
  
  // Get form definition
  static getForm(formId: string): EnhancedFormDefinition | undefined {
    return this.forms.get(formId);
  }
  
  // Create new form submission
  static createSubmission(formId: string, data: any, submittedBy: string): string {
    const form = this.getForm(formId);
    if (!form) {
      throw new Error(`Form ${formId} not found`);
    }
    
    const submissionId = `${formId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const submission: FormSubmission = {
      submissionId,
      formId,
      submittedBy,
      submittedDate: new Date().toISOString(),
      currentStep: 0,
      status: ProcessingStatus.SUBMITTED,
      data,
      attachments: [],
      workflowHistory: [{
        stepId: 'initial',
        stepName: 'Form Submitted',
        assignee: submittedBy,
        action: 'submit',
        timestamp: new Date().toISOString(),
        attachments: []
      }],
      metadata: {
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: form.version,
        source: 'web_form'
      }
    };
    
    // Generate QR code if required
    if (form.digitalFeatures.includes(DigitalFeatures.QR_CODE)) {
      submission.qrCode = this.generateQRCode(submissionId);
    }
    
    // Generate barcode if required
    if (form.digitalFeatures.includes(DigitalFeatures.BARCODE)) {
      submission.barcode = this.generateBarcode(submissionId);
    }
    
    this.submissions.set(submissionId, submission);
    
    // Trigger auto-workflows
    this.triggerAutoWorkflows(form, submission);
    
    return submissionId;
  }
  
  // Update submission status
  static updateSubmission(submissionId: string, updates: Partial<FormSubmission>): boolean {
    const submission = this.submissions.get(submissionId);
    if (!submission) {
      return false;
    }
    
    const updatedSubmission = {
      ...submission,
      ...updates,
      metadata: {
        ...submission.metadata,
        updatedAt: new Date().toISOString()
      }
    };
    
    this.submissions.set(submissionId, updatedSubmission);
    return true;
  }
  
  // Process workflow step
  static processWorkflowStep(
    submissionId: string, 
    stepId: string, 
    action: string, 
    assignee: string, 
    comments?: string
  ): boolean {
    const submission = this.submissions.get(submissionId);
    const form = submission ? this.getForm(submission.formId) : undefined;
    
    if (!submission || !form) {
      return false;
    }
    
    const currentStep = form.workflow.steps[submission.currentStep];
    if (!currentStep || currentStep.id !== stepId) {
      return false;
    }
    
    // Add to workflow history
    submission.workflowHistory.push({
      stepId,
      stepName: currentStep.name,
      assignee,
      action,
      timestamp: new Date().toISOString(),
      comments,
      attachments: []
    });
    
    // Move to next step if approved
    if (action === 'approve') {
      if (submission.currentStep < form.workflow.steps.length - 1) {
        submission.currentStep++;
        submission.status = ProcessingStatus.IN_REVIEW;
      } else {
        submission.status = ProcessingStatus.APPROVED;
        
        // Trigger completion workflows
        this.triggerCompletionWorkflows(form, submission);
      }
    } else if (action === 'reject') {
      submission.status = ProcessingStatus.REJECTED;
    }
    
    submission.metadata.updatedAt = new Date().toISOString();
    this.submissions.set(submissionId, submission);
    
    // Send notifications
    this.sendNotifications(form, submission, action);
    
    return true;
  }
  
  // Generate QR Code
  private static generateQRCode(submissionId: string): string {
    // In real implementation, this would generate actual QR code
    return `QR-${submissionId}`;
  }
  
  // Generate Barcode
  private static generateBarcode(submissionId: string): string {
    // In real implementation, this would generate actual barcode
    return `BC-${submissionId.replace(/-/g, '').substr(0, 12)}`;
  }
  
  // Trigger auto workflows
  private static triggerAutoWorkflows(form: EnhancedFormDefinition, submission: FormSubmission): void {
    form.workflow.autoTriggers.forEach(trigger => {
      // Implement auto-trigger logic based on form data
      console.log(`Auto-triggering: ${trigger} for ${submission.submissionId}`);
    });
  }
  
  // Trigger completion workflows
  private static triggerCompletionWorkflows(form: EnhancedFormDefinition, submission: FormSubmission): void {
    // Auto-generate dependent forms
    if (form.formId === 'KEW.PA-1') {
      // Determine if should generate KEW.PA-2 or KEW.PA-3
      const assetValue = parseFloat(submission.data.totalValue || '0');
      if (assetValue >= 1000) {
        this.autoGenerateForm('KEW.PA-2', submission.data, submission.submittedBy);
      } else {
        this.autoGenerateForm('KEW.PA-3', submission.data, submission.submittedBy);
      }
    }
    
    // Update external systems
    if (form.integration.infoTAset) {
      this.syncWithInfoTAset(submission);
    }
    
    if (form.integration.iStor) {
      this.syncWithIStor(submission);
    }
  }
  
  // Auto-generate dependent forms
  private static autoGenerateForm(formId: string, sourceData: any, submittedBy: string): string {
    // Transform data for target form
    const transformedData = this.transformDataForForm(formId, sourceData);
    return this.createSubmission(formId, transformedData, `SYSTEM_AUTO_${submittedBy}`);
  }
  
  // Transform data between forms
  private static transformDataForForm(formId: string, sourceData: any): any {
    const transformations: Record<string, any> = {
      'KEW.PA-2': {
        nationalCode: sourceData.assetCode || `NA${Date.now()}`,
        originalValue: sourceData.totalValue,
        acquisitionDate: sourceData.receiptDate,
        assetCategory: this.categorizeAsset(sourceData.assetDescription)
      },
      'KEW.PA-3': {
        nationalCode: sourceData.assetCode || `LV${Date.now()}`,
        acquisitionPrice: sourceData.unitPrice,
        quantity: sourceData.quantity,
        assetType: sourceData.assetDescription
      }
    };
    
    return transformations[formId] || sourceData;
  }
  
  // Categorize asset based on description
  private static categorizeAsset(description: string): string {
    const lowerDesc = description.toLowerCase();
    if (lowerDesc.includes('computer') || lowerDesc.includes('laptop')) return 'computer';
    if (lowerDesc.includes('furniture') || lowerDesc.includes('chair') || lowerDesc.includes('desk')) return 'furniture';
    if (lowerDesc.includes('vehicle') || lowerDesc.includes('car')) return 'vehicle';
    if (lowerDesc.includes('equipment') || lowerDesc.includes('machine')) return 'equipment';
    return 'other';
  }
  
  // Send notifications
  private static sendNotifications(
    form: EnhancedFormDefinition, 
    submission: FormSubmission, 
    action: string
  ): void {
    if (form.workflow.notifications.system) {
      console.log(`System notification: ${action} on ${submission.submissionId}`);
    }
    
    if (form.workflow.notifications.email) {
      console.log(`Email notification: ${action} on ${submission.submissionId}`);
    }
    
    if (form.workflow.notifications.sms) {
      console.log(`SMS notification: ${action} on ${submission.submissionId}`);
    }
  }
  
  // Integration methods
  private static syncWithInfoTAset(submission: FormSubmission): void {
    console.log(`Syncing with Info-T Aset: ${submission.submissionId}`);
    // Implement Info-T Aset integration
  }
  
  private static syncWithIStor(submission: FormSubmission): void {
    console.log(`Syncing with iStor: ${submission.submissionId}`);
    // Implement iStor integration
  }
  
  // Get all submissions
  static getAllSubmissions(): FormSubmission[] {
    return Array.from(this.submissions.values());
  }
  
  // Get submission by ID
  static getSubmission(submissionId: string): FormSubmission | undefined {
    return this.submissions.get(submissionId);
  }
  
  // Get submissions by status
  static getSubmissionsByStatus(status: ProcessingStatusType): FormSubmission[] {
    return Array.from(this.submissions.values()).filter(s => s.status === status);
  }
  
  // Get submissions by form ID
  static getSubmissionsByForm(formId: string): FormSubmission[] {
    return Array.from(this.submissions.values()).filter(s => s.formId === formId);
  }
  
  // Export form to PDF
  static exportToPDF(submissionId: string): string {
    const submission = this.getSubmission(submissionId);
    const form = submission ? this.getForm(submission.formId) : undefined;
    
    if (!submission || !form) {
      throw new Error('Submission or form not found');
    }
    
    // In real implementation, generate PDF using a library like jsPDF
    return `PDF export for ${submissionId}`;
  }
  
  // Validate form data
  static validateFormData(formId: string, data: any): { valid: boolean; errors: string[] } {
    const form = this.getForm(formId);
    if (!form) {
      return { valid: false, errors: ['Form not found'] };
    }
    
    const errors: string[] = [];
    
    form.sections.forEach(section => {
      section.fields.forEach(field => {
        const value = data[field.id];
        
        // Required field validation
        if (field.required && (value === undefined || value === null || value === '')) {
          errors.push(`${field.label} is required`);
        }
        
        // Type validation
        if (value !== undefined && value !== null && value !== '') {
          if (field.type === 'number' && isNaN(Number(value))) {
            errors.push(`${field.label} must be a number`);
          }
          
          if (field.type === 'date' && isNaN(Date.parse(value))) {
            errors.push(`${field.label} must be a valid date`);
          }
          
          // Custom validation
          if (field.validation) {
            if (field.validation.min && Number(value) < field.validation.min) {
              errors.push(`${field.label} must be at least ${field.validation.min}`);
            }
            
            if (field.validation.max && Number(value) > field.validation.max) {
              errors.push(`${field.label} must be at most ${field.validation.max}`);
            }
            
            if (field.validation.pattern && !new RegExp(field.validation.pattern).test(value)) {
              errors.push(`${field.label} format is invalid`);
            }
          }
        }
      });
    });
    
    return { valid: errors.length === 0, errors };
  }
}

// Initialize with sample forms
export const initializeEnhancedForms = () => {
  // KEW.PA-1 Form Definition
  const kewpa1: EnhancedFormDefinition = {
    formId: 'KEW.PA-1',
    formCode: 'KEW.PA-1',
    title: 'Borang Terimaan Aset',
    titleEn: 'Asset Reception Form',
    category: EnhancedFormCategories.KEW_PA,
    version: '2.1',
    isOfficial: true,
    digitalFeatures: [DigitalFeatures.QR_CODE, DigitalFeatures.DIGITAL_SIGNATURE, DigitalFeatures.AUDIT_TRAIL],
    
    sections: [
      {
        id: 'supplier_info',
        title: 'Supplier Information',
        fields: [
          { id: 'receiptDate', type: 'date', label: 'Receipt Date', required: true },
          { id: 'supplierName', type: 'text', label: 'Supplier Name', required: true },
          { id: 'supplierAddress', type: 'textarea', label: 'Supplier Address', required: true }
        ]
      },
      {
        id: 'asset_info',
        title: 'Asset Information',
        fields: [
          { id: 'assetDescription', type: 'textarea', label: 'Asset Description', required: true },
          { id: 'quantity', type: 'number', label: 'Quantity', required: true, validation: { min: 1 } },
          { id: 'unitPrice', type: 'number', label: 'Unit Price (RM)', required: true, validation: { min: 0 } },
          { id: 'totalValue', type: 'number', label: 'Total Value (RM)', required: true }
        ]
      }
    ],
    
    workflow: {
      steps: [
        {
          id: 'submit',
          name: 'Initial Submission',
          assigneeRole: 'Receiving Officer',
          requiredActions: ['Complete form', 'Verify condition'],
          isOptional: false,
          estimatedTime: '30 minutes',
          autoComplete: false
        },
        {
          id: 'verify',
          name: 'Verification',
          assigneeRole: 'Asset Verifier',
          requiredActions: ['Physical verification', 'Documentation check'],
          isOptional: false,
          estimatedTime: '1 hour',
          autoComplete: false
        },
        {
          id: 'approve',
          name: 'Approval',
          assigneeRole: 'Department Head',
          requiredActions: ['Review submission', 'Approve/reject'],
          isOptional: false,
          estimatedTime: '15 minutes',
          autoComplete: false
        },
        {
          id: 'register',
          name: 'Auto-Registration',
          assigneeRole: 'System',
          requiredActions: ['Generate registration form'],
          isOptional: false,
          estimatedTime: '2 minutes',
          autoComplete: true
        }
      ],
      autoTriggers: ['KEW.PA-2', 'KEW.PA-3'],
      notifications: {
        email: true,
        sms: false,
        system: true
      }
    },
    
    integration: {
      infoTAset: true,
      iStor: false,
      externalAPIs: ['gov_asset_registry'],
      syncRules: [
        { trigger: 'approval', action: 'sync_asset_data', target: 'info_t_aset' }
      ]
    },
    
    output: {
      formats: ['PDF', 'Excel'],
      templates: ['official_template', 'summary_template'],
      distribution: {
        email: true,
        print: true,
        archive: true
      }
    },
    
    compliance: {
      retentionPeriod: 7,
      accessLevel: 'internal',
      auditRequired: true,
      digitalSignatureRequired: true,
      encryptionRequired: false
    }
  };
  
  EnhancedFormGenerator.registerForm(kewpa1);
  
  // Add more forms as needed...
};
