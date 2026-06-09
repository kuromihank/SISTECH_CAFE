import {Navbar} from './components/Navbar';
import {Hero} from "./components/Hero";
import {Footer} from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <Hero   />
      <Footer />
      {/* The rest of your landing page content will go here later */}
    </main>
  );
}
