import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Users, Shield, Globe } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-hero">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo/Brand */}
          <div className="space-y-4">
            <Globe className="w-16 h-16 mx-auto text-primary-foreground" />
            <h1 className="text-5xl font-bold text-primary-foreground">
              LUMEN Subscriptions
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Advanced Subscription Management System for Broadband Services
            </p>
          </div>

          {/* CTA Section */}
          <div className="space-y-6">
            <p className="text-lg text-primary-foreground/90">
              Choose your role to get started
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {/* User Card */}
              <Card className="p-8 shadow-large backdrop-blur-sm border-white/10 hover:shadow-xl transition-all">
                <div className="space-y-4 text-center">
                  <Users className="w-12 h-12 mx-auto text-success" />
                  <h3 className="text-2xl font-semibold text-foreground">For Users</h3>
                  <p className="text-muted-foreground">
                    Manage your broadband subscriptions, track usage, and explore new plans
                  </p>
                  <Button 
                    className="w-full h-12" 
                    variant="user"
                    onClick={() => navigate("/auth")}
                  >
                    Continue as User
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </Card>

              {/* Admin Card */}
              <Card className="p-8 shadow-large backdrop-blur-sm border-white/10 hover:shadow-xl transition-all">
                <div className="space-y-4 text-center">
                  <Shield className="w-12 h-12 mx-auto text-warning" />
                  <h3 className="text-2xl font-semibold text-foreground">For Admins</h3>
                  <p className="text-muted-foreground">
                    Manage subscription plans, monitor analytics, and optimize offerings
                  </p>
                  <Button 
                    className="w-full h-12" 
                    variant="admin"
                    onClick={() => navigate("/auth")}
                  >
                    Continue as Admin
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Features Preview */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-primary-foreground">User Management</h4>
              <p className="text-sm text-primary-foreground/70">Role-based access control</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto bg-white/20 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-primary-foreground">Broadband Plans</h4>
              <p className="text-sm text-primary-foreground/70">Fibernet & Copper options</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-primary-foreground">Analytics</h4>
              <p className="text-sm text-primary-foreground/70">AI-powered insights</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-primary-foreground/60">
          ©2025 Lumen Technologies. All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Index;
