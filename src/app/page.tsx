import { Hero } from "@/components/Hero";
import { BookYourMove } from "@/components/BookYourMove";
import { HireBanner } from "@/components/HireBanner";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";
import { Stats } from "@/components/Stats";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookYourMove />
      <HireBanner />
      <Testimonials />
      <Process />
      <Stats />
    </>
  );
}
