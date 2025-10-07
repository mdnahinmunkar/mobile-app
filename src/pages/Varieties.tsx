import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const varieties = [
  {
    name: "তাহেরপুরী",
    duration: "১২০-১৩০ দিন",
    yield: "১৫-২০ টন/হেক্টর",
    characteristics: "লাল রঙের, ঝাঁঝালো স্বাদ, সংরক্ষণ ক্ষমতা ভালো",
    region: "সারাদেশে চাষযোগ্য"
  },
  {
    name: "বারি পেঁয়াজ-১",
    duration: "১৩০-১৪০ দিন",
    yield: "১৮-২২ টন/হেক্টর",
    characteristics: "লাল রঙের, মাঝারি ঝাঁঝালো, ভালো সংরক্ষণ",
    region: "উত্তরাঞ্চলে ভালো ফলন"
  },
  {
    name: "বারি পেঁয়াজ-২",
    duration: "১১৫-১২৫ দিন",
    yield: "১৬-২০ টন/হেক্টর",
    characteristics: "হালকা লাল রঙ, মিষ্টি স্বাদ, তাড়াতাড়ি পরিপক্ব",
    region: "দক্ষিণাঞ্চলে উপযুক্ত"
  },
  {
    name: "বারি পেঁয়াজ-৩",
    duration: "১২৫-১৩৫ দিন",
    yield: "২০-২৫ টন/হেক্টর",
    characteristics: "গাঢ় লাল, বেশি ফলনশীল, রোগ প্রতিরোধী",
    region: "সব এলাকায় চাষযোগ্য"
  },
  {
    name: "বারি পেঁয়াজ-৫",
    duration: "১১০-১২০ দিন",
    yield: "১৭-২১ টন/হেক্টর",
    characteristics: "লাল রঙের, অল্প সময়ে পরিপক্ব, ভালো গুণমান",
    region: "পার্বত্য এলাকায় উপযুক্ত"
  },
];

const Varieties = () => {
  return (
    <div className="min-h-screen pb-20">
      <PageHeader title="জাত পরিচিতি" showBack />
      
      <div className="p-4 max-w-lg mx-auto space-y-4">
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <p className="text-sm font-medium mb-2">🌱 বিভিন্ন পেঁয়াজের জাত</p>
          <p className="text-sm text-muted-foreground">
            আপনার এলাকা ও চাহিদা অনুযায়ী উপযুক্ত জাত নির্বাচন করুন
          </p>
        </div>

        <div className="space-y-3">
          {varieties.map((variety, index) => (
            <Card key={index}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{variety.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    ⏰ {variety.duration}
                  </Badge>
                  <Badge variant="secondary">
                    📊 {variety.yield}
                  </Badge>
                </div>
                
                <div>
                  <p className="text-sm font-medium mb-1">বৈশিষ্ট্য:</p>
                  <p className="text-sm text-muted-foreground">{variety.characteristics}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium mb-1">উপযুক্ত এলাকা:</p>
                  <p className="text-sm text-muted-foreground">{variety.region}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-accent/10 rounded-lg p-4 border border-accent/20">
          <p className="text-sm font-medium mb-2">💡 জাত নির্বাচনের টিপস</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• স্থানীয় আবহাওয়া বিবেচনা করুন</li>
            <li>• মাটির ধরন অনুযায়ী নির্বাচন করুন</li>
            <li>• বাজার চাহিদা পরীক্ষা করুন</li>
            <li>• সংরক্ষণ ক্ষমতা বিবেচনা করুন</li>
          </ul>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Varieties;
