import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Check, ChevronRight, AlertCircle } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { cn } from "@/lib/utils";

const pets = [
  { id: "1", name: "Buddy", age: "3 years", avatar: "🐕" },
  { id: "2", name: "Whiskers", age: "2 years", avatar: "🐱" },
];

const upcomingTasks = [
  {
    id: "1",
    title: "Rabies vaccination",
    pet: "Buddy",
    due: "Due in 5 days",
    icon: "💉",
  },
  {
    id: "2",
    title: "Flea treatment",
    pet: "Whiskers",
    due: "Due tomorrow",
    icon: "💊",
  },
  {
    id: "3",
    title: "Annual checkup",
    pet: "Buddy",
    due: "Due in 2 weeks",
    icon: "🏥",
  },
];

const recentUpdates = [
  {
    id: "1",
    date: "Today",
    title: "Weight recorded",
    pet: "Buddy",
    detail: "24.5 kg",
  },
  {
    id: "2",
    date: "Yesterday",
    title: "Vaccination completed",
    pet: "Whiskers",
    detail: "FVRCP booster",
  },
];

const suggestions = [
  {
    id: "1",
    title: "Premium food options",
    description: "Based on Buddy's age and breed",
    image: "🍖",
  },
  {
    id: "2",
    title: "Training tips",
    description: "Interactive games for cats",
    image: "🎾",
  },
];

export default function Index() {
  const navigate = useNavigate();
  const [activePet, setActivePet] = useState("1");
  const [sosPressed, setSosPressed] = useState(false);
  const [sosTimer, setSosTimer] = useState<NodeJS.Timeout | null>(null);

  const handleSOSPress = () => {
    setSosPressed(true);
    const timer = setTimeout(() => {
      // Trigger SOS action
      setSosPressed(false);
      // Open bottom sheet (simplified for now)
      alert("SOS triggered! Emergency services contacted.");
    }, 2000);
    setSosTimer(timer);
  };

  const handleSOSRelease = () => {
    if (sosTimer) {
      clearTimeout(sosTimer);
      setSosTimer(null);
    }
    setSosPressed(false);
  };

  return (
    <AppLayout>
      <div className="px-gutter py-6 space-y-section">
        {/* Pet Switcher */}
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-gutter px-gutter scrollbar-hide">
          {pets.map((pet) => (
            <button
              key={pet.id}
              onClick={() => setActivePet(pet.id)}
              className={cn(
                "flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-card border transition-all min-w-[140px]",
                activePet === pet.id
                  ? "bg-surface border-primary shadow-sm"
                  : "bg-surface border-border"
              )}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-b from-primary/20 to-primary/10 flex items-center justify-center text-2xl">
                {pet.avatar}
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">{pet.name}</p>
                <p className="text-xs text-muted">{pet.age}</p>
              </div>
            </button>
          ))}
          <button
            onClick={() => navigate("/add-pet/step-1")}
            className="flex-shrink-0 flex items-center justify-center gap-2 px-4 py-3 rounded-card border border-dashed border-border bg-surface hover:bg-muted transition-colors min-w-[120px]"
          >
            <Plus className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-accent">Add pet</span>
          </button>
        </div>

        {/* Upcoming Tasks */}
        <section>
          <h2 className="text-xl font-bold mb-4">Upcoming tasks</h2>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-4 p-4 rounded-card bg-surface border border-border"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xl">
                  {task.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm">{task.title}</h3>
                  <p className="text-xs text-muted">{task.pet}</p>
                </div>
                <div className="text-right flex items-center gap-2">
                  <span className="text-xs text-danger font-medium">
                    {task.due}
                  </span>
                  <button className="w-6 h-6 rounded-full border-2 border-border hover:border-success hover:bg-success/10 transition-colors">
                    <Check className="w-4 h-4 text-success opacity-0 hover:opacity-100 mx-auto" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Updates */}
        <section>
          <h2 className="text-xl font-bold mb-4">Recent updates</h2>
          <div className="space-y-3">
            {recentUpdates.map((update) => (
              <div key={update.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <div className="w-px h-full bg-divider" />
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-xs text-muted mb-1">{update.date}</p>
                  <h3 className="font-semibold text-sm">{update.title}</h3>
                  <p className="text-xs text-muted">
                    {update.pet} • {update.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Suggestions */}
        <section>
          <h2 className="text-xl font-bold mb-4">Suggested for you</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-gutter px-gutter scrollbar-hide">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                className="flex-shrink-0 w-64 p-4 rounded-card bg-surface border border-border hover:border-accent transition-all text-left"
              >
                <div className="w-16 h-16 rounded-input bg-primary/10 flex items-center justify-center text-3xl mb-3">
                  {suggestion.image}
                </div>
                <h3 className="font-semibold text-sm mb-1">{suggestion.title}</h3>
                <p className="text-xs text-muted mb-2">{suggestion.description}</p>
                <div className="flex items-center text-accent text-xs font-medium">
                  See options <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Spacer for bottom nav */}
        <div className="h-8" />
      </div>

      {/* SOS Button */}
      <button
        onMouseDown={handleSOSPress}
        onMouseUp={handleSOSRelease}
        onMouseLeave={handleSOSRelease}
        onTouchStart={handleSOSPress}
        onTouchEnd={handleSOSRelease}
        className={cn(
          "fixed bottom-24 right-6 w-16 h-16 rounded-full bg-danger text-white float-elevated flex items-center justify-center font-bold text-sm transition-all z-40",
          sosPressed && "scale-110"
        )}
        style={{
          background: sosPressed
            ? `conic-gradient(hsl(var(--success)) ${
                (Date.now() % 2000) / 20
              }%, hsl(var(--danger)) 0%)`
            : "hsl(var(--danger))",
        }}
      >
        <AlertCircle className="w-8 h-8" />
      </button>
    </AppLayout>
  );
}
