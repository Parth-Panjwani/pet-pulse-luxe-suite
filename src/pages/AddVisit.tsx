import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { SegmentedControl } from "@/components/ui/segmented-control";

export default function AddVisit() {
  const navigate = useNavigate();
  const [pet, setPet] = useState("1");
  const [visitType, setVisitType] = useState("checkup");
  const [date, setDate] = useState("");
  const [vet, setVet] = useState("");
  const [clinic, setClinic] = useState("");
  const [reason, setReason] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [notes, setNotes] = useState("");

  const handleSave = () => {
    // Save visit record logic here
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
          <h1 className="text-xl font-bold">Add Visit</h1>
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

          {/* Visit Type */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Visit type
            </label>
            <SegmentedControl
              options={[
                { label: "Checkup", value: "checkup" },
                { label: "Emergency", value: "emergency" },
                { label: "Surgery", value: "surgery" },
              ]}
              value={visitType}
              onChange={setVisitType}
              className="w-full"
            />
          </div>

          {/* Date */}
          <InputField
            label="Visit date"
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

          {/* Clinic */}
          <InputField
            label="Clinic/Hospital"
            placeholder="e.g., PetCare Veterinary Hospital"
            value={clinic}
            onChange={(e) => setClinic(e.target.value)}
          />

          {/* Reason */}
          <InputField
            label="Reason for visit"
            placeholder="e.g., Annual checkup"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          {/* Diagnosis */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Diagnosis (optional)
            </label>
            <textarea
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="What was diagnosed..."
              className="w-full h-24 px-4 py-3 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent resize-none"
            />
          </div>

          {/* Treatment */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Treatment provided (optional)
            </label>
            <textarea
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              placeholder="What treatment was given..."
              className="w-full h-24 px-4 py-3 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent resize-none"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Additional notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any other information..."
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
            Save Visit
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
