import { BottomNav } from "@/components/BottomNav";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Calendar, DollarSign } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface DiaryEntry {
  id: number;
  date: string;
  activity: string;
  cost: string;
  notes: string;
}

const Diary = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([
    {
      id: 1,
      date: "২০২৪-০১-১৫",
      activity: "মাটি প্রস্তুতি",
      cost: "৫০০০",
      notes: "৪ বার চাষ ও মই দেওয়া হয়েছে"
    },
    {
      id: 2,
      date: "২০২৪-০১-২০",
      activity: "সার প্রয়োগ",
      cost: "৮০০০",
      notes: "গোবর ও টিএসপি প্রয়োগ করা হয়েছে"
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [newEntry, setNewEntry] = useState({
    date: "",
    activity: "",
    cost: "",
    notes: ""
  });

  const handleAddEntry = () => {
    if (newEntry.activity && newEntry.date) {
      setEntries([...entries, { ...newEntry, id: entries.length + 1 }]);
      setNewEntry({ date: "", activity: "", cost: "", notes: "" });
      setOpen(false);
    }
  };

  const totalCost = entries.reduce((sum, entry) => sum + (parseInt(entry.cost) || 0), 0);

  return (
    <div className="min-h-screen pb-20">
      <PageHeader 
        title="চাষির ডায়েরি" 
        showBack
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                নতুন
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>নতুন এন্ট্রি যোগ করুন</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="date">তারিখ</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newEntry.date}
                    onChange={(e) => setNewEntry({...newEntry, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="activity">কাজের বিবরণ</Label>
                  <Input
                    id="activity"
                    placeholder="যেমন: মাটি প্রস্তুতি"
                    value={newEntry.activity}
                    onChange={(e) => setNewEntry({...newEntry, activity: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cost">খরচ (টাকা)</Label>
                  <Input
                    id="cost"
                    type="number"
                    placeholder="0"
                    value={newEntry.cost}
                    onChange={(e) => setNewEntry({...newEntry, cost: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">নোট</Label>
                  <Textarea
                    id="notes"
                    placeholder="অতিরিক্ত তথ্য লিখুন..."
                    value={newEntry.notes}
                    onChange={(e) => setNewEntry({...newEntry, notes: e.target.value})}
                  />
                </div>
                <Button onClick={handleAddEntry} className="w-full">
                  সংরক্ষণ করুন
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />
      
      <div className="p-4 max-w-lg mx-auto space-y-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">মোট খরচ</CardTitle>
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalCost.toLocaleString('bn-BD')} ৳</p>
          </CardContent>
        </Card>

        {entries.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">কোনো এন্ট্রি নেই</p>
            <p className="text-sm text-muted-foreground mt-1">উপরের + বাটন ক্লিক করে নতুন এন্ট্রি যোগ করুন</p>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <Card key={entry.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base">{entry.activity}</CardTitle>
                    <span className="text-sm font-medium text-muted-foreground">
                      {entry.date}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {entry.cost && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">খরচ:</span>
                      <span className="font-medium">{parseInt(entry.cost).toLocaleString('bn-BD')} ৳</span>
                    </div>
                  )}
                  {entry.notes && (
                    <p className="text-sm text-muted-foreground">{entry.notes}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Diary;
