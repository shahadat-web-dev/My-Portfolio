"use client";

import dynamic from 'next/dynamic';
import { navItems } from "@/data";

// 1. Keep standard imports for simple components
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Footer from "@/components/Footer";
import Experience from "@/components/Experience";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/FloatingNavbar";

// 2. Use Dynamic Imports for components that use Canvas, Globe, or complex UI
// These are the most likely culprits for the "document is not defined" error.
const Grid = dynamic(() => import("@/components/Grid"), { ssr: false });
const Approach = dynamic(() => import("@/components/Approach"), { ssr: false });

const Home = () => {
  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <AboutMe />
        <Grid />
        <RecentProjects />
        <Experience />
        <Approach />
        <Footer />
      </div>
    </main>
  );
};

export default Home;