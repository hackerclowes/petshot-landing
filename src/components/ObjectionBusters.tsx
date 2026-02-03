import { motion } from "framer-motion";
import { Check } from "lucide-react";

const objections = [
  "Photorealistic, not \"AI art\"",
  "Built for pet products specifically",
  "Campaign-ready quality",
];

interface ObjectionBustersProps {
  className?: string;
}

const ObjectionBusters = ({ className = "" }: ObjectionBustersProps) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {objections.map((text, index) => (
        <motion.div
          key={text}
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
        >
          <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
            <Check className="w-3 h-3 text-success" />
          </div>
          <span className="text-sm text-muted-foreground">{text}</span>
        </motion.div>
      ))}
    </div>
  );
};

export default ObjectionBusters;
