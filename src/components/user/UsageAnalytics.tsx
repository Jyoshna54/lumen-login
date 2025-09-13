import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  TrendingUp, 
  Wifi, 
  Calendar, 
  AlertTriangle,
  Download,
  Upload,
  Clock
} from "lucide-react";

interface UsageAnalyticsProps {
  onBack: () => void;
  userId?: number;
}

export const UsageAnalytics = ({ onBack, userId = 1 }: UsageAnalyticsProps) => {
  // Mock usage data for the user
  const [currentPeriod] = useState({
    dataUsed: 85.4, // GB
    dataLimit: 100, // GB
    daysLeft: 12,
    averageDailyUsage: 2.8, // GB
    peakUsageHour: "8 PM",
    totalSessions: 156
  });

  // Mock daily usage data
  const dailyUsageData = [
    { day: "Mon", usage: 2.1, limit: 3.3 },
    { day: "Tue", usage: 4.2, limit: 3.3 },
    { day: "Wed", usage: 1.8, limit: 3.3 },
    { day: "Thu", usage: 3.6, limit: 3.3 },
    { day: "Fri", usage: 5.1, limit: 3.3 },
    { day: "Sat", usage: 6.8, limit: 3.3 },
    { day: "Sun", usage: 4.3, limit: 3.3 }
  ];

  // Mock hourly usage data
  const hourlyUsageData = [
    { hour: "6 AM", usage: 0.2 },
    { hour: "9 AM", usage: 0.8 },
    { hour: "12 PM", usage: 1.2 },
    { hour: "3 PM", usage: 0.9 },
    { hour: "6 PM", usage: 2.1 },
    { hour: "9 PM", usage: 3.4 },
    { hour: "12 AM", usage: 1.6 }
  ];

  // Mock usage categories
  const usageCategoryData = [
    { name: "Streaming", value: 45, color: "#3b82f6" },
    { name: "Gaming", value: 25, color: "#22c55e" },
    { name: "Work", value: 20, color: "#f59e0b" },
    { name: "Other", value: 10, color: "#ef4444" }
  ];

  // Mock historical data
  const monthlyTrends = [
    { month: "Jan", usage: 78, limit: 100 },
    { month: "Feb", usage: 82, limit: 100 },
    { month: "Mar", usage: 95, limit: 100 },
    { month: "Apr", usage: 88, limit: 100 },
    { month: "May", usage: 91, limit: 100 },
    { month: "Jun", usage: 85, limit: 100 }
  ];

  const usagePercentage = (currentPeriod.dataUsed / currentPeriod.dataLimit) * 100;
  const projectedUsage = currentPeriod.dataUsed + (currentPeriod.averageDailyUsage * currentPeriod.daysLeft);
  const willExceedLimit = projectedUsage > currentPeriod.dataLimit;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-foreground">Usage Analytics</h2>
          <p className="text-muted-foreground">Monitor your data consumption and patterns</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      {/* Current Usage Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Usage Card */}
        <Card className="lg:col-span-2 p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Current Period Usage</h3>
              <Badge variant={willExceedLimit ? "destructive" : usagePercentage > 80 ? "secondary" : "default"}>
                {currentPeriod.daysLeft} days left
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-foreground">
                  {currentPeriod.dataUsed} GB
                </span>
                <span className="text-muted-foreground">
                  of {currentPeriod.dataLimit} GB
                </span>
              </div>
              
              <Progress 
                value={usagePercentage} 
                className="h-3"
              />
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {usagePercentage.toFixed(1)}% used
                </span>
                <span className={`font-medium ${willExceedLimit ? "text-destructive" : "text-muted-foreground"}`}>
                  Projected: {projectedUsage.toFixed(1)} GB
                </span>
              </div>
            </div>

            {willExceedLimit && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  <span className="font-medium text-destructive">Usage Warning</span>
                </div>
                <p className="text-sm text-foreground mt-1">
                  You may exceed your data limit this month. Consider upgrading your plan or reducing usage.
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-4">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-8 h-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Avg. Daily Usage</p>
                <p className="text-xl font-semibold">{currentPeriod.averageDailyUsage} GB</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <Clock className="w-8 h-8 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Peak Usage Time</p>
                <p className="text-xl font-semibold">{currentPeriod.peakUsageHour}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <Wifi className="w-8 h-8 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
                <p className="text-xl font-semibold">{currentPeriod.totalSessions}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Usage Chart */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Daily Usage (This Week)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyUsageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis label={{ value: 'GB', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value) => [`${value} GB`, 'Usage']} />
                <Bar dataKey="usage" fill="#3b82f6" />
                <Bar dataKey="limit" fill="#e5e7eb" opacity={0.5} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Usage Categories */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Usage by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={usageCategoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${((value / usageCategoryData.reduce((a, b) => a + b.value, 0)) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {usageCategoryData.map((entry, index) => (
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
        {/* Hourly Pattern */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Hourly Usage Pattern</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyUsageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis label={{ value: 'GB', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value) => [`${value} GB`, 'Usage']} />
                <Line type="monotone" dataKey="usage" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Monthly Trends */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Monthly Usage Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis label={{ value: 'GB', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Line type="monotone" dataKey="usage" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="limit" stroke="#ef4444" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4">Personalized Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {usagePercentage > 80 && (
            <div className="p-4 border rounded-lg bg-warning/5 border-warning/20">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                <span className="font-medium text-warning">Consider Upgrading</span>
              </div>
              <p className="text-sm text-foreground">
                You're using {usagePercentage.toFixed(1)}% of your data. Consider upgrading to a higher tier plan.
              </p>
            </div>
          )}

          <div className="p-4 border rounded-lg bg-primary/5 border-primary/20">
            <div className="flex items-center space-x-2 mb-2">
              <Download className="w-5 h-5 text-primary" />
              <span className="font-medium text-primary">Peak Usage Optimization</span>
            </div>
            <p className="text-sm text-foreground">
              Your peak usage is at {currentPeriod.peakUsageHour}. Consider scheduling heavy downloads during off-peak hours.
            </p>
          </div>

          <div className="p-4 border rounded-lg bg-success/5 border-success/20">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="font-medium text-success">Usage Insights</span>
            </div>
            <p className="text-sm text-foreground">
              You use most data for streaming (45%). Consider optimizing video quality settings to save data.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};