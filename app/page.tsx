import HeroSlider from '@/components/Hero/HeroSlider';
import AboutSection from '@/components/About/AboutSection';
import StatsSection from '@/components/Stats/StatsSection';
import CladdingServices from '@/components/Services/CladdingServices';
import OtherServicesGrid from '@/components/Services/OtherServicesGrid';
import ClientsSection from '@/components/Clients/ClientsSection';
import InstallationMaintenance from '@/components/Services/InstallationMaintenance';

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <StatsSection />
      <CladdingServices />
      
      {/* "Get a Query" Heading Placeholder - Embedded in OtherServicesGrid or separate */}
      <OtherServicesGrid />
      
      <ClientsSection />
      <InstallationMaintenance />
    </>
  );
}
