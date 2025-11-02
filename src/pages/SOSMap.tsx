import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, Navigation, Clock } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";

const nearbyVets = [
  {
    id: "1",
    name: "PetCare Veterinary Hospital",
    distance: "0.8 km",
    address: "123 Main Street, Downtown",
    phone: "+1 (555) 123-4567",
    rating: 4.8,
    availability: "Open now",
    emergency: true,
  },
  {
    id: "2",
    name: "Animal Emergency Center",
    distance: "1.2 km",
    address: "456 Oak Avenue, Medical District",
    phone: "+1 (555) 234-5678",
    rating: 4.9,
    availability: "24/7 Emergency",
    emergency: true,
  },
  {
    id: "3",
    name: "City Pet Clinic",
    distance: "2.1 km",
    address: "789 Pine Road, Northside",
    phone: "+1 (555) 345-6789",
    rating: 4.7,
    availability: "Closes at 6 PM",
    emergency: false,
  },
];

export default function SOSMap() {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedVet, setSelectedVet] = useState<string | null>(null);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, []);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleDirections = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`, "_blank");
  };

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen">
        {/* Header */}
        <div className="px-gutter py-4 bg-danger/5 border-b border-danger/20">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-danger">Emergency Vets Nearby</h1>
            <div className="w-10" />
          </div>
          <p className="text-sm text-muted text-center">
            Showing vets within 5 km of your location
          </p>
        </div>

        {/* Emergency AI Assistant Button */}
        <div className="px-gutter py-4">
          <Button
            onClick={() => navigate('/emergency-ai-vet')}
            className="w-full bg-danger hover:bg-danger/90 text-white"
            size="lg"
          >
            <Phone className="w-5 h-5" />
            Start Emergency AI Vet Assistant
          </Button>
        </div>

        {/* Map Placeholder */}
        <div className="h-64 bg-muted relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-accent mx-auto mb-2" />
              <p className="text-sm text-muted">Map view would display here</p>
              <p className="text-xs text-muted mt-1">
                {userLocation
                  ? `Your location: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`
                  : "Getting your location..."}
              </p>
            </div>
          </div>
        </div>

        {/* Vet List */}
        <div className="px-gutter py-6 space-y-4">
          {nearbyVets.map((vet) => (
            <div
              key={vet.id}
              className={`p-4 rounded-card border transition-all ${
                selectedVet === vet.id
                  ? "border-accent bg-accent/5"
                  : "border-border bg-surface"
              }`}
              onClick={() => setSelectedVet(vet.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-base">{vet.name}</h3>
                    {vet.emergency && (
                      <span className="px-2 py-0.5 rounded-pill bg-danger/10 text-danger text-xs font-semibold">
                        Emergency
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted mb-2">
                    <span className="flex items-center gap-1">
                      <Navigation className="w-3 h-3" />
                      {vet.distance}
                    </span>
                    <span>⭐ {vet.rating}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {vet.availability}
                    </span>
                  </div>
                  <p className="text-sm text-text-body mb-1">{vet.address}</p>
                  <p className="text-sm text-accent font-medium">{vet.phone}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCall(vet.phone);
                  }}
                  className="flex-1"
                >
                  <Phone className="w-4 h-4" />
                  Call
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDirections(vet.address);
                  }}
                  className="flex-1"
                >
                  <Navigation className="w-4 h-4" />
                  Directions
                </Button>
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/appointments/book/${vet.id}`);
                  }}
                  className="flex-1"
                >
                  Book
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Info */}
        <div className="px-gutter pb-6">
          <div className="p-4 rounded-card bg-danger/5 border border-danger/20">
            <h3 className="font-bold text-sm mb-2 text-danger">In case of severe emergency</h3>
            <p className="text-xs text-text-body mb-3">
              If your pet is in critical condition, call 911 or go directly to the nearest emergency
              animal hospital.
            </p>
            <Button variant="secondary" size="sm" className="w-full">
              <Phone className="w-4 h-4" />
              Call Emergency Hotline
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
