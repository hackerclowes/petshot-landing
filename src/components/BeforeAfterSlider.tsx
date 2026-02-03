import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Example {
  id: string;
  categoryId: string;
  styleId: string;
  beforeImage: string;
  afterImage: string;
  productName: string;
  styleName: string;
  styleDetail: string;
}

interface BeforeAfterSliderProps {
  examples: Example[];
  activeExampleId: string;
  autoPlay?: boolean;
  onExampleChange?: (id: string) => void;
}

const BeforeAfterSlider = ({
  examples,
  activeExampleId,
  autoPlay = true,
  onExampleChange,
}: BeforeAfterSliderProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isPaused, setIsPaused] = useState(false);
  const [isIdle, setIsIdle] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentExample = examples.find((e) => e.id === activeExampleId) || examples[0];

  const handleInteraction = useCallback(() => {
    setIsPaused(true);
    setIsIdle(false);
    
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }
    
    idleTimerRef.current = setTimeout(() => {
      setIsPaused(false);
      setIsIdle(true);
    }, 3000);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    handleInteraction();
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    handleInteraction();
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  // Auto-play through examples
  useEffect(() => {
    if (!autoPlay || isPaused || examples.length <= 1) return;

    const interval = setInterval(() => {
      const currentIndex = examples.findIndex((e) => e.id === activeExampleId);
      const nextIndex = (currentIndex + 1) % examples.length;
      onExampleChange?.(examples[nextIndex].id);
    }, 4000);

    return () => clearInterval(interval);
  }, [autoPlay, isPaused, examples, activeExampleId, onExampleChange]);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative">
      {/* Style badge */}
      <motion.div
        className="absolute -top-3 left-4 z-20 px-3 py-1.5 rounded-lg bg-card border border-border"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-xs font-medium text-foreground">
          {currentExample.styleName}
          <span className="text-muted-foreground"> • </span>
          <span className="text-muted-foreground">{currentExample.styleDetail}</span>
        </span>
      </motion.div>

      {/* Main slider container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl surface-card cursor-ew-resize"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setIsIdle(true);
        }}
        onTouchMove={handleTouchMove}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExample.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* After (full/right) - Lifestyle image */}
            <div className="absolute inset-0">
              {currentExample.afterImage ? (
                <img 
                  src={currentExample.afterImage} 
                  alt={`${currentExample.productName} - ${currentExample.styleName}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div 
                  className="w-full h-full flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, hsl(145 22% 40%) 0%, hsl(145 30% 50%) 100%)` }}
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">🐕</div>
                    <span className="text-lg font-medium text-white/80 tracking-wider">AFTER</span>
                    <p className="text-sm text-white/50 mt-1">{currentExample.styleName}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Before (clipped/left) - Plain product */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              {currentExample.beforeImage ? (
                <img 
                  src={currentExample.beforeImage} 
                  alt={`${currentExample.productName} - Before`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div 
                  className="w-full h-full flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, hsl(30 10% 94%) 0%, hsl(30 20% 90%) 100%)` }}
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">📦</div>
                    <span className="text-lg font-medium text-foreground/70 tracking-wider">BEFORE</span>
                    <p className="text-sm text-muted-foreground mt-1">{currentExample.productName}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slider divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-foreground/20 z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          {/* Handle */}
          <motion.div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border-2 border-border flex items-center justify-center shadow-lg ${isIdle ? 'animate-gentle-pulse' : ''}`}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center gap-0.5">
              <ChevronLeft className="w-3 h-3 text-muted-foreground" />
              <ChevronRight className="w-3 h-3 text-muted-foreground" />
            </div>
          </motion.div>
        </div>

        {/* Corner labels */}
        <div className="absolute top-4 left-4 z-10">
          <span className="text-[10px] uppercase tracking-wider text-foreground/40 font-medium">
            Before
          </span>
        </div>
        <div className="absolute top-4 right-4 z-10">
          <span className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
            After
          </span>
        </div>
      </div>

      {/* Bottom captions */}
      <div className="flex justify-between mt-3 px-1">
        <span className="text-xs text-muted-foreground">{currentExample.productName}</span>
        <span className="text-xs text-muted-foreground">
          {currentExample.styleName} • {currentExample.styleDetail}
        </span>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
