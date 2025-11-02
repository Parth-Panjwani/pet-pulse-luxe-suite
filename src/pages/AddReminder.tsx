import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { SegmentedControl } from "@/components/ui/segmented-control";

const reminderTypes = ["Vaccine", "Medication", "Deworming", "Other"];
const frequencies = ["Daily", "2x daily", "3x daily", "Weekly", "Monthly", "Quarterly", "Yearly"];
const mealTimes = ["Before meal", "After meal", "With meal", "Not applicable"];

export default function AddReminder() {
  const navigate = useNavigate();
  const [pet, setPet] = useState("1");
  const [type, setType] = useState("Medication");
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [frequency, setFrequency] = useState("");
  const [mealTime, setMealTime] = useState("Not applicable");
  const [notes, setNotes] = useState("");

  const handleSave = () => {
    // Save reminder and create recurring tasks
    navigate("/reminders");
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
          <h1 className="text-xl font-bold">Add Reminder</h1>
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

          {/* Type */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Reminder Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {reminderTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`px-4 py-3 rounded-input text-sm font-semibold transition-all ${
                    type === t
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface border border-input hover:bg-muted"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <InputField
            label="Title"
            placeholder="e.g., Heartgard Plus, Rabies booster"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Start Date */}
          <InputField
            label="Start date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          {/* Frequency */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Frequency
            </label>
            <div className="grid grid-cols-2 gap-2">
              {frequencies.map((f) => (
                <button
                  key={f}
                  onClick={() => setFrequency(f)}
                  className={`px-4 py-3 rounded-input text-sm font-semibold transition-all ${
                    frequency === f
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface border border-input hover:bg-muted"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Meal Time (for medications) */}
          {type === "Medication" && (
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Meal timing
              </label>
              <div className="grid grid-cols-2 gap-2">
                {mealTimes.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMealTime(m)}
                    className={`px-4 py-3 rounded-input text-sm font-semibold transition-all ${
                      mealTime === m
                        ? "bg-primary text-primary-foreground"
                        : "bg-surface border border-input hover:bg-muted"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}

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
            disabled={!title || !startDate || !frequency}
          >
            Create Reminder
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
