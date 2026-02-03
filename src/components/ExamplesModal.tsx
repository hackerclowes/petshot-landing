import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Import real example images
import dogToySquirrelBefore from "@/assets/examples/dog-toy-squirrel-before.jpeg";
import dogToySquirrelAfter from "@/assets/examples/dog-toy-squirrel-after.jpeg";

interface ExampleItem {
  id: string;
  category: string;
  productName: string;
  styleName: string;
  beforeImage: string;
  afterImage: string;
}

// Examples with real and placeholder images
const exampleItems: ExampleItem[] = [
  { id: "1", category: "Dog Products", productName: "Squirrel Plush Toy", styleName: "Lifestyle", beforeImage: dogToySquirrelBefore, afterImage: dogToySquirrelAfter },
  { id: "2", category: "Dog Products", productName: "Rope Tug Toy", styleName: "Studio Pro", beforeImage: "", afterImage: "" },
  { id: "3", category: "Dog Products", productName: "Plush Dog Toy", styleName: "Outdoor", beforeImage: "", afterImage: "" },
  { id: "4", category: "Cat Products", productName: "Cat Scratcher", styleName: "Minimal", beforeImage: "", afterImage: "" },
  { id: "5", category: "Cat Products", productName: "Feather Wand", styleName: "Lifestyle", beforeImage: "", afterImage: "" },
  { id: "6", category: "Cat Products", productName: "Cat Tree", styleName: "Studio Pro", beforeImage: "", afterImage: "" },
  { id: "7", category: "Pet Food", productName: "Premium Kibble Bag", styleName: "Kitchen", beforeImage: "", afterImage: "" },
  { id: "8", category: "Pet Food", productName: "Treat Pouch", styleName: "Lifestyle", beforeImage: "", afterImage: "" },
  { id: "9", category: "Pet Food", productName: "Wet Food Can", styleName: "Minimal", beforeImage: "", afterImage: "" },
  { id: "10", category: "Accessories", productName: "Leather Collar", styleName: "Outdoor", beforeImage: "", afterImage: "" },
  { id: "11", category: "Accessories", productName: "Retractable Leash", styleName: "Studio Pro", beforeImage: "", afterImage: "" },
  { id: "12", category: "Accessories", productName: "Travel Bowl", styleName: "Adventure", beforeImage: "", afterImage: "" },
];

const filterCategories = ["All", "Dog Products", "Cat Products", "Pet Food", "Accessories"];

interface ExamplesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ExamplesModal = ({ open, onOpenChange }: ExamplesModalProps) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sliderPosition, setSliderPosition] = useState(50);

  const filteredExamples = activeFilter === "All" 
    ? exampleItems 
    : exampleItems.filter(item => item.category === activeFilter);

  const expandedExample = expandedId 
    ? exampleItems.find(item => item.id === expandedId) 
    : null;

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl w-[95vw] max-h-[90vh] p-0 overflow-hidden bg-background border-border">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-display text-2xl font-semibold text-foreground">
              Examples
            </DialogTitle>
          </div>
          
          {/* Filter pills */}
          <div className="flex gap-2 mt-4 overflow-x-auto scrollbar-hide pb-1">
            {filterCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`
                  flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${activeFilter === category 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </DialogHeader>

        {/* Grid content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <AnimatePresence mode="wait">
            {expandedId ? (
              // Expanded slider view
              <motion.div
                key="expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <button
                  onClick={() => setExpandedId(null)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to gallery
                </button>

                {expandedExample && (
                  <div className="max-w-2xl mx-auto">
                    {/* Before/After Slider */}
                    <div 
                      className="relative aspect-[3/4] rounded-2xl overflow-hidden surface-card cursor-ew-resize"
                      onMouseMove={handleSliderMove}
                    >
                      {/* After (background) */}
                      <div className="absolute inset-0">
                        {expandedExample.afterImage ? (
                          <img 
                            src={expandedExample.afterImage} 
                            alt={`${expandedExample.productName} - After`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div 
                            className="w-full h-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, hsl(145 22% 40%) 0%, hsl(145 30% 50%) 100%)' }}
                          >
                            <div className="text-center">
                              <div className="text-6xl mb-4">🐕</div>
                              <span className="text-lg font-medium text-white/90">AFTER</span>
                              <p className="text-sm text-white/60 mt-1">{expandedExample.styleName}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Before (clipped) */}
                      <div 
                        className="absolute inset-0"
                        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                      >
                        {expandedExample.beforeImage ? (
                          <img 
                            src={expandedExample.beforeImage} 
                            alt={`${expandedExample.productName} - Before`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div 
                            className="w-full h-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, hsl(30 10% 94%) 0%, hsl(30 20% 92%) 100%)' }}
                          >
                            <div className="text-center">
                              <div className="text-6xl mb-4">📦</div>
                              <span className="text-lg font-medium text-foreground/80">BEFORE</span>
                              <p className="text-sm text-muted-foreground mt-1">{expandedExample.productName}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Slider line */}
                      <div 
                        className="absolute top-0 bottom-0 w-0.5 bg-white/50"
                        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                      >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border-2 border-border flex items-center justify-center shadow-lg">
                          <div className="flex items-center gap-0.5">
                            <ChevronLeft className="w-3 h-3 text-muted-foreground" />
                            <ChevronRight className="w-3 h-3 text-muted-foreground" />
                          </div>
                        </div>
                      </div>

                      {/* Labels */}
                      <div className="absolute top-4 left-4">
                        <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-[10px] uppercase tracking-wider text-white font-medium">Before</span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-[10px] uppercase tracking-wider text-white font-medium">After</span>
                      </div>
                    </div>

                    {/* Caption */}
                    <div className="mt-4 text-center">
                      <h3 className="font-medium text-foreground">{expandedExample.productName}</h3>
                      <p className="text-sm text-muted-foreground">{expandedExample.styleName} style</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              // Grid view
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {filteredExamples.map((example, index) => (
                  <motion.button
                    key={example.id}
                    onClick={() => setExpandedId(example.id)}
                    className="group text-left surface-card overflow-hidden hover:shadow-md transition-shadow duration-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {/* Stacked before/after preview */}
                    <div className="flex flex-col">
                      {/* Before */}
                      <div className="aspect-[4/3] border-b border-border overflow-hidden">
                        {example.beforeImage ? (
                          <img 
                            src={example.beforeImage} 
                            alt={`${example.productName} - Before`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div 
                            className="w-full h-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, hsl(30 10% 96%) 0%, hsl(30 20% 94%) 100%)' }}
                          >
                            <div className="text-center">
                              <div className="text-3xl mb-1">📦</div>
                              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Before</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* After */}
                      <div className="aspect-[4/3] overflow-hidden">
                        {example.afterImage ? (
                          <img 
                            src={example.afterImage} 
                            alt={`${example.productName} - After`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div 
                            className="w-full h-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, hsl(145 22% 45%) 0%, hsl(145 30% 55%) 100%)' }}
                          >
                            <div className="text-center">
                              <div className="text-3xl mb-1">🐕</div>
                              <span className="text-[10px] uppercase tracking-wider text-white/80 font-medium">After</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Caption */}
                    <div className="p-3">
                      <h4 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                        {example.productName}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {example.styleName} • {example.category}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExamplesModal;
