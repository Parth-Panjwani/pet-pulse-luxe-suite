import { useNavigate } from "react-router-dom";
import { CheckCircle, Calendar, Clock, MapPin, Download } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";

export default function AppointmentConfirmation() {
  const navigate = useNavigate();

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen px-gutter py-12 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
          <CheckCircle className="w-12 h-12 text-success" />
        </div>

        <h1 className="text-2xl font-bold mb-2">Appointment Booked!</h1>
        <p className="text-sm text-muted mb-8">
          Your appointment has been confirmed. You'll receive a confirmation email shortly.
        </p>

        {/* Appointment Details */}
        <div className="w-full max-w-sm space-y-4 mb-8">
          <div className="p-4 rounded-card bg-surface border border-border text-left">
            <h3 className="font-bold text-base mb-3">Appointment Details</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">March 20, 2024</p>
                  <p className="text-xs text-muted">Wednesday</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">10:00 AM</p>
                  <p className="text-xs text-muted">Estimated duration: 30 mins</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">PetCare Veterinary Hospital</p>
                  <p className="text-xs text-muted">123 Main Street, Downtown</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-card bg-primary/5 border border-primary/20 text-left">
            <h3 className="font-bold text-sm mb-2">What to bring</h3>
            <ul className="text-xs text-text-body space-y-1">
              <li>• Pet's medical records (if first visit)</li>
              <li>• Current medications list</li>
              <li>• Pet's favorite treats</li>
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full max-w-sm space-y-3">
          <Button className="w-full" onClick={() => navigate("/")}>
            Back to Home
          </Button>
          <Button variant="secondary" className="w-full">
            <Download className="w-4 h-4" />
            Download Confirmation
          </Button>
        </div>

        <button
          onClick={() => navigate("/appointments")}
          className="text-sm text-accent font-semibold mt-6"
        >
          View all appointments
        </button>
      </div>
    </AppLayout>
  );
}
