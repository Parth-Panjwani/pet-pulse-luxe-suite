import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

const allergySuggestions = ["Pollen", "Chicken", "Dairy", "Dust mites"];

export default function AddPetStep3() {
  const navigate = useNavigate();
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState("kg");
  const [gender, setGender] = useState("male");
  const [hasAllergies, setHasAllergies] = useState(false);
  const [allergies, setAllergies] = useState<string[]>([]);
  const [allergyText, setAllergyText] = useState("");

  const handleNext = () => {
    navigate("/add-pet/step-4");
  };

  const toggleAllergy = (allergy: string) => {
    if (allergies.includes(allergy)) {
      setAllergies(allergies.filter((a) => a !== allergy));
    } else if (allergies.length < 3) {
      setAllergies([...allergies, allergy]);
    }
  };

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen px-gutter py-6 pb-24">
        {/* App Bar */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="text-sm font-semibold text-muted">3/4</span>
        </div>

        {/* Content */}
        <div className="space-y-section">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Tell us about your pet's health
            </h1>
          </div>

          {/* Weight */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Weight
            </label>
            <div className="flex gap-2">
              <InputField
                type="number"
                placeholder="0"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="flex-1"
              />
              <SegmentedControl
                options={[
                  { label: "kg", value: "kg" },
                  { label: "lb", value: "lb" },
                ]}
                value={unit}
                onChange={setUnit}
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Gender
            </label>
            <SegmentedControl
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Not sure", value: "unknown" },
              ]}
              value={gender}
              onChange={setGender}
              className="w-full"
            />
          </div>

          {/* Allergies */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-foreground">
                Known allergies
              </label>
              <button
                onClick={() => setHasAllergies(!hasAllergies)}
                className={cn(
                  "relative inline-flex h-6 w-11 items-center rounded-pill transition-colors",
                  hasAllergies ? "bg-accent" : "bg-border"
                )}
              >
                <span
                  className={cn(
                    "inline-block h-4 w-4 transform rounded-full bg-surface transition-transform",
                    hasAllergies ? "translate-x-6" : "translate-x-1"
                  )}
                />
              </button>
            </div>

            {hasAllergies && (
              <div className="space-y-2">
                <div className="relative">
                  <textarea
                    value={allergyText}
                    onChange={(e) => setAllergyText(e.target.value)}
                    placeholder="List allergies..."
                    className="w-full h-24 px-4 py-3 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent resize-none"
                    maxLength={200}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {allergySuggestions.map((suggestion) => (
                    <Chip
                      key={suggestion}
                      selected={allergies.includes(suggestion)}
                      onClick={() => toggleAllergy(suggestion)}
                    >
                      {suggestion}
                    </Chip>
                  ))}
                </div>
                <p className="text-xs text-muted">
                  Select up to 3 common allergies or type your own
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="fixed bottom-6 left-0 right-0 px-gutter max-w-md mx-auto flex gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            Back
          </Button>
          <Button className="flex-1" onClick={handleNext}>
            Next
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
