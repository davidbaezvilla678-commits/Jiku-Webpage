import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { WhyPeak } from "./components/WhyPeak";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="divider" />
      <Services />
      <div className="divider" />
      <WhyPeak />
      <Contact />
      <Footer />
    </>
  );
}
