import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import NotFoundMessage from "@/components/NotFoundMessage";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <NotFoundMessage />
      </main>
      <Footer />
    </>
  );
}
