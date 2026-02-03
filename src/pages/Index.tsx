import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import AnimatedDotGrid from "@/components/AnimatedDotGrid";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ExampleDots from "@/components/ExampleDots";
import CTAButton from "@/components/CTAButton";

const SIGNUP_URL = "#signup"; // Replace with actual signup URL

const examples = [
  { id: 1, beforeColor: "#3B3B4F", afterColor: "#00F0FF", beforeLabel: "BEFORE", afterLabel: "AFTER" },
  { id: 2, beforeColor: "#4A3B5F", afterColor: "#8B5CF6", beforeLabel: "BEFORE", afterLabel: "AFTER" },
  { id: 3, beforeColor: "#3B4A4F", afterColor: "#10B981", beforeLabel: "BEFORE", afterLabel: "AFTER" },
  { id: 4, beforeColor: "#4F3B3B", afterColor: "#F59E0B", beforeLabel: "BEFORE", afterLabel: "AFTER" },
  { id: 5, beforeColor: "#3B3B5F", afterColor: "#EC4899", beforeLabel: "BEFORE", afterLabel: "AFTER" },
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      <AnimatedDotGrid />

      <div className="relative z-10 h-full flex flex-col lg:flex-row">
        {/* Left Panel */}
        <motion.div
          className="flex-1 lg:w-[40%] lg:flex-none flex flex-col justify-center px-8 lg:px-16 py-12 lg:py-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Logo placeholder */}
          <motion.div variants={itemVariants} className="mb-8 lg:mb-12">
            <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <div className="w-5 h-5 rounded bg-primary" />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl lg:text-5xl font-semibold text-foreground leading-tight mb-4 lg:mb-6"
          >
            Transform pet product photos with AI
          </motion.h1>

          {/* Subline */}
          <motion.p
            variants={itemVariants}
            className="text-lg lg:text-xl text-muted-foreground mb-8 lg:mb-10"
          >
            Studio-quality images in seconds. No photoshoot required.
          </motion.p>

          {/* Example dots */}
          <motion.div variants={itemVariants} className="mb-8 lg:mb-10">
            <ExampleDots
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              total={examples.length}
            />
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="mb-4">
            <CTAButton href={SIGNUP_URL}>Upload Your Image</CTAButton>
          </motion.div>

          {/* Trust line */}
          <motion.p
            variants={itemVariants}
            className="text-sm text-muted-foreground"
          >
            No signup required • 3 transformations free
          </motion.p>
        </motion.div>

        {/* Right Panel */}
        <motion.div
          className="flex-1 lg:w-[60%] lg:flex-none p-4 lg:p-8"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        >
          <div className="h-full min-h-[300px] lg:min-h-0">
            <BeforeAfterSlider
              activeIndex={activeIndex}
              examples={examples}
              signupUrl={SIGNUP_URL}
              onHover={setIsPaused}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
