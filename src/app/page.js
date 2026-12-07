
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeSection from "@/components/HomeSection/Home";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen flex-1">
        <HomeSection />
      </main>

      <Footer />
    </>
  );
}
