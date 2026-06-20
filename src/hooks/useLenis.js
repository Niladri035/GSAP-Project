"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "@/libs/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    // Update ScrollTrigger on every Lenis scroll
    lenis.on("scroll", ScrollTrigger.update);

    // Store the ticker fn reference so we can remove the exact same one on cleanup
    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };

    // Use GSAP ticker instead of requestAnimationFrame
    gsap.ticker.add(tickerFn);

    // Prevent lag from GSAP ticker smoothing
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after setup
    ScrollTrigger.refresh();

    return () => {
      // Remove the exact same function reference — arrow fn inline would never match
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, []);
}