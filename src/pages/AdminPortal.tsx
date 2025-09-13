import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Shield, Settings, BarChart3, Users, LogOut } from "lucide-react";

export default function AdminPortal() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-warning" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Admin Portal</h1>
              <p className="text-sm text-muted-foreground">LUMEN Subscriptions</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Welcome Section */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground">
              Admin Dashboard
            </h2>
            <p className="text-lg text-muted-foreground">
              Manage subscription plans, users, and system analytics
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
              <div className="space-y-4">
                <Settings className="w-10 h-10 text-warning" />
                <div>
                  <h3 className="font-semibold text-foreground">Manage Plans</h3>
                  <p className="text-sm text-muted-foreground">
                    Create and modify subscription plans
                  </p>
                </div>
                <Button className="w-full" variant="admin">
                  Plan Manager
                </Button>
              </div>
            </Card>

            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
              <div className="space-y-4">
                <Users className="w-10 h-10 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">User Management</h3>
                  <p className="text-sm text-muted-foreground">
                    Manage user accounts and access
                  </p>
                </div>
                <Button className="w-full" variant="outline">
                  Manage Users
                </Button>
              </div>
            </Card>

            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
              <div className="space-y-4">
                <BarChart3 className="w-10 h-10 text-success" />
                <div>
                  <h3 className="font-semibold text-foreground">Analytics</h3>
                  <p className="text-sm text-muted-foreground">
                    View subscription trends and metrics
                  </p>
                </div>
                <Button className="w-full" variant="secondary">
                  View Analytics
                </Button>
              </div>
            </Card>

            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
              <div className="space-y-4">
                <Settings className="w-10 h-10 text-accent" />
                <div>
                  <h3 className="font-semibold text-foreground">Discounts</h3>
                  <p className="text-sm text-muted-foreground">
                    Create promotional offers
                  </p>
                </div>
                <Button className="w-full" variant="outline">
                  Manage Offers
                </Button>
              </div>
            </Card>
          </div>

          {/* Admin Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 gradient-secondary">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Plan Management
              </h3>
              <div className="space-y-2 text-sm">
                <p className="text-foreground font-medium">✓ Add new broadband plans (Fibernet/Copper)</p>
                <p className="text-foreground font-medium">✓ Modify existing plans and pricing</p>
                <p className="text-foreground font-medium">✓ Set data quotas and limits</p>
                <p className="text-foreground font-medium">✓ Configure auto-renewal settings</p>
              </div>
            </Card>

            <Card className="p-6 gradient-secondary">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Analytics & Insights
              </h3>
              <div className="space-y-2 text-sm">
                <p className="text-foreground font-medium">✓ Track popular subscription plans</p>
                <p className="text-foreground font-medium">✓ Monitor active vs cancelled subscriptions</p>
                <p className="text-foreground font-medium">✓ AI-powered optimization suggestions</p>
                <p className="text-foreground font-medium">✓ Customer behavior analysis</p>
              </div>
            </Card>
          </div>

          {/* System Status */}
          <Card className="p-6 border-success/20 bg-success/5">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <div>
                <p className="font-medium text-foreground">System Status: All Services Operational</p>
                <p className="text-sm text-muted-foreground">Last updated: Just now</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}