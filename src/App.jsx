import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import ServicesSection from './components/ServicesSection';
import HowItWorksSection from './components/HowItWorksSection';
import PaymentMethodsOrbitSection from './components/PaymentMethodsOrbitSection';
import KeyFeaturesSection from './components/KeyFeaturesSection';
import StorySection from './components/StorySection';
import AdvantagesSection from './components/AdvantagesSection';
import WhoCanBenefitSection from './components/WhoCanBenefitSection';
import AffiliateSection from './components/AffiliateSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import CountriesSection from './components/CountriesSection';
import FaqSection from './components/FaqSection';
import BlogSection from './components/BlogSection';
import PaymentGatewaysSection from './components/PaymentGatewaysSection';
import Footer from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <HowItWorksSection />
        <PaymentMethodsOrbitSection />
        <KeyFeaturesSection />
        <StorySection />
        <AdvantagesSection />
        <WhoCanBenefitSection />
        <AffiliateSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <CountriesSection />
        <FaqSection />
        <BlogSection />
        <PaymentGatewaysSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
