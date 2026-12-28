import NotFoundMessage from "@/components/NotFoundMessage";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFoundPage() {
  return <NotFoundMessage />;
}
