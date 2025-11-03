import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Receipt, 
  Database, 
  Truck, 
  RotateCcw, 
  CheckCircle, 
  Settings, 
  Archive,
  FileX,
  UserCheck,
  Building2,
  BarChart3
} from "lucide-react";
import { IStorModule, IStorModules, IStorWorkflowEngine } from "@shared/istor-workflows";

interface IStorModuleCardProps {
  module: IStorModule;
  onModuleClick: (module: IStorModule) => void;
  disabled?: boolean;
}

export function IStorModuleCard({ module, onModuleClick, disabled = false }: IStorModuleCardProps) {
  const getModuleIcon = (module: IStorModule) => {
    const iconMap = {
      [IStorModules.CONTROL_CENTER]: Settings,
      [IStorModules.STORE_ADMIN]: Building2,
      [IStorModules.RECEIPT]: Receipt,
      [IStorModules.SUPPLY_CONTROL]: Database,
      [IStorModules.STORAGE]: Package,
      [IStorModules.PACKAGING_DELIVERY]: Truck,
      [IStorModules.RETURN]: RotateCcw,
      [IStorModules.VERIFICATION]: CheckCircle,
      [IStorModules.ADJUSTMENT]: BarChart3,
      [IStorModules.DISPOSAL]: Archive,
      [IStorModules.WRITEOFF]: FileX,
      [IStorModules.TAKEOVER]: UserCheck
    };

    return iconMap[module] || Package;
  };

  const getModuleTitle = (module: IStorModule) => {
    const titleMap = {
      [IStorModules.CONTROL_CENTER]: "Control Center Module",
      [IStorModules.STORE_ADMIN]: "Store Admin Module", 
      [IStorModules.RECEIPT]: "Receipt Module",
      [IStorModules.SUPPLY_CONTROL]: "Supply and Control Module",
      [IStorModules.STORAGE]: "Storage Module",
      [IStorModules.PACKAGING_DELIVERY]: "Packaging and Delivery Module",
      [IStorModules.RETURN]: "Return Module",
      [IStorModules.VERIFICATION]: "Store Verification Module",
      [IStorModules.ADJUSTMENT]: "Adjustment Module",
      [IStorModules.DISPOSAL]: "Disposal Module",
      [IStorModules.WRITEOFF]: "Write-off Module",
      [IStorModules.TAKEOVER]: "Store Takeover Module"
    };

    return titleMap[module] || module;
  };

  const getModuleMalayTitle = (module: IStorModule) => {
    const malayTitleMap = {
      [IStorModules.CONTROL_CENTER]: "Modul Pusat Kawalan",
      [IStorModules.STORE_ADMIN]: "Modul Stor Admin",
      [IStorModules.RECEIPT]: "Modul Penerimaan", 
      [IStorModules.SUPPLY_CONTROL]: "Modul Bekalan dan Kawalan",
      [IStorModules.STORAGE]: "Modul Penyimpanan",
      [IStorModules.PACKAGING_DELIVERY]: "Modul Pembungkusan Dan Penghantaran",
      [IStorModules.RETURN]: "Modul Pemulangan",
      [IStorModules.VERIFICATION]: "Modul Verifikasi Stor",
      [IStorModules.ADJUSTMENT]: "Modul Pelarasan",
      [IStorModules.DISPOSAL]: "Modul Pelupusan",
      [IStorModules.WRITEOFF]: "Modul Hapus Kira",
      [IStorModules.TAKEOVER]: "Modul Ambil Alih Stor"
    };

    return malayTitleMap[module] || module;
  };

  const getModuleColor = (module: IStorModule) => {
    const colorMap = {
      [IStorModules.CONTROL_CENTER]: "border-blue-200 bg-blue-50",
      [IStorModules.STORE_ADMIN]: "border-green-200 bg-green-50",
      [IStorModules.RECEIPT]: "border-emerald-200 bg-emerald-50",
      [IStorModules.SUPPLY_CONTROL]: "border-teal-200 bg-teal-50",
      [IStorModules.STORAGE]: "border-cyan-200 bg-cyan-50",
      [IStorModules.PACKAGING_DELIVERY]: "border-indigo-200 bg-indigo-50",
      [IStorModules.RETURN]: "border-purple-200 bg-purple-50",
      [IStorModules.VERIFICATION]: "border-pink-200 bg-pink-50",
      [IStorModules.ADJUSTMENT]: "border-orange-200 bg-orange-50",
      [IStorModules.DISPOSAL]: "border-red-200 bg-red-50",
      [IStorModules.WRITEOFF]: "border-gray-200 bg-gray-50",
      [IStorModules.TAKEOVER]: "border-yellow-200 bg-yellow-50"
    };

    return colorMap[module] || "border-gray-200 bg-gray-50";
  };

  const IconComponent = getModuleIcon(module);
  const forms = IStorWorkflowEngine.getFormsByModule(module);
  const description = IStorWorkflowEngine.getModuleDescription(module);

  return (
    <Card className={`cursor-pointer transition-all duration-200 hover:shadow-md ${getModuleColor(module)} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-white shadow-sm">
              <IconComponent className="h-6 w-6 text-gray-600" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">
                {getModuleTitle(module)}
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                {getModuleMalayTitle(module)}
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">
            {forms.length} Forms
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <CardDescription className="text-sm text-gray-600 mb-4 leading-relaxed">
          {description}
        </CardDescription>

        {/* Key Forms Preview */}
        <div className="space-y-2 mb-4">
          <h4 className="text-sm font-medium text-gray-700">Key KEW.PS Forms:</h4>
          <div className="flex flex-wrap gap-1">
            {forms.slice(0, 3).map((form) => (
              <Badge key={form.id} variant="outline" className="text-xs">
                {form.id}
              </Badge>
            ))}
            {forms.length > 3 && (
              <Badge variant="outline" className="text-xs text-gray-500">
                +{forms.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <Button 
          onClick={() => !disabled && onModuleClick(module)}
          disabled={disabled}
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          size="sm"
        >
          Access Module
        </Button>
      </CardContent>
    </Card>
  );
}