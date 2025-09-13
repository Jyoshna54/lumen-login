import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";
import { SignupForm } from "@/components/auth/SignupForm";
import { useToast } from "@/hooks/use-toast";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = (email: string, password: string, role: "user" | "admin") => {
    // Simulate successful login
    toast({
      title: "Login Successful",
      description: `Welcome back! Redirecting to ${role} portal...`,
    });

    // Role-based redirection
    setTimeout(() => {
      if (role === "user") {
        navigate("/user-portal");
      } else {
        navigate("/admin-portal");
      }
    }, 1500);
  };

  const handleSignup = (email: string, password: string, name: string, role: "user" | "admin") => {
    // Simulate successful signup
    toast({
      title: "Account Created Successfully",
      description: `Welcome ${name}! Redirecting to ${role} portal...`,
    });

    // Role-based redirection
    setTimeout(() => {
      if (role === "user") {
        navigate("/user-portal");
      } else {
        navigate("/admin-portal");
      }
    }, 1500);
  };

  return (
    <AuthLayout
      title={isLogin ? "Welcome Back" : "Create Account"}
      subtitle={
        isLogin 
          ? "Sign in to manage your subscriptions"
          : "Join LUMEN Subscription Management"
      }
    >
      {isLogin ? (
        <LoginForm
          onSwitchToSignup={() => setIsLogin(false)}
          onLogin={handleLogin}
        />
      ) : (
        <SignupForm
          onSwitchToLogin={() => setIsLogin(true)}
          onSignup={handleSignup}
        />
      )}
    </AuthLayout>
  );
}