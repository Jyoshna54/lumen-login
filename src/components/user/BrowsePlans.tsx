import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Package, 
  Search,
  Filter,
  Check,
  Star,
  Wifi,
  Zap
} from "lucide-react";
import { mockPlans, Plan } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

interface BrowsePlansProps {
  onBack: () => void;
}

export const BrowsePlans = ({ onBack }: BrowsePlansProps) => {
  const [plans] = useState(mockPlans);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "Fibernet" | "Broadband Copper">("all");
  const [priceRange, setPriceRange] = useState<"all" | "low" | "mid" | "high">("all");
  const { toast } = useToast();

  const filteredPlans = plans.filter(plan => {
    const matchesSearch = plan.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || plan.type === filterType;
    
    let matchesPrice = true;
    if (priceRange === "low") matchesPrice = plan.price <= 30;
    else if (priceRange === "mid") matchesPrice = plan.price > 30 && plan.price <= 70;
    else if (priceRange === "high") matchesPrice = plan.price > 70;
    
    return matchesSearch && matchesType && matchesPrice && plan.status === "Active";
  });

  const handleSubscribe = (plan: Plan) => {
    toast({
      title: "Subscription Initiated",
      description: `Successfully subscribed to ${plan.name}! Redirecting to payment...`,
    });
    
    // In real app, this would navigate to payment flow
    setTimeout(() => {
      toast({
        title: "Payment Successful",
        description: `Welcome to ${plan.name}! Your subscription is now active.`,
      });
    }, 2000);
  };

  const getRecommendationBadge = (plan: Plan) => {
    if (plan.price > 50 && plan.price < 80) return "Popular";
    if (plan.price > 80) return "Premium";
    if (plan.autoRenewalAllowed) return "Flexible";
    return null;
  };

  const getPlanFeatures = (plan: Plan) => {
    const features = [
      `${plan.dataQuota || "Unlimited"} monthly data`,
      `${plan.type} connection`,
      plan.autoRenewalAllowed ? "Auto-renewal available" : "Manual renewal only",
      "24/7 customer support",
      "Installation included"
    ];
    
    if (plan.type === "Fibernet") {
      features.push("High-speed fiber optic");
      features.push("Low latency");
    } else {
      features.push("Reliable copper network");
      features.push("Wide coverage area");
    }
    
    return features;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-foreground">Browse Plans</h2>
          <p className="text-muted-foreground">Find the perfect subscription plan for your needs</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Package className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Available Plans</p>
              <p className="text-2xl font-semibold">{plans.filter(p => p.status === "Active").length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Wifi className="w-8 h-8 text-success" />
            <div>
              <p className="text-sm text-muted-foreground">Fibernet Plans</p>
              <p className="text-2xl font-semibold">
                {plans.filter(p => p.type === "Fibernet" && p.status === "Active").length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Zap className="w-8 h-8 text-warning" />
            <div>
              <p className="text-sm text-muted-foreground">Starting From</p>
              <p className="text-2xl font-semibold">
                ${Math.min(...plans.filter(p => p.status === "Active").map(p => p.price)).toFixed(2)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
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
            <Label htmlFor="type-filter">Connection Type</Label>
            <select
              id="type-filter"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="all">All Types</option>
              <option value="Fibernet">Fibernet</option>
              <option value="Broadband Copper">Broadband Copper</option>
            </select>
          </div>

          <div>
            <Label htmlFor="price-filter">Price Range</Label>
            <select
              id="price-filter"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as any)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="all">All Prices</option>
              <option value="low">Under $30</option>
              <option value="mid">$30 - $70</option>
              <option value="high">Over $70</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlans.map((plan) => {
          const recommendationBadge = getRecommendationBadge(plan);
          const features = getPlanFeatures(plan);
          
          return (
            <Card key={plan.id} className="p-6 hover:shadow-large transition-all relative">
              {/* Recommendation Badge */}
              {recommendationBadge && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-accent text-accent-foreground">
                    <Star className="w-3 h-3 mr-1" />
                    {recommendationBadge}
                  </Badge>
                </div>
              )}

              <div className="space-y-4">
                {/* Plan Header */}
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                  <p className="text-muted-foreground">{plan.type}</p>
                  
                  {/* Price */}
                  <div className="py-4">
                    <span className="text-3xl font-bold text-foreground">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {features.slice(0, 5).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-success" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Description */}
                {plan.description && (
                  <div className="pt-2 border-t">
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                )}

                {/* Action Button */}
                <Button 
                  className="w-full h-12" 
                  variant={recommendationBadge === "Popular" ? "gradient" : "default"}
                  onClick={() => handleSubscribe(plan)}
                >
                  Subscribe Now
                </Button>

                {/* Auto-renewal Info */}
                {plan.autoRenewalAllowed && (
                  <p className="text-xs text-center text-muted-foreground">
                    Auto-renewal available • Cancel anytime
                  </p>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {filteredPlans.length === 0 && (
        <Card className="p-12 text-center">
          <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-semibold text-foreground mb-2">No Plans Found</h3>
          <p className="text-muted-foreground mb-4">
            No plans match your current search criteria. Try adjusting your filters.
          </p>
          <Button onClick={() => {
            setSearchTerm("");
            setFilterType("all");
            setPriceRange("all");
          }}>
            Clear Filters
          </Button>
        </Card>
      )}

      {/* Info Section */}
      <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5">
        <h3 className="font-semibold text-foreground mb-3">Why Choose LUMEN?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="space-y-1">
            <p className="font-medium text-foreground">✓ Flexible Plans</p>
            <p className="text-muted-foreground">Upgrade, downgrade, or cancel anytime</p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">✓ 24/7 Support</p>
            <p className="text-muted-foreground">Round-the-clock customer assistance</p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">✓ No Hidden Fees</p>
            <p className="text-muted-foreground">Transparent pricing, no surprises</p>
          </div>
        </div>
      </Card>
    </div>
  );
};