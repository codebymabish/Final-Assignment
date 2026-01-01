"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui/Button";
import {
  Menu,
  X,
  GraduationCap,
  Sparkles,
  ChevronDown,
  BookOpen,
  Users,
  LayoutDashboard,
  FilePlus,
  BarChart3,
  Settings,
  Search,
  Award,
} from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [teacherDropdownOpen, setTeacherDropdownOpen] = useState(false);
  const [studentDropdownOpen, setStudentDropdownOpen] = useState(false);

  const teacherTimeout = useRef<NodeJS.Timeout | null>(null);
  const studentTimeout = useRef<NodeJS.Timeout | null>(null);

  const pathname = usePathname() || "/";
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  const teacherItems = [
    { name: "Dashboard", path: "/teacher/dashboard", icon: LayoutDashboard },
    { name: "Create Quiz", path: "/teacher/create-quiz", icon: FilePlus },
    { name: "My Quizzes", path: "/teacher/my-quizzes", icon: BookOpen },
    { name: "Analytics", path: "/teacher/reports", icon: BarChart3 },
    { name: "Connections", path: "/teacher/connection-requests", icon: Users },
    { name: "Quiz Settings", path: "/teacher/settings", icon: Settings },
  ];

  const studentItems = [
    { name: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
    { name: "My Results", path: "/student/results", icon: Award },
    { name: "Find Teachers", path: "/student/find-teachers", icon: Search },
  ];

  const handleMouseEnter = (type: "teacher" | "student") => {
    if (type === "teacher") {
      if (teacherTimeout.current) clearTimeout(teacherTimeout.current);
      setTeacherDropdownOpen(true);
    } else {
      if (studentTimeout.current) clearTimeout(studentTimeout.current);
      setStudentDropdownOpen(true);
    }
  };

  const handleMouseLeave = (type: "teacher" | "student") => {
    if (type === "teacher") {
      teacherTimeout.current = setTimeout(() => setTeacherDropdownOpen(false), 200);
    } else {
      studentTimeout.current = setTimeout(() => setStudentDropdownOpen(false), 200);
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group shrink-0">
            <div className="relative w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow transition-smooth group-hover:scale-110 group-hover:rotate-3">
              <GraduationCap className="w-7 h-7 text-white" />
              <Sparkles className="w-3 h-3 text-white absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div className="flex flex-col hidden sm:flex">
              <span className="text-2xl font-bold text-gradient leading-none">QuizQuest</span>
              <span className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase">AI-Powered</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {["/", "/services", "/about", "/contact"].map((p) => (
  <Link
    key={p}
    href={p}
    className={`px-3 py-2 rounded-lg font-medium transition-smooth ${
      isActive(p) ? "text-primary" : "text-foreground/70 hover:text-primary"
    }`}
  >
    {p === "/"
      ? "Home"
      : p
          .replace("/", "")         // remove the slash
          .replace("-", " ")        // replace hyphens with space if needed
          .charAt(0)
          .toUpperCase() +          // first letter uppercase
        p.replace("/", "").slice(1).toLowerCase() // rest lowercase
    }
  </Link>
))}

            {/* Teacher Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("teacher")}
              onMouseLeave={() => handleMouseLeave("teacher")}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-lg font-medium transition-smooth ${
                  pathname.startsWith("/teacher") ? "text-primary" : "text-foreground/70 hover:text-primary"
                }`}
              >
                Teacher Hub <ChevronDown className="w-4 h-4" />
              </button>

              {teacherDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-border rounded-xl shadow-elevated transition-all">
                  <div className="p-2 space-y-1">
                    {teacherItems.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => { router.push(item.path); setTeacherDropdownOpen(false); }}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/5 text-sm font-medium text-foreground/80 hover:text-primary w-full text-left"
                      >
                        <item.icon className="w-4 h-4" /> {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Student Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("student")}
              onMouseLeave={() => handleMouseLeave("student")}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-lg font-medium transition-smooth ${
                  pathname.startsWith("/student") ? "text-primary" : "text-foreground/70 hover:text-primary"
                }`}
              >
                Student Hub <ChevronDown className="w-4 h-4" />
              </button>

              {studentDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-border rounded-xl shadow-elevated transition-all">
                  <div className="p-2 space-y-1">
                    {studentItems.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => { router.push(item.path); setStudentDropdownOpen(false); }}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/5 text-sm font-medium text-foreground/80 hover:text-primary w-full text-left"
                      >
                        <item.icon className="w-4 h-4" /> {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="gradient" onClick={() => router.push("/auth")}>Getting Started</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 font-bold border-b">Navigation</Link>
              {["/", "/services", "/about", "/contact"].map((p) => (
                <Link
                  key={p}
                  href={p}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-6 py-2 text-sm"
                >
                  {p === "/" ? "HOME" : p.replace("/", "").replace("-", " ").toUpperCase()}
                </Link>
              ))}

              <div className="px-4 py-3 font-bold border-b mt-2">Teacher Hub</div>
              {teacherItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => { router.push(item.path); setIsMobileMenuOpen(false); }}
                  className="px-6 py-2 text-sm flex items-center gap-2 text-left w-full"
                >
                  <item.icon className="w-4 h-4" /> {item.name}
                </button>
              ))}

              <div className="px-4 py-3 font-bold border-b mt-2">Student Hub</div>
              {studentItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => { router.push(item.path); setIsMobileMenuOpen(false); }}
                  className="px-6 py-2 text-sm flex items-center gap-2 text-left w-full"
                >
                  <item.icon className="w-4 h-4" /> {item.name}
                </button>
              ))}

              <div className="px-4 pt-4 flex flex-col gap-2">
                <Button
                  variant="gradient"
                  onClick={() => { setIsMobileMenuOpen(false); router.push("/auth"); }}
                >
                  Getting Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
