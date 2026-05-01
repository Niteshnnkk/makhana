"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import SmoothScroll from "@/components/SmoothScroll";
import CustomScrollbar from "@/components/CustomScrollbar";
import Navbar from "@/components/Navbar";
import MoreHero from "@/components/MoreHero";
import MoreMatcha from "@/components/MoreMatcha";
import MoreStory from "@/components/MoreStory";
import MoreFeatures from "@/components/MoreFeatures";
import MoreCompare from "@/components/MoreCompare";
import MoreClean from "@/components/MoreClean";
import MoreReviews from "@/components/MoreReviews";
import MoreFlavors from "@/components/MoreFlavors";
import MoreCTA from "@/components/MoreCTA";
import B2BForm from "@/components/B2BForm";
import Footer from "@/components/Footer";

export default function HomeClient() {
  return (
    <LanguageProvider>
      <SmoothScroll>
        <div className="flex flex-col min-h-screen w-full relative">
          {/* Custom scrollbar */}
          <CustomScrollbar />

          <MoreHero />
          <MoreMatcha />
          <MoreStory />
          <MoreFeatures />
          <MoreClean />
          <MoreCompare />
          <MoreReviews />
          <MoreFlavors />
          <MoreCTA />
          <B2BForm />
          <Footer />
        </div>
      </SmoothScroll>
    </LanguageProvider>
  );
}
