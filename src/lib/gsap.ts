import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ScrollToPlugin } from "gsap/dist/ScrollToPlugin";

// Only register plugins on the client side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  
  // Set default configurations
  gsap.defaults({
    ease: "power2.out",
    duration: 0.8,
  });

  // Global ScrollTrigger defaults
  ScrollTrigger.config({
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
  });
}

export * from "gsap";
export { ScrollTrigger, ScrollToPlugin };
export default gsap;
