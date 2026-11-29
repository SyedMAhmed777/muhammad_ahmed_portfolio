import { useEffect } from "react";
import { RangshotShell } from "@/components/rangshot/chrome";
import { RangshotHero } from "@/components/rangshot/hero";
import { LogoWall, Design, Automate, Embed, Teams } from "@/components/rangshot/sections";
import { Stories, Numbers, Pricing, Faq } from "@/components/rangshot/sections2";

export default function RangshotLanding() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <RangshotShell>
      <RangshotHero />
      <LogoWall />
      <Design />
      <Automate />
      <Embed />
      <Teams />
      <Stories />
      <Numbers />
      <Pricing />
      <Faq />
    </RangshotShell>
  );
}
