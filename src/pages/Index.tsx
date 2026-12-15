import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyCTA } from "@/components/StickyCTA";
import { Intro } from "@/components/sections/Intro";
import { Therapy } from "@/components/sections/Therapy";
import { Fees } from "@/components/sections/Fees";
import { Credentials } from "@/components/sections/Credentials";

import { Contact } from "@/components/sections/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SiteHeader />
      <main>
        <Intro />
        <Therapy />
        <Credentials />
        <Fees />
        <Contact />
      </main>
      <SiteFooter />
      <StickyCTA />
    </div>
  );
};

export default Index;
