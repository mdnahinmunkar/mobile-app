import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Guide = () => {
  return (
    <div className="min-h-screen pb-20">
      <PageHeader title="চাষাবাদ গাইড" showBack />
      
      <div className="p-4 max-w-lg mx-auto space-y-4">
        <Card className="p-4 bg-primary/5 border-primary/20">
          <h2 className="font-semibold mb-2">পেঁয়াজ চাষের সম্পূর্ণ নির্দেশনা</h2>
          <p className="text-sm text-muted-foreground">
            ধাপে ধাপে পেঁয়াজ চাষের বিস্তারিত তথ্য পেতে নিচের ধাপগুলো দেখুন
          </p>
        </Card>

        <Accordion type="single" collapsible className="space-y-2">
          <AccordionItem value="item-1" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <Badge>১</Badge>
                <span>মাটি প্রস্তুতি</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                <p className="text-sm">
                  🌾 <strong>মাটির ধরন:</strong> দোআঁশ বা বেলে দোআঁশ মাটি সবচেয়ে ভালো
                </p>
                <p className="text-sm">
                  🔨 <strong>চাষ:</strong> ৪-৫ বার চাষ ও মই দিয়ে মাটি ঝুরঝুরে করুন
                </p>
                <p className="text-sm">
                  💧 <strong>জল নিকাশ:</strong> জমিতে সুষ্ঠু পানি নিকাশের ব্যবস্থা রাখুন
                </p>
                <p className="text-sm">
                  📏 <strong>বেড তৈরি:</strong> ১-১.৫ মিটার চওড়া বেড তৈরি করুন
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <Badge>২</Badge>
                <span>বীজ বপন ও চারা রোপণ</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                <p className="text-sm">
                  📅 <strong>সময়:</strong> আশ্বিন-কার্তিক (সেপ্টেম্বর-অক্টোবর)
                </p>
                <p className="text-sm">
                  🌱 <strong>বীজ হার:</strong> প্রতি হেক্টরে ৮-১০ কেজি
                </p>
                <p className="text-sm">
                  📐 <strong>দূরত্ব:</strong> সারিতে ১৫ সেমি এবং চারায় ১০ সেমি
                </p>
                <p className="text-sm">
                  🏗️ <strong>গভীরতা:</strong> ২-৩ সেমি গভীরে রোপণ করুন
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <Badge>৩</Badge>
                <span>সার প্রয়োগ</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                <p className="text-sm">
                  🥥 <strong>গোবর:</strong> প্রতি হেক্টরে ১০-১৫ টন
                </p>
                <p className="text-sm">
                  ⚪ <strong>ইউরিয়া:</strong> ২৫০-৩০০ কেজি (৩ কিস্তিতে)
                </p>
                <p className="text-sm">
                  🔵 <strong>টিএসপি:</strong> ১৫০-২০০ কেজি (শেষ চাষে)
                </p>
                <p className="text-sm">
                  🔴 <strong>এমওপি:</strong> ২০০-২৫০ কেজি (২ কিস্তিতে)
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <Badge>৪</Badge>
                <span>সেচ ও পরিচর্যা</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                <p className="text-sm">
                  💧 <strong>সেচ:</strong> ১০-১৫ দিন পর পর হালকা সেচ দিন
                </p>
                <p className="text-sm">
                  🌿 <strong>আগাছা:</strong> নিয়মিত আগাছা পরিষ্কার করুন
                </p>
                <p className="text-sm">
                  🌱 <strong>মালচিং:</strong> মাটির আর্দ্রতা ধরে রাখতে মালচিং করুন
                </p>
                <p className="text-sm">
                  🔍 <strong>পরিদর্শন:</strong> নিয়মিত রোগপোকার আক্রমণ পরীক্ষা করুন
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <Badge>৫</Badge>
                <span>ফসল সংগ্রহ</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                <p className="text-sm">
                  ⏰ <strong>সময়:</strong> রোপণের ১২০-১৩০ দিন পর
                </p>
                <p className="text-sm">
                  📍 <strong>লক্ষণ:</strong> পাতা হলুদ হয়ে নুয়ে পড়লে
                </p>
                <p className="text-sm">
                  ☀️ <strong>উত্তোলন:</strong> রৌদ্রজ্জ্বল দিনে তুলুন
                </p>
                <p className="text-sm">
                  🏠 <strong>সংরক্ষণ:</strong> ছায়ায় শুকিয়ে ঠান্ডা স্থানে রাখুন
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <BottomNav />
    </div>
  );
};

export default Guide;
