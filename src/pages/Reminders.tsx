import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Bell, Pill, Syringe, Bug, Plus } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

const tabs = ["All", "Vaccines", "Medications", "Deworming"];

const reminders = [
  {
    id: "1",
    type: "vaccine",
    title: "Rabies booster due",
    pet: "Buddy",
    dueDate: "2024-03-20",
    frequency: "Yearly",
    notes: "Annual booster required",
  },
  {
    id: "2",
    type: "medication",
    title: "Heartgard Plus",
    pet: "Buddy",
    dueDate: "2024-03-15",
    frequency: "Monthly",
    notes: "Give with food",
  },
  {
    id: "3",
    type: "medication",
    title: "Carprofen",
    pet: "Buddy",
    dueDate: "2024-03-12",
    frequency: "2x daily",
    notes: "Morning and evening with meals",
  },
  {
    id: "4",
    type: "deworming",
    title: "Deworming treatment",
    pet: "Whiskers",
    dueDate: "2024-03-25",
    frequency: "Quarterly",
    notes: "Every 3 months",
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case "vaccine":
      return <Syringe className="w-5 h-5" />;
    case "medication":
      return <Pill className="w-5 h-5" />;
    case "deworming":
      return <Bug className="w-5 h-5" />;
    default:
      return <Bell className="w-5 h-5" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "vaccine":
      return "bg-blue-500/10 text-blue-600";
    case "medication":
      return "bg-green-500/10 text-green-600";
    case "deworming":
      return "bg-orange-500/10 text-orange-600";
    default:
      return "bg-muted text-muted";
  }
};

const getDaysUntil = (dueDate: string) => {
  const today = new Date();
  const due = new Date(dueDate);
  const diffTime = due.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
  if (diffDays === 0) return "Due today";
  if (diffDays === 1) return "Due tomorrow";
  return `Due in ${diffDays} days`;
};

export default function Reminders() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("All");

  const filteredReminders = activeTab === "All" 
    ? reminders 
    : reminders.filter(r => {
        if (activeTab === "Vaccines") return r.type === "vaccine";
        if (activeTab === "Medications") return r.type === "medication";
        if (activeTab === "Deworming") return r.type === "deworming";
        return true;
      });

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen px-gutter py-6 pb-24">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">Reminders</h1>
          <div className="w-10" />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all",
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted hover:bg-muted/80"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Reminders List */}
        <div className="space-y-3">
          {filteredReminders.map((reminder) => {
            const daysUntil = getDaysUntil(reminder.dueDate);
            const isOverdue = daysUntil.includes("overdue");
            const isDueToday = daysUntil.includes("today");

            return (
              <div
                key={reminder.id}
                className={cn(
                  "p-4 rounded-card border transition-all",
                  isOverdue 
                    ? "bg-danger/5 border-danger/30" 
                    : isDueToday 
                    ? "bg-warning/5 border-warning/30"
                    : "bg-surface border-border"
                )}
              >
                <div className="flex gap-3">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0", getTypeColor(reminder.type))}>
                    {getIcon(reminder.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-base leading-6">
                        {reminder.title}
                      </h3>
                      <span className={cn(
                        "text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap",
                        isOverdue 
                          ? "bg-danger/10 text-danger"
                          : isDueToday
                          ? "bg-warning/10 text-warning"
                          : "bg-primary/10 text-primary"
                      )}>
                        {daysUntil}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted mb-1">
                      {reminder.pet} • {reminder.frequency}
                    </p>
                    
                    <p className="text-xs text-text-body">
                      {reminder.notes}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Reminder Button */}
        <button
          onClick={() => navigate("/reminders/add")}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground float-elevated flex items-center justify-center z-40 btn-press"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </AppLayout>
  );
}
