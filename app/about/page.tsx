import {Navbar} from "../components/Navbar";
import {Footer} from "../components/Footer";

export default function PromoPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      {}
      <section className="flex-grow flex flex-col items-center justify-center bg-white">
        <h1 className="text-6xl font-bold text-pink-500 mb-6">About Us</h1>
      </section>
      <Footer />
    </main>
  );
}