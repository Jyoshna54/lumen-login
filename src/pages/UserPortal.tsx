import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Users, Package, TrendingUp, LogOut } from "lucide-react";

export default function UserPortal() {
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
        <div className="max-w-4xl mx-auto space-y-8">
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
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

            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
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

            <Card className="p-6 shadow-medium hover:shadow-large transition-all">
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
          </div>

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