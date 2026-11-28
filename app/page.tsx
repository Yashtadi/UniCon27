import { HeroSection } from "@/components/unicon/HeroSection";
import { ConferenceOverview } from "@/components/unicon/ConferenceOverview";
import { CommitteesSection } from "@/components/unicon/CommitteesSection";
import { SecretariatSection } from "@/components/unicon/SecretariatSection";
import { ScheduleAttireSection } from "@/components/unicon/ScheduleAttireSection";
import { ResourcesSection } from "@/components/unicon/ResourcesSection";
import { RegistrationSection } from "@/components/unicon/RegistrationSection";
import { VenueSection } from "@/components/unicon/VenueSection";

export default function UniConHomePage() {
  return (
    <main className="min-h-screen">
      {/* 1. Hero with poster aesthetics & live countdown */}
      <HeroSection />

      {/* 2. Conference Overview Stats */}
      <ConferenceOverview />

      {/* 3. The 6 Committees */}
      <CommitteesSection />

      {/* 4. The Conference Secretariat */}
      <SecretariatSection />

      {/* 5. Attire Protocols & Schedule Status */}
      <ScheduleAttireSection />

      {/* 6. Delegate Manuals & Equity Resources */}
      <ResourcesSection />

      {/* 7. Registration Options (Approach 1) */}
      <RegistrationSection />

      {/* 8. Official Venue & Directions */}
      <VenueSection />
    </main>
  );
}
