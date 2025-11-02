import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, X } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Chip } from "@/components/ui/chip";

const commonMedications = [
  "Heartgard",
  "Simparica",
  "Apoquel",
  "Carprofen",
  "Gabapentin",
  "Prednisolone",
  "Cephalexin",
  "Cerenia",
];

interface MedicationEntry {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  prescribedBy: string;
  notes?: string;
}

export default function AddMedication() {
  const navigate = useNavigate();
  const [pet, setPet] = useState("1");
  const [customMedication, setCustomMedication] = useState("");
  const [currentMedication, setCurrentMedication] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [prescribedBy, setPrescribedBy] = useState("");
  const [notes, setNotes] = useState("");
  const [entries, setEntries] = useState<MedicationEntry[]>([]);

  const handleMedicationSelect = (medication: string) => {
    setCurrentMedication(medication);
    setCustomMedication("");
  };

  const handleAddEntry = () => {
    if (!currentMedication && !customMedication) return;
    if (!dosage || !startDate || !prescribedBy) return;

    const newEntry: MedicationEntry = {
      id: Date.now().toString(),
      name: currentMedication || customMedication,
      dosage,
      frequency,
      startDate,
      endDate: endDate || undefined,
      prescribedBy,
      notes: notes || undefined,
    };

    setEntries([...entries, newEntry]);
    
    // Reset form
    setCurrentMedication("");
    setCustomMedication("");
    setDosage("");
    setFrequency("daily");
    setStartDate("");
    setEndDate("");
    setPrescribedBy("");
    setNotes("");
  };

  const handleRemoveEntry = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  const handleSave = () => {
    // Save all medication entries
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
          <h1 className="text-xl font-bold">Add Medication</h1>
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
                Added Medications ({entries.length})
              </label>
              <div className="space-y-2">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-3 p-3 rounded-input bg-primary/5 border border-primary/20"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {entry.name} • {entry.dosage}
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        {entry.frequency.charAt(0).toUpperCase() + entry.frequency.slice(1)} • {entry.prescribedBy}
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        {new Date(entry.startDate).toLocaleDateString()}
                        {entry.endDate && ` - ${new Date(entry.endDate).toLocaleDateString()}`}
                      </p>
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

          {/* Common Medications */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Select medication
            </label>
            <p className="text-xs text-muted mb-3">
              Tap a suggestion or enter custom name
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {commonMedications.map((medication) => (
                <Chip
                  key={medication}
                  selected={currentMedication === medication}
                  onClick={() => handleMedicationSelect(medication)}
                >
                  {medication}
                </Chip>
              ))}
            </div>
          </div>

          {/* Medication Name */}
          <InputField
            placeholder="Or enter custom medication name..."
            value={customMedication}
            onChange={(e) => {
              setCustomMedication(e.target.value);
              setCurrentMedication("");
            }}
          />

          {/* Dosage */}
          <InputField
            label="Dosage"
            placeholder="e.g., 50mg, 2 tablets"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
          />

          {/* Frequency */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Frequency
            </label>
            <SegmentedControl
              options={[
                { label: "Daily", value: "daily" },
                { label: "Weekly", value: "weekly" },
                { label: "Monthly", value: "monthly" },
              ]}
              value={frequency}
              onChange={setFrequency}
              className="w-full"
            />
          </div>

          {/* Start Date */}
          <InputField
            label="Start date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          {/* End Date */}
          <InputField
            label="End date (optional)"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            helper="Leave empty for ongoing medication"
          />

          {/* Prescribed By */}
          <InputField
            label="Prescribed by"
            placeholder="e.g., Dr. Sarah Johnson"
            value={prescribedBy}
            onChange={(e) => setPrescribedBy(e.target.value)}
          />

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional information..."
              className="w-full h-24 px-4 py-3 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent resize-none"
            />
          </div>

          {/* Add Entry Button */}
          <Button
            variant="secondary"
            onClick={handleAddEntry}
            disabled={(!currentMedication && !customMedication) || !dosage || !startDate || !prescribedBy}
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
