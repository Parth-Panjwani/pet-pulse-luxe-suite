import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { SegmentedControl } from "@/components/ui/segmented-control";

const taskTypes = [
  { label: "Vaccination", value: "vaccination", icon: "💉" },
  { label: "Medication", value: "medication", icon: "💊" },
  { label: "Checkup", value: "checkup", icon: "🏥" },
  { label: "Grooming", value: "grooming", icon: "✂️" },
  { label: "Other", value: "other", icon: "📋" },
];

export default function EditTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [taskType, setTaskType] = useState("vaccination");
  const [title, setTitle] = useState("Rabies vaccination");
  const [pet, setPet] = useState("1");
  const [dueDate, setDueDate] = useState("2024-03-20");
  const [notes, setNotes] = useState("");

  const handleSave = () => {
    // Update task logic here
    navigate("/");
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      // Delete task logic here
      navigate("/");
    }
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
          <h1 className="text-xl font-bold">Edit Task</h1>
          <button
            onClick={handleDelete}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-danger/10 transition-colors"
          >
            <Trash2 className="w-5 h-5 text-danger" />
          </button>
        </div>

        <div className="space-y-section">
          {/* Task Type */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Task type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {taskTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setTaskType(type.value)}
                  className={`p-4 rounded-card border transition-all text-center ${
                    taskType === type.value
                      ? "bg-surface border-primary shadow-sm ring-2 ring-primary/20"
                      : "bg-surface border-border hover:border-primary/50"
                  }`}
                >
                  <div className="text-3xl mb-2">{type.icon}</div>
                  <p className="text-xs font-medium">{type.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <InputField
            label="Task title"
            placeholder="e.g., Rabies vaccination"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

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

          {/* Due Date */}
          <InputField
            label="Due date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional details..."
              className="w-full h-32 px-4 py-3 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent resize-none"
            />
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="fixed bottom-6 left-0 right-0 px-gutter max-w-md mx-auto flex gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
