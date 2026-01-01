"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../components/ui/Card";
import { Input, Label } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { BrainCircuit, Loader2, Sparkles, Upload } from "lucide-react";

type TabType = "topic" | "file";

export default function CreateQuizPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("topic");
  const [isLoading, setIsLoading] = useState(false);

  const [topicData, setTopicData] = useState({
    title: "",
    subject: "",
    topic: "",
    numberOfQuestions: "5",
    difficulty: "Medium",
    timeLimit: "30",
  });

  const [fileData, setFileData] = useState({
    title: "",
    subject: "",
    file: null as File | null,
    numberOfQuestions: "5",
    difficulty: "Medium",
    timeLimit: "30",
  });

  const generateMockQuestions = (title: string, count: number, subject: string) => {
    const templates = [
      { q: "What is the primary significance of {title} in {subject}?", a: "Fundamental Understanding" },
      { q: "Which principle defines modern {title}?", a: "Efficiency and Integration" },
      { q: "How do experts categorize the main branches of {title}?", a: "By functional application" },
      { q: "What is the most common challenge in {title}?", a: "Conceptual complexity" },
    ];

    return Array.from({ length: count }).map((_, i) => {
      const template = templates[i % templates.length];
      const questionText = template.q.replace("{title}", title).replace("{subject}", subject);
      const options = [
        { optionText: template.a, isCorrect: true },
        { optionText: "Variable factor analysis", isCorrect: false },
        { optionText: "Legacy systems integration", isCorrect: false },
        { optionText: "Standard deviation mapping", isCorrect: false },
      ].sort(() => Math.random() - 0.5);

      return { id: i + 1, questionText, options, explanation: `This evaluates ${title} in ${subject}.` };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === "topic") {
      if (!topicData.title || !topicData.subject || !topicData.topic) {
        return toast.error("Please fill Title, Subject, and Topic");
      }
    } else {
      if (!fileData.title || !fileData.subject || !fileData.file) {
        return toast.error("Please fill Title, Subject, and upload a file");
      }
    }

    setIsLoading(true);

    setTimeout(() => {
      const user = JSON.parse(localStorage.getItem("user") || '{"id":"guest_teacher"}');
      const quizzes = JSON.parse(localStorage.getItem("qq_quizzes") || "[]");

      const data = activeTab === "topic" ? topicData : fileData;
      const quizTopic = activeTab === "topic" ? topicData.topic : fileData.file?.name || "Unknown File";

      const newQuiz = {
        id: Math.random().toString(36).substr(2, 9),
        title: data.title,
        subject: data.subject,
        topic: quizTopic,
        numberOfQuestions: parseInt(data.numberOfQuestions),
        difficulty: data.difficulty,
        timeLimit: parseInt(data.timeLimit),
        createdBy: user.id,
        createdAt: new Date().toISOString(),
        questions: generateMockQuestions(data.title, parseInt(data.numberOfQuestions), data.subject),
        quizStatus: "published",
        allowedStudents: [user.id === "guest_teacher" ? "guest_student" : ""].filter(Boolean),
      };

      quizzes.push(newQuiz);
      localStorage.setItem("qq_quizzes", JSON.stringify(quizzes));
      setIsLoading(false);
      toast.success("Quiz generated successfully!");
      router.push("/teacher/my-quizzes");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-elevated border-primary/10 overflow-hidden bg-white/90">
          <CardHeader className="text-center border-b border-border/50 pb-8 bg-primary/5">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
              <BrainCircuit className="text-white w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-bold">Quiz Factory</CardTitle>
            <CardDescription>Generate quizzes from topics or files locally</CardDescription>
          </CardHeader>

          <CardContent className="pt-8">
            {/* Tabs like AuthPage */}
            <div className="flex mb-8 rounded-lg overflow-hidden border border-muted">
              <button
                type="button"
                onClick={() => setActiveTab("topic")}
                className={`flex-1 py-2 text-center font-medium transition ${
                  activeTab === "topic" ? "bg-primary text-white" : "bg-muted/50 text-foreground hover:bg-muted/70"
                }`}
              >
                Topic Based
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("file")}
                className={`flex-1 py-2 text-center font-medium transition ${
                  activeTab === "file" ? "bg-primary text-white" : "bg-muted/50 text-foreground hover:bg-muted/70"
                }`}
              >
                File Upload
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Common Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Quiz Title</Label>
                  <Input
                    placeholder="e.g. History Final"
                    value={activeTab === "topic" ? topicData.title : fileData.title}
                    onChange={(e) =>
                      activeTab === "topic"
                        ? setTopicData({ ...topicData, title: e.target.value })
                        : setFileData({ ...fileData, title: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input
                    placeholder="e.g. World History"
                    value={activeTab === "topic" ? topicData.subject : fileData.subject}
                    onChange={(e) =>
                      activeTab === "topic"
                        ? setTopicData({ ...topicData, subject: e.target.value })
                        : setFileData({ ...fileData, subject: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              {/* Tab-specific fields */}
              {activeTab === "topic" ? (
                <div className="space-y-2">
                  <Label>Topic</Label>
                  <Input
                    placeholder="e.g. French Revolution causes"
                    value={topicData.topic}
                    onChange={(e) => setTopicData({ ...topicData, topic: e.target.value })}
                    required
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <Label>Upload File</Label>
                  <div className="border-2 border-dashed border-primary/20 rounded-xl p-8 text-center bg-muted/30 hover:border-primary/50 transition-colors cursor-pointer relative">
                    <input
                      type="file"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => setFileData({ ...fileData, file: e.target.files?.[0] || null })}
                      required
                    />
                    <Upload className="mx-auto w-10 h-10 text-primary opacity-50 mb-3" />
                    <p className="text-sm font-medium text-muted-foreground">
                      {fileData.file ? fileData.file.name : "Drag & drop your document here"}
                    </p>
                  </div>
                </div>
              )}

              {/* Remaining fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Questions</Label>
                  <select
                    className="w-full p-2 rounded-md border border-input bg-background text-sm"
                    value={activeTab === "topic" ? topicData.numberOfQuestions : fileData.numberOfQuestions}
                    onChange={(e) =>
                      activeTab === "topic"
                        ? setTopicData({ ...topicData, numberOfQuestions: e.target.value })
                        : setFileData({ ...fileData, numberOfQuestions: e.target.value })
                    }
                  >
                    <option value="5">5 Qs</option>
                    <option value="10">10 Qs</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Difficulty</Label>
                  <select
                    className="w-full p-2 rounded-md border border-input bg-background text-sm"
                    value={activeTab === "topic" ? topicData.difficulty : fileData.difficulty}
                    onChange={(e) =>
                      activeTab === "topic"
                        ? setTopicData({ ...topicData, difficulty: e.target.value })
                        : setFileData({ ...fileData, difficulty: e.target.value })
                    }
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Time (Mins)</Label>
                  <Input
                    type="number"
                    value={activeTab === "topic" ? topicData.timeLimit : fileData.timeLimit}
                    onChange={(e) =>
                      activeTab === "topic"
                        ? setTopicData({ ...topicData, timeLimit: e.target.value })
                        : setFileData({ ...fileData, timeLimit: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button type="submit" variant="gradient" className="w-full h-12 mt-4" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                {isLoading ? "Generating..." : "Generate Quiz"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
