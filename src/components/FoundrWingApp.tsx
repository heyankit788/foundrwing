"use client";

import { useEffect, useState } from "react";
import { isWingSlug, WING_BY_SLUG, type JoinIntent, type WingSlug } from "@/data/wings";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { SubdomainStrip } from "./SubdomainStrip";
import { ManifestoSection } from "./ManifestoSection";
import { BentoSection } from "./BentoSection";
import { WingsDirectory } from "./WingsDirectory";
import { ChaptersRoadmap } from "./ChaptersRoadmap";
import { JoinSection } from "./JoinSection";
import { Footer } from "./Footer";
import { RevealObserver } from "./RevealObserver";

export function FoundrWingApp() {
  const [activeWing, setActiveWing] = useState<WingSlug>("founders");
  const [activeBanner, setActiveBanner] = useState<string | null>(null);
  const [joinIntent, setJoinIntent] = useState<JoinIntent>("discussions");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryWing = params.get("wing");
    const hostWing = window.location.hostname.split(".")[0].toLowerCase();
    const detected =
      queryWing && isWingSlug(queryWing)
        ? queryWing
        : isWingSlug(hostWing)
        ? hostWing
        : null;

    if (detected) {
      setActiveWing(detected);
      setActiveBanner(WING_BY_SLUG[detected].subdomain);
    }
  }, []);

  function handleSelectWing(slug: WingSlug) {
    setActiveWing(slug);
    setActiveBanner(WING_BY_SLUG[slug].subdomain);
    const url = new URL(window.location.href);
    url.searchParams.set("wing", slug);
    window.history.replaceState({}, "", url);
  }

  function handleResetWing() {
    setActiveWing("founders");
    setActiveBanner(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("wing");
    window.history.replaceState({}, "", url);
  }

  return (
    <>
      <RevealObserver />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar activeSubdomain={activeBanner} onResetWing={handleResetWing} />
      <main id="main">
        <HeroSection />
        <SubdomainStrip
          activeWing={activeWing}
          onSelectWing={handleSelectWing}
        />
        <ManifestoSection />
        <BentoSection />
        <WingsDirectory
          activeWing={activeWing}
          onSelectWing={handleSelectWing}
        />
        <ChaptersRoadmap
          onProposeChapter={() => {
            setActiveWing("chapters");
            setJoinIntent("chapter");
          }}
        />
        <JoinSection
          selectedWing={activeWing}
          selectedIntent={joinIntent}
          onWingChange={setActiveWing}
        />
      </main>
      <Footer />
    </>
  );
}
