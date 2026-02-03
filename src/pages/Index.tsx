import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import TopBar from "@/components/TopBar";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import StyleSelector from "@/components/StyleSelector";
import TrustStrip from "@/components/TrustStrip";

const SIGNUP_URL = "#signup";

const styles = [
  { id: "lifestyle", name: "Lifestyle", color: "#8B7355" },
  { id: "studio", name: "Studio Pro", color: "#4A4A4A" },
  { id: "outdoor", name: "Outdoor", color: "#5B7C4A" },
  { id: "holiday", name: "Holiday", color: "#8B4A5A" },
  { id: "minimal", name: "Minimalist", color: "#E8E4DF" },
];

const examples = [
  {
    id: "lifestyle",
    beforeColor: "#3D3D3D",
    afterColor: "#C4956A",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    styleName: "Lifestyle",
    styleSubtitle: "Golden Hour",
  },
  {
    id: "studio",
    beforeColor: "#3D3D3D",
    afterColor: "#2A2A2A",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    styleName: "Studio Pro",
    styleSubtitle: "Clean White",
  },
  {
    id: "outdoor",
    beforeColor: "#3D3D3D",
    afterColor: "#4A6B3A",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    styleName: "Outdoor",
    styleSubtitle: "Natural Light",
  },
  {
    id: "holiday",
    beforeColor: "#3D3D3D",
    afterColor: "#6B3A4A",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    styleName: "Holiday",
    styleSubtitle: "Festive Warm",
  },
  {
    id: "minimal",
    beforeColor: "#3D3D3D",
    afterColor: "#D4CFC7",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    styleName: "Minimalist",
    styleSubtitle: "Soft Neutral",
  },
];

const Index = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextExample = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % examples.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextExample, 4000);
    return () => clearInterval(interval);
  }, [isPaused, nextExample]);

  const handleGetStarted = () => {
    window.location.href = SIGNUP_URL;
  };

  return (
    <div className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-background grain-overlay">
      {/* Content wrapper above grain */}
      <div className="relative z-10 h-full flex flex-col">
        <TopBar onGetStarted={handleGetStarted} />

        {/* Main content */}
        <main className="flex-1 flex flex-col lg:flex-row px-6 lg:px-12 pb-6 lg:pb-12 gap-8 lg:gap-12">
          {/* Left column */}
          <div className="flex-1 lg:w-[45%] lg:flex-none flex flex-col justify-center">
            {/* Headline */}
            <motion.h1
              className="mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="block font-display text-4xl lg:text-6xl tracking-tighter text-foreground leading-[1.1]">
                Turn product shots into
              </span>
              <span className="block font-display text-4xl lg:text-6xl tracking-tighter text-foreground leading-[1.1] font-medium">
                campaign-ready visuals
              </span>
            </motion.h1>

            {/* Subline */}
            <motion.p
              className="text-lg lg:text-xl text-muted-foreground max-w-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Skip the photoshoot. Generate scroll-stopping pet product imagery
              in seconds — styled, lit, and ready for your next campaign.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-start gap-4 mb-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a
                href={SIGNUP_URL}
                className="btn-primary-gradient text-primary-foreground px-6 py-3 rounded-xl font-medium text-base hover:shadow-lg transition-shadow duration-200"
              >
                Transform your first image
              </a>
              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200 py-3">
                <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span className="text-sm font-medium">Watch it work</span>
              </button>
            </motion.div>

            {/* Trust strip */}
            <TrustStrip />
          </div>

          {/* Right column */}
          <motion.div
            className="flex-1 lg:w-[55%] lg:flex-none flex flex-col justify-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <BeforeAfterSlider
              activeIndex={activeIndex}
              examples={examples}
              onHover={setIsPaused}
            />

            {/* Style selector */}
            <div className="mt-2">
              <StyleSelector
                styles={styles}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
              />
            </div>
          </motion.div>
        </main>

        {/* Footer line */}
        <motion.footer
          className="px-6 lg:px-12 py-4 border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              No signup required • First 3 transformations free • Results in ~10
              seconds
            </p>
            <div className="flex items-center gap-4">
              <Link 
                to="/privacy" 
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Privacy
              </Link>
              <Link 
                to="/terms" 
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Terms
              </Link>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
