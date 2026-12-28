import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NotFoundMessage from "@/components/NotFoundMessage";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <NotFoundMessage />
      </main>
      <Footer />
    </>
  );
}
