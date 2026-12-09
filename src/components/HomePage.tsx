import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Glance } from "@/components/sections/Glance";
import { SystemsMap } from "@/components/sections/SystemsMap";
import { Projects } from "@/components/sections/Projects";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Journey } from "@/components/sections/Journey";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { PaletteSwitcher } from "@/components/ui/PaletteSwitcher";
import { ActionDock } from "@/components/ui/ActionDock";

/**
 * The home page, shared by / (EN by default) and /fr (the QR-code landing).
 * Order is the recruiter's 30 seconds: who + what he wants (Hero), every
 * project with one true number (Glance), then the deep dives.
 */
export function HomePage() {
  return (
    <>
      <Cursor />
      <Nav />
      <PaletteSwitcher />
      <main>
        <Hero />
        <Glance />
        <SystemsMap />
        <Projects />
        <MoreProjects />
        <Journey />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
      <ActionDock />
    </>
  );
}
