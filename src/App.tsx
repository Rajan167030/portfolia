import { About } from "./sections/About";
import { Approach } from "./sections/Approach";
import { Clients } from "./sections/Clients";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Footer } from "./sections/Footer";
import { GithubStats } from "./sections/GithubStats";
import { Hero } from "./sections/Hero";
import { Navbar } from "./sections/Navbar";
import { Projects } from "./sections/Projects";
import { WhatsAppWidget } from "./components/WhatsAppWidget";

function App() {
  return (
    <main className="relative mx-auto max-w-7xl">
      <Navbar />

      <Hero />
      <About />
      <Projects />
      <Clients />
      <Experience />
      <Approach />
      <GithubStats />
      <Contact />

      <Footer />
      <WhatsAppWidget />
    </main>
  );
}

export default App;
