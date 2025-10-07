import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sprout, Shield } from "lucide-react";

const fertilizers = [
  {
    name: "গোবর সার",
    dose: "১০-১৫ টন/হেক্টর",
    time: "শেষ চাষের সময়",
    benefits: "মাটির উর্বরতা বৃদ্ধি, জৈব পদার্থ যোগান"
  },
  {
    name: "ইউরিয়া",
    dose: "২৫০-৩০০ কেজি/হেক্টর",
    time: "৩ কিস্তিতে (রোপণের ২০, ৪০, ৬০ দিন পর)",
    benefits: "পাতার বৃদ্ধি, সবুজ রঙ বৃদ্ধি"
  },
  {
    name: "টিএসপি",
    dose: "১৫০-২০০ কেজি/হেক্টর",
    time: "শেষ চাষের সময়",
    benefits: "শিকড় বৃদ্ধি, কন্দ গঠন"
  },
  {
    name: "এমওপি",
    dose: "২০০-২৫০ কেজি/হেক্টর",
    time: "২ কিস্তিতে (রোপণের ৩০, ৬০ দিন পর)",
    benefits: "রোগ প্রতিরোধ ক্ষমতা, গুণমান বৃদ্ধি"
  },
];

const medicines = [
  {
    name: "ম্যানকোজেব",
    use: "ছত্রাকনাশক",
    dose: "২ গ্রাম/লিটার পানি",
    target: "পার্পল ব্লচ, পাতায় দাগ রোগ"
  },
  {
    name: "ইমিডাক্লোরপ্রিড",
    use: "কীটনাশক",
    dose: "০.৫ মিলি/লিটার পানি",
    target: "থ্রিপস, জাবপোকা"
  },
  {
    name: "রিডোমিল গোল্ড",
    use: "ছত্রাকনাশক",
    dose: "২ গ্রাম/লিটার পানি",
    target: "ডাউনি মিলডিউ"
  },
  {
    name: "কপার অক্সিক্লোরাইড",
    use: "ছত্রাকনাশক",
    dose: "৩ গ্রাম/লিটার পানি",
    target: "কাণ্ড পচা, পাতার দাগ"
  },
];

const FertilizerMedicine = () => {
  return (
    <div className="min-h-screen pb-20">
      <PageHeader title="সার ও ওষুধ" showBack />
      
      <div className="p-4 max-w-lg mx-auto">
        <Tabs defaultValue="fertilizer" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="fertilizer" className="gap-2">
              <Sprout className="h-4 w-4" />
              সার
            </TabsTrigger>
            <TabsTrigger value="medicine" className="gap-2">
              <Shield className="h-4 w-4" />
              ওষুধ
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fertilizer" className="space-y-3">
            {fertilizers.map((fertilizer, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center justify-between">
                    {fertilizer.name}
                    <Badge variant="secondary">{fertilizer.dose}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <p className="text-sm font-medium">প্রয়োগের সময়:</p>
                    <p className="text-sm text-muted-foreground">{fertilizer.time}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">উপকারিতা:</p>
                    <p className="text-sm text-muted-foreground">{fertilizer.benefits}</p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="bg-accent/10 rounded-lg p-4 border border-accent/20 mt-4">
              <p className="text-sm font-medium mb-2">⚠️ নিরাপত্তা নির্দেশনা</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• সার প্রয়োগের সময় গ্লাভস ব্যবহার করুন</li>
                <li>• সকালে বা বিকেলে সার দিন</li>
                <li>• সার দেওয়ার পর হালকা সেচ দিন</li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="medicine" className="space-y-3">
            {medicines.map((medicine, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center justify-between">
                    {medicine.name}
                    <Badge variant="secondary">{medicine.use}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <p className="text-sm font-medium">মাত্রা:</p>
                    <p className="text-sm text-muted-foreground">{medicine.dose}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">ব্যবহার:</p>
                    <p className="text-sm text-muted-foreground">{medicine.target}</p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="bg-destructive/10 rounded-lg p-4 border border-destructive/20 mt-4">
              <p className="text-sm font-medium mb-2 text-destructive">⚠️ গুরুত্বপূর্ণ সতর্কতা</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• ওষুধ স্প্রে করার সময় মাস্ক ব্যবহার করুন</li>
                <li>• বাতাসের বিপরীতে স্প্রে করবেন না</li>
                <li>• ফসল সংগ্রহের ১৫ দিন আগে ওষুধ বন্ধ করুন</li>
                <li>• শিশুদের নাগালের বাইরে রাখুন</li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
};

export default FertilizerMedicine;
