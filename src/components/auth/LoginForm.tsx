import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RoleSelector } from "./RoleSelector";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

interface LoginFormProps {
  onSwitchToSignup: () => void;
  onLogin: (email: string, password: string, role: "user" | "admin") => void;
}

export const LoginForm = ({ onSwitchToSignup, onLogin }: LoginFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"user" | "admin" | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    onLogin(email, password, selectedRole);
    setIsLoading(false);
  };

  const isFormValid = email && password && selectedRole;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <RoleSelector 
        selectedRole={selectedRole} 
        onRoleSelect={setSelectedRole} 
      />

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-11 pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-11 w-11"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Button
          type="submit"
          className="w-full h-11"
          variant={selectedRole === "user" ? "user" : selectedRole === "admin" ? "admin" : "default"}
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? (
            "Signing In..."
          ) : (
            <>
              Sign In
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>

        <div className="text-center">
          <Button
            type="button"
            variant="link"
            onClick={onSwitchToSignup}
            className="text-muted-foreground hover:text-foreground"
          >
            Don't have an account? Sign up
          </Button>
        </div>
      </div>
    </form>
  );
};