import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ExercisesSection from "@/components/ExercisesSection";
import SubscriptionsSection from "@/components/SubscriptionsSection";
import LocationSection from "@/components/LocationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ExercisesSection />
        <SubscriptionsSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
