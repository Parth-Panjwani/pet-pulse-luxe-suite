import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, MapPin, Star, Clock } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";

const partneredVets = [
  {
    id: "1",
    name: "PetCare Veterinary Hospital",
    distance: "0.8 km",
    address: "123 Main Street, Downtown",
    rating: 4.8,
    reviews: 324,
    availability: "Next available: Today, 2:00 PM",
    specialties: ["General Care", "Surgery", "Emergency"],
    consultationFee: 50,
  },
  {
    id: "2",
    name: "Animal Emergency Center",
    distance: "1.2 km",
    address: "456 Oak Avenue, Medical District",
    rating: 4.9,
    reviews: 567,
    availability: "Next available: Today, 4:30 PM",
    specialties: ["24/7 Emergency", "Critical Care"],
    consultationFee: 75,
  },
  {
    id: "3",
    name: "City Pet Clinic",
    distance: "2.1 km",
    address: "789 Pine Road, Northside",
    rating: 4.7,
    reviews: 198,
    availability: "Next available: Tomorrow, 10:00 AM",
    specialties: ["General Care", "Dental", "Grooming"],
    consultationFee: 45,
  },
  {
    id: "4",
    name: "Happy Tails Veterinary",
    distance: "3.5 km",
    address: "321 Elm Street, Westside",
    rating: 4.8,
    reviews: 412,
    availability: "Next available: Tomorrow, 2:00 PM",
    specialties: ["Exotic Pets", "General Care"],
    consultationFee: 60,
  },
];

export default function SearchAppointments() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredVets, setFilteredVets] = useState(partneredVets);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setFilteredVets(partneredVets);
    } else {
      const filtered = partneredVets.filter(
        (vet) =>
          vet.name.toLowerCase().includes(query.toLowerCase()) ||
          vet.specialties.some((s) => s.toLowerCase().includes(query.toLowerCase())) ||
          vet.address.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredVets(filtered);
    }
  };

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen">
        {/* Header */}
        <div className="px-gutter py-4 bg-surface border-b border-divider sticky top-0 z-10">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold">Book Appointment</h1>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              placeholder="Search vets, specialties..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent"
            />
          </div>
        </div>

        {/* Vet List */}
        <div className="px-gutter py-6 space-y-4">
          <p className="text-sm text-muted">
            Showing {filteredVets.length} partnered veterinarian{filteredVets.length !== 1 ? "s" : ""}
          </p>

          {filteredVets.map((vet) => (
            <div
              key={vet.id}
              className="p-4 rounded-card bg-surface border border-border"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-base mb-1">{vet.name}</h3>
                  <div className="flex items-center gap-4 text-xs mb-2">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      {vet.rating} ({vet.reviews})
                    </span>
                    <span className="flex items-center gap-1 text-muted">
                      <MapPin className="w-3 h-3" />
                      {vet.distance}
                    </span>
                  </div>
                  <p className="text-sm text-muted mb-2">{vet.address}</p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {vet.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="px-2 py-0.5 rounded-pill bg-primary/10 text-primary text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="w-3 h-3 text-success" />
                    <span className="text-success font-medium">{vet.availability}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-divider">
                <div>
                  <p className="text-xs text-muted">Consultation fee</p>
                  <p className="text-lg font-bold text-primary">${vet.consultationFee}</p>
                </div>
                <Button
                  size="sm"
                  onClick={() => navigate(`/appointments/book/${vet.id}`)}
                >
                  Book Now
                </Button>
              </div>
            </div>
          ))}

          {filteredVets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted mb-2">No vets found</p>
              <p className="text-sm text-muted">Try adjusting your search</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
