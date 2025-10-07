import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { InfoCard } from "@/components/InfoCard";
import { Bug, AlertTriangle, Shield } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const diseases = [
  {
    name: "পার্পল ব্লচ",
    symptoms: "পাতায় বেগুনি রঙের দাগ, পাতা শুকিয়ে যাওয়া",
    treatment: "ম্যানকোজেব ২ গ্রাম/লিটার পানিতে স্প্রে করুন",
    prevention: "জমিতে পানি জমতে দেবেন না, সুষম সার প্রয়োগ করুন",
    severity: "high"
  },
  {
    name: "পাতায় দাগ রোগ",
    symptoms: "পাতায় বাদামী বৃত্তাকার দাগ",
    treatment: "রোভরাল ২ গ্রাম/লিটার পানিতে স্প্রে করুন",
    prevention: "রোগমুক্ত বীজ ব্যবহার করুন, পরিষ্কার পরিচ্ছন্নতা বজায় রাখুন",
    severity: "medium"
  },
  {
    name: "ডাউনি মিলডিউ",
    symptoms: "পাতায় সাদা পাউডারের মতো আবরণ",
    treatment: "রিডোমিল গোল্ড ২ গ্রাম/লিটার পানিতে স্প্রে করুন",
    prevention: "আক্রান্ত গাছ তুলে ফেলুন, সকালে সেচ দিন",
    severity: "high"
  },
  {
    name: "থ্রিপস পোকা",
    symptoms: "পাতা কুঁকড়ে যাওয়া, রূপালি রঙের দাগ",
    treatment: "ইমিডাক্লোরপ্রিড ০.৫ মিলি/লিটার পানিতে স্প্রে করুন",
    prevention: "নিয়মিত জমি পরিদর্শন করুন, হলুদ আঠালো ফাঁদ ব্যবহার করুন",
    severity: "medium"
  },
  {
    name: "কাণ্ড পচা রোগ",
    symptoms: "কাণ্ডে পচন, গাছ নেতিয়ে পড়া",
    treatment: "কপার অক্সিক্লোরাইড ৩ গ্রাম/লিটার পানিতে স্প্রে করুন",
    prevention: "জল নিকাশের ব্যবস্থা করুন, উঁচু বেডে চাষ করুন",
    severity: "high"
  },
];

const Diseases = () => {
  const [selectedDisease, setSelectedDisease] = useState<typeof diseases[0] | null>(null);

  return (
    <div className="min-h-screen pb-20">
      <PageHeader title="রোগবালাই ব্যবস্থাপনা" showBack />
      
      <div className="p-4 max-w-lg mx-auto space-y-4">
        <div className="bg-accent/10 rounded-lg p-4 border border-accent/20">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm">সতর্কতা</p>
              <p className="text-sm text-muted-foreground mt-1">
                রোগের প্রথম লক্ষণ দেখা দেওয়া মাত্রই চিকিৎসা শুরু করুন
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {diseases.map((disease, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div onClick={() => setSelectedDisease(disease)}>
                  <InfoCard
                    title={disease.name}
                    description={disease.symptoms}
                    icon={Bug}
                    className="cursor-pointer"
                  >
                    <Badge variant={disease.severity === "high" ? "destructive" : "secondary"}>
                      {disease.severity === "high" ? "বিপজ্জনক" : "মাঝারি"}
                    </Badge>
                  </InfoCard>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>{selectedDisease?.name}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Bug className="h-4 w-4 text-primary" />
                      <h4 className="font-semibold text-sm">লক্ষণ</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedDisease?.symptoms}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-accent" />
                      <h4 className="font-semibold text-sm">চিকিৎসা</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedDisease?.treatment}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="h-4 w-4 text-primary" />
                      <h4 className="font-semibold text-sm">প্রতিরোধ</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedDisease?.prevention}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Diseases;
