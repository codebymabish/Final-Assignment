"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { useRouter } from "next/navigation";

import { Button } from "../../components/ui/Button";
import { Input, Label } from "../../components/ui/Input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/Card";
import { GraduationCap, Sparkles, Loader2 } from "lucide-react";

// Validation schemas
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signupSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "teacher"]),
});

export default function AuthPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("signup");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "student" as "student" | "teacher",
  });

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const users = JSON.parse(localStorage.getItem("qq_users") || "[]");

      if (activeTab === "signup") {
        signupSchema.parse(formData);

        if (users.find((u: any) => u.email === formData.email)) {
          toast.error("An account with this email already exists!");
          setIsSubmitting(false);
          return;
        }

        const newUser = {
          id: Math.random().toString(36).substr(2, 9),
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        };

        users.push(newUser);
        localStorage.setItem("qq_users", JSON.stringify(users));
        toast.success("Account created! You can now log in.");
      } else {
        loginSchema.parse({ email: formData.email, password: formData.password });

        const user = users.find(
          (u: any) => u.email === formData.email && u.password === formData.password
        );

        if (user) {
          localStorage.setItem("token", "mock-token-" + Date.now());
          localStorage.setItem("user", JSON.stringify(user));
          toast.success(`Welcome back, ${user.fullName}!`);

          const target = user.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard";
          router.push(target);
        } else {
          toast.error("Invalid credentials.");
        }
      }
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        err.issues.forEach((i) => toast.error(i.message));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero px-4 py-32">
      <Card className="w-full max-w-md shadow-elevated border-primary/10 overflow-hidden bg-white/95 backdrop-blur-md">
        <div className="h-2 bg-gradient-primary w-full" />
        <CardHeader className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="relative">
              <GraduationCap className="h-12 w-12 text-primary" />
              <Sparkles className="h-5 w-5 text-accent absolute -top-1 -right-1 animate-pulse" />
            </div>
          </div>
          <div>
            <CardTitle className="text-3xl font-bold text-gradient">QuizQuest</CardTitle>
            <CardDescription className="mt-1">Demo Authentication Page</CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          {/* Custom Tabs */}
          <div className="flex mb-8 rounded-lg overflow-hidden border border-muted">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-2 text-center font-medium transition ${
                activeTab === "login"
                  ? "bg-primary text-white"
                  : "bg-muted/50 text-foreground hover:bg-muted/70"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 py-2 text-center font-medium transition ${
                activeTab === "signup"
                  ? "bg-primary text-white"
                  : "bg-muted/50 text-foreground hover:bg-muted/70"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleAuth} className="space-y-4">
            {activeTab === "signup" && (
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <Input
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            {activeTab === "signup" && (
              <div className="space-y-2">
                <Label>Role</Label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value as "student" | "teacher" })
                  }
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                </select>
              </div>
            )}

            <Button
              type="submit"
              variant="gradient"
              className="w-full mt-6 h-11"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin h-5 w-5" />
              ) : activeTab === "login" ? (
                "Sign In"
              ) : (
                "Create Account"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
