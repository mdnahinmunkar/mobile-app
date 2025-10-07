import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-20 bg-gradient-to-b from-primary/5 to-background">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-md">
          <div className="mb-8">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">🧅</span>
            </div>
            <h1 className="text-4xl font-bold text-primary mb-4">
              পেঁয়াজ চাষি সহায়ক
            </h1>
            <p className="text-lg text-muted-foreground mb-2">
              বাংলাদেশী কৃষকদের জন্য পেঁয়াজ চাষের সম্পূর্ণ গাইড
            </p>
          </div>
          
          <div className="bg-card rounded-lg p-6 border shadow-sm mb-8">
            <p className="text-sm text-foreground mb-4">
              স্বাগতম! এই অ্যাপটি বিশেষভাবে পেঁয়াজ চাষের জন্য ডিজাইন করা হয়েছে।
            </p>
            <ul className="text-sm text-muted-foreground space-y-2 text-left">
              <li>✓ চাষাবাদের সম্পূর্ণ নির্দেশনা</li>
              <li>✓ রোগবালাই ব্যবস্থাপনা</li>
              <li>✓ বিশেষজ্ঞ পরামর্শ</li>
              <li>✓ মৌসুমী ক্যালেন্ডার</li>
            </ul>
          </div>

          <Button 
            size="lg" 
            className="w-full gap-2"
            onClick={() => navigate("/dashboard")}
          >
            শুরু করুন
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Index;
