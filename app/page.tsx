import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import WhySection from "@/components/WhySection";
import InstructorSection from "@/components/InstructorSection";
import VideoSection from "@/components/VideoSection";
import ClassSection from "@/components/ClassSection";
import ScheduleSection from "@/components/ScheduleSection";
import CommunityForm from "@/components/CommunityForm";
import TestimonialSection from "@/components/TestimonialSection";
import MembershipSection from "@/components/MembershipSection";
import FAQSection from "@/components/FAQSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsSection />
      <WhySection />
      <InstructorSection />
      <VideoSection />
      <ClassSection />
      <ScheduleSection />
      <CommunityForm />
      <TestimonialSection />
      <MembershipSection />
      <FAQSection />
    </main>
  );
}
