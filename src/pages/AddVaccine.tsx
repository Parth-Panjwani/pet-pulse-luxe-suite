import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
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

export default function AddVaccine() {
  const navigate = useNavigate();
  const [pet, setPet] = useState("1");
  const [selectedVaccines, setSelectedVaccines] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [vet, setVet] = useState("");
  const [notes, setNotes] = useState("");

  const handleVaccineToggle = (vaccine: string) => {
    if (selectedVaccines.includes(vaccine)) {
      setSelectedVaccines(selectedVaccines.filter(v => v !== vaccine));
    } else {
      setSelectedVaccines([...selectedVaccines, vaccine]);
    }
  };

  const handleSave = () => {
    // Save vaccine record logic here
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

          {/* Select Vaccines */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Select vaccines administered
            </label>
            <p className="text-xs text-muted mb-3">
              Tap to select multiple vaccines
            </p>
            <div className="flex flex-wrap gap-2">
              {commonVaccines.map((vaccine) => (
                <Chip
                  key={vaccine}
                  selected={selectedVaccines.includes(vaccine)}
                  onClick={() => handleVaccineToggle(vaccine)}
                >
                  {vaccine}
                </Chip>
              ))}
            </div>
            {selectedVaccines.length > 0 && (
              <div className="mt-3 p-3 rounded-input bg-primary/5 border border-primary/20">
                <p className="text-xs font-semibold text-primary mb-1">
                  Selected: {selectedVaccines.length} vaccine(s)
                </p>
                <p className="text-xs text-muted">
                  {selectedVaccines.join(", ")}
                </p>
              </div>
            )}
          </div>

          {/* Date Administered */}
          <InputField
            label="Date administered"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* Veterinarian */}
          <InputField
            label="Veterinarian"
            placeholder="e.g., Dr. Sarah Johnson"
            value={vet}
            onChange={(e) => setVet(e.target.value)}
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
          <Button 
            className="flex-1" 
            onClick={handleSave}
            disabled={selectedVaccines.length === 0 || !date || !vet}
          >
            Save {selectedVaccines.length > 0 ? `(${selectedVaccines.length})` : ""}
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
