import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export default function Mountains() {
  return (
    <div>
      <Navbar />
      <section className="p-10 text-center">
        <h2 className="text-4xl font-bold text-green-900 mb-6">Famous Mountains</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="shadow-lg rounded-xl overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1509644851170-7e74c3b674d0" alt="K2" width={400} height={250} className="w-full h-60 object-cover"/>
            <h3 className="text-2xl font-semibold mt-2">K2</h3>
          </div>
          <div className="shadow-lg rounded-xl overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1518684079-5f1a0c3d3b6f" alt="Nanga Parbat" width={400} height={250} className="w-full h-60 object-cover"/>
            <h3 className="text-2xl font-semibold mt-2">Nanga Parbat</h3>
          </div>
          <div className="shadow-lg rounded-xl overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9" alt="Rakaposhi" width={400} height={250} className="w-full h-60 object-cover"/>
            <h3 className="text-2xl font-semibold mt-2">Rakaposhi</h3>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
