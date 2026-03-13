"use client";

import { useState, ReactNode } from "react"; // Importera ReactNode
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import TechCanvas from "@/components/TechCanvas";
import Noise from "@/components/Noise";

// Definiera ett interface för props
interface ClientWrapperProps {
  children: ReactNode;
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaded = () => {
    setIsLoading(false);
    document.body.style.overflow = ''; 
  };

  return (
    <>
      <Noise />
      <TechCanvas />

      {/* 1. Laddningsskärmen sköter sin egen exit-animation */}
      <LoadingScreen onLoaded={handleLoaded} />

      {/* 2. Innehållet som tonas in */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="main-content" // Bra att ha en key inuti AnimatePresence
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.2, 
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            <Navbar />
            <main>{children}</main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tailwind-vänligt sätt att låsa scrollen om du inte vill använda styled-jsx */}
      {isLoading && (
        <style jsx global>{`
          body { overflow: hidden; }
        `}</style>
      )}
    </>
  );
}