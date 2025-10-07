import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { InfoCard } from "@/components/InfoCard";
import { Settings, Leaf, FileText, Bell, HelpCircle, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";

const More = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-20 bg-muted/30">
      <PageHeader title="আরও" />
      
      <div className="p-4 space-y-4 max-w-lg mx-auto">
        <div className="space-y-3">
          <h2 className="font-semibold text-lg">অতিরিক্ত বৈশিষ্ট্য</h2>
          
          <InfoCard
            title="জাত পরিচিতি"
            description="বিভিন্ন পেঁয়াজের জাতের বৈশিষ্ট্য"
            icon={Leaf}
            onClick={() => navigate("/varieties")}
          />

          <InfoCard
            title="চাষির ডায়েরি"
            description="দৈনন্দিন কাজ ও খরচের হিসাব"
            icon={FileText}
            onClick={() => navigate("/diary")}
          />

          <InfoCard
            title="নোটিফিকেশন"
            description="গুরুত্বপূর্ণ সতর্কতা ও অনুস্মারক"
            icon={Bell}
            onClick={() => {}}
          />
        </div>

        <div className="space-y-3">
          <h2 className="font-semibold text-lg">সেটিংস</h2>
          
          <InfoCard
            title="অ্যাপ সেটিংস"
            description="ভাষা, থিম ও অন্যান্য সেটিংস"
            icon={Settings}
            onClick={() => navigate("/settings")}
          />

          <InfoCard
            title="সাহায্য ও সাপোর্ট"
            description="ব্যবহার নির্দেশিকা ও সমস্যা সমাধান"
            icon={HelpCircle}
            onClick={() => {}}
          />

          <InfoCard
            title="অ্যাপ সম্পর্কে"
            description="সংস্করণ ও তথ্য"
            icon={Info}
            onClick={() => {}}
          />
        </div>

        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <p className="text-sm text-center text-muted-foreground">
            পেঁয়াজ চাষি সহায়ক v1.0
          </p>
          <p className="text-xs text-center text-muted-foreground mt-1">
            বাংলাদেশী কৃষকদের জন্য তৈরি
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default More;
