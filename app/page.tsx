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
    <main id="main" tabIndex={-1} className="min-h-screen">
      <HeroSection />
      <ConferenceOverview />
      <CommitteesSection />
      <SecretariatSection />
      <ScheduleAttireSection />
      <ResourcesSection />
      <RegistrationSection />
      <VenueSection />
    </main>
  );
}
