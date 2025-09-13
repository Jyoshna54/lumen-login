import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Package, 
  TrendingUp, 
  User, 
  Search, 
  Filter,
  Plus,
  Edit,
  Trash2
} from "lucide-react";
import { mockPlans, mockSubscriptions, mockUsers, Plan } from "@/lib/mockData";

interface PlansManagementProps {
  onBack: () => void;
}

export const PlansManagement = ({ onBack }: PlansManagementProps) => {
  const [plans, setPlans] = useState(mockPlans);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "Fibernet" | "Broadband Copper">("all");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  const filteredPlans = plans.filter(plan => {
    const matchesSearch = plan.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || plan.type === filterType;
    return matchesSearch && matchesType;
  });

  const getSubscriptionCount = (planId: number) => {
    return mockSubscriptions.filter(sub => sub.productId === planId).length;
  };

  const getActiveSubscriptionCount = (planId: number) => {
    return mockSubscriptions.filter(sub => sub.productId === planId && sub.status === "active").length;
  };

  const handleCreatePlan = (newPlan: Omit<Plan, "id">) => {
    const id = Math.max(...plans.map(p => p.id)) + 1;
    setPlans([...plans, { ...newPlan, id }]);
    setShowCreateForm(false);
  };

  const handleUpdatePlan = (updatedPlan: Plan) => {
    setPlans(plans.map(p => p.id === updatedPlan.id ? updatedPlan : p));
    setEditingPlan(null);
  };

  const handleDeletePlan = (planId: number) => {
    setPlans(plans.filter(p => p.id !== planId));
  };

  if (showCreateForm || editingPlan) {
    return (
      <PlanForm
        plan={editingPlan}
        onSave={editingPlan ? handleUpdatePlan : handleCreatePlan}
        onCancel={() => {
          setShowCreateForm(false);
          setEditingPlan(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-foreground">Plans Management</h2>
          <p className="text-muted-foreground">Create and manage subscription plans</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            Back to Dashboard
          </Button>
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Plan
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Package className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Total Plans</p>
              <p className="text-2xl font-semibold">{plans.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-success" />
            <div>
              <p className="text-sm text-muted-foreground">Active Plans</p>
              <p className="text-2xl font-semibold">
                {plans.filter(p => p.status === "Active").length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <User className="w-8 h-8 text-warning" />
            <div>
              <p className="text-sm text-muted-foreground">Avg. Price</p>
              <p className="text-2xl font-semibold">
                ${(plans.reduce((sum, p) => sum + p.price, 0) / plans.length).toFixed(2)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Label htmlFor="search">Search Plans</Label>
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
            <Label htmlFor="filter">Filter by Type</Label>
            <select
              id="filter"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="all">All Types</option>
              <option value="Fibernet">Fibernet</option>
              <option value="Broadband Copper">Broadband Copper</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Plans List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlans.map((plan) => (
          <Card key={plan.id} className="p-6 hover:shadow-medium transition-all">
            <div className="space-y-4">
              {/* Plan Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.type}</p>
                </div>
                <Badge variant={plan.status === "Active" ? "default" : "secondary"}>
                  {plan.status}
                </Badge>
              </div>

              {/* Price */}
              <div>
                <span className="text-2xl font-bold text-foreground">${plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Data Quota:</span>
                  <span className="text-foreground">{plan.dataQuota || "Unlimited"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Auto Renewal:</span>
                  <span className="text-foreground">
                    {plan.autoRenewalAllowed ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subscribers:</span>
                  <span className="text-foreground">
                    {getActiveSubscriptionCount(plan.id)} / {getSubscriptionCount(plan.id)}
                  </span>
                </div>
              </div>

              {/* Description */}
              {plan.description && (
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => setEditingPlan(plan)}
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="destructive" 
                  onClick={() => handleDeletePlan(plan.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredPlans.length === 0 && (
        <Card className="p-12 text-center">
          <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-semibold text-foreground mb-2">No Plans Found</h3>
          <p className="text-muted-foreground mb-4">
            No plans match your current search criteria.
          </p>
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create First Plan
          </Button>
        </Card>
      )}
    </div>
  );
};

interface PlanFormProps {
  plan?: Plan | null;
  onSave: (plan: any) => void;
  onCancel: () => void;
}

const PlanForm = ({ plan, onSave, onCancel }: PlanFormProps) => {
  const [formData, setFormData] = useState({
    name: plan?.name || "",
    price: plan?.price || 0,
    type: plan?.type || "Fibernet",
    dataQuota: plan?.dataQuota || "",
    description: plan?.description || "",
    autoRenewalAllowed: plan?.autoRenewalAllowed || false,
    status: plan?.status || "Active"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-6">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              {plan ? "Edit Plan" : "Create New Plan"}
            </h2>
            <p className="text-muted-foreground">
              {plan ? "Update plan details" : "Add a new subscription plan"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Plan Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Fibernet Premium"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                  placeholder="29.99"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Connection Type</Label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="Fibernet">Fibernet</option>
                  <option value="Broadband Copper">Broadband Copper</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dataQuota">Data Quota</Label>
                <Input
                  id="dataQuota"
                  value={formData.dataQuota}
                  onChange={(e) => setFormData({...formData, dataQuota: e.target.value})}
                  placeholder="e.g., 100 GB, Unlimited"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Plan description..."
                className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="autoRenewal"
                checked={formData.autoRenewalAllowed}
                onChange={(e) => setFormData({...formData, autoRenewalAllowed: e.target.checked})}
                className="rounded border-input"
              />
              <Label htmlFor="autoRenewal">Allow Auto Renewal</Label>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                {plan ? "Update Plan" : "Create Plan"}
              </Button>
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};