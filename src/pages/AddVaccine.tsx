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
  const [vaccineName, setVaccineName] = useState("");
  const [selectedSuggestion, setSelectedSuggestion] = useState("");
  const [date, setDate] = useState("");
  const [vet, setVet] = useState("");
  const [batch, setBatch] = useState("");
  const [nextDue, setNextDue] = useState("");
  const [notes, setNotes] = useState("");

  const handleSuggestionClick = (vaccine: string) => {
    setSelectedSuggestion(vaccine);
    setVaccineName(vaccine);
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

          {/* Common Vaccines */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Common vaccines
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {commonVaccines.map((vaccine) => (
                <Chip
                  key={vaccine}
                  selected={selectedSuggestion === vaccine}
                  onClick={() => handleSuggestionClick(vaccine)}
                >
                  {vaccine}
                </Chip>
              ))}
            </div>
          </div>

          {/* Vaccine Name */}
          <InputField
            label="Vaccine name"
            placeholder="Or type custom vaccine name"
            value={vaccineName}
            onChange={(e) => {
              setVaccineName(e.target.value);
              setSelectedSuggestion("");
            }}
          />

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

          {/* Batch Number */}
          <InputField
            label="Batch number (optional)"
            placeholder="e.g., RA2024-456"
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
          />

          {/* Next Due Date */}
          <InputField
            label="Next due date (optional)"
            type="date"
            value={nextDue}
            onChange={(e) => setNextDue(e.target.value)}
            helper="We'll remind you when it's time"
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
            Save Vaccination
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
