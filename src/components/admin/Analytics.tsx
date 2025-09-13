import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  ResponsiveContainer
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  Package, 
  DollarSign,
  Calendar,
  AlertCircle
} from "lucide-react";
import { mockUsers, mockSubscriptions, mockPlans, mockBillingRecords } from "@/lib/mockData";
import { Button } from "@/components/ui/button";

interface AnalyticsProps {
  onBack: () => void;
}

export const Analytics = ({ onBack }: AnalyticsProps) => {
  // Calculate analytics data
  const totalUsers = mockUsers.length;
  const activeUsers = mockUsers.filter(u => u.status === "active").length;
  const totalSubscriptions = mockSubscriptions.length;
  const activeSubscriptions = mockSubscriptions.filter(s => s.status === "active").length;
  const pausedSubscriptions = mockSubscriptions.filter(s => s.status === "PAUSED").length;
  
  const totalRevenue = mockBillingRecords
    .filter(b => b.paymentStatus === "paid")
    .reduce((sum, b) => sum + b.amount, 0);
  
  const pendingRevenue = mockBillingRecords
    .filter(b => b.paymentStatus === "pending")
    .reduce((sum, b) => sum + b.amount, 0);

  // Subscription status data for pie chart
  const subscriptionStatusData = [
    { name: "Active", value: activeSubscriptions, color: "#22c55e" },
    { name: "Paused", value: pausedSubscriptions, color: "#f59e0b" },
    { name: "Cancelled", value: mockSubscriptions.filter(s => s.status === "cancelled").length, color: "#ef4444" }
  ];

  // Monthly subscription data
  const monthlyData = [
    { month: "Jan", active: 45, paused: 12, new: 8 },
    { month: "Feb", active: 52, paused: 8, new: 12 },
    { month: "Mar", active: 48, paused: 15, new: 6 },
    { month: "Apr", active: 61, paused: 10, new: 18 },
    { month: "May", active: 55, paused: 20, new: 9 },
    { month: "Jun", active: 67, paused: 8, new: 15 }
  ];

  // Popular plans data
  const planPopularity = mockPlans.slice(0, 5).map(plan => {
    const subscriptionCount = mockSubscriptions.filter(s => s.productId === plan.id).length;
    return {
      name: plan.name,
      subscriptions: subscriptionCount,
      revenue: subscriptionCount * plan.price
    };
  });

  // Payment status data
  const paymentStatusData = [
    { 
      name: "Paid", 
      value: mockBillingRecords.filter(b => b.paymentStatus === "paid").length,
      color: "#22c55e"
    },
    { 
      name: "Pending", 
      value: mockBillingRecords.filter(b => b.paymentStatus === "pending").length,
      color: "#f59e0b"
    },
    { 
      name: "Failed", 
      value: mockBillingRecords.filter(b => b.paymentStatus === "failed").length,
      color: "#ef4444"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-foreground">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Comprehensive insights into your subscription business</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Total Users</p>
              <p className="text-2xl font-semibold">{totalUsers}</p>
              <p className="text-xs text-success">
                {((activeUsers / totalUsers) * 100).toFixed(1)}% active
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Package className="w-8 h-8 text-success" />
            <div>
              <p className="text-sm text-muted-foreground">Active Subscriptions</p>
              <p className="text-2xl font-semibold">{activeSubscriptions}</p>
              <p className="text-xs text-muted-foreground">
                {pausedSubscriptions} paused
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <DollarSign className="w-8 h-8 text-warning" />
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-semibold">${totalRevenue.toFixed(2)}</p>
              <p className="text-xs text-warning">
                ${pendingRevenue.toFixed(2)} pending
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-accent" />
            <div>
              <p className="text-sm text-muted-foreground">Avg. Revenue per User</p>
              <p className="text-2xl font-semibold">
                ${(totalRevenue / activeUsers).toFixed(2)}
              </p>
              <p className="text-xs text-accent">Per active user</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subscription Status Distribution */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Subscription Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subscriptionStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${((value / subscriptionStatusData.reduce((a, b) => a + b.value, 0)) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {subscriptionStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Payment Status */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Payment Status Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${((value / paymentStatusData.reduce((a, b) => a + b.value, 0)) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {paymentStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Monthly Subscription Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="active" stroke="#22c55e" strokeWidth={2} />
                <Line type="monotone" dataKey="paused" stroke="#f59e0b" strokeWidth={2} />
                <Line type="monotone" dataKey="new" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Popular Plans */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Popular Plans</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={planPopularity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="subscriptions" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Insights and Recommendations */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4">AI-Powered Insights & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg bg-success/5 border-success/20">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="font-medium text-success">Growth Opportunity</span>
            </div>
            <p className="text-sm text-foreground">
              {((activeUsers / totalUsers) * 100).toFixed(1)}% of users are active. 
              Consider re-engagement campaigns for inactive users.
            </p>
          </div>

          <div className="p-4 border rounded-lg bg-warning/5 border-warning/20">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="w-5 h-5 text-warning" />
              <span className="font-medium text-warning">Revenue Risk</span>
            </div>
            <p className="text-sm text-foreground">
              {pausedSubscriptions} subscriptions are paused. 
              Implement retention strategies to prevent churn.
            </p>
          </div>

          <div className="p-4 border rounded-lg bg-primary/5 border-primary/20">
            <div className="flex items-center space-x-2 mb-2">
              <Package className="w-5 h-5 text-primary" />
              <span className="font-medium text-primary">Plan Optimization</span>
            </div>
            <p className="text-sm text-foreground">
              Consider creating mid-tier plans to capture users between 
              your current price points.
            </p>
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4">Recent Activity Summary</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border rounded">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">New Subscriptions Today</p>
                <p className="text-sm text-muted-foreground">3 new users subscribed</p>
              </div>
            </div>
            <Badge variant="default">+3</Badge>
          </div>

          <div className="flex items-center justify-between p-3 border rounded">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Payment Failures</p>
                <p className="text-sm text-muted-foreground">2 payments failed today</p>
              </div>
            </div>
            <Badge variant="destructive">2</Badge>
          </div>

          <div className="flex items-center justify-between p-3 border rounded">
            <div className="flex items-center space-x-3">
              <Package className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Plan Changes</p>
                <p className="text-sm text-muted-foreground">5 users upgraded their plans</p>
              </div>
            </div>
            <Badge variant="secondary">+5</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
};