import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, MoreVertical, FileText } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

const tabs = ["Vaccines", "Medications", "Visits", "Prescriptions"];

const records = [
  {
    id: "1",
    date: "Mar 15",
    title: "Rabies vaccination",
    vet: "Dr. Sarah Johnson",
    batch: "Batch #RA2024-456",
    notes: "Annual booster administered. Next due March 2025.",
  },
  {
    id: "2",
    date: "Feb 28",
    title: "DHPP booster",
    vet: "Dr. Michael Chen",
    batch: "Batch #DH2024-123",
    notes: "Routine vaccination completed without complications.",
  },
  {
    id: "3",
    date: "Jan 10",
    title: "Bordetella",
    vet: "Dr. Sarah Johnson",
    batch: "Batch #BO2024-789",
    notes: "Kennel cough prevention for boarding.",
  },
];

export default function Records() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Vaccines");

  return (
    <AppLayout>
      <div className="px-gutter py-6 space-y-section">
        <h1 className="text-2xl font-bold">Records</h1>

        {/* Tabs */}
        <div className="flex gap-4 overflow-x-auto pb-2 border-b border-divider -mx-gutter px-gutter scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative pb-3 text-sm font-semibold whitespace-nowrap transition-colors",
                activeTab === tab
                  ? "text-foreground"
                  : "text-text-inactive hover:text-text-muted"
              )}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
              )}
            </button>
          ))}
        </div>

        {/* Records List */}
        {records.length > 0 ? (
          <div className="space-y-4">
            {records.map((record) => (
              <div
                key={record.id}
                className="flex gap-4 p-4 rounded-card bg-surface border border-border"
              >
                {/* Date Rail */}
                <div className="flex flex-col items-center w-14 flex-shrink-0">
                  <span className="text-xs font-semibold text-muted uppercase">
                    {record.date.split(" ")[0]}
                  </span>
                  <span className="text-xl font-bold text-foreground">
                    {record.date.split(" ")[1]}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="font-semibold text-base leading-6">
                    {record.title}
                  </h3>
                  <p className="text-sm text-muted">{record.vet}</p>
                  <p className="text-xs text-muted">{record.batch}</p>
                  <p className="text-sm text-text-body mt-2">{record.notes}</p>
                </div>

                {/* Actions */}
                <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors flex-shrink-0">
                  <MoreVertical className="w-5 h-5 text-muted" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-text-inactive" />
            </div>
            <p className="text-sm text-muted mb-6">
              No records yet. Scan a prescription or upload a photo to start.
            </p>
            <Button variant="primary">Scan a document</Button>
          </div>
        )}

        {/* Spacer for FAB */}
        <div className="h-20" />
      </div>

      {/* Add Record FAB */}
      <button 
        onClick={() => {
          const route = activeTab === 'Vaccines' ? '/records/add-vaccine' 
            : activeTab === 'Medications' ? '/records/add-medication'
            : activeTab === 'Visits' ? '/records/add-visit'
            : '/records/add-prescription';
          navigate(route);
        }}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground float-elevated flex items-center justify-center z-40 btn-press"
      >
        <Plus className="w-6 h-6" />
      </button>
    </AppLayout>
  );
}
