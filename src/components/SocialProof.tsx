import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const brandLogos = [
  { name: "BarkBox", initials: "BB" },
  { name: "Chewy", initials: "CH" },
  { name: "Petco", initials: "PC" },
  { name: "Wild One", initials: "WO" },
  { name: "Ollie", initials: "OL" },
];

interface SocialProofProps {
  className?: string;
}

const SocialProof = ({ className = "" }: SocialProofProps) => {
  const [count, setCount] = useState(0);
  const targetCount = 12847;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetCount / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetCount) {
        setCount(targetCount);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      className={`space-y-4 ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      {/* Trusted by text */}
      <p className="text-sm text-muted-foreground">
        Trusted by <span className="text-foreground font-medium">50+</span> pet brands
      </p>

      {/* Logo strip */}
      <div className="flex items-center gap-4">
          {brandLogos.map((brand, index) => (
            <motion.div
              key={brand.name}
              className="w-12 h-12 rounded-lg bg-muted/50 border border-border flex items-center justify-center opacity-60 hover:opacity-80 transition-opacity duration-200"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 0.6, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              title={brand.name}
            >
              <span className="text-xs font-mono text-muted-foreground font-medium">
                {brand.initials}
              </span>
            </motion.div>
          ))}
      </div>

      {/* Stats counter */}
      <motion.div 
        className="flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="font-mono text-lg font-semibold text-foreground tabular-nums">
          {count.toLocaleString()}
        </span>
        <span className="text-sm text-muted-foreground">images transformed</span>
      </motion.div>
    </motion.div>
  );
};

export default SocialProof;
