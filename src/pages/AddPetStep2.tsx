import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Dog, Cat, Bird } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { cn } from "@/lib/utils";

const petTypes = [
  { id: "dog", label: "Dog", icon: Dog },
  { id: "cat", label: "Cat", icon: Cat },
  { id: "bird", label: "Bird", icon: Bird },
];

export default function AddPetStep2() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [breed, setBreed] = useState("");

  const handleNext = () => {
    if (selectedType) {
      navigate("/add-pet/step-3");
    }
  };

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen px-gutter py-6">
        {/* App Bar */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="text-sm font-semibold text-muted">2/4</span>
        </div>

        {/* Content */}
        <div className="space-y-section">
          <div>
            <h1 className="text-2xl font-bold mb-2">Tell us about your pet</h1>
          </div>

          {/* Pet Type Selection */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Pet type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {petTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={cn(
                    "flex flex-col items-center justify-center h-16 rounded-input border-2 transition-all",
                    selectedType === type.id
                      ? "border-accent bg-accent/5"
                      : "border-border bg-surface hover:border-muted"
                  )}
                >
                  <type.icon className="w-7 h-7 mb-1" />
                  <span className="text-xs font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Breed Input */}
          <div className="relative">
            <InputField
              label="Breed"
              placeholder="e.g., Golden Retriever"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
            />
            <button className="absolute right-0 top-0 text-xs text-accent font-medium">
              I'll pick later
            </button>
          </div>

          {/* DOB Picker Placeholder */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Date of birth
            </label>
            <div className="flex gap-2">
              <InputField placeholder="Month" className="flex-1" />
              <InputField placeholder="Year" className="flex-1" />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="exact-day"
                className="w-4 h-4 rounded border-border text-accent focus:ring-accent"
              />
              <label htmlFor="exact-day" className="text-sm text-muted">
                Add exact day
              </label>
            </div>
            <p className="mt-2 text-xs text-muted">
              Don't know the exact date? Choose approximate month and year.
            </p>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="fixed bottom-6 left-0 right-0 px-gutter max-w-md mx-auto flex gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            Back
          </Button>
          <Button
            className="flex-1"
            onClick={handleNext}
            disabled={!selectedType}
          >
            Next
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
