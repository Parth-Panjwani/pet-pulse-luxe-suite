import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, CreditCard } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { InputField } from "@/components/ui/input-field";
import { SegmentedControl } from "@/components/ui/segmented-control";

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

export default function BookAppointment() {
  const navigate = useNavigate();
  const { vetId } = useParams();
  const [pet, setPet] = useState("1");
  const [appointmentType, setAppointmentType] = useState("checkup");
  const [date, setDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [reason, setReason] = useState("");
  const [consultationFee] = useState(50);

  const handleBooking = () => {
    // Process booking and payment
    navigate("/appointments/confirmation");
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
          <h1 className="text-xl font-bold">Book Appointment</h1>
          <div className="w-10" />
        </div>

        <div className="space-y-section">
          {/* Vet Info */}
          <div className="p-4 rounded-card bg-surface border border-border">
            <h3 className="font-bold text-base mb-1">PetCare Veterinary Hospital</h3>
            <p className="text-sm text-muted">123 Main Street, Downtown</p>
            <p className="text-sm text-accent mt-1">⭐ 4.8 • Open now</p>
          </div>

          {/* Pet Selection */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Select pet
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

          {/* Appointment Type */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Appointment type
            </label>
            <SegmentedControl
              options={[
                { label: "Checkup", value: "checkup" },
                { label: "Emergency", value: "emergency" },
                { label: "Follow-up", value: "followup" },
              ]}
              value={appointmentType}
              onChange={setAppointmentType}
              className="w-full"
            />
          </div>

          {/* Date */}
          <InputField
            label="Select date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* Time Slots */}
          {date && (
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Available time slots
              </label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-input text-sm font-medium transition-all ${
                      selectedTime === time
                        ? "bg-accent text-white"
                        : "bg-surface border border-border hover:border-accent"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reason */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Reason for visit
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Describe the reason for this appointment..."
              className="w-full h-24 px-4 py-3 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent resize-none"
            />
          </div>

          {/* Payment Summary */}
          <div className="p-4 rounded-card bg-primary/5 border border-primary/20">
            <h3 className="font-bold text-sm mb-3">Payment Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Consultation fee</span>
                <span className="font-semibold">${consultationFee}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-divider">
                <span className="font-bold">Total</span>
                <span className="font-bold text-primary">${consultationFee}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-4 rounded-card bg-surface border border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-accent" />
              <div>
                <p className="text-sm font-semibold">Credit/Debit Card</p>
                <p className="text-xs text-muted">Pay securely online</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="fixed bottom-6 left-0 right-0 px-gutter max-w-md mx-auto flex gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button 
            className="flex-1" 
            onClick={handleBooking}
            disabled={!date || !selectedTime}
          >
            Pay & Book
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
