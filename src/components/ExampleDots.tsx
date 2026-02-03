import { motion } from "framer-motion";

interface ExampleDotsProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  total?: number;
}

const ExampleDots = ({ activeIndex, onSelect, total = 5 }: ExampleDotsProps) => {
  return (
    <div className="flex items-center gap-3">
      {Array.from({ length: total }).map((_, index) => (
        <motion.button
          key={index}
          onClick={() => onSelect(index)}
          className="relative p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`View example ${index + 1}`}
        >
          <motion.div
            className="rounded-full bg-foreground"
            animate={{
              width: activeIndex === index ? 12 : 8,
              height: activeIndex === index ? 12 : 8,
              opacity: activeIndex === index ? 1 : 0.4,
              backgroundColor: activeIndex === index 
                ? "hsl(var(--primary))" 
                : "hsl(var(--foreground))",
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
          {activeIndex === index && (
            <motion.div
              className="absolute inset-0 rounded-full bg-primary"
              initial={{ scale: 1, opacity: 0.4 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
};

export default ExampleDots;
