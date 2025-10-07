import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, HelpCircle, User } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const experts = [
  {
    name: "ড. আব্দুল করিম",
    title: "কৃষি বিশেষজ্ঞ",
    specialty: "পেঁয়াজ চাষ ও রোগবালাই",
    available: true
  },
  {
    name: "মো. রহিম উদ্দিন",
    title: "মৃত্তিকা বিজ্ঞানী",
    specialty: "মাটি ও সার ব্যবস্থাপনা",
    available: true
  },
  {
    name: "সামিরা খাতুন",
    title: "উদ্ভিদ রোগবিদ",
    specialty: "রোগপোকা নিয়ন্ত্রণ",
    available: false
  }
];

const faqs = [
  {
    question: "পেঁয়াজের জন্য কোন মাটি ভালো?",
    answer: "দোআঁশ বা বেলে দোআঁশ মাটি পেঁয়াজ চাষের জন্য সবচেয়ে উপযুক্ত। মাটির pH ৬.০-৭.০ হওয়া উচিত এবং জল নিকাশের ভালো ব্যবস্থা থাকতে হবে।"
  },
  {
    question: "কখন পেঁয়াজ রোপণ করা উচিত?",
    answer: "বাংলাদেশে পেঁয়াজ রোপণের উপযুক্ত সময় হলো আশ্বিন-কার্তিক মাস (সেপ্টেম্বর-অক্টোবর)। এই সময় চারা রোপণ করলে ভালো ফলন পাওয়া যায়।"
  },
  {
    question: "কত দিন পর পেঁয়াজ তোলা যায়?",
    answer: "জাত অনুযায়ী রোপণের ১১০-১৪০ দিন পর পেঁয়াজ সংগ্রহ করা যায়। যখন পাতা হলুদ হয়ে নুয়ে পড়ে তখন সংগ্রহের উপযুক্ত সময়।"
  },
  {
    question: "সপ্তাহে কতবার সেচ দিতে হবে?",
    answer: "মাটির আর্দ্রতা অনুযায়ী সপ্তাহে ১-২ বার হালকা সেচ দিন। তবে জলাবদ্ধতা একদম এড়িয়ে চলতে হবে কারণ এতে পেঁয়াজ পচে যেতে পারে।"
  },
  {
    question: "পেঁয়াজে পার্পল ব্লচ রোগ হলে কী করব?",
    answer: "পার্পল ব্লচ দেখা দিলে দ্রুত ম্যানকোজেব ২ গ্রাম/লিটার পানিতে মিশিয়ে ৭-১০ দিন পর পর ২-৩ বার স্প্রে করুন। আক্রান্ত পাতা তুলে ফেলে দিন।"
  }
];

const Consultation = () => {
  return (
    <div className="min-h-screen pb-20">
      <PageHeader title="বিশেষজ্ঞ পরামর্শ" showBack />
      
      <div className="p-4 max-w-lg mx-auto space-y-6">
        {/* Experts Section */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg">বিশেষজ্ঞদের সাথে যোগাযোগ</h2>
          {experts.map((expert, index) => (
            <Card key={index}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10">
                        <User className="h-5 w-5 text-primary" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">{expert.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{expert.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{expert.specialty}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    expert.available 
                      ? "bg-primary/10 text-primary" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {expert.available ? "উপলব্ধ" : "ব্যস্ত"}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full gap-2" 
                  variant={expert.available ? "default" : "secondary"}
                  disabled={!expert.available}
                >
                  <MessageCircle className="h-4 w-4" />
                  {expert.available ? "প্রশ্ন করুন" : "বর্তমানে অনুপলব্ধ"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-lg">সাধারণ প্রশ্নোত্তর</h2>
          </div>
          
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`faq-${index}`}
                className="border rounded-lg px-4"
              >
                <AccordionTrigger className="hover:no-underline text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground pt-2">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Emergency Contact */}
        <Card className="bg-accent/10 border-accent/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">জরুরি যোগাযোগ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>📞 কৃষি তথ্য সেবা: ১৬১২৩</p>
            <p>📞 কৃষি কল সেন্টার: ১৬৪৫৪</p>
            <p className="text-xs text-muted-foreground mt-2">
              ২৪ ঘন্টা সেবা উপলব্ধ
            </p>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Consultation;
