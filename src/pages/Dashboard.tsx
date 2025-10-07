import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { InfoCard } from "@/components/InfoCard";
import { CloudRain, BookOpen, Bug, Sprout, Calendar, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-20 bg-muted/30">
      <PageHeader title="ড্যাশবোর্ড" />
      
      <div className="p-4 space-y-4 max-w-lg mx-auto">
        {/* Weather Info */}
        <InfoCard
          title="আজকের আবহাওয়া"
          description="ঢাকা, বাংলাদেশ"
          icon={CloudRain}
        >
          <div className="flex items-center justify-between mt-2">
            <div>
              <p className="text-3xl font-bold">৩২°C</p>
              <p className="text-sm text-muted-foreground">আর্দ্রতা: ৭৫%</p>
            </div>
            <div className="text-right">
              <p className="text-sm">আংশিক মেঘলা</p>
              <p className="text-sm text-muted-foreground">বৃষ্টির সম্ভাবনা: ৩০%</p>
            </div>
          </div>
        </InfoCard>

        {/* Today's Tasks */}
        <Alert className="bg-accent/10 border-accent/20">
          <Bell className="h-4 w-4 text-accent" />
          <AlertDescription className="ml-2">
            আজকের কাজ: জমিতে সেচ দিন এবং আগাছা পরিষ্কার করুন
          </AlertDescription>
        </Alert>

        {/* Quick Links */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg">দ্রুত লিংক</h2>
          
          <InfoCard
            title="চাষাবাদ গাইড"
            description="পেঁয়াজ চাষের সম্পূর্ণ নির্দেশনা"
            icon={BookOpen}
            onClick={() => navigate("/guide")}
          />

          <InfoCard
            title="রোগবালাই ব্যবস্থাপনা"
            description="রোগ চিহ্নিতকরণ ও প্রতিকার"
            icon={Bug}
            onClick={() => navigate("/diseases")}
          />

          <InfoCard
            title="সার ও ওষুধ"
            description="সঠিক সার প্রয়োগের নির্দেশনা"
            icon={Sprout}
            onClick={() => navigate("/fertilizer-medicine")}
          />

          <InfoCard
            title="মৌসুমী ক্যালেন্ডার"
            description="মাসভিত্তিক কাজের তালিকা"
            icon={Calendar}
            onClick={() => navigate("/calendar")}
          />
        </div>

        {/* Recent Tips */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg">সাম্প্রতিক টিপস</h2>
          <div className="bg-card rounded-lg p-4 border">
            <p className="text-sm">💡 পেঁয়াজ রোপণের সময় সারিতে ১৫ সেমি দূরত্ব রাখুন</p>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <p className="text-sm">🌱 নিয়মিত সেচ দিন তবে জলাবদ্ধতা এড়িয়ে চলুন</p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
