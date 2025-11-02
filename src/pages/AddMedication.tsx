import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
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

export default function AddMedication() {
  const navigate = useNavigate();
  const [pet, setPet] = useState("1");
  const [medicationName, setMedicationName] = useState("");
  const [selectedSuggestion, setSelectedSuggestion] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [prescribedBy, setPrescribedBy] = useState("");
  const [notes, setNotes] = useState("");

  const handleSuggestionClick = (medication: string) => {
    setSelectedSuggestion(medication);
    setMedicationName(medication);
  };

  const handleSave = () => {
    // Save medication record logic here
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

        <div className="space-y-section">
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

          {/* Common Medications */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Common medications
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {commonMedications.map((medication) => (
                <Chip
                  key={medication}
                  selected={selectedSuggestion === medication}
                  onClick={() => handleSuggestionClick(medication)}
                >
                  {medication}
                </Chip>
              ))}
            </div>
          </div>

          {/* Medication Name */}
          <InputField
            label="Medication name"
            placeholder="Or type custom medication name"
            value={medicationName}
            onChange={(e) => {
              setMedicationName(e.target.value);
              setSelectedSuggestion("");
            }}
          />

          {/* Dosage */}
          <InputField
            label="Dosage"
            placeholder="e.g., 50mg"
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
        </div>

        {/* Footer Buttons */}
        <div className="fixed bottom-6 left-0 right-0 px-gutter max-w-md mx-auto flex gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSave}>
            Save Medication
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
