import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-foreground mb-2">
            LUMEN Subscriptions
          </h1>
          <p className="text-primary-foreground/80">
            Subscription Management System
          </p>
        </div>

        {/* Main Card */}
        <Card className="p-8 shadow-large backdrop-blur-sm border-white/10">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              {title}
            </h2>
            <p className="text-muted-foreground">
              {subtitle}
            </p>
          </div>
          
          {children}
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-primary-foreground/60 text-sm">
            ©2025 Lumen Technologies. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
};