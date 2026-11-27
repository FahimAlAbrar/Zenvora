
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeSection from "@/components/HomeSection/Home";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen">
        <HomeSection />
      </main>

      <Footer />
    </>
  );
}
