import Hero from "../components/Hero1";
import CTA from "../components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <h1 className="h-200">Home Page</h1>
      <p>This is the home page of our application.</p>
      <CTA />

    </>
  );
}