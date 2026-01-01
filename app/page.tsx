// app/page.tsx
"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import {
  ArrowRight,
  BookOpen,
  Users,
  Zap,
  Clock,
  BarChart,
  Shield,
} from "lucide-react";

export default function Home() {
  const router = useRouter();

  const features = [
    {
      icon: BookOpen,
      title: "Smart Quiz Creation",
      description:
        "Generate quizzes from PDFs, Word docs, or just topics. AI-powered question generation.",
    },
    {
      icon: Users,
      title: "Student Management",
      description:
        "Easy student-teacher connections with request-based linking system.",
    },
    {
      icon: Zap,
      title: "Instant Grading",
      description:
        "Automatic grading and detailed performance analytics for every quiz.",
    },
    {
      icon: Clock,
      title: "Timed Assessments",
      description:
        "Built-in quiz timers with customizable settings for fair testing.",
    },
    {
      icon: BarChart,
      title: "Detailed Reports",
      description:
        "Comprehensive reports with PDF export capabilities for tracking progress.",
    },
    {
      icon: Shield,
      title: "Attendance Control",
      description:
        "Mark attendance and control quiz access based on participation.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Text */}
          <div className="space-y-8">
            <h1 className="text-6xl font-bold leading-tight">
              Transform Education with{" "}
              <span className="text-gradient">QuizQuest</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              AI-powered quizzes, smart grading, and student management all in
              one platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                variant="gradient"
                onClick={() => router.push("/auth")}
              >
                Get Started Free <ArrowRight className="ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => router.push("/services")}
              >
                View Features
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-in fade-in slide-in-from-right duration-700 delay-200">
            <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-20 rounded-full" />
            <Image
              src="/hero-image.jpg"
              alt="QuizQuest Platform"
              width={800}
              height={500}
              className="relative rounded-2xl shadow-elevated w-full border-4 border-white/50"
              priority
              sizes="(max-width: 1024px) 100vw, 800px"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-glow transition-smooth duration-300"
            >
              <feature.icon className="w-6 h-6 mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
