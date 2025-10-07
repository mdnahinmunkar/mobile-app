import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

const Settings = () => {
  return (
    <div className="min-h-screen pb-20">
      <PageHeader title="সেটিংস" showBack />
      
      <div className="p-4 max-w-lg mx-auto space-y-6">
        {/* Profile Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-primary/10">
                  <User className="h-8 w-8 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>কৃষক প্রোফাইল</CardTitle>
                <CardDescription>আপনার তথ্য পরিবর্তন করুন</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              প্রোফাইল সম্পাদনা করুন
            </Button>
          </CardContent>
        </Card>

        {/* Language Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">ভাষা</CardTitle>
            <CardDescription>অ্যাপের ভাষা নির্বাচন করুন</CardDescription>
          </CardHeader>
          <CardContent>
            <Select defaultValue="bn">
              <SelectTrigger>
                <SelectValue placeholder="ভাষা নির্বাচন করুন" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bn">বাংলা</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">নোটিফিকেশন</CardTitle>
            <CardDescription>আপনার পছন্দ অনুযায়ী সেট করুন</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="task-reminder" className="flex-1">
                <div>
                  <p className="font-medium">কাজের অনুস্মারক</p>
                  <p className="text-sm text-muted-foreground">দৈনন্দিন কাজের জন্য নোটিফিকেশন</p>
                </div>
              </Label>
              <Switch id="task-reminder" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="weather-alert" className="flex-1">
                <div>
                  <p className="font-medium">আবহাওয়া সতর্কতা</p>
                  <p className="text-sm text-muted-foreground">খারাপ আবহাওয়ার সতর্কতা</p>
                </div>
              </Label>
              <Switch id="weather-alert" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="expert-tips" className="flex-1">
                <div>
                  <p className="font-medium">বিশেষজ্ঞ টিপস</p>
                  <p className="text-sm text-muted-foreground">সাপ্তাহিক কৃষি পরামর্শ</p>
                </div>
              </Label>
              <Switch id="expert-tips" defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Display Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">ডিসপ্লে</CardTitle>
            <CardDescription>অ্যাপের চেহারা পরিবর্তন করুন</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="dark-mode" className="flex-1">
                <div>
                  <p className="font-medium">ডার্ক মোড</p>
                  <p className="text-sm text-muted-foreground">রাতের জন্য উপযুক্ত</p>
                </div>
              </Label>
              <Switch id="dark-mode" />
            </div>

            <div>
              <Label className="mb-2 block">ফন্ট সাইজ</Label>
              <Select defaultValue="medium">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">ছোট</SelectItem>
                  <SelectItem value="medium">মাঝারি</SelectItem>
                  <SelectItem value="large">বড়</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Data & Storage */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">ডেটা ও স্টোরেজ</CardTitle>
            <CardDescription>আপনার ডেটা পরিচালনা করুন</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              ডেটা ব্যাকআপ নিন
            </Button>
            <Button variant="outline" className="w-full justify-start">
              ক্যাশ পরিষ্কার করুন
            </Button>
          </CardContent>
        </Card>

        {/* About Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">অ্যাপ তথ্য</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>সংস্করণ</span>
              <span>১.০.০</span>
            </div>
            <div className="flex justify-between">
              <span>সর্বশেষ আপডেট</span>
              <span>জানুয়ারি ২০২৪</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Settings;
