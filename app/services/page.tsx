
"use client";

import React from "react";
import { Card } from "../../components/ui/Card";
import { BrainCircuit, FileText, BarChart3, Timer, Users2, Sparkles } from "lucide-react";

export default function ServicesPage() {
  const services = [
    { icon: BrainCircuit, title: "Smart Quiz Factory", description: "Instantly craft challenging questions using our intelligent local heuristic engine. No cloud keys needed." },
    { icon: FileText, title: "Multi-Format Support", description: "Direct processing for PDFs, Word docs, and text for seamless content conversion." },
    { icon: BarChart3, title: "Deep Analytics", description: "Comprehensive insights into performance and mastery, calculated and stored safely in your browser." },
    { icon: Timer, title: "Academic Integrity", description: "Advanced proctoring tools including timers and randomized questions for fair testing." },
    { icon: Users2, title: "Student Management", description: "Robust linking system to maintain student history and growth records without external databases." },
    { icon: Sparkles, title: "Optimized Learning", description: "Automated local suggestions for review based on individual quiz results to foster growth." }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Privacy-First <span className="text-gradient">Services</span></h1>
          <p className="text-xl text-muted-foreground">Local processing, zero external dependencies, total control.</p>
        </div>
      </section>
      <section className="py-20 container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <Card key={i} className="p-8 group bg-white hover:border-primary/40 transition-smooth shadow-sm hover:shadow-glow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-smooth">
                <s.icon className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
