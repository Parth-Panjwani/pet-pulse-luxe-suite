import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Check, ChevronRight, AlertCircle, QrCode, User as UserIcon, Bell } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { cn } from "@/lib/utils";
const userData = {
  name: "John Doe",
  email: "john.doe@email.com",
  location: "New York, USA",
  memberSince: "Jan 2024",
  avatar: "👤"
};
const pets = [{
  id: "1",
  name: "Buddy",
  age: "3 years",
  breed: "Golden Retriever",
  avatar: "🐕"
}, {
  id: "2",
  name: "Whiskers",
  age: "2 years",
  breed: "Persian Cat",
  avatar: "🐱"
}];
const upcomingTasks = [{
  id: "1",
  title: "Rabies vaccination",
  pet: "Buddy",
  due: "Due in 5 days",
  icon: "💉"
}, {
  id: "2",
  title: "Flea treatment",
  pet: "Whiskers",
  due: "Due tomorrow",
  icon: "💊"
}, {
  id: "3",
  title: "Annual checkup",
  pet: "Buddy",
  due: "Due in 2 weeks",
  icon: "🏥"
}];
const recentUpdates = [{
  id: "1",
  date: "Today",
  title: "Weight recorded",
  pet: "Buddy",
  detail: "24.5 kg"
}, {
  id: "2",
  date: "Yesterday",
  title: "Vaccination completed",
  pet: "Whiskers",
  detail: "FVRCP booster"
}];
const suggestions = [{
  id: "1",
  title: "Premium food options",
  description: "Based on Buddy's age and breed",
  image: "🍖"
}, {
  id: "2",
  title: "Training tips",
  description: "Interactive games for cats",
  image: "🎾"
}];
export default function Index() {
  const navigate = useNavigate();
  const [activePet, setActivePet] = useState("1");
  const [sosPressed, setSosPressed] = useState(false);
  const [sosTimer, setSosTimer] = useState<NodeJS.Timeout | null>(null);
  const handleSOSPress = () => {
    setSosPressed(true);
    const timer = setTimeout(() => {
      setSosPressed(false);
      navigate("/sos");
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
        {/* User Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-primary/20 to-primary/10 border-2 border-primary flex items-center justify-center text-2xl flex-shrink-0">
              {userData.avatar}
            </div>
            <div>
              <h2 className="text-xl font-bold">
                Hello, {userData.name.split(" ")[0]}!
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/reminders")}
              className="relative w-10 h-10 rounded-full border border-border bg-surface hover:bg-muted transition-colors flex items-center justify-center flex-shrink-0"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
            </button>
            <button
              onClick={() => navigate("/profile")}
              className="w-10 h-10 rounded-full border border-border bg-surface hover:bg-muted transition-colors flex items-center justify-center flex-shrink-0"
            ></button>
          </div>
        </div>

        {/* Pets Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">My Pets</h2>
            <button
              onClick={() => navigate("/add-pet/step-1")}
              className="text-sm font-semibold text-accent flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Add pet
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {pets.map((pet) => (
              <button
                key={pet.id}
                onClick={() => setActivePet(pet.id)}
                className={cn(
                  "p-4 rounded-card border transition-all text-left",
                  activePet === pet.id
                    ? "bg-surface border-primary shadow-sm ring-2 ring-primary/20"
                    : "bg-surface border-border hover:border-primary/50"
                )}
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-b from-primary/20 to-primary/10 flex items-center justify-center text-3xl mb-3">
                  {pet.avatar}
                </div>
                <h3 className="font-semibold text-sm text-center mb-0.5">
                  {pet.name}
                </h3>
                <p className="text-xs text-muted text-center">{pet.breed}</p>
                <p className="text-xs text-muted text-center">{pet.age}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/pet-id/${pet.id}`);
                  }}
                  className="mt-3 w-full h-8 rounded-input bg-accent/10 text-accent hover:bg-accent/20 transition-colors flex items-center justify-center gap-1 text-xs font-medium"
                >
                  <QrCode className="w-3 h-3" />
                  Virtual ID
                </button>
              </button>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Upcoming tasks</h2>
            <button
              onClick={() => navigate("/tasks/add")}
              className="text-sm font-semibold text-accent flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Add task
            </button>
          </div>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => navigate(`/tasks/edit/${task.id}`)}
                className="flex items-center gap-4 p-4 rounded-card bg-surface border border-border cursor-pointer hover:border-primary/50 transition-colors"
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
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      // Mark as complete
                    }}
                    className="w-6 h-6 rounded-full border-2 border-border hover:border-success hover:bg-success/10 transition-colors"
                  >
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

        {/* Quick Actions */}
        <section>
          <h2 className="text-xl font-bold mb-4">Quick actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate("/appointments/search")}
              className="p-4 rounded-card bg-accent/5 border border-accent/20 hover:border-accent transition-all text-left"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                <span className="text-2xl">🏥</span>
              </div>
              <h3 className="font-semibold text-sm mb-1">Book Appointment</h3>
              <p className="text-xs text-muted">Find & book with vets</p>
            </button>
            <button
              onClick={() => navigate("/records/add-vaccine")}
              className="p-4 rounded-card bg-primary/5 border border-primary/20 hover:border-primary transition-all text-left"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <span className="text-2xl">💉</span>
              </div>
              <h3 className="font-semibold text-sm mb-1">Add Vaccination</h3>
              <p className="text-xs text-muted">Record new vaccine</p>
            </button>
          </div>
        </section>

        {/* Suggestions */}
        <section>
          <h2 className="text-xl font-bold mb-4">Suggested for you</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {suggestions.map((s) => (
              <button
                key={s.id}
                className="group flex items-center gap-4 p-4 rounded-2xl border border-border bg-surface hover:border-accent/60 transition-all text-left"
              >
                {/* Icon block (pastel like Quick actions) */}
                <div
                  className={[
                    "w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0",
                    // optional per-card tint; fall back to primary/10
                    s.tint ?? "bg-primary/10",
                  ].join(" ")}
                >
                  {s.image}
                </div>

                {/* Texts */}
                <div className="flex-1">
                  <h3 className="font-semibold text-base leading-5">
                    {s.title}
                  </h3>
                  <p className="text-xs text-muted mt-1">{s.description}</p>

                  <div className="mt-2 flex items-center text-accent text-xs font-medium">
                    See options
                    <ChevronRight className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-0.5" />
                  </div>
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