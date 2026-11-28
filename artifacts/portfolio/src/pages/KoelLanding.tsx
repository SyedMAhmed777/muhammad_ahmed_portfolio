import { useEffect } from "react";
import { KoelShell } from "@/components/koel/KoelShell";
import { consumeGetStartedFlag } from "@/components/koel/KoelNav";
import { Hero } from "@/components/koel/Hero";
import { Benefits } from "@/components/koel/Benefits";
import { Switchboard } from "@/components/koel/Switchboard";
import { SharedInbox } from "@/components/koel/SharedInbox";
import { Learning } from "@/components/koel/Learning";
import { Roles } from "@/components/koel/Roles";
import { Privacy } from "@/components/koel/Privacy";
import { GetStarted } from "@/components/koel/GetStarted";

export default function KoelLanding() {
  useEffect(() => {
    if (sessionStorage.getItem("koel_scroll_get_started")) {
      consumeGetStartedFlag();
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <KoelShell onLanding>
      <Hero />
      <Benefits />
      <Switchboard />
      <SharedInbox />
      <Learning />
      <Roles />
      <Privacy />
      <GetStarted />
    </KoelShell>
  );
}
