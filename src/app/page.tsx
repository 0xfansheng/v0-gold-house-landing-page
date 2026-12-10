import LandingPage from "@/components/landing/LandingPage";
import "@/styles/landing.css";

// Render the landing page for each request.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return <LandingPage />;
}
