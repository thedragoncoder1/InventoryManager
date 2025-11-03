import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckSquare } from "lucide-react";

const AssetVerification = () => {
  return (
    <AppLayout>
      <div className="flex flex-col space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Asset Verification</h2>
          <p className="text-muted-foreground">
            Verify and approve registered assets
          </p>
        </div>

        <Card className="glass card-hover fade-in">
          <CardHeader className="pb-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/50 dark:to-emerald-900/50 rounded-xl glow">
                <CheckSquare className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Verification Module
                </CardTitle>
                <CardDescription className="text-base">
                  Review and verify pending assets with advanced approval workflows
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center p-16 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
              <div className="text-center space-y-4 scale-in">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/50 dark:to-emerald-900/50 rounded-full flex items-center justify-center glow">
                  <CheckSquare className="h-8 w-8 text-primary animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                  Coming Soon
                </h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-md">
                  Advanced verification system with multi-level approval workflows and real-time notifications is under development.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default AssetVerification;