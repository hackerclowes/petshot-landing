import { motion } from "framer-motion";
import { useEffect, useState } from "react";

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
      className={`${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-lg font-semibold text-foreground tabular-nums">
          {count.toLocaleString()}
        </span>
        <span className="text-sm text-muted-foreground">images generated this month</span>
      </div>
    </motion.div>
  );
};

export default SocialProof;
