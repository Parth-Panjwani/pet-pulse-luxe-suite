import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, X } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Chip } from "@/components/ui/chip";

const commonVaccines = [
  "Rabies",
  "DHPP",
  "Bordetella",
  "Leptospirosis",
  "Lyme Disease",
  "Canine Influenza",
  "FVRCP",
  "FeLV",
];

interface VaccineEntry {
  id: string;
  name: string;
  date: string;
  vet: string;
  nextDue?: string;
  notes?: string;
}

export default function AddVaccine() {
  const navigate = useNavigate();
  const [pet, setPet] = useState("1");
  const [customVaccine, setCustomVaccine] = useState("");
  const [currentVaccine, setCurrentVaccine] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [currentVet, setCurrentVet] = useState("");
  const [currentNextDue, setCurrentNextDue] = useState("");
  const [currentNotes, setCurrentNotes] = useState("");
  const [entries, setEntries] = useState<VaccineEntry[]>([]);

  const handleVaccineSelect = (vaccine: string) => {
    setCurrentVaccine(vaccine);
    setCustomVaccine("");
  };

  const handleAddEntry = () => {
    if (!currentVaccine && !customVaccine) return;
    if (!currentDate || !currentVet) return;

    const newEntry: VaccineEntry = {
      id: Date.now().toString(),
      name: currentVaccine || customVaccine,
      date: currentDate,
      vet: currentVet,
      nextDue: currentNextDue || undefined,
      notes: currentNotes || undefined,
    };

    setEntries([...entries, newEntry]);
    
    // Reset form
    setCurrentVaccine("");
    setCustomVaccine("");
    setCurrentDate("");
    setCurrentVet("");
    setCurrentNextDue("");
    setCurrentNotes("");
  };

  const handleRemoveEntry = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  const handleSave = () => {
    // Save all vaccine entries
    navigate("/records");
  };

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
          <h1 className="text-xl font-bold">Add Vaccination</h1>
          <div className="w-10" />
        </div>

        <div className="space-y-section pb-32">
          {/* Pet Selection */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Pet
            </label>
            <SegmentedControl
              options={[
                { label: "Buddy", value: "1" },
                { label: "Whiskers", value: "2" },
              ]}
              value={pet}
              onChange={setPet}
              className="w-full"
            />
          </div>

          {/* Added Entries */}
          {entries.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Added Vaccines ({entries.length})
              </label>
              <div className="space-y-2">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-3 p-3 rounded-input bg-primary/5 border border-primary/20"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {entry.name}
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        {new Date(entry.date).toLocaleDateString()} • {entry.vet}
                      </p>
                      {entry.nextDue && (
                        <p className="text-xs text-muted mt-0.5">
                          Next due: {new Date(entry.nextDue).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemoveEntry(entry.id)}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors flex-shrink-0"
                    >
                      <X className="w-4 h-4 text-muted" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Select Vaccines */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Select vaccine
            </label>
            <p className="text-xs text-muted mb-3">
              Tap a suggestion or enter custom name
            </p>
            <div className="flex flex-wrap gap-2">
              {commonVaccines.map((vaccine) => (
                <Chip
                  key={vaccine}
                  selected={currentVaccine === vaccine}
                  onClick={() => handleVaccineSelect(vaccine)}
                >
                  {vaccine}
                </Chip>
              ))}
            </div>
            <div className="mt-3">
              <InputField
                placeholder="Or enter custom vaccine name..."
                value={customVaccine}
                onChange={(e) => {
                  setCustomVaccine(e.target.value);
                  setCurrentVaccine("");
                }}
              />
            </div>
          </div>

          {/* Date Administered */}
          <InputField
            label="Date administered"
            type="date"
            value={currentDate}
            onChange={(e) => setCurrentDate(e.target.value)}
          />

          {/* Veterinarian */}
          <InputField
            label="Veterinarian"
            placeholder="e.g., Dr. Sarah Johnson"
            value={currentVet}
            onChange={(e) => setCurrentVet(e.target.value)}
          />

          {/* Next Due Date */}
          <InputField
            label="Next due date (optional)"
            type="date"
            value={currentNextDue}
            onChange={(e) => setCurrentNextDue(e.target.value)}
            helper="Set a reminder for the next dose"
          />

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Notes (optional)
            </label>
            <textarea
              value={currentNotes}
              onChange={(e) => setCurrentNotes(e.target.value)}
              placeholder="Any additional information..."
              className="w-full h-24 px-4 py-3 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent resize-none"
            />
          </div>

          {/* Add Entry Button */}
          <Button
            variant="secondary"
            onClick={handleAddEntry}
            disabled={(!currentVaccine && !customVaccine) || !currentDate || !currentVet}
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Entry
          </Button>
        </div>

        {/* Footer Buttons */}
        <div className="fixed bottom-6 left-0 right-0 px-gutter max-w-md mx-auto flex gap-3 bg-background/95 backdrop-blur-sm py-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button 
            className="flex-1" 
            onClick={handleSave}
            disabled={entries.length === 0}
          >
            Save All ({entries.length})
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
