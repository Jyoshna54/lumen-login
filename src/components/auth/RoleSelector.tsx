import { Users, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface RoleSelectorProps {
  selectedRole: "user" | "admin" | null;
  onRoleSelect: (role: "user" | "admin") => void;
}

export const RoleSelector = ({ selectedRole, onRoleSelect }: RoleSelectorProps) => {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground text-center">
        Select your role to continue
      </p>
      
      <div className="grid grid-cols-2 gap-3">
        <Card 
          className={`p-4 cursor-pointer transition-all border-2 hover:shadow-medium ${
            selectedRole === "user" 
              ? "border-success bg-success/5" 
              : "border-border hover:border-success/50"
          }`}
          onClick={() => onRoleSelect("user")}
        >
          <div className="text-center space-y-2">
            <Users className={`w-6 h-6 mx-auto ${
              selectedRole === "user" ? "text-success" : "text-muted-foreground"
            }`} />
            <p className={`font-medium text-sm ${
              selectedRole === "user" ? "text-success" : "text-foreground"
            }`}>
              User
            </p>
            <p className="text-xs text-muted-foreground">
              Manage subscriptions
            </p>
          </div>
        </Card>

        <Card 
          className={`p-4 cursor-pointer transition-all border-2 hover:shadow-medium ${
            selectedRole === "admin" 
              ? "border-warning bg-warning/5" 
              : "border-border hover:border-warning/50"
          }`}
          onClick={() => onRoleSelect("admin")}
        >
          <div className="text-center space-y-2">
            <Shield className={`w-6 h-6 mx-auto ${
              selectedRole === "admin" ? "text-warning" : "text-muted-foreground"
            }`} />
            <p className={`font-medium text-sm ${
              selectedRole === "admin" ? "text-warning" : "text-foreground"
            }`}>
              Admin
            </p>
            <p className="text-xs text-muted-foreground">
              Manage plans & users
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};