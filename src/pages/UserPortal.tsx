import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Users, Package, TrendingUp, LogOut, BarChart3 } from "lucide-react";
import { MySubscriptions } from "@/components/user/MySubscriptions";
import { BrowsePlans } from "@/components/user/BrowsePlans";
import { UsageAnalytics } from "@/components/user/UsageAnalytics";

export default function UserPortal() {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState<"dashboard" | "subscriptions" | "browse" | "usage">("dashboard");

  const handleLogout = () => {
    navigate("/");
  };

  if (currentView === "subscriptions") {
    return <MySubscriptions onBack={() => setCurrentView("dashboard")} userId={1} />;
  }

  if (currentView === "browse") {
    return <BrowsePlans onBack={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "usage") {
    return <UsageAnalytics onBack={() => setCurrentView("dashboard")} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-success" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">User Portal</h1>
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
              Welcome to Your Dashboard
            </h2>
            <p className="text-lg text-muted-foreground">
              Manage your broadband subscriptions and monitor your usage
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 shadow-medium hover:shadow-large transition-all cursor-pointer" onClick={() => setCurrentView("subscriptions")}>
              <div className="space-y-4">
                <Package className="w-10 h-10 text-success" />
                <div>
                  <h3 className="font-semibold text-foreground">My Subscriptions</h3>
                  <p className="text-sm text-muted-foreground">
                    View and manage your current plans
                  </p>
                </div>
                <Button className="w-full" variant="user">
                  View Plans
                </Button>
              </div>
            </Card>

            <Card className="p-6 shadow-medium hover:shadow-large transition-all cursor-pointer" onClick={() => setCurrentView("usage")}>
              <div className="space-y-4">
                <TrendingUp className="w-10 h-10 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">Usage Analytics</h3>
                  <p className="text-sm text-muted-foreground">
                    Monitor your data consumption
                  </p>
                </div>
                <Button className="w-full" variant="outline">
                  View Usage
                </Button>
              </div>
            </Card>

            <Card className="p-6 shadow-medium hover:shadow-large transition-all cursor-pointer" onClick={() => setCurrentView("browse")}>
              <div className="space-y-4">
                <Package className="w-10 h-10 text-accent" />
                <div>
                  <h3 className="font-semibold text-foreground">Browse Plans</h3>
                  <p className="text-sm text-muted-foreground">
                    Explore available subscription options
                  </p>
                </div>
                <Button className="w-full" variant="secondary">
                  Browse Plans
                </Button>
              </div>
            </Card>

            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
              <div className="space-y-4">
                <BarChart3 className="w-10 h-10 text-warning" />
                <div>
                  <h3 className="font-semibold text-foreground">Recommendations</h3>
                  <p className="text-sm text-muted-foreground">
                    Get personalized plan suggestions
                  </p>
                </div>
                <Button className="w-full" variant="outline">
                  View Suggestions
                </Button>
              </div>
            </Card>
          </div>

          {/* Current Subscription Summary */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Current Subscription Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Active Plan</p>
                <p className="text-lg font-semibold text-foreground">Fibernet Premium</p>
                <p className="text-sm text-muted-foreground">500 GB • $73.86/month</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Data Usage</p>
                <p className="text-lg font-semibold text-foreground">85.4 GB used</p>
                <p className="text-sm text-muted-foreground">of 500 GB (17.1%)</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Next Renewal</p>
                <p className="text-lg font-semibold text-foreground">December 15, 2024</p>
                <p className="text-sm text-muted-foreground">Auto-renewal enabled</p>
              </div>
            </div>
          </Card>

          {/* Features Info */}
          <Card className="p-6 gradient-secondary">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Available Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <p className="text-foreground font-medium">✓ Subscribe to Plans</p>
                <p className="text-foreground font-medium">✓ Upgrade/Downgrade</p>
                <p className="text-foreground font-medium">✓ Cancel/Renew Subscriptions</p>
              </div>
              <div className="space-y-2">
                <p className="text-foreground font-medium">✓ Usage Tracking</p>
                <p className="text-foreground font-medium">✓ Personalized Recommendations</p>
                <p className="text-foreground font-medium">✓ Discount Notifications</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}