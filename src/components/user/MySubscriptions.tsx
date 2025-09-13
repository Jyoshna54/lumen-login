import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Package, 
  TrendingUp, 
  Calendar, 
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Plus
} from "lucide-react";
import { mockPlans, mockSubscriptions, getSubscriptionsByUserId, getUserById, Plan } from "@/lib/mockData";

interface MySubscriptionsProps {
  onBack: () => void;
  userId: number; // In real app, this would come from auth context
}

export const MySubscriptions = ({ onBack, userId = 1 }: MySubscriptionsProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "PAUSED" | "cancelled">("all");
  
  const userSubscriptions = getSubscriptionsByUserId(userId);
  const user = getUserById(userId);

  const filteredSubscriptions = userSubscriptions.filter(subscription => {
    const plan = mockPlans.find(p => p.id === subscription.productId);
    const matchesSearch = plan?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || subscription.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getPlanById = (planId: number) => {
    return mockPlans.find(p => p.id === planId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "default";
      case "PAUSED": return "secondary";
      case "cancelled": return "destructive";
      default: return "secondary";
    }
  };

  const calculateDaysToRenewal = (lastRenewedDate: string) => {
    const renewed = new Date(lastRenewedDate);
    const nextRenewal = new Date(renewed);
    nextRenewal.setMonth(nextRenewal.getMonth() + 1);
    const today = new Date();
    const diffTime = nextRenewal.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-foreground">My Subscriptions</h2>
          <p className="text-muted-foreground">Manage your active plans and subscriptions</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            Back to Dashboard
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Browse Plans
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Package className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Total Subscriptions</p>
              <p className="text-2xl font-semibold">{userSubscriptions.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-success" />
            <div>
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-2xl font-semibold">
                {userSubscriptions.filter(s => s.status === "active").length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Calendar className="w-8 h-8 text-warning" />
            <div>
              <p className="text-sm text-muted-foreground">Paused</p>
              <p className="text-2xl font-semibold">
                {userSubscriptions.filter(s => s.status === "PAUSED").length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Package className="w-8 h-8 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Monthly Cost</p>
              <p className="text-2xl font-semibold">
                ${userSubscriptions
                  .filter(s => s.status === "active")
                  .reduce((total, sub) => {
                    const plan = getPlanById(sub.productId);
                    return total + (plan?.price || 0);
                  }, 0)
                  .toFixed(2)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Label htmlFor="search">Search Subscriptions</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search by plan name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="filter">Filter by Status</Label>
            <select
              id="filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="PAUSED">Paused</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Subscriptions List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSubscriptions.map((subscription) => {
          const plan = getPlanById(subscription.productId);
          const daysToRenewal = calculateDaysToRenewal(subscription.lastRenewedDate);
          
          return (
            <Card key={subscription.id} className="p-6 hover:shadow-medium transition-all">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {plan?.name || `Plan ${subscription.productId}`}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {plan?.type} • {subscription.subscriptionType}
                    </p>
                  </div>
                  <Badge variant={getStatusColor(subscription.status) as any}>
                    {subscription.status}
                  </Badge>
                </div>

                {/* Price and Details */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-foreground">
                      ${plan?.price || 0}
                    </span>
                    <span className="text-muted-foreground">
                      /{subscription.subscriptionType === "yearly" ? "year" : "month"}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Data Quota:</span>
                      <span className="text-foreground">{plan?.dataQuota || "Unlimited"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Start Date:</span>
                      <span className="text-foreground">
                        {new Date(subscription.startDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Renewed:</span>
                      <span className="text-foreground">
                        {new Date(subscription.lastRenewedDate).toLocaleDateString()}
                      </span>
                    </div>
                    {subscription.status === "active" && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Next Renewal:</span>
                        <span className={`text-foreground ${daysToRenewal <= 7 ? "text-warning font-medium" : ""}`}>
                          {daysToRenewal > 0 ? `${daysToRenewal} days` : "Overdue"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Renewal Warning */}
                  {subscription.status === "active" && daysToRenewal <= 7 && (
                    <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                      <p className="text-sm text-warning">
                        ⚠️ Renewal due in {daysToRenewal} {daysToRenewal === 1 ? "day" : "days"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                  {subscription.status === "active" && (
                    <>
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4 mr-1" />
                        Modify
                      </Button>
                      <Button size="sm" variant="secondary">
                        Pause
                      </Button>
                    </>
                  )}
                  {subscription.status === "PAUSED" && (
                    <Button size="sm" variant="user">
                      Resume
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredSubscriptions.length === 0 && (
        <Card className="p-12 text-center">
          <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-semibold text-foreground mb-2">No Subscriptions Found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || filterStatus !== "all" 
              ? "No subscriptions match your current search criteria."
              : "You don't have any subscriptions yet."
            }
          </p>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Browse Available Plans
          </Button>
        </Card>
      )}
    </div>
  );
};