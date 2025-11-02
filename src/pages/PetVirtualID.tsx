import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Share2, Download, Copy } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { useState } from "react";

// Mock pet data - in real app this would come from API/database
const petsData: Record<string, any> = {
  "1": {
    id: "1",
    name: "Buddy",
    age: "3 years",
    breed: "Golden Retriever",
    avatar: "🐕",
    type: "Dog",
    gender: "Male",
    weight: "30 kg",
    color: "Golden",
    microchipId: "123456789012345",
    dateOfBirth: "March 15, 2021",
    owner: {
      name: "John Doe",
      phone: "+1 234-567-8900",
      email: "john.doe@email.com",
      address: "123 Main St, New York, NY 10001",
    },
    vaccinations: [
      { name: "Rabies", date: "March 15, 2024", nextDue: "March 15, 2025" },
      { name: "DHPP", date: "February 28, 2024", nextDue: "February 28, 2025" },
      {
        name: "Bordetella",
        date: "January 10, 2024",
        nextDue: "January 10, 2025",
      },
    ],
    allergies: ["Chicken", "Pollen"],
    medications: ["Flea treatment (monthly)"],
    vetInfo: {
      name: "Dr. Sarah Johnson",
      clinic: "Happy Paws Veterinary Clinic",
      phone: "+1 234-567-8901",
      address: "456 Pet Lane, New York, NY 10002",
    },
    emergencyContact: {
      name: "Jane Doe",
      relation: "Sister",
      phone: "+1 234-567-8902",
    },
  },
  "2": {
    id: "2",
    name: "Whiskers",
    age: "2 years",
    breed: "Persian Cat",
    avatar: "🐱",
    type: "Cat",
    gender: "Female",
    weight: "4.5 kg",
    color: "White",
    microchipId: "987654321098765",
    dateOfBirth: "June 20, 2022",
    owner: {
      name: "John Doe",
      phone: "+1 234-567-8900",
      email: "john.doe@email.com",
      address: "123 Main St, New York, NY 10001",
    },
    vaccinations: [
      {
        name: "FVRCP",
        date: "February 28, 2024",
        nextDue: "February 28, 2025",
      },
      { name: "Rabies", date: "January 15, 2024", nextDue: "January 15, 2025" },
    ],
    allergies: ["Dairy"],
    medications: [],
    vetInfo: {
      name: "Dr. Michael Chen",
      clinic: "Feline Care Center",
      phone: "+1 234-567-8903",
      address: "789 Cat Street, New York, NY 10003",
    },
    emergencyContact: {
      name: "Jane Doe",
      relation: "Sister",
      phone: "+1 234-567-8902",
    },
  },
};

export default function PetVirtualID() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const pet = id ? petsData[id] : null;
  const shareableUrl = `${window.location.origin}/pet-id/${id}`;

  if (!pet) {
    return (
      <AppLayout showBottomNav={false}>
        <div className="min-h-screen px-gutter py-6 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Pet not found</h1>
            <Button onClick={() => navigate("/")}>Back to Home</Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${pet.name}'s Virtual ID`,
          text: `View ${pet.name}'s complete pet profile and medical information`,
          url: shareableUrl,
        });
      } catch {
        // Share cancelled
      }
    } else {
      handleCopyLink();
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    const svg = document.getElementById("pet-qr-code");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.download = `${pet.name}-qr-code.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-surface border-b border-divider px-gutter py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/")}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-bold">Virtual Pet ID</h1>
            <button
              onClick={handleShare}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-gutter py-6 space-y-6">
          {/* Pet Profile Card */}
          <div className="p-6 rounded-card bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border border-primary/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-b from-primary/20 to-primary/10 border-3 border-primary flex items-center justify-center text-4xl">
                {pet.avatar}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-1">{pet.name}</h2>
                <p className="text-sm text-muted">
                  {pet.breed} • {pet.age}
                </p>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="p-6 rounded-card bg-surface border border-border text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-white rounded-input border-2 border-primary/20">
                <QRCodeSVG
                  id="pet-qr-code"
                  value={shareableUrl}
                  size={200}
                  level="H"
                  includeMargin={true}
                />
              </div>
            </div>
            <h3 className="font-semibold mb-2">Scan to view profile</h3>
            <p className="text-sm text-muted mb-4">
              Share this QR code with your vet, pet sitters, or emergency
              contacts
            </p>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={handleDownloadQR}
                className="flex-1"
              >
                <Download className="w-4 h-4" />
                Download QR
              </Button>
              <Button
                variant={copied ? "ghost" : "secondary"}
                onClick={handleCopyLink}
                className="flex-1"
              >
                <Copy className="w-4 h-4" />
                {copied ? "Copied!" : "Copy Link"}
              </Button>
            </div>
          </div>

          {/* ===== FLOW STARTS HERE ===== */}

          {/* 1) Basic Information (always open) */}
          <div className="p-4 rounded-card bg-surface border border-border">
            <h3 className="font-bold text-lg mb-4">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <InfoItem label="Type" value={pet.type} />
              <InfoItem label="Gender" value={pet.gender} />
              <InfoItem label="Weight" value={pet.weight} />
              <InfoItem label="Color" value={pet.color} />
              <InfoItem label="Date of Birth" value={pet.dateOfBirth} />
              <InfoItem label="Microchip ID" value={pet.microchipId} />
            </div>
          </div>

          {/* 2) Medical (Vaccination Records included) */}
          <Accordion
            type="single"
            collapsible
            className="rounded-card border border-border bg-surface"
          >
            <AccordionItem value="medical">
              <AccordionTrigger className="px-4 py-3 text-left">
                <span className="text-lg font-bold">Medical Information</span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-0">
                {/* Vaccinations */}
                <div className="mt-3">
                  <h4 className="font-semibold mb-3">Vaccination Records</h4>
                  <div className="space-y-3">
                    {pet.vaccinations.map((vax: any, index: number) => (
                      <div
                        key={index}
                        className="p-3 rounded-input bg-accent/5 border border-accent/20"
                      >
                        <p className="font-semibold text-sm">{vax.name}</p>
                        <p className="text-xs text-muted">Last: {vax.date}</p>
                        <p className="text-xs text-muted">
                          Next due: {vax.nextDue}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Allergies */}
                <div className="mt-6">
                  <h4 className="font-semibold mb-2">Known Allergies</h4>
                  <div className="flex flex-wrap gap-2">
                    {pet.allergies?.length > 0 ? (
                      pet.allergies.map((allergy: string, i: number) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-pill bg-danger/10 text-danger text-xs font-medium"
                        >
                          {allergy}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-muted">None reported</span>
                    )}
                  </div>
                </div>

                {/* Medications */}
                <div className="mt-6">
                  <h4 className="font-semibold mb-2">Current Medications</h4>
                  {pet.medications?.length > 0 ? (
                    pet.medications.map((med: string, i: number) => (
                      <p key={i} className="text-sm text-text-body">
                        • {med}
                      </p>
                    ))
                  ) : (
                    <span className="text-sm text-muted">None</span>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* 3) Owner Information */}
          <Accordion
            type="single"
            collapsible
            className="rounded-card border border-border bg-surface"
          >
            <AccordionItem value="owner">
              <AccordionTrigger className="px-4 py-3 text-left">
                <span className="text-lg font-bold">Owner Information</span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-0">
                <div className="space-y-3">
                  <InfoItem label="Name" value={pet.owner.name} />
                  <InfoItem label="Phone" value={pet.owner.phone} />
                  <InfoItem label="Email" value={pet.owner.email} />
                  <InfoItem label="Address" value={pet.owner.address} />
                </div>

                {/* Optional: Emergency Contact grouped here */}
                {pet.emergencyContact && (
                  <div className="mt-6">
                    <h4 className="font-semibold mb-2">Emergency Contact</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <InfoItem
                        label="Name"
                        value={pet.emergencyContact.name}
                      />
                      <InfoItem
                        label="Relation"
                        value={pet.emergencyContact.relation}
                      />
                      <InfoItem
                        label="Phone"
                        value={pet.emergencyContact.phone}
                      />
                    </div>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* 4) Veterinarian */}
          <Accordion
            type="single"
            collapsible
            className="rounded-card border border-border bg-surface"
          >
            <AccordionItem value="vet">
              <AccordionTrigger className="px-4 py-3 text-left">
                <span className="text-lg font-bold">Veterinarian</span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-0">
                <div className="space-y-3">
                  <InfoItem label="Vet Name" value={pet.vetInfo.name} />
                  <InfoItem label="Clinic" value={pet.vetInfo.clinic} />
                  <InfoItem label="Phone" value={pet.vetInfo.phone} />
                  <InfoItem label="Address" value={pet.vetInfo.address} />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="h-8" />
        </div>
      </div>
    </AppLayout>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted mb-0.5">{label}</p>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
