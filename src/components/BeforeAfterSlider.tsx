import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Example {
  id: string;
  beforeColor: string;
  afterColor: string;
  beforeLabel: string;
  afterLabel: string;
  styleName: string;
  styleSubtitle: string;
}

interface BeforeAfterSliderProps {
  activeIndex: number;
  examples: Example[];
  onHover?: (isHovered: boolean) => void;
}

const BeforeAfterSlider = ({
  activeIndex,
  examples,
  onHover,
}: BeforeAfterSliderProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const currentExample = examples[activeIndex];

  return (
    <div className="relative">
      {/* Style badge */}
      <motion.div
        className="absolute -top-3 left-4 z-20 px-3 py-1.5 rounded-full bg-card border border-border"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-xs font-mono text-foreground">
          {currentExample.styleName}
          <span className="text-muted-foreground"> • </span>
          <span className="text-muted-foreground">{currentExample.styleSubtitle}</span>
        </span>
      </motion.div>

      {/* Main slider container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl surface-card cursor-ew-resize"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => onHover?.(true)}
        onMouseLeave={() => onHover?.(false)}
        onTouchMove={handleTouchMove}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExample.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* After (full/right) */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ backgroundColor: currentExample.afterColor }}
            >
              <div className="text-center">
                <span className="text-xl font-medium text-white/70 tracking-wider">
                  {currentExample.afterLabel}
                </span>
                <p className="text-sm text-white/40 mt-1">Campaign Ready</p>
              </div>
            </div>

            {/* Before (clipped/left) */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                backgroundColor: currentExample.beforeColor,
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
              }}
            >
              <div className="text-center">
                <span className="text-xl font-medium text-white/70 tracking-wider">
                  {currentExample.beforeLabel}
                </span>
                <p className="text-sm text-white/40 mt-1">Original Shot</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slider divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/60 z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          {/* Handle */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-white/20 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center gap-0.5">
              <ChevronLeft className="w-2.5 h-2.5 text-gray-700" />
              <ChevronRight className="w-2.5 h-2.5 text-gray-700" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
