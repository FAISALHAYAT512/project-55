import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export default function LakesPage() {
  return (
    <div>
      <Navbar />
      <section className="p-10 text-center">
        <h2 className="text-4xl font-bold text-green-900 mb-6">Beautiful Lakes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="shadow-lg rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1513815971817-7c52f4df7bc4"
              alt="Saif-ul-Malook"
              width={400}
              height={250}
              className="w-full h-60 object-cover"
            />
            <h3 className="text-2xl font-semibold mt-2">Saif-ul-Malook</h3>
          </div>
          <div className="shadow-lg rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1629458112858-8cf045a68cb0"
              alt="Attabad Lake"
              width={400}
              height={250}
              className="w-full h-60 object-cover"
            />
            <h3 className="text-2xl font-semibold mt-2">Attabad Lake</h3>
          </div>
          <div className="shadow-lg rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1604066860506-02718f095a30"
              alt="Rush Lake"
              width={400}
              height={250}
              className="w-full h-60 object-cover"
            />
            <h3 className="text-2xl font-semibold mt-2">Rush Lake</h3>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
