"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { 
  Search, 
  FileQuestion, 
  Award, 
  LogOut, 
  Play, 
  Users, 
  BookOpen, 
  Clock, 
  ChevronRight,
  Sparkles,
  Trophy
} from "lucide-react";
import { toast } from "sonner";

interface Quiz {
  id: string;
  title: string;
  subject: string;
  difficulty: string;
  numberOfQuestions: number;
  timeLimit: number;
  createdBy: string;
  allowedStudents?: string[];
  teacherName?: string;
}

interface User {
  id: string;
  fullName: string;
  email?: string;
  role: "student" | "teacher";
}

export default function StudentDashboard() {
  const router = useRouter();
  const [availableQuizzes, setAvailableQuizzes] = useState<Quiz[]>([]);
  const [myTeachers, setMyTeachers] = useState<User[]>([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [averageScore, setAverageScore] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const user: User = JSON.parse(
      localStorage.getItem("user") || 
      '{"id":"guest_student","fullName":"Guest Student","role":"student"}'
    );

    // Load connections to find teachers
    const connections: any[] = JSON.parse(localStorage.getItem("qq_connections") || "[]");
    const myTeacherIds = connections
      .filter(c => c.studentId === user.id && c.status === "accepted")
      .map(c => c.teacherId);

    const allUsers: User[] = JSON.parse(localStorage.getItem("qq_users") || "[]");
    const teachersMap: Record<string, string> = allUsers.reduce((acc, u) => {
      acc[u.id] = u.fullName;
      return acc;
    }, {} as Record<string, string>);

    setMyTeachers(allUsers.filter(u => myTeacherIds.includes(u.id)));

    // Load quizzes
    const allQuizzes: Quiz[] = JSON.parse(localStorage.getItem("qq_quizzes") || "[]");
    const filtered = allQuizzes.filter(q =>
      user.id === "guest_student" ? true : (myTeacherIds.includes(q.createdBy) && q.allowedStudents?.includes(user.id))
    ).map(q => ({ ...q, teacherName: teachersMap[q.createdBy] || "Guest Teacher" }));

    setAvailableQuizzes(filtered);

    // Load results
    const results: any[] = JSON.parse(localStorage.getItem("qq_results") || "[]");
    const myResults = results.filter(r => r.userId === user.id);
    setCompletedCount(myResults.length);
    if (myResults.length > 0) {
      const avg = Math.round(
        (myResults.reduce((acc, r) => acc + (r.score / r.total), 0) / myResults.length) * 100
      );
      setAverageScore(avg);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    router.push("/auth");
  };

  const filteredQuizzes = availableQuizzes.filter(q =>
    q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'hard': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 pt-32 pb-20">
      <div className="container mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-primary/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <Trophy className="text-white w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gradient leading-tight">Student Dashboard</h2>
              <p className="text-muted-foreground font-medium">Ready to test your knowledge today?</p>
            </div>
          </div>
          <Button variant="gradient" size="sm" onClick={handleLogout} className="text-destructive hover:bg-destructive/10 border-destructive/20 transition-colors">
            <LogOut className="h-4 w-4 mr-2" /> Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Quizzes */}
          <Card className="lg:col-span-2 shadow-elevated border-none bg-white overflow-hidden flex flex-col">
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 pb-8 bg-gradient-to-r from-primary/5 to-transparent">
              <div className="space-y-1">
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                  Available Quizzes
                </CardTitle>
                <CardDescription className="text-muted-foreground">Pick a challenge and boost your mastery</CardDescription>
              </div>
              <div className="relative w-full sm:w-64 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input 
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
                  placeholder="Search by title or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredQuizzes.length === 0 ? (
                  <div className="text-center py-24 text-muted-foreground space-y-6">
                    <div className="w-20 h-20 bg-muted/20 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-border/50">
                      <BookOpen className="w-10 h-10 opacity-30" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-bold text-lg text-foreground">No Quizzes Found</p>
                      <p className="text-sm max-w-xs mx-auto">Try a different search or connect with more teachers to access their curriculum.</p>
                    </div>
                  </div>
                ) : (
                  filteredQuizzes.map((quiz) => (
                    <div key={quiz.id} className="group relative p-5 rounded-2xl border border-border hover:border-primary/40 bg-white hover:bg-primary/[0.02] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-5 w-full">
                        <div className="flex-shrink-0 w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-300 group-hover:scale-105">
                          <FileQuestion className="text-primary group-hover:text-white w-8 h-8 transition-colors" />
                        </div>
                        <div className="space-y-2 flex-grow">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                              {quiz.subject}
                            </span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getDifficultyStyles(quiz.difficulty)}`}>
                              {quiz.difficulty}
                            </span>
                          </div>
                          <h4 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors leading-tight">{quiz.title}</h4>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                            <span className="flex items-center gap-1.5 bg-muted/40 px-2 py-1 rounded-md">
                              <BookOpen className="w-3.5 h-3.5" /> {quiz.numberOfQuestions} Questions
                            </span>
                            <span className="flex items-center gap-1.5 bg-muted/40 px-2 py-1 rounded-md">
                              <Clock className="w-3.5 h-3.5" /> {quiz.timeLimit} Mins
                            </span>
                            <span className="text-muted-foreground italic">
                              by {quiz.teacherName}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="w-full sm:w-auto mt-2 sm:mt-0">
                        <Button 
                          onClick={() => router.push(`/quiz/${quiz.id}`)} 
                          variant="gradient" 
                          className="w-full sm:w-auto px-6 h-12 shadow-glow hover:scale-105 transition-transform"
                        >
                          <Play className="w-4 h-4 mr-2" /> Start Now
                          <ChevronRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="shadow-elevated border-none p-8 bg-white overflow-hidden relative group">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full blur-3xl transition-all group-hover:bg-primary/10" />
              <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" /> My Mentors
              </h3>
              {myTeachers.length === 0 ? (
                <div className="text-center py-6 bg-muted/30 rounded-2xl border-2 border-dashed border-border/50">
                  <p className="text-sm text-muted-foreground italic px-4">You aren't connected to any teachers yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {myTeachers.map(t => (
                    <div key={t.id} className="flex items-center gap-4 p-4 rounded-2xl bg-muted/20 hover:bg-primary/5 border border-transparent hover:border-primary/10 transition-all cursor-default group/item">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center font-bold text-white shadow-sm group-hover/item:scale-110 transition-transform">
                        {t.fullName.charAt(0)}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold text-foreground group-hover/item:text-primary transition-colors">{t.fullName}</p>
                        <p className="text-[11px] text-muted-foreground truncate">{t.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <Button className="w-full mt-6 h-11" variant="outline" onClick={() => router.push("/student/find-teachers")}>
                Find More Teachers
              </Button>
            </Card>

            <Card className="shadow-elevated border-none bg-white">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" /> Achievement Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 flex justify-between items-center transition-transform hover:scale-[1.02]">
                  <div>
                    <p className="text-[10px] text-primary font-black uppercase tracking-widest mb-1">Completed</p>
                    <h3 className="text-4xl font-black text-primary leading-none">{completedCount}</h3>
                    <p className="text-[10px] text-muted-foreground mt-2">Quizzes Taken</p>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <FileQuestion className="w-8 h-8 text-primary opacity-40" />
                  </div>
                </div>
                
                <div className="p-6 rounded-2xl bg-accent/5 border border-accent/10 flex justify-between items-center transition-transform hover:scale-[1.02]">
                  <div>
                    <p className="text-[10px] text-accent font-black uppercase tracking-widest mb-1">Average Mastery</p>
                    <h3 className="text-4xl font-black text-accent leading-none">{averageScore}%</h3>
                    <div className="w-full bg-accent/10 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-accent h-full rounded-full transition-all duration-1000" style={{ width: `${averageScore}%` }} />
                    </div>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <Award className="w-8 h-8 text-accent opacity-40" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
