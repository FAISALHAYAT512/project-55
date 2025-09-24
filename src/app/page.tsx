import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <section className="relative w-full h-[70vh]">
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="Pakistan Nature"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl font-bold drop-shadow-lg">Explore Pakistan’s Natural Beauty</h1>
          <p className="mt-4 text-xl">Mountains, Lakes & Landscapes</p>
        </div>
      </section>

      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold text-green-900 mb-4">Welcome</h2>
        <p className="text-lg text-gray-700">
          Pakistan is blessed with breathtaking mountains, serene lakes, and lush valleys. 
          Discover the true beauty of nature that attracts travelers from all around the world.
        </p>
      </section>
      <Footer />
    </div>
  );
}
