import { Header } from "@/components/restaurant/Header";
import { Hero } from "@/components/restaurant/Hero";
import { About } from "@/components/restaurant/About";
import { Menu } from "@/components/restaurant/Menu";
import { WhyUs } from "@/components/restaurant/WhyUs";
import { SignatureDishes } from "@/components/restaurant/SignatureDishes";
import { Experience } from "@/components/restaurant/Experience";
import { Testimonials } from "@/components/restaurant/Testimonials";
import { Contact } from "@/components/restaurant/Contact";
import { Footer } from "@/components/restaurant/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Menu />
      <WhyUs />
      <SignatureDishes />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
