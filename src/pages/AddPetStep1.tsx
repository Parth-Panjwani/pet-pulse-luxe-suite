import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";

export default function AddPetStep1() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  const handleNext = () => {
    if (name.trim()) {
      navigate("/add-pet/step-2");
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
          <span className="text-sm font-semibold text-muted">1/4</span>
        </div>

        {/* Content */}
        <div className="space-y-section">
          <div>
            <h1 className="text-2xl font-bold mb-2">Let's meet your pet</h1>
            <p className="text-sm text-muted">Add a photo and name to start.</p>
          </div>

          {/* Photo Upload */}
          <div className="flex flex-col items-center gap-3">
            <button className="w-32 h-32 rounded-full border-2 border-dashed border-border bg-[#FFF7EC] flex flex-col items-center justify-center gap-2 hover:bg-[#FFF3E0] transition-colors">
              {photo ? (
                <img
                  src={photo}
                  alt="Pet"
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <>
                  <Camera className="w-8 h-8 text-primary" />
                  <span className="text-xs font-medium text-text-body">
                    Add photo
                  </span>
                </>
              )}
            </button>
            <button className="text-sm text-accent font-medium">
              Skip photo for now
            </button>
          </div>

          {/* Name Input */}
          <InputField
            label="Pet's name"
            placeholder="e.g., Fido"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Footer Button */}
        <div className="fixed bottom-6 left-0 right-0 px-gutter max-w-md mx-auto">
          <Button
            className="w-full"
            onClick={handleNext}
            disabled={!name.trim()}
          >
            Next
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
