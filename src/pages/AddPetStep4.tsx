import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";

export default function AddPetStep4() {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen px-gutter py-12 flex flex-col items-center justify-center">
        {/* Confetti Effect */}
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full animate-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: "50%",
                  backgroundColor: [
                    "hsl(var(--primary))",
                    "hsl(var(--accent))",
                    "hsl(var(--success))",
                  ][i % 3],
                  animationDelay: `${i * 0.03}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Content */}
        <div className="text-center space-y-8 animate-slide-up">
          {/* Avatar with Premium Ring */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-primary to-primary/60 blur-sm" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-b from-primary/20 to-primary/10 border-4 border-primary flex items-center justify-center">
                <span className="text-5xl">🐕</span>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome, Buddy!</h1>
            <p className="text-base text-muted">
              You've added them to your PetPulse family.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3 w-full max-w-xs mx-auto">
            <Button className="w-full" onClick={() => navigate("/")}>
              Go to Dashboard
            </Button>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => navigate("/")}
            >
              See care plan
            </Button>
            <button
              onClick={() => navigate("/add-pet/step-1")}
              className="text-accent font-medium text-sm"
            >
              Add another pet
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
