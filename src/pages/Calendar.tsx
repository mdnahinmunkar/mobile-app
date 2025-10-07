import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon } from "lucide-react";

const months = [
  {
    name: "আশ্বিন (সেপ্টেম্বর-অক্টোবর)",
    tasks: ["বীজতলা তৈরি", "বীজ বপন", "মাটি প্রস্তুতি"],
    priority: "high"
  },
  {
    name: "কার্তিক (অক্টোবর-নভেম্বর)",
    tasks: ["চারা রোপণ", "প্রথম সার প্রয়োগ", "প্রথম সেচ"],
    priority: "high"
  },
  {
    name: "অগ্রহায়ণ (নভেম্বর-ডিসেম্বর)",
    tasks: ["দ্বিতীয় সার প্রয়োগ", "আগাছা পরিষ্কার", "নিয়মিত সেচ"],
    priority: "medium"
  },
  {
    name: "পৌষ (ডিসেম্বর-জানুয়ারি)",
    tasks: ["তৃতীয় সার প্রয়োগ", "রোগপোকা নিয়ন্ত্রণ", "সেচ প্রদান"],
    priority: "medium"
  },
  {
    name: "মাঘ (জানুয়ারি-ফেব্রুয়ারি)",
    tasks: ["শেষ সেচ প্রদান", "রোগ নিয়ন্ত্রণ", "ফসল পরিদর্শন"],
    priority: "medium"
  },
  {
    name: "ফাল্গুন (ফেব্রুয়ারি-মার্চ)",
    tasks: ["সেচ বন্ধ", "ফসল পরিপক্বতা পরীক্ষা", "সংগ্রহের প্রস্তুতি"],
    priority: "high"
  },
];

const Calendar = () => {
  return (
    <div className="min-h-screen pb-20">
      <PageHeader title="মৌসুমী ক্যালেন্ডার" showBack />
      
      <div className="p-4 max-w-lg mx-auto space-y-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">মাসভিত্তিক কাজের তালিকা</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              প্রতি মাসের গুরুত্বপূর্ণ কাজের তালিকা দেখুন এবং সময়মতো কাজ সম্পন্ন করুন
            </p>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {months.map((month, index) => (
            <Card key={index}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{month.name}</CardTitle>
                  <Badge variant={month.priority === "high" ? "default" : "secondary"}>
                    {month.priority === "high" ? "গুরুত্বপূর্ণ" : "মাঝারি"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {month.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Calendar;
