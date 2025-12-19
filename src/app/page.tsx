import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Gallery } from "@/components/sections/gallery";
import { Services } from "@/components/sections/services";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="relative w-full bg-[#F9F8F4]">
      <Hero />
      <TrustStrip />
      <Gallery />
      <Services />
      <Pricing />
      <Testimonials />
      <About />
      <Contact />
    </main>
  );
}
