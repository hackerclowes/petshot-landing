import { useState, useRef, useEffect } from "react";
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
  signupUrl = "#signup",
  onHover 
}: BeforeAfterSliderProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent | MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchMove = (e: React.TouchEvent | TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove as any);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove as any);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove as any);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove as any);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const handleHover = (hovered: boolean) => {
    setIsHovered(hovered);
    onHover?.(hovered);
  };

  const currentExample = examples[activeIndex];

  return (
    <a
      href={signupUrl}
      className="block w-full h-full"
      onClick={(e) => {
        // Only navigate if not dragging
        if (isDragging) {
          e.preventDefault();
        }
      }}
    >
      <div
        ref={containerRef}
        className="relative w-full h-full overflow-hidden rounded-2xl glassmorphism cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => handleHover(true)}
        onMouseLeave={() => handleHover(false)}
        onTouchMove={handleTouchMove}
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
          className="absolute top-0 bottom-0 w-1 bg-foreground/80 cursor-ew-resize z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
          onMouseDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onTouchStart={(e) => {
            setIsDragging(true);
          }}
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

        {/* Hover overlay */}
        <AnimatePresence>
          {isHovered && !isDragging && (
            <motion.div
              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <div className="text-center">
                <p className="text-xl font-medium text-foreground mb-2">
                  Or drop your image here to try
                </p>
                <p className="text-muted-foreground text-sm">
                  Click to get started
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </a>
  );
};

export default BeforeAfterSlider;
