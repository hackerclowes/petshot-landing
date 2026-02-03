import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Example {
  id: number;
  beforeColor: string;
  afterColor: string;
  beforeLabel: string;
  afterLabel: string;
}

interface BeforeAfterSliderProps {
  activeIndex: number;
  examples: Example[];
  signupUrl?: string;
  onHover?: (isHovered: boolean) => void;
}

const BeforeAfterSlider = ({ 
  activeIndex, 
  examples, 
  onHover 
}: BeforeAfterSliderProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent | MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent | TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const currentExample = examples[activeIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden rounded-2xl glassmorphism cursor-ew-resize"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHover?.(true)}
      onMouseLeave={() => onHover?.(false)}
      onTouchMove={handleTouchMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentExample.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* After (right/full) */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: currentExample.afterColor }}
          >
            <span className="text-2xl font-semibold text-white/80 tracking-wider">
              {currentExample.afterLabel}
            </span>
          </div>

          {/* Before (left/clipped) */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              backgroundColor: currentExample.beforeColor,
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            }}
          >
            <span className="text-2xl font-semibold text-white/80 tracking-wider">
              {currentExample.beforeLabel}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slider handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-foreground/80 pointer-events-none z-10"
        style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
      >
        {/* Handle circle */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary border-4 border-foreground flex items-center justify-center"
          animate={{
            boxShadow: [
              "0 0 10px hsl(var(--primary) / 0.4), 0 0 20px hsl(var(--primary) / 0.2)",
              "0 0 15px hsl(var(--primary) / 0.6), 0 0 30px hsl(var(--primary) / 0.3)",
              "0 0 10px hsl(var(--primary) / 0.4), 0 0 20px hsl(var(--primary) / 0.2)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="flex gap-0.5">
            <div className="w-0.5 h-4 bg-primary-foreground rounded-full" />
            <div className="w-0.5 h-4 bg-primary-foreground rounded-full" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
